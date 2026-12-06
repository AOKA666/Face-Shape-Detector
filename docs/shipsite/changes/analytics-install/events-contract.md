# Site events contract (analytics install)

Per read_plan("owner-accounts.md"), section "Events".

## Route

- `POST /api/_site/events` — handler in `app/api/_site/events/route.ts`.
- Body: `{ name, path, props?, occurred_at? }`. `name` is required (1–128 chars,
  alphanumeric plus `_ . : -`), `path` defaults to `/`, `props` must be a JSON
  object, `occurred_at` defaults to now (ISO 8601).
- Responses: `200 { ok: true, id }`, `400` invalid body, `500` insert failure,
  `503` if the D1 binding is missing.

## D1 binding and schema

- Database binding: `DB` (the site's Worker D1 database).
- Table `shipsite_events`:
  - `id` TEXT PRIMARY KEY — `'evt_' + 16 hex chars`, generated server-side.
  - `name` TEXT NOT NULL
  - `path` TEXT NOT NULL
  - `props` TEXT — JSON object serialized as text
  - `occurred_at` TEXT NOT NULL — ISO 8601 timestamp
  - index `idx_shipsite_events_name_occurred` on (`name`, `occurred_at`).

## Migration

- Location: `migrations/0001_create_shipsite_events.sql`.
- Applied per the Events plan to both the preview and production D1 databases
  (`wrangler d1 migrations apply DB --remote` in each environment).

## Events

Reported through one helper, `lib/site-events.ts` (`reportPageView` /
`reportKeyEvent`), which POSTs to the route at the moment each event happens —
never on page load:

- `page_view` — fired via `reportPageView(path)` when a page finishes mounting.
- Key events from the Events plan, fired via `reportKeyEvent(name, path, props)`
  at the exact moment they happen:
  - `lead_submitted` — when the email capture succeeds.
  - `geo_detected` — when the visitor's region/currency resolution completes.
  - `analysis_completed` — when a face-shape analysis finishes.

`lib/site-events.ts` is a pure client-side helper and must not be called at
module scope (page load); call sites pass the current pathname and any
relevant props.
