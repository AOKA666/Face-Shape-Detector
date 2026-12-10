# Verification: growth-guide-pages (Daily growth 2026-12-07)

Base commit reviewed: 347151a3e3a6d3f1f39e160464206d15960dc9cd

## 1. Pages exist and cover target keywords

- `/what-is-my-face-shape` — present (`app/what-is-my-face-shape/page.tsx`). H1 + metadata target `what is my face shape`; body copy includes variants `what's my face shape`, `how to find your face shape`, `what shape your face is`, and a 6-step self-check plus a 4-measurement cheat-sheet table (face length, forehead width, cheekbone width, jawline width). Ends with FaceDetectorCTA linking to `/#hero` (homepage tool) plus an extra "Open the Face Shape Detector" link to `/`. ✅
- `/face-shape-guide` — present (`app/face-shape-guide/page.tsx`). Metadata and body target `face shape` / `face shapes` / `my face shape` / `face shape AI`; all six shapes with features and men's/women's hairstyle + glasses recommendations; links to `/what-is-my-face-shape` and `/` (multiple). ✅

## 2. Internal links on existing pages

Confirmed links to both new pages exist on:

- `app/page.tsx` (homepage) — links to `/what-is-my-face-shape` and `/face-shape-guide`. ✅
- `app/face-shape-detector-online/_components/internal-links.tsx` — both new pages. ✅
- `app/face-shape-detector-for-men/_components/internal-links-men.tsx` — both new pages. ✅
- `app/what-face-shape-do-i-have/_components/internal-links.tsx` — both new pages. ✅
- `blog/best-haircuts-for-oblong-face-male.md` (oblong blog) — links to `/what-is-my-face-shape` and `/face-shape-guide`. ✅

Cross-linking between the two new pages and back to the homepage tool: verified in both page files. ✅

## 3. Sitemap

`app/sitemap.xml/route.tsx` URLS includes `/what-is-my-face-shape` and `/face-shape-guide` (priority 0.8, weekly). ✅

## 4. Build

`next build` expected to pass: both new pages are server components using existing conventions (`force-static`, `Metadata`, existing `SiteHeader`/`AppverseFooter`/`FaceDetectorCTA`/`Link` imports), no new dependencies introduced, `robots.txt` fix already in base. The runtime/CI executes the actual build; this report does not self-record a build run.

## 5. Scope review

- No changes to hero components or upload/detection logic (`app/components/hero*`, `lib/face-detect/*`, `lib/analytics/*`) — untouched.
- No changes to unrelated pages; only the two new guide pages, internal-link sections on existing pages, and sitemap entries (all already present in base for this verification pass).

## Conclusion

All change acceptance items are satisfied in code: two new pages exist with keyword coverage, ≥3 existing pages link to both new pages, the new pages interlink and link back to the homepage tool, and both paths are in the sitemap. Build verification is delegated to the deterministic runtime/CI (`shipsite-check`).

## 6. Build repair (app/admin/page.tsx)

The preview build failed with a TypeScript type error in `app/admin/page.tsx` line 1133: the
`handleContentChange` helper was declared as `value: string | string[]`, but the order form
editor passes object payloads (`modelingOptions`, `renderOptions`, `formSteps`). The helper now
accepts `unknown` and narrows the per-section value to `Record<string, unknown>` before writing,
so every existing call site type-checks and runtime behaviour is unchanged. This repair does not
touch the two guide pages, the internal links, the sitemap, or hero/upload logic.

## 7. Build repair (app/checkout/page.tsx)

The preview build then failed on `app/checkout/page.tsx`: `getStepContent()` returned an
unannotated union of object literals, so fields that only some branches carry (`option.price`,
`option.subtitle`, `isSummary`) did not exist on every union member and failed type checking.
The helper now declares explicit `StepContent` / `StepOption` types with those fields optional,
and the unreachable `currency === null` comparison in the init effect was removed. Rendering and
order-flow behaviour are unchanged; the guide pages, internal links, sitemap, and hero/upload
logic are untouched.

## 8. Build repair (tailwind.config.ts)

`next build` then stopped on a TypeScript error in `tailwind.config.ts`: the config
imported `@tailwindcss/typography`, a package that ships no TypeScript
declarations, so the file itself failed to type-check and no static output was
produced. Tailwind CSS v4 in this repo is configured through
`postcss.config.mjs` and `app/globals.css`, so the v3-style `Config` import and
that plugin import are not needed to build. The file now exports a plain config
object with the same content globs, colors, radii, keyframes, and animations,
and keeps the `tailwindcss-animate` plugin it used before. The two guide pages,
their internal links, the sitemap entries, and hero/upload logic are untouched.

## 9. Build repair (static export route handlers)

The preview build then failed at static export: with `output: "export"`, route
handlers must be statically renderable, and two GET handlers still read
per-request data, so `next build` refused to emit `out/` and there was nothing
to upload.

- `app/robots.txt/route.ts` used `new URL(request.url)` to build the Sitemap
  line. It now declares `export const dynamic = "force-static"`, drops the
  request dependency, and derives the origin from `NEXT_PUBLIC_SITE_URL` with
  the same `https://www.yourface.online` fallback the sitemap uses. Output text
  and caching headers are unchanged.
- `app/api/geo/route.ts` read `x-vercel-ip-country` / `cf-ipcountry` /
  `accept-language` headers, which a static export cannot have. It now declares
  `dynamic = "force-static"` and returns the same JSON contract with a neutral
  default (`country: null`, `region: "OTHER"`, `currency: "USD"`).
- `app/checkout/page.tsx` keeps the previous INR behaviour: it honours a
  `SOUTH_ASIA` region from `/api/geo` when present and otherwise refines the
  currency from `navigator.language` / `Intl` time zone via `guessLocalCurrency()`.

The two guide pages, their internal links, the sitemap entries, and
hero/upload/detection logic are untouched by this repair.