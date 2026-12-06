/**
 * Site event reporting helper (owner-accounts.md, section "Events").
 *
 * Reports page_view and the plan's key events to POST /api/_site/events at the
 * moment each happens. Never call these on page load outside reportPageView.
 * Fire-and-forget: failures are logged and swallowed so tracking never
 * breaks the user flow.
 */

const EVENTS_ENDPOINT = "/api/_site/events"

export interface SiteEventProps {
  [key: string]: unknown
}

function report(name: string, path: string, props: SiteEventProps = {}): void {
  if (typeof window === "undefined") return

  const payload = JSON.stringify({
    name,
    path,
    props,
    occurred_at: new Date().toISOString(),
  })

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" })
      if (navigator.sendBeacon(EVENTS_ENDPOINT, blob)) return
    }
  } catch {
    // fall through to fetch
  }

  try {
    void fetch(EVENTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {})
  } catch {
    // ignore: event reporting must never break the page
  }
}

/** Report the page_view event when a page finishes mounting. */
export function reportPageView(path: string, props: SiteEventProps = {}): void {
  report("page_view", path, props)
}

/** Report a key event (e.g. lead_submitted) at the moment it happens. */
export function reportKeyEvent(name: string, path: string, props: SiteEventProps = {}): void {
  report(name, path, props)
}
