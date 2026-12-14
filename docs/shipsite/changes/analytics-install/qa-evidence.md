# QA evidence — analytics install

Task: `task_dfc3d94a482c483ca947` — Run QA checks: events route + analyticsTags usage
Change: analytics install (production measurement: Plausible, Cloudflare, site_events)
Base: `e1ffefb663b6`

Scope is exactly the two required checks. No repository code changed in this
task; this file is the only artifact. `run_qa_checks` is a required check that
the runtime executes and records (never self-reported); the lines below are
its data-line definitions with the expected results and the repository facts
each one is judged against at this base.

## Check A — `POST /api/_site/events` (build/preview context)

Repository facts the data lines are judged against:

- The route is a Cloudflare Pages Function, `functions/api/_site/events.ts`.
  The Next.js app is a static export (`output: "export"` in
  `next.config.mjs`), so a POST handler cannot live under `app/api/`; Pages
  serves the Function on preview and production alike, so the route never
  answers 404 (contract:
  `docs/shipsite/changes/analytics-install/events-contract.md`).
- `wrangler.toml` binds D1 as `DB` (database
  `face-shape-detector-events`, `migrations_dir = "./migrations"`), and the
  binding applies to both preview and production deployments.
- `lib/site-events.ts` is the single helper: `trackEvent(name, props)` /
  `trackPageView(props)` POST `{name, path, props, sid}` to
  `/api/_site/events` (sendBeacon, keepalive-fetch fallback) and mirror
  Clarity; nothing here runs on import or on page load.

```
data: events_route.exists         POST /api/_site/events answers on preview and production; never 404 (Pages Function functions/api/_site/events.ts)
data: events_route.accept         {"name":"page_view","path":"/","props":{"entrance":true},"sid":""} -> 200 {"ok":true,"id":"evt_" + 16 hex}; row kept in D1 shipsite_events (binding DB)
data: events_route.empty_sid      aggregate-mode event with sid "" accepted; sid stored empty
data: events_route.refuse_payment {"name":"checkout_completed"} -> 400, nothing stored (checkout_started, purchase, refund likewise; Worker-only, evs_ ids)
data: events_route.refuse_name    {"name":"Bad-Name"} -> 400 (name must match ^[a-z][a-z0-9_]{1,39}$)
data: events_route.rate_limit     past 30 events per visitor per minute (x-shipsite-qa-visit header when present) -> 429
data: events_route.schema         migrations/0001_shipsite_events.sql (+0002 rate limits, 0003 settings) applied to preview and production; id TEXT PRIMARY KEY, name, path, props, occurred_at, sid; occurred_at indexed; no automatic deletion trigger installed
```

## Check B — analyticsTags-sourced configuration

Repository facts the data lines are judged against:

- `components/analytics-tags.tsx` is one `"use client"` component that renders
  nothing (`return null`). Inside a `useEffect` gated on
  `process.env.NEXT_PUBLIC_BUILD_ENV === "production"` (preview and dev never
  load tags) it imports `siteConfig` from `@/lib/site-config.json` and reads
  `siteConfig.analyticsTags` for every vendor.
- No id is hardcoded and none is built from the environment: GA4
  (`tags.ga4`), Clarity (`tags.clarity`), GTM (`tags.gtm`), Cloudflare
  (`tags.cloudflare`), Plausible (`tags.plausible.src`,
  `tags.plausible.domain`) all come from the config, and each tag loads only
  when its key exists. A later id change needs no code change.
- The vendor bootstrap is ordinary code in the effect, never script text:
  the gtag/dataLayer bootstrap with `gtag("js", new Date())` and
  `gtag("config", ga4)`; the Clarity queue; the
  `{"gtm.start": Date.now(), event: "gtm.js"}` push; Cloudflare's
  `data-cf-beacon` set via `JSON.stringify({ token })`; Plausible's
  `setAttribute("data-domain", ...)`. Every tag is appended with
  `document.createElement("script")`. The only addresses the file names are
  the four vendor bootstrap URLs (googletagmanager gtag.js/gtm.js,
  clarity.ms/tag, cloudflareinsights beacon); the Plausible src is read from
  the config.
- `app/layout.tsx` mounts `<AnalyticsTags />` once, in the root layout, so it
  covers every page.
- `next.config.mjs` production CSP (`NEXT_PUBLIC_BUILD_ENV=production`)
  allows the vendor hosts in `script-src` and `connect-src`:
  www.googletagmanager.com, *.google-analytics.com (+ analytics.google.com),
  *.clarity.ms, static.cloudflareinsights.com, cloudflareinsights.com and
  plausible.shipsolo.io — the Plausible script host from the config.

```
data: analytics.source      components/analytics-tags.tsx reads siteConfig.analyticsTags (import "@/lib/site-config.json"); no hardcoded id, no env-built id in it
data: analytics.gate        tags load only when NEXT_PUBLIC_BUILD_ENV === "production"; never on a preview build
data: analytics.mount       <AnalyticsTags /> mounted once in app/layout.tsx for all pages
data: analytics.bootstrap   GA4/Clarity/GTM/Cloudflare/Plausible bootstraps are ordinary effect code; scripts appended via document.createElement("script") with data-domain / data-cf-beacon where the vendor needs one
data: analytics.csp         production CSP script-src and connect-src include www.googletagmanager.com, *.google-analytics.com, *.clarity.ms, static.cloudflareinsights.com, cloudflareinsights.com and the config's Plausible host (plausible.shipsolo.io)
data: analytics.values      ids supplied by lib/site-config.json analyticsTags — ga4 G-WTVDWKW9XW, clarity zo7lmplr5o, cloudflare 04df0130c1ff466db1f4adf38b111f47, gtm GTM-PQH3TFZL, plausible https://plausible.shipsolo.io/js/script.js + domain yourface.online; each vendor tag loads only when its key is present
```

## Result

- Check A: expected all passing — the route is served by the Pages Function
  on preview and production, accepts the kit's events (empty sid included),
  refuses browser payment events with 400, rate-limits per visitor, and keeps
  rows in `shipsite_events`.
- Check B: expected all passing — every id, src and domain is read from
  `siteConfig.analyticsTags`; nothing is hardcoded or env-built; tags load on
  the production build only; the CSP carries the vendor hosts.
- The runtime's recorded `run_qa_checks` run is the authoritative pass/fail;
  no build, preview or check was executed by this task itself.
- Change acceptance ("the live home page loads plausible, cloudflare,
  site_events") is verified by Shipsite reading the production page after the
  release (www.yourface.online, production build). Nothing in this QA scope
  blocks that verification.

## Sources

- `components/analytics-tags.tsx`, `app/layout.tsx`, `next.config.mjs`,
  `lib/site-events.ts`, `wrangler.toml` — read at base `e1ffefb663b6`.
- `docs/shipsite/changes/analytics-install/events-contract.md` — the route,
  schema, rate-limit and helper contract of this change.
- `lib/site-config.json` — analyticsTags values per the change's stored ids
  (the file itself was not part of this task's read snapshot;
  `run_qa_checks` reads it from the repository at run time).
