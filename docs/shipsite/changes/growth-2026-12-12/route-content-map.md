# Growth 2026-12-12: route and content map

Base: `f0d402305b49c478a70f3f004a9505e1557863cc`.

## Evidence boundaries

This inventory enumerates every App Router page/handler in the supplied matched repository index. Not every indexed file had its body supplied: in particular `app/blog/[slug]/page.tsx`, `app/what-is-my-face-shape/page.tsx`, the previous what-is-my-face-shape specification/verification, and the glasses Markdown body were not loaded. This is a source review, not a crawl, build, browser check, or assertion that every indexed page is publicly indexable. The missing bodies prevent a line-by-line audit of the already-live self-test and the blog renderer; they must be checked by the dependent content task/runtime, not invented here.

## All indexed page routes

| Route | Source / coverage |
| --- | --- |
| `/` | `app/page.tsx`; existing detector entry `/#hero` is evidenced by `components/hero.tsx` (`id="hero"`, file input, local analysis and result panel). |
| `/3d-product-rendering` | `app/3d-product-rendering/page.tsx`; unrelated product-rendering route. |
| `/about` | `app/about/page.tsx`. |
| `/admin` | `app/admin/page.tsx`; dashboard, outside growth scope. |
| `/admin/login` | `app/admin/login/page.tsx`; outside growth scope. |
| `/beard-styles-by-face-shape` | `app/beard-styles-by-face-shape/page.tsx`; styling hub. |
| `/blog` | `app/blog/page.tsx`; blog index. |
| `/blog/[slug]` | `app/blog/[slug]/page.tsx`; registered content inventory below. |
| `/checkout` | `app/checkout/page.tsx`; unchanged. |
| `/face-shape-detector-for-men` | `app/face-shape-detector-for-men/page.tsx`; male styling intent. |
| `/face-shape-detector-for-women` | `app/face-shape-detector-for-women/page.tsx`; female styling intent. |
| `/face-shape-detector-from-photo` | Photo preparation, privacy, photo types and FAQ already render here; exact match for free photo analysis. Enhanced in this task. |
| `/face-shape-detector-online` | Browser/no-install benefits, app comparison and use cases; existing sibling, not an absent intent. |
| `/face-shape-guide` | `app/face-shape-guide/page.tsx`; general shape/style guide. |
| `/faq` | `app/faq/page.tsx`. |
| `/guides/face-shape-quiz` | `app/guides/face-shape-quiz/page.tsx`; quiz intent. |
| `/mens-hairstyles-by-face-shape` | `app/mens-hairstyles-by-face-shape/page.tsx`; haircut hub. |
| `/what-face-shape-do-i-have` | Compatibility route only: `permanentRedirect("/what-is-my-face-shape")`. Old `_components` are not rendered by this redirect page. |
| `/what-is-my-face-shape` | `app/what-is-my-face-shape/page.tsx`; existing canonical self-test per task history; preserve, do not add a second self-test. |

`layout.tsx`, loading files, and `_components` do not add routes. No other dynamic page pattern appears in the supplied app index.

### Route handlers

- `/api/geo`: force-static GET; default country/currency acknowledgement, unchanged.
- `/api/leads`: force-static GET; acknowledgement with `persisted: false`, unchanged.
- `/robots.txt`: force-static text handler; sitemap reference uses `NEXT_PUBLIC_SITE_URL` or localhost fallback, unchanged.
- `/sitemap.xml`: force-static XML handler; static URL list plus `BLOG_POSTS.map`, site URL environment override or `https://www.yourface.online`, build-time timestamp.

## Dynamic blog content inventory

`lib/blog-posts.ts` reads these 23 explicitly registered Markdown files with Node fs at build time. The loader requires front matter `slug`, `title`, `description`, and `date`; `description` also becomes `excerpt`, and `content` is the body after front matter. `RELATED_POSTS` supplies relationships. URL slugs are read from front matter, not mechanically derived from filenames. The list below records registered filename stems / expected URL suffixes; stems whose front matter was supplied match. Runtime should verify the remaining front matter and generated params against this list.

All URLs have prefix `/blog/`:

1. `how-to-tell-your-face-shape-from-a-selfie`
2. `what-face-shape-do-i-have-a-simple-step-by-step-guide`
3. `face-shape-types-explained`
4. `how-to-measure-your-face-shape`
5. `oval-vs-round-face`
6. `heart-vs-diamond-face-shape`
7. `best-glasses-for-your-face-shape`
8. `best-sunglasses-for-your-face-shape`
9. `best-hats-for-your-face-shape`
10. `best-hairstyles-for-round-face-shape`
11. `best-hairstyles-for-square-face-shape`
12. `best-hairstyles-for-oval-face-shape`
13. `best-hairstyles-for-heart-face-shape`
14. `best-hairstyles-for-diamond-face-shape`
15. `best-hairstyles-for-oblong-face-shape`
16. `best-haircuts-for-oval-face-male`
17. `worst-haircuts-for-oval-faces-male`
18. `best-haircuts-for-oblong-face-male`
19. `worst-haircuts-for-long-face-men`
20. `best-beard-styles-for-oval-face-male`
21. `oval-vs-oblong-face-male`
22. `best-beard-styles-for-your-face-shape`
23. `how-accurate-are-ai-face-shape-detectors`

