/**
 * Cloudflare Pages Function: /api/_site/events
 *
 * POST stores one site event in the D1 database the site's Worker already
 * binds. Dependency-free on purpose: no Next.js runtime APIs, no platform SDK.
 *
 * POST answers 204 once the row is written, 400 for a payload it refuses
 * (malformed JSON, bad name, non-object props, or one of the payment-only
 * names the Worker's own code writes).
 *
 * GET/HEAD expose the site's own settings read from the same D1: today the
 * configured Clarity project id (seeded beside the site's other migrations),
 * so the page can load measurement without a lib/site-config.json.
 */

type D1PreparedStatement = {
  bind: (...values: unknown[]) => D1PreparedStatement
  run: () => Promise<unknown>
  first: <T>() => Promise<T | null>
}

type D1DatabaseLike = {
  prepare: (query: string) => D1PreparedStatement
}

type Env = Record<string, unknown> & { DB?: D1DatabaseLike }

type EventContext = {
  request: Request
  env: Env
  waitUntil?: (promise: Promise<unknown>) => void
}

/** A public event name, as the plan states it. */
const NAME_RE = /^[a-z][a-z0-9_]{1,39}$/
/** A visit id is 16 lowercase hex characters ("session" mode only). */
const VISIT_ID_RE = /^[0-9a-f]{16}$/
/** Names only the Worker's own code may write (payments never come from a page). */
const RESERVED_NAMES = new Set([
  "purchase",
  "refund",
  "checkout_started",
  "checkout_completed",
])

const MAX_BODY_CHARS = 8192
const MAX_PATH_CHARS = 512
const RETENTION_DAYS = "-90 days"
const PROP_KEY_RE = /^[a-z][a-z0-9_]{0,39}$/
const PROP_VALUE_RE = /^[a-zA-Z0-9_.:+,-]{1,100}$/

const INSERT_EVENT =
  "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)"
const INSERT_EVENT_WITHOUT_SID =
  "INSERT INTO shipsite_events (id, name, path, props, occurred_at) VALUES (?, ?, ?, ?, ?)"
const PRUNE_EVENTS =
  "DELETE FROM shipsite_events WHERE occurred_at < strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ?)"

function isDatabase(value: unknown): value is D1DatabaseLike {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as D1DatabaseLike).prepare === "function"
  )
}

/** The D1 the site's Worker binds, whatever its binding name is. */
function resolveDatabase(env: Env | undefined): D1DatabaseLike | undefined {
  if (!env) return undefined
  if (isDatabase(env.DB)) return env.DB
  for (const value of Object.values(env)) {
    if (isDatabase(value)) return value
  }
  return undefined
}

function randomHex(byteLength: number): string {
  const bytes = new Uint8Array(byteLength)
  crypto.getRandomValues(bytes)
  let out = ""
  for (const byte of bytes) out += byte.toString(16).padStart(2, "0")
  return out
}

async function visitorKey(request: Request): Promise<string> {
  const visitor = request.headers.get("x-shipsite-qa-visit") || request.headers.get("cf-connecting-ip") || "unknown"
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(visitor.slice(0, 256)))
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("")
}

function jsonError(status: number, error: string): Response {
  return new Response(JSON.stringify({ ok: false, error }), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  })
}

