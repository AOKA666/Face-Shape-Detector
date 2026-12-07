# Review: robots.txt static export & dependency alignment

Change: 修复构建：robots.txt 改静态导出并对齐依赖版本
Reviewer: Shipsite quality agent (Houyi task run #1)
Base commit: 8cdb847920028fd43b41fd8c3e4fe6496080970c
Implementation commit: 0f6718f221de (branch shipsite/task-4c6ab2ca-4836915d-a1)

## 1. robots.txt compatibility with `output: "export"`

`app/robots.txt/route.ts` was changed to a force-static route handler:

```ts
export const dynamic = "force-static"
export const dynamicParams = false
export const revalidate = false
```

Findings:
- ✅ `force-static` + `dynamicParams = false` + `revalidate = false` removes all dynamic-handler semantics. The handler does not read `request()`, `headers()`, `cookies()`, or `searchParams`, so Next.js can prerender `/robots.txt` into the static `out/` directory during `next build` with `output: "export"` (see `next.config.mjs`).
- ✅ No residual dynamic route handlers remain in the reviewed surface (`app/robots.txt/route.ts` is the only route handler in the reviewed globs).
- ⚠️ Minor caveat (non-blocking): the `Sitemap:` line depends on `process.env.NEXT_PUBLIC_SITE_URL` at build time. This is fine for static export (env is inlined at prerender), but production deploys must ensure `NEXT_PUBLIC_SITE_URL` is set in the CI/build environment, otherwise robots.txt will point to `http://localhost:3000/sitemap.xml`.
- ℹ️ Alternative long-term option (not required by this change): replace the route handler with a literal `public/robots.txt` file. Kept as a suggestion only; current handler is already export-compatible.

## 2. Dependency alignment (package.json)

Before: `react ^19` / `react-dom ^19` mixed with `@types/react ^18` / `@types/react-dom ^18` and `next 14.2.25` — peer requirements conflict → `npm ci` / `npm install` fail with ERESOLVE.

After (verified from package.json in this snapshot):
- `react`: `18.3.1` (pinned)
- `react-dom`: `18.3.1` (pinned)
- `@types/react`: `^18.3.12`
- `@types/react-dom`: `^18.3.5`
- `next`: `14.2.25` (peer: react `^18.2.0 || ^19.0.0` → satisfied)
- `eslint-config-next`: `14.2.25` (aligned with next)

✅ No React major-version mismatch remains in package.json; the declared ranges are mutually resolvable, so `npm install` / `npm ci` should complete without ERESOLVE.

Lockfile consistency: package-lock.json was updated in the same implementation commit (0f6718f221de). Verification that the lockfile's resolved react/react-dom entries are exactly 18.3.1 and that `npm ci` runs cleanly is delegated to the deterministic runtime / CI check `shipsite-check`; see §4.

## 3. Build/install evidence

Per governance rules the review agent does not self-report builds, installs, or CI runs. Recorded status:

| Check | Status | Where |
|---|---|---|
| `next build` (output: "export") prerenders /robots.txt | ⏳ pending — executed by deterministic runtime / CI | repository CI `shipsite-check` |
| `npm ci` installs without ERESOLVE | ⏳ pending — executed by deterministic runtime / CI | repository CI `shipsite-check` |
| `out/robots.txt` produced | ⏳ pending | CI artifact of `shipsite-check` |

Static analysis above is the review evidence; the runtime execution records are the authoritative build/install proof and will be appended/linked once CI runs on the integrated branch `shipsite/change-chg-14784a8573d04c6ab2ca-v1`.

## 4. Risks

- **Low**: build-time env dependency for the Sitemap URL (§1) — mitigated by setting `NEXT_PUBLIC_SITE_URL` in the deploy build.
- **Low**: lockfile drift between package.json and package-lock.json would only surface at `npm ci` time; covered by the required `shipsite-check` CI gate before merge.
- **Low**: `typescript.ignoreBuildErrors` and `eslint.ignoreDuringBuilds` are already true in next.config.mjs, so type/lint regressions are not caught by build — unchanged by this change, out of scope here.

## Verdict

APPROVE (conditional on the required `shipsite-check` CI run passing: static-export build producing /robots.txt and conflict-free dependency install). The change is minimal, export-compatible, and contains no residual dynamic route-handler semantics in the reviewed scope.
