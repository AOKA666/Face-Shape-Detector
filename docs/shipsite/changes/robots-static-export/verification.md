# Verification: static `robots.txt` under `output: "export"`

Change: `chg_a014bd6c1c9541e7ad6f` — replace the dynamic `app/robots.txt/route.ts`
handler with a static `public/robots.txt` so that `next build` with
`output: "export"` no longer fails while prerendering `/robots.txt`.

Base commit under review: `23a27c22fdf2dda4203f5e51cc8cd9cdda2d829b`.

Status of this document: the preconditions and pass criteria below were written by
the change agent from the source tree at the base commit. The build itself is
executed and recorded by the governed runtime (`npm run build` plus the
`shipsite-check` check); this file does not report a build result on its own.

## 1. Preconditions confirmed in source

| # | Expectation | Where | Confirmed |
|---|---|---|---|
| 1 | Static export is enabled | `next.config.mjs` sets `output: "export"` | yes |
| 2 | Static robots file exists | `public/robots.txt` | yes |
| 3 | `Allow: /` is present | `public/robots.txt` | yes |
| 4 | `Disallow: /api/`, `/admin/`, `/private/` are present | `public/robots.txt` | yes |
| 5 | Sitemap points at `sitemap.xml` | `public/robots.txt` has `Sitemap: https://www.yourface.online/sitemap.xml` | yes |
| 6 | No dynamic robots route remains | `app/robots.txt/route.ts` is absent from the tree, so there is no route handler to prerender | yes |

Expected `public/robots.txt` body at the base commit:

```text
# robots.txt
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/

Sitemap: https://www.yourface.online/sitemap.xml
```

## 2. Checks to execute

Run from a clean checkout of the base commit, after `npm ci` succeeds (the
dependency fix is already on this base).

```bash
# 1. production build with output: "export"
npm run build

# 2. static robots.txt must be emitted verbatim into the export directory
test -f out/robots.txt
cmp public/robots.txt out/robots.txt

# 3. the exported file must still carry the required directives
grep -q '^Allow: /$' out/robots.txt
grep -q '^Sitemap: https://www.yourface.online/sitemap.xml$' out/robots.txt
```

## 3. Pass criteria

1. `npm run build` exits `0`.
2. The build log contains no prerender failure for the robots route, i.e. none of:
   - `Error occurred prerendering page "/robots.txt"`
   - `Export encountered errors on following paths`
   - `robots.txt` listed among failed/static-generation paths
3. `out/robots.txt` exists and is byte-identical to `public/robots.txt`
   (Next.js copies `public/` into the export directory verbatim once no route
   handler claims the same path).
4. `out/robots.txt` contains `Allow: /` and
   `Sitemap: https://www.yourface.online/sitemap.xml`.
5. `shipsite-check` passes on the change branch.

## 4. Recorded results

Filled in from the runtime's recorded build output and check runs; not
self-reported by the agent.

| Check | Observed result |
|---|---|
| `npm run build` exit code | pending runtime record |
| `robots.txt` prerender error in log | pending runtime record |
| `out/robots.txt` present | pending runtime record |
| `out/robots.txt` == `public/robots.txt` | pending runtime record |
| `shipsite-check` | pending runtime record |

## 5. Notes and follow-ups

- Why the failure disappears: a `route.ts` handler is a dynamic Next.js route.
  Under `output: "export"` it must prerender at build time, which is where the
  build failed. A file in `public/` is not a route at all — the exporter simply
  copies it — so no prerender step can fail.
- Serving: the preview/production deploy uploads `out/`, so
  `https://www.yourface.online/robots.txt` is served from the emitted static
  file with the same contents shown above, including the `Sitemap` line.
- Do not re-add an `app/robots.txt/route.ts`; if the robots rules ever need to be
  dynamic, cache/CDN rules must change first, because route handlers are not
  supported by `output: "export"`.
- Once this build is green, the blocked follow-up change
  `chg_8609e5cfb76944a1a62a` (homepage upload switched to local detection) can be
  re-run on top of this base.