`blog/README-CODEX.md` is an old import brief, not registered content and not the current inventory authority. The glasses article's actual registered data source is `blog/best-glasses-for-your-face-shape.md` through `loadBlogPost` in `lib/blog-posts.ts`, rather than a new landing page or hardcoded replacement dataset. Its consumer route is `app/blog/[slug]/page.tsx`; its exact rendering/metadata branches were not supplied here and remain a required check for the glasses task.

## Canonical self-test and old inbound-link sources

The owner explicitly says the canonical Q&A already contains self-test sections. Their precise headings, existing comparisons, repetition, and any actual missing answers cannot be verified without that page body; do not infer a missing self-test from the unused legacy components. The dependent Q&A task must inventory the live sections first, preserve them, and limit changes to verified answer/comparison/CTA gaps and keyword repetition.

At least three concrete old-page link opportunities are available:

- `/face-shape-detector-online`: its rendered `InternalLinks` already links directly to `/what-is-my-face-shape` for manual measurements; retain and refine rather than duplicate.
- `/face-shape-detector-from-photo`: its related-guides component previously linked to the step-by-step blog guide; this task adds a distinct direct link to the canonical self-check and a contextual result-interpretation link.
- `/face-shape-detector-for-women`: its `InternalLinksWomen` has an uncertainty/checklist card linking to the blog walkthrough; a direct canonical self-test link fits that context.
- `/blog/face-shape-types-explained`: visible Markdown links through the old redirect when comparing mixed types; a direct canonical self-test link is a natural replacement for the Q&A task.
- `/blog/heart-vs-diamond-face-shape`: visible manual-confirmation step links through the legacy route; another usable direct-link source.

Only the photo page source is changed here. This is not a claim that three inbound-link edits have been completed by this task.

## Permanent redirects and sitemap generation

- `app/what-face-shape-do-i-have/page.tsx` uses Next's permanent redirect to the canonical self-test.
- `vercel.json` declares the same source/destination with `permanent: true`.
- `wrangler.toml` says static-export builds generate Cloudflare Pages `_redirects`. The supplied `scripts/generate-icons.mjs` only creates icons; the supplied npm build script runs that script followed by `next build`. No `_redirects` writer is present in these supplied script bodies. Therefore the exact additional redirect-generation mechanism is not verifiable here. Preserve all declarations and have runtime verify the exported/deployed permanent response; do not silently replace it.
- Existing sitemap includes both photo and online routes, canonical Q&A, the legacy redirect URL, and all loaded `BLOG_POSTS`. It omits some unrelated indexed routes. No new route is added, so no sitemap addition is necessary; unrelated sitemap cleanup is deliberately excluded.

## De-duplication decision and implementation

Do **not** create `/free-online-face-reader`. The existing photo route's title, free WebApplication offer, photo requirements, supported selfies/portraits, privacy section, and top `/#hero` CTA already match photo-based free online analysis. The sibling online route already covers browser convenience. The independent demand threshold for a third landing page is not met, even without assuming anything about unavailable page bodies.

Implemented on `/face-shape-detector-from-photo`, with its existing self-canonical unchanged:

- Clear free-photo-analysis heading/summary and direct existing local-tool CTA at the top.
- Six shape descriptions; explanation of relative scores and measurements, mixed results, retaking photos, and manual cross-checking.
- Explicit limits and exclusion of fortune telling, personality, and health inference.
- Photo guidance adds even light, camera distance, neutral expression, and no filters.
- Privacy distinguishes local image processing from external runtime/model downloads. Evidence: `detect.ts`, shared detector component, engine README and `next.config.mjs` document MediaPipe assets from jsDelivr/Google Storage with local fallback. No claim that the entire website is network-free or that unrelated analytics cease.
- Visible FAQ and FAQ JSON-LD share one content array; removed unsupported group-photo behavior, automatic resizing, and guaranteed-accuracy wording from this page.
- Existing online page CTA now describes the enhanced photo workflow; photo page links to the canonical self-test and original glasses article.

No tool, analytics, package, checkout, API, pricing or redirect code is changed. Responsive content uses fluid containers and a one-column/two-column grid without fixed content heights. Build, link, mobile/desktop, redirect and deployment verification remain for the governed runtime; none were run in this no-tools call.
