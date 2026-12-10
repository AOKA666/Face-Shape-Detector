import { NextResponse } from "next/server"

// The site is a static export (`output: "export"` in next.config.mjs), so this
// route handler is rendered once at build time and cannot read per-request
// headers. It keeps the same JSON contract for existing clients (including
// app/checkout/page.tsx); the client refines the currency from
// navigator.language / Intl time zone because a static export has no
// request-scoped geo headers.
export const dynamic = "force-static"

export async function GET() {
  return NextResponse.json({
    country: null,
    region: "OTHER",
    currency: "USD",
  })
}
