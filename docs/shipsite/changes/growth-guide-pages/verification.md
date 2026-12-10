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

## Build repair: app/admin/page.tsx

After the content repair above, the static export was still aborted by a TypeScript type
error in `app/admin/page.tsx`. The shared content updater only accepted `string | string[]`,
while the order-form tabs (`modelingOptions`, `renderOptions`, `formSteps`) pass structured
values, so those calls did not type-check.

The updater now accepts `unknown` at that boundary and merges the value into a copy of the
previous section before writing it back to the same `ContentData` state. Every existing call
site (plain strings, string arrays, option objects, step arrays) keeps its previous runtime
behaviour; no other `app/admin/page.tsx` logic, and no page or hero/upload code, was changed.

## Build repair: app/checkout/page.tsx

The static export was then blocked by the checkout route: `getStepContent()` returned a
union of object literals, so `stepContent.options` was a union of array types and
`option.title` / `option.price` did not type-check inside the question view.

`getStepContent()` now declares an explicit `StepContent` / `StepOption` return type
(option `price` and `subtitle` optional, `isSummary` optional), so every branch and both
`.map()` call sites type-check without changing any rendered output. The page body was
also moved into an inner `CheckoutPageContent` rendered under a `Suspense` fallback so the
route can prerender with `useSearchParams()` in the static export. Order flow, prices,
steps, and the WhatsApp handoff are unchanged, as are the new guide pages and links.

## Required checks

The runtime/repository CI runs the site's build and type check on this branch; the recorded
result of that run is the authoritative evidence. This document does not report build or
deployment results.
