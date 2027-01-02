import { BLOG_POSTS } from "@/lib/blog-posts"

// Static export: the file is prerendered at build time.
export const dynamic = "force-static"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.yourface.online"

const URLS = [
  { url: "/", priority: "1.0", changefreq: "weekly" },
  { url: "/about", priority: "0.7", changefreq: "monthly" },
  { url: "/blog", priority: "0.6", changefreq: "weekly" },
  { url: "/faq", priority: "0.5", changefreq: "monthly" },
  { url: "/face-shape-detector-online", priority: "0.9", changefreq: "weekly" },
  { url: "/face-shape-detector-for-men", priority: "0.9", changefreq: "weekly" },
  { url: "/face-shape-detector-for-women", priority: "0.9", changefreq: "weekly" },
  { url: "/face-shape-detector-from-photo", priority: "0.9", changefreq: "weekly" },
  { url: "/face-shape-guide", priority: "0.8", changefreq: "weekly" },
  { url: "/mens-hairstyles-by-face-shape", priority: "0.8", changefreq: "weekly" },
  { url: "/beard-styles-by-face-shape", priority: "0.8", changefreq: "weekly" },
  { url: "/guides/face-shape-quiz", priority: "0.8", changefreq: "weekly" },
  { url: "/what-is-my-face-shape", priority: "0.8", changefreq: "weekly" },
  ...BLOG_POSTS.map((post) => ({
    url: `/blog/${post.slug}`,
    priority: "0.5",
    changefreq: "monthly",
  })),
]

export function GET() {
  const lastmod = new Date().toISOString()

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${URLS.map(
  ({ url, priority, changefreq }) => `  <url>
    <loc>${SITE_URL}${url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
).join("\n")}
</urlset>`

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
