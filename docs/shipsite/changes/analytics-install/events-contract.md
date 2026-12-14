# Events contract — analytics install

The site's confirmed measurement record for this change. Sources: the Events
section of the plan (owner-accounts.md), `lib/site-events.ts`,
`functions/api/_site/events.ts`, `migrations/0001_shipsite_events.sql`,
`wrangler.toml`.

## Route

- `POST /api/_site/events`, implemented as a Cloudflare Pages Function at
  `functions/api/_site/events.ts`. The site is a Next.js static export
  (`output: "export"` in next.config.mjs), so a POST handler cannot live under
  `app/api/`: the build only emits prerendered GET handlers (see
  `app/api/leads/route.ts`), and static asset hosting would answer 404. Pages
  serves the Function on preview and production alike, so the route never
  answers 404.
- Body: exactly one JSON object `{ name, path, props, sid }`.
  - `name`: required, must match `^[a-z][a-z0-9_]{1,39}$`, else `400`.
  - `checkout_started`, `checkout_completed`, `purchase`, `refund`: refused
    with `400` and stored nowhere (run_qa_checks posts `checkout_completed`
    and expects this `400`). Only the Worker's own checkout route and payment
    webhook write these, with `evs_` + 16 lowercase hex ids.
  - `path`: the page path, defaults to `/`.
  - `props`: sanitized to at most 12 short scalar values (key matches the name
    pattern, strings capped at 64 chars). Retry, probe and funnel tags
    (`retry`, `probe`, `moment`, `offer_id`, `variant`, `reason`, `landing`,
    `entrance`, `referrer`, `utm_source`) are kept in props; never anything
    the visitor typed or uploaded.
  - `sid`: stored only when it is 16 lowercase hex characters (the visit id of
    the "session" mode after consent); otherwise empty (aggregate mode).
    Extra fields a sender adds (for example the helper's `id` and
    `occurred_at`) are ignored: id and occurred_at are always the Worker's.
- Responses: `200 {"ok":true,"id":"evt_…"}`; `400` for a refused body; `429`
  when the per-visitor rate limit is met; `500` if the insert fails.
- Rate limit: 30 events per visitor per minute, bucketed in
  `shipsite_event_rate_limits` (migrations/0002), keyed on the
  `x-shipsite-qa-visit` header when present, else a SHA-256 digest of the
  visitor address (no plaintext address is stored).

## D1 binding and schema

- Binding `DB` (`[[d1_databases]]` in wrangler.toml, database
  `face-shape-detector-events`), applied by Pages to preview and production.
- Table `shipsite_events` — migration `migrations/0001_shipsite_events.sql`
  (add-only), under the `migrations_dir` the deployment workflow applies to
  preview and production (0001 schema, 0002 rate limits, 0003 settings):
  - `id TEXT PRIMARY KEY` — `evt_` + 16 lowercase hex characters,
    Worker-generated
  - `name TEXT NOT NULL`
  - `path TEXT NOT NULL`
  - `props TEXT NOT NULL DEFAULT '{}'` — JSON object of short scalars
  - `occurred_at TEXT NOT NULL` — the Worker's ISO time
  - `sid TEXT` — the visit id in session mode after consent, empty otherwise
- Indexes `idx_shipsite_events_occurred_at` and `idx_shipsite_events_name`.
- The 90-day cleanup stays out of setup: no automatic deletion trigger is
  installed; deleting rows older than 90 days requires explicit owner
  consent.

## Helper and call sites

- One shared helper: `lib/site-events.ts` — `trackEvent(name, props)` and
  `trackPageView(props)`. Nothing runs on import or on page load; every call
  site fires at the moment the event happens, once per occurrence. It mirrors
  Clarity (`clarity("event", name)` then `clarity("set", "funnel_step",
  name)`) and POSTs the row to the route with sendBeacon or a keepalive
  fetch. `lib/analytics.ts` `track()` is a compatibility wrapper over the
  same helper; there are no duplicate helpers.
- Call sites: `components/page-view-tracker.tsx` (mounted once for all pages
  in `app/layout.tsx`) reports `page_view`; the tool's action handlers call
  `trackEvent` at the moment each happens — `task_start` on working,
  `task_complete` on the result, `task_error` on failure, `export` on a
  download/export — and `tool_job` once per job at the first action after the
  result or the failure.

## Events reported (the exact list)

Browser events, each at the moment it happens, never on page load:

- `page_view` — every page view; `{entrance: true}` plus `referrer` and
  `utm_source` when the view opens a visit
- `task_start` — the visitor starts the core action
- `task_complete` — the core action finished, the result is there
- `task_error` — the core action failed, props `{ reason }` with a short code
  (`too_large`, `unsupported_format`, `timeout`, `provider_error`)
- `export` — the visitor downloads or exports the result
- `tool_job` — once per job, props `{ next, outcome, reason, ms, lane,
  dur_s, fmt, kbps }`, short scalars only
- `paywall_shown` — each time a marked paywall or upgrade prompt shows,
  props `{ moment, offer_id, variant }`
- `cta_click` — the press of a marked upgrade/buy control before navigation,
  props `{ moment, offer_id, variant }`

Worker-only events, refused from the browser with `400`:

- `checkout_started`, `checkout_completed`, `purchase`, `refund` — written
  by the Worker's checkout route and payment webhook handler with `evs_` +
  16-hex ids.

Measurement mode: `runtimePrivacy.analytics` in `lib/site-config.json`
(aggregate by default: no `sid`, nothing kept in the browser).
