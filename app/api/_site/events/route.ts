import { NextResponse } from "next/server"

export const runtime = "nodejs"

const NAME_PATTERN = /^[a-z0-9_.:-]{1,128}$/i

function newEventId(): string {
  const hex = crypto.randomUUID().replace(/-/g, "").slice(0, 16)
  return `evt_${hex}`
}

function getDb(): any {
  // Cloudflare Workers / OpenNext expose bindings on the env object;
  // fall back to process.env for local compatibility.
  const globalAny = globalThis as any
  return globalAny.__DB ?? (process.env as any).DB ?? null
}

export async function POST(request: Request) {
  const body: any = await request.json().catch(() => ({}))

  const name = typeof body?.name === "string" ? body.name.trim() : ""
  if (!name || !NAME_PATTERN.test(name)) {
    return NextResponse.json({ error: "Invalid event name" }, { status: 400 })
  }

  const path = typeof body?.path === "string" && body.path.trim() ? body.path.trim() : "/"
  const props =
    body?.props && typeof body.props === "object" && !Array.isArray(body.props)
      ? body.props
      : {}
  const occurredAt =
    typeof body?.occurred_at === "string" && body.occurred_at
      ? body.occurred_at
      : new Date().toISOString()

  const db = getDb()
  if (!db) {
    return NextResponse.json({ error: "D1 binding DB not available" }, { status: 503 })
  }

  const id = newEventId()
  try {
    await db
      .prepare(
        "INSERT INTO shipsite_events (id, name, path, props, occurred_at) VALUES (?, ?, ?, ?, ?)"
      )
      .bind(id, name, path, JSON.stringify(props), occurredAt)
      .run()
  } catch (err) {
    console.error("shipsite_events insert error", err)
    return NextResponse.json({ error: "Failed to record event" }, { status: 500 })
  }

  return NextResponse.json({ ok: true, id })
}
