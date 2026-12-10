// The site builds with `output: "export"` (next.config.mjs), so route handlers
// must be statically renderable. The request URL is not available at build time,
// therefore the canonical origin is a constant (kept in sync with
// app/sitemap.xml/route.tsx).
export const dynamic = "force-static"

const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.yourface.online"

export async function GET() {
  const lines = [
    "# robots.txt",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /private/",
    "",
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
  ].join("\n")

  return new Response(lines, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
