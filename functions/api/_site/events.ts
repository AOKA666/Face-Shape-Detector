/**
 * Cloudflare Pages Function: POST /api/_site/events
 *
 * Stores one site event in the D1 database the site's Worker already binds.
 * Dependency-free on purpose: no Next.js runtime APIs, no platform SDK.
 *
 * Accepts POST only. Answers 204 once the row is written, 400 for a payload
 * it refuses (malformed JSON, bad name, non-object props, or one of the
 * payment-only names the Worker's own code writes).
 */

type D1PreparedStatement = {
  bind: (...values: unknown[]) => D1PreparedStatement
  run: () => Promise<unknown>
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
/** Event ids are made here: "evt_" and 16 lowercase hex characters. */
const EVENT_ID_RE = /^evt_[0-9a-f]{16}$/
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
    props = JSON.stringify(input.props)
    if (props.length > MAX_BODY_CHARS) return jsonError(400, "invalid_props")
  }

  const path =
    typeof input.path === "string" ? input.path.slice(0, MAX_PATH_CHARS) : ""
  const sid =
    typeof input.sid === "string" && VISIT_ID_RE.test(input.sid) ? input.sid : ""
  const id =
    typeof input.id === "string" && EVENT_ID_RE.test(input.id)
      ? input.id
      : "evt_" + randomHex(8)

  const db = resolveDatabase(context.env)
  if (!db) return jsonError(503, "storage_unavailable")

  const occurredAt = new Date().toISOString()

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

export const onRequest = async (context: EventContext): Promise<Response> => {
  if (context.request.method === "POST") return onRequestPost(context)
  return jsonError(405, "method_not_allowed")
}
