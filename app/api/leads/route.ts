import { NextResponse } from "next/server"

export const runtime = "nodejs"

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}))
  const email: string | undefined = body?.email
  const site: string = body?.site || "faceshapedetector"

  if (!email || !validateEmail(email.trim().toLowerCase())) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 })
  }

  // Supabase and the leads table were removed together with the storage stack.
  // The endpoint still validates and acknowledges submissions so existing
  // clients keep working, but nothing is persisted and no storage environment
  // variables are required.
  return NextResponse.json({ ok: true, persisted: false, site })
}
