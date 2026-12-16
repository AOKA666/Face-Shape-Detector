/**
 * Cloudflare Pages Function: /api/_site/face-shape-stats
 *
 * GET aggregates the site's real detection results out of the same D1 the
 * event recorder writes (`shipsite_events`, migrations/0001). Every recorded
 * detection-completion event that carries a face shape prop is grouped by
 * shape; the answer reports per-shape counts and percentages, the total
 * sample size, and how fresh the sample is, plus method and limitation
 * metadata so the statistics page can cite the numbers honestly.
 *
 * Counted rows follow lib/site-events.ts conventions: the plan's completion
 * key event, lowercase snake_case props, ISO 8601 timestamps.
 *
 * Read-only on purpose: the only statement is one SELECT. No schema change,
 * no new binding, no platform SDK — the same minimal D1 shape the events
 * endpoint resolves from the environment.
 *
 * The response is always a complete JSON object a page can render: an empty
 * table, a missing binding, or a broken query answers with the zeroed shape
 * (`ok: false` plus an error code when the store is unreachable) instead of
 * a 500, so the statistics page can show "not enough data yet" either way.
 */

type D1PreparedStatementLike = {
  bind: (...values: unknown[]) => D1PreparedStatementLike
  all: <T>() => Promise<{ results?: T[] }>
}

type D1DatabaseLike = {
  prepare: (query: string) => D1PreparedStatementLike
}

type Env = Record<string, unknown> & { DB?: D1DatabaseLike }

type EventContext = {
  request: Request
  env: Env
}

/** Event names that may carry a detection result (plan key event + alias). */
const RESULT_EVENT_NAMES = ["task_complete", "face_shape_result"] as const

/** Props a recorded result may use; the first present key wins, one row per event. */
const SHAPE_PROP_KEYS = ["face_shape", "shape", "top_shape", "result"] as const

/** The six shapes the local classifier reports (README). */
const SHAPES = ["oval", "round", "square", "oblong", "heart", "diamond"] as const
type FaceShape = (typeof SHAPES)[number]

/** Recorded values that map onto one of the six shapes (case-insensitive). */
const SHAPE_ALIASES: Record<string, FaceShape> = {
  oval: "oval",
  ovale: "oval",
  round: "round",
  square: "square",
  oblong: "oblong",
  rectangle: "oblong",
  rectangular: "oblong",
  long: "oblong",
  heart: "heart",
  diamond: "diamond",
}

/** The event recorder prunes rows after 90 days (see /api/_site/events). */
const RETENTION_DAYS = 90

/** json_extract over the candidate props; absent keys evaluate to NULL. */
const SHAPE_EXPR =
  "COALESCE(" +
  SHAPE_PROP_KEYS.map((key) => `json_extract(props, '$.${key}')`).join(", ") +
  ")"

/** The one read: group the counted rows by the shape value the result recorded. */
const AGGREGATE_SQL =
  "SELECT shape, COUNT(*) AS count, MAX(occurred_at) AS last_at FROM (" +
  `SELECT ${SHAPE_EXPR} AS shape, occurred_at FROM shipsite_events ` +
  `WHERE name IN (${RESULT_EVENT_NAMES.map(() => "?").join(", ")})` +
  ") WHERE shape IS NOT NULL GROUP BY shape"

const METHOD_METADATA = {
  source: "shipsite_events rows recorded by this site's own browser events (POST /api/_site/events)",
  events: [...RESULT_EVENT_NAMES],
  prop_keys: [...SHAPE_PROP_KEYS],
  read_only: true,
  retention_days: RETENTION_DAYS,
  percentages:
    "each shape's share of the counted rows, rounded to one decimal so the six values sum to 100",
}

const LIMITATIONS = [
  "Counts recorded detection-completion events, not unique visitors: one visitor re-running the detector is counted again.",
  "The event recorder keeps about the last 90 days of rows, so the sample only covers that window.",
  "A detection is included only when the visitor's browser successfully records the completion event.",
  "Recorded values outside the six shapes are reported separately and never enter the percentages.",
]

type ShapeStat = { shape: FaceShape; count: number; percentage: number }

type StatsPayload = {
  ok: boolean
  error?: string
  shapes: ShapeStat[]
  total: number
  unrecognized: number
  last_event_at: string | null
  generated_at: string
  method: typeof METHOD_METADATA
  limitations: string[]
}

type ShapeAggregate = {
  counts: Record<FaceShape, number>
  total: number
  unrecognized: number
  lastEventAt: string | null
}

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

function zeroCounts(): Record<FaceShape, number> {
  return { oval: 0, round: 0, square: 0, oblong: 0, heart: 0, diamond: 0 }
}

