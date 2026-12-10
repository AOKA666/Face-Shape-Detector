// Static export (`next.config.mjs` `output: "export"`) cannot prerender
// route handlers that read `request.url`, so use the production origin at
// build time.
const SITE_ORIGIN = "https://yourface.online"

export async function GET() {
  const origin = SITE_ORIGIN

  const lines = [
    "# robots.txt",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /private/",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
  ].join("\n")

  return new Response(lines, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
