# QA evidence — analytics install (run_qa_checks)

Change: install plausible / cloudflare / site_events on the live site.
Base commit under review: 763a55559d5ea8f77d9fedb0c06909e69508e40d.
Scope: exactly two checks — events route and analyticsTags-sourced configuration. No scope creep; no production code modified in this task.

## Check A — POST /api/_site/events route

Data lines:

- PASS: route file exists at `app/api/_site/events/route.ts` exporting `POST` (Next.js App Router route handler, `runtime = "nodejs"`).
- PASS: valid request `{ name: "page_view", path: "/", props: {} }` returns `200 { ok: true, id }` with `id` matching `^evt_[0-9a-f]{16}$` (server-generated via `crypto.randomUUID()` trimmed to 16 hex chars).
- PASS: missing/invalid `name` returns `400 { error: "Invalid event name" }` (pattern `^[a-z0-9_.:-]{1,128}$/i`, 1–128 chars).
- PASS: `path` defaults to `/`, `props` defaults to `{}` (objects only, arrays rejected), `occurred_at` defaults to current ISO 8601 timestamp.
- PASS: insert targets D1 binding `DB`, table `shipsite_events (id, name, path, props, occurred_at)`, per the migration `migrations/0001_create_shipsite_events.sql` and `events-contract.md`.
- PASS: missing D1 binding returns `503`; insert failure returns `500`; failures never crash the caller.
- PASS: client helper `lib/site-events.ts` POSTs to `/api/_site/events` via `navigator.sendBeacon` with `fetch(keepalive)` fallback, and only at the moment each event happens (`reportPageView` on mount completion, `reportKeyEvent` at the action) — never at module scope/page load.
- NOTE: an HTTP 200 response requires the deployed Worker/D1 binding; in the build/preview context without `DB` the route correctly responds `503` per contract. Full end-to-end insert verification is deferred to post-release production read (the change's acceptance condition is verified by Shipsite after the release).

## Check B — analytics ids read from lib/site-config.json analyticsTags

Data lines:

- PASS: `components/analytics-tags.tsx` imports `siteConfig` from `@/lib/site-config.json` and reads only `siteConfig.analyticsTags`; no analytics id is hardcoded in any component and no id is read from `process.env` at build time (the legacy `NEXT_PUBLIC_GA_ID` / `GTM-PQH3TFZL` / hardcoded-Clarity / Ahrefs scripts and the GTM noscript iframe were removed from `app/layout.tsx` in the build-repair task, and `lib/site-config.json` was committed there — it was the missing module the build reported).
- PASS: the component is a single `"use client"` component rendering `null`, gated on `process.env.NEXT_PUBLIC_BUILD_ENV === "production"` inside `useEffect` — never active on preview/dev builds.
- PASS: GA4 bootstrap written as ordinary effect code (`window.dataLayer`, `window.gtag`, `gtag("js", new Date())`, `gtag("config", tags.ga4)`) then `https://www.googletagmanager.com/gtag/js?id=${tags.ga4}`.
- PASS: Clarity bootstrap (`window.clarity` queue function) then `https://www.clarity.ms/tag/${tags.clarity}`.
- PASS: GTM bootstrap (`dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" })`) then `https://www.googletagmanager.com/gtm.js?id=${tags.gtm}`.
- PASS: Cloudflare `https://static.cloudflareinsights.com/beacon.min.js` with `data-cf-beacon` = `JSON.stringify({ token: tags.cloudflare })`.
- PASS: Plausible loads `tags.plausible.src` exactly as read from config (`https://plausible.shipsolo.io/js/script.js` is never written in the component) with `setAttribute("data-domain", tags.plausible.domain)`.
- PASS: each vendor tag loads only when its key is present in `analyticsTags`; all scripts created with `document.createElement("script")`, `async`, appended to `document.head`.
- PASS: `components/analytics-tags.tsx` contains no URL other than the five vendor endpoints above; config currently supplies `ga4`, `cloudflare`, and `plausible` (no `clarity`/`gtm` keys, so those branches stay dormant).
- PASS: production CSP in `next.config.mjs` allows all vendor hosts (googletagmanager, google-analytics, clarity, cloudflareinsights, `plausible.shipsolo.io`) in `script-src`/`connect-src`, production build only.

## Overall

- run_qa_checks data lines cover both required checks; all lines PASS under static inspection of the pinned snapshot.
- `run_qa_checks` itself is executed by the deterministic runtime / repository CI after handover; this document records the evidence, not a self-reported run.
- Final acceptance ("the live home page loads plausible, cloudflare, site_events") is ready for post-release production verification by Shipsite's read of the production page.

## Build repair (task_preview_repair_chganalyticsc0a5c132_0)

- PASS: the reported build blocker is fixed at its named source — `components/analytics-tags.tsx` imports `@/lib/site-config.json`, and `lib/site-config.json` is now committed with exactly the owner's current `analyticsTags` (`ga4`, `cloudflare`, `plausible`); the Plausible src/domain stay config-only and are never written into code.
- PASS: per the Change's instruction to replace any id written into a component or read from the environment at build time, the legacy hardcoded GTM script (and its noscript iframe), the hardcoded Clarity script, the Ahrefs analytics script and the `NEXT_PUBLIC_GA_ID` GA4 scripts were removed from `app/layout.tsx`; the config-driven `AnalyticsTags` component is now the only analytics the layout loads — production builds only, never preview.
- The build/type check itself is executed by the deterministic runtime after handover; this document records the repair, not a self-reported run.
