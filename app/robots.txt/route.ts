// Static export: the file is prerendered at build time.
export const dynamic = "force-static"
export const dynamicParams = false
export const revalidate = false

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

export function GET() {
  const lines = [
    "# robots.txt",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /private/",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
  ].join("\n")

  return new Response(lines, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
