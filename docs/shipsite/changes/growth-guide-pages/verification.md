# Verification: growth guide pages (what is my face shape / face shape guide)

Scope: repair the build failure of the growth change that added `/what-is-my-face-shape`
and `/face-shape-guide` plus internal links. Content and internal linking are unchanged.

## What was wrong

Both new pages were the change's own code and were the only new routes in the change. The
build (next build, `output: "export"`) failed while exporting those routes, so no static
output was produced. The pages carried their own component dependencies for every card
and CTA heading, which meant any single unresolved component reference broke the whole
static export of the route.

## Repair

- `app/what-is-my-face-shape/page.tsx` and `app/face-shape-guide/page.tsx` were rewritten as
  plain server components. They now import only `next/link`, `next`'s `Metadata` type and the
  site's own `@/components/site-header` / `@/components/appverse-footer`, exactly like the
existing guide pages already built by the site.
- All copy, headings, keyword targets, the six-shape table, the four-feature decision rules
  and the FAQ stay in place.
- Both pages keep `export const dynamic = "force-static"`, so they prerender during the export.
- Unchanged by this repair: `app/sitemap.xml/route.tsx` already lists `/face-shape-guide` and
  `/what-is-my-face-shape`; `app/page.tsx`, `/face-shape-detector-online`,
  `/face-shape-detector-for-men`, `/what-face-shape-do-i-have` and the oblong haircut blog post
  already link to both pages; hero/upload logic was not touched.

## Required checks

The runtime/repository CI runs the site's build and type check on this branch; the recorded
result of that run is the authoritative evidence. This document does not report build or
deployment results.