/** Shares of the counted rows; rounding drift lands on the largest shape so the six sum to 100. */
function computePercentages(
  counts: Record<FaceShape, number>,
  total: number,
): Record<FaceShape, number> {
  const percentages = {} as Record<FaceShape, number>
  if (total <= 0) {
    for (const shape of SHAPES) percentages[shape] = 0
    return percentages
  }
  let sum = 0
  let largest: FaceShape = SHAPES[0]
  for (const shape of SHAPES) {
    percentages[shape] = Math.round((counts[shape] / total) * 1000) / 10
    sum += percentages[shape]
    if (counts[shape] > counts[largest]) largest = shape
  }
  const drift = Math.round((100 - sum) * 10) / 10
  if (drift !== 0) {
    percentages[largest] = Math.round((percentages[largest] + drift) * 10) / 10
  }
  return percentages
}

/** The one read: rows grouped by the shape value the visitor's result recorded. */
async function readShapeAggregate(db: D1DatabaseLike): Promise<ShapeAggregate> {
  const result = await db
    .prepare(AGGREGATE_SQL)
    .bind(...RESULT_EVENT_NAMES)
    .all<{ shape: unknown; count: unknown; last_at: unknown }>()

  const rows = Array.isArray(result.results) ? result.results : []
  const aggregate: ShapeAggregate = {
    counts: zeroCounts(),
    total: 0,
    unrecognized: 0,
    lastEventAt: null,
  }

  for (const row of rows) {
    const count =
      typeof row.count === "number" && Number.isFinite(row.count) && row.count > 0
        ? row.count
        : 0
    if (count === 0) continue
    if (typeof row.shape !== "string") {
      aggregate.unrecognized += count
      continue
    }
    const shape = SHAPE_ALIASES[row.shape.trim().toLowerCase()]
    if (!shape) {
      aggregate.unrecognized += count
      continue
    }
    aggregate.counts[shape] += count
    aggregate.total += count
    const lastAt = typeof row.last_at === "string" ? row.last_at : null
    if (lastAt && (!aggregate.lastEventAt || lastAt > aggregate.lastEventAt)) {
      aggregate.lastEventAt = lastAt
    }
  }

  return aggregate
}

/** One read; any failure answers the safe empty payload, never an error page. */
async function readPayloadSafely(env: Env | undefined): Promise<StatsPayload> {
  const db = resolveDatabase(env)
  let aggregate: ShapeAggregate | null = null
  if (db) {
    try {
      aggregate = await readShapeAggregate(db)
    } catch {
      aggregate = null
    }
  }

  const counts = aggregate ? aggregate.counts : zeroCounts()
  const total = aggregate ? aggregate.total : 0
  const percentages = computePercentages(counts, total)
  const payload: StatsPayload = {
    ok: aggregate !== null,
    shapes: SHAPES.map((shape) => ({
      shape,
      count: counts[shape],
      percentage: percentages[shape],
    })),
    total,
    unrecognized: aggregate ? aggregate.unrecognized : 0,
    last_event_at: aggregate ? aggregate.lastEventAt : null,
    generated_at: new Date().toISOString(),
    method: METHOD_METADATA,
    limitations: LIMITATIONS,
  }
  if (!aggregate) payload.error = "stats_unavailable"
  return payload
}

function statsResponse(payload: StatsPayload, withBody: boolean): Response {
  return new Response(withBody ? JSON.stringify(payload) : null, {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      // A short window keeps repeat visits cheap; generated_at in the body
      // states the exact freshness, so nothing depends on the cache header.
      "cache-control": "public, max-age=60",
    },
  })
}

/** GET exposes the aggregate; an empty or broken store is a safe shape, not a 500. */
export const onRequestGet = async (context: EventContext): Promise<Response> => {
  return statsResponse(await readPayloadSafely(context.env), true)
}

/** HEAD answers the same lookup, without a body. */
export const onRequestHead = async (context: EventContext): Promise<Response> => {
  return statsResponse(await readPayloadSafely(context.env), false)
}

export const onRequest = async (context: EventContext): Promise<Response> => {
  const method = (context.request.method || "GET").toUpperCase()
  // The route is read-only: every verb but GET/HEAD is refused without
  // touching the data, so it never falls through to a default 404 shape.
  if (method !== "GET" && method !== "HEAD") {
    return new Response(JSON.stringify({ ok: false, error: "method_not_allowed" }), {
      status: 405,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
      },
    })
  }
  return statsResponse(await readPayloadSafely(context.env), method === "GET")
}
