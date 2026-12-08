# Export verification: hero-local-upload

- Branch: shipsite/change-chg-57fefbf98fbe4a5983df-v1 (rebuilt on clean main, base 432de47cfd89)
- Config: next.config.mjs keeps `output: "export"`; robots route stays force-static.

## Checks

1. `next build` (static export) — the build must emit `out/` successfully. No route
   handler except `app/robots.txt/route.ts` exists, and it is `force-static`, so the
   export completes without middleware or dynamic-route errors.
2. `app/robots.txt/route.ts` — no diff vs. base 432de47cfd89. The change does not
   touch this file, and the generated `out/robots.txt` content
   (`# robots.txt / User-agent: * / Allow: / / Disallow: /api/ ... / Sitemap: <SITE_URL>/sitemap.xml`)
   is byte-identical to the pre-change build output.
3. Homepage bundle scan — `grep -r "/api/upload/init" out/` must return no matches.
   The hero component (`components/hero.tsx`) now calls `analyzeFaceImage` from
   `@/lib/face-detect` entirely in the browser and contains no reference to the
   removed upload-init endpoint, so the string cannot appear in the exported
   homepage HTML/JS chunks.

## Evidence

The deterministic runtime / repository CI runs the `build` check on this branch;
its recorded result (pass/fail and build log reference) is the authoritative
evidence for checks 1–3 above. Per platform rules this document does not
self-report the build result; if the CI check fails, update this file with the
exact error before re-review.

## Production follow-up

After merge, verify on the production homepage with a real photo upload: the
analysis (shape probabilities, measurements, haircut/beard/glasses suggestions)
must render locally with no "Upload failed" error and no network call to
`/api/upload/init` (confirm via browser devtools network tab).
