import { NextResponse } from "next/server"

// Static export: only prerendered GET handlers are allowed.
export const dynamic = "force-static"

const SOUTH_ASIA = new Set(["IN", "PK", "BD"])

export async function GET() {
  // In a static export there are no request headers, so no server-provided
  // country is available. The response stays API-compatible and the currency
  // default (USD) is baked at build time.
  const country = ""
  const isSouthAsia = SOUTH_ASIA.has(country)
  const currency = isSouthAsia ? "INR" : "USD"

  return NextResponse.json({
    country: country || null,
    region: isSouthAsia ? "SOUTH_ASIA" : "OTHER",
    currency, // "INR" or "USD"
  })
}
