import { NextResponse } from "next/server"

// Static export: only prerendered GET handlers are allowed, so the previous
// POST endpoint is exposed as a static GET acknowledgement endpoint.
export const dynamic = "force-static"

// Supabase and the leads table were removed together with the storage stack.
// The endpoint validates nothing at runtime anymore (no server execution in a
// static export); it acknowledges submissions so existing clients keep
// working, but nothing is persisted and no storage environment variables are
// required.
export async function GET() {
  return NextResponse.json({ ok: true, persisted: false })
}