export const onRequestPost = async (context: EventContext): Promise<Response> => {
  let raw: string
  try {
    raw = await context.request.text()
  } catch {
    return jsonError(400, "unreadable_body")
  }
  if (raw.length > MAX_BODY_CHARS) return jsonError(400, "payload_too_large")

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return jsonError(400, "invalid_json")
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return jsonError(400, "invalid_body")
  }
  const input = parsed as Record<string, unknown>

  const name = typeof input.name === "string" ? input.name : ""
  if (!NAME_RE.test(name)) return jsonError(400, "invalid_name")
  if (RESERVED_NAMES.has(name)) return jsonError(400, "reserved_name")

  let props = "{}"
  if (input.props !== undefined && input.props !== null) {
    if (typeof input.props !== "object" || Array.isArray(input.props)) {
      return jsonError(400, "invalid_props")
    }
    const entries = Object.entries(input.props as Record<string, unknown>)
    if (entries.length > 20) return jsonError(400, "invalid_props")
    for (const [key, value] of entries) {
      if (!PROP_KEY_RE.test(key) || !(typeof value === "boolean" ||
        (typeof value === "number" && Number.isFinite(value)) ||
        (typeof value === "string" && PROP_VALUE_RE.test(value)))) {
        return jsonError(400, "invalid_props")
      }
    }
    props = JSON.stringify(input.props)
  }

  if (
    typeof input.path !== "string" ||
    !input.path.startsWith("/") ||
    input.path.startsWith("//") ||
    /[?#\s\u0000-\u001f]/.test(input.path) ||
    input.path.length > MAX_PATH_CHARS
  ) {
    return jsonError(400, "invalid_path")
  }
  const path = input.path

  if (
    input.sid !== undefined &&
    input.sid !== null &&
    input.sid !== "" &&
    (typeof input.sid !== "string" || !VISIT_ID_RE.test(input.sid))
  ) {
    return jsonError(400, "invalid_sid")
  }

  const db = resolveDatabase(context.env)
  if (!db) return jsonError(503, "storage_unavailable")

  // The site's own settings in D1 decide the measurement mode; only the
  // "session" mode keeps the visit's id. With no setting stored (the
  // default) or an unreadable table the event stays anonymous, so the
  // write path behaves exactly as before.
  let sid = ""
  const sentSid = typeof input.sid === "string" ? input.sid : ""
  if (sentSid) {
    try {
      const setting = await db
        .prepare("SELECT value FROM site_settings WHERE key = ?")
        .bind("analytics_mode")
        .first<{ value: unknown }>()
      if (setting && setting.value === "session") sid = sentSid
    } catch {
      sid = ""
    }
  }

  // IDs are always generated by the Worker; a browser-supplied id is ignored.
  const id = "evt_" + randomHex(8)

  const occurredAt = new Date().toISOString()

  // An atomic D1 upsert enforces the limit across isolates. The QA visit header
  // distinguishes automated visits; Cloudflare supplies the address otherwise.
  try {
    const now = Math.floor(Date.now() / 1000)
    const key = await visitorKey(context.request)
    const limit = await db.prepare(
      "INSERT INTO shipsite_event_rate_limits (visitor, window_start, count) VALUES (?, ?, 1) " +
      "ON CONFLICT(visitor) DO UPDATE SET " +
      "count = CASE WHEN window_start <= ? THEN 1 ELSE count + 1 END, " +
      "window_start = CASE WHEN window_start <= ? THEN excluded.window_start ELSE window_start END " +
      "RETURNING count"
    ).bind(key, now, now - 60, now - 60).first<{ count: number }>()
    if (!limit || limit.count > 120) return jsonError(429, "rate_limited")
    const cleanup = db.prepare("DELETE FROM shipsite_event_rate_limits WHERE window_start < ?").bind(now - 3600).run()
    if (context.waitUntil) context.waitUntil(Promise.resolve(cleanup).catch(() => undefined))
    else await Promise.resolve(cleanup).catch(() => undefined)
  } catch {
    return jsonError(503, "rate_limit_unavailable")
  }

  try {
    await db
      .prepare(INSERT_EVENT)
      .bind(id, name, path, props, occurredAt, sid)
      .run()
  } catch {
    // A table created before the visit column existed still keeps the event.
    try {
      await db
        .prepare(INSERT_EVENT_WITHOUT_SID)
        .bind(id, name, path, props, occurredAt)
        .run()
    } catch {
      return jsonError(500, "insert_failed")
    }
  }

  // Best effort: keep 90 days of rows (occurred_at is ISO 8601, so it sorts).
  try {
    const prune = db.prepare(PRUNE_EVENTS).bind(RETENTION_DAYS).run()
    if (typeof context.waitUntil === "function") {
      context.waitUntil(Promise.resolve(prune).catch(() => undefined))
    } else {
      await Promise.resolve(prune).catch(() => undefined)
    }
  } catch {
    /* pruning never fails the event */
  }

  return new Response(null, {
    status: 204,
    headers: { "cache-control": "no-store" },
  })
}

/** The settings row seeded for the Clarity project id beside the other migrations. */
const CLARITY_SETTING_KEY = "clarity_project_id"

/** Reads the configured Clarity id; a missing table or row simply leaves it empty. */
async function readClarityId(db: D1DatabaseLike): Promise<string> {
  try {
    const row = await db
      .prepare("SELECT value FROM site_settings WHERE key = ?")
      .bind(CLARITY_SETTING_KEY)
      .first<{ value: unknown }>()
    const value = row?.value
    if (typeof value === "string" && value) return value
  } catch {
    // The settings table is not there yet (or is unreadable): the id stays
    // empty and the page simply loads no Clarity.
  }
  return ""
}

function settingsResponse(clarityId: string, withBody: boolean): Response {
  return new Response(withBody ? JSON.stringify({ ok: true, clarity_id: clarityId }) : null, {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  })
}

/** GET exposes the configured clarity_id so the page can load measurement. */
export const onRequestGet = async (context: EventContext): Promise<Response> => {
  const db = resolveDatabase(context.env)
  if (!db) return settingsResponse("", true)
  return settingsResponse(await readClarityId(db), true)
}

/** HEAD answers the same lookup, without a body. */
export const onRequestHead = async (context: EventContext): Promise<Response> => {
  const db = resolveDatabase(context.env)
  if (!db) return settingsResponse("", false)
  return settingsResponse(await readClarityId(db), false)
}

export const onRequest = async (context: EventContext): Promise<Response> => {
  const method = (context.request.method || "POST").toUpperCase()
  if (method === "POST") return onRequestPost(context)
  // Every other method is answered here, so the route never falls through to
  // the platform's default 404 for an unmatched verb.
  return jsonError(405, "method_not_allowed")
}
