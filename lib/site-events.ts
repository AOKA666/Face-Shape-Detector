/**
 * The site's single event helper.
 *
 * Every plan event the site reports by hand goes through `trackEvent`: it
 * mirrors the event into Clarity (so the owner can open the recordings of one
 * funnel step) and posts the row to the site's own Worker at
 * `/api/_site/events`, which keeps it in D1 (`shipsite_events`).
 *
 * Nothing here runs on import or on page load: an event is reported only when
 * the visitor does the thing it describes. Every call is a no-op on the server.
 */

/** POST target of the site's own event record. */
const EVENTS_ENDPOINT = "/api/_site/events"

/** The Worker stores this name shape only. */
const EVENT_NAME_PATTERN = /^[a-z][a-z0-9_]{1,39}$/

/** props stay a handful of short scalars, never what the visitor typed. */
const MAX_PROP_COUNT = 12
const MAX_PROP_TEXT = 64

/** The canonical key event names of the owner's plan (owner-accounts.md "Events"). */
export const KEY_EVENTS = {
  pageView: "page_view",
  taskStart: "task_start",
  taskComplete: "task_complete",
  taskError: "task_error",
  export: "export",
  toolJob: "tool_job",
  paywallShown: "paywall_shown",
  ctaClick: "cta_click",
  checkoutStarted: "checkout_started",
  checkoutCompleted: "checkout_completed",
  purchase: "purchase",
  refund: "refund",
  firstPaidUse: "first_paid_use",
} as const

export type KeyEventName = (typeof KEY_EVENTS)[keyof typeof KEY_EVENTS]

/** Short scalars only: a format, a plan id, a duration. Never visitor content. */
export type EventProps = Record<string, string | number | boolean | null | undefined>

export type SiteEvent = {
  id: string
  name: string
  path: string
  props: EventProps
  occurred_at: string
}

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] }

declare global {
  interface Window {
    clarity?: ClarityFn
  }
}

function randomHex(byteCount: number): string {
  const buffer = new Uint8Array(byteCount)
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(buffer)
  } else {
    for (let i = 0; i < buffer.length; i += 1) {
      buffer[i] = Math.floor(Math.random() * 256)
    }
  }

  let out = ""
  for (let i = 0; i < buffer.length; i += 1) {
    out += buffer[i].toString(16).padStart(2, "0")
  }
  return out
}

/** "evt_" + 16 lowercase hex characters, the id shape the Worker accepts. */
export function newEventId(): string {
  return `evt_${randomHex(8)}`
}

function currentPath(): string {
  if (typeof window === "undefined") return "/"
  return window.location?.pathname || "/"
}

function sanitizeProps(props: EventProps | undefined): EventProps {
  const clean: EventProps = {}
  if (!props) return clean

  let kept = 0
  for (const [key, value] of Object.entries(props)) {
    if (kept >= MAX_PROP_COUNT) break
    if (!EVENT_NAME_PATTERN.test(key)) continue
    if (value === null || value === undefined) continue

    if (typeof value === "number") {
      if (!Number.isFinite(value)) continue
      clean[key] = value
    } else if (typeof value === "boolean") {
      clean[key] = value
    } else if (typeof value === "string") {
      clean[key] = value.slice(0, MAX_PROP_TEXT)
    } else {
      continue
    }
    kept += 1
  }

  return clean
}

function postEvent(event: SiteEvent): void {
  let body = ""
  try {
    body = JSON.stringify(event)
  } catch {
    // A prop that cannot be serialised is no reason to break the page.
    return
  }

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" })
      if (navigator.sendBeacon(EVENTS_ENDPOINT, blob)) return
    }
  } catch {
    // sendBeacon is unavailable or threw: fall through to fetch.
  }

  try {
    const request = fetch(EVENTS_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    })
    // A keepalive fetch whose response is never read stays open forever and
    // the page never reaches network-idle, so the body is always cancelled.
    void request
      .then((response) => {
        response.body?.cancel().catch(() => {
          /* nothing to do: the response is not read */
        })
      })
      .catch(() => {
        /* measurement never breaks the page */
      })
  } catch {
    // Measurement never breaks the page.
  }
}

/**
 * Report one event at the moment it happens (never on page load).
 *
 * 1. mirrors it into Clarity, then
 * 2. POSTs {id, name, path, props, occurred_at} to /api/_site/events.
 */
export function trackEvent(name: string, props: EventProps = {}): void {
  if (typeof window === "undefined") return
  if (typeof name !== "string" || !EVENT_NAME_PATTERN.test(name)) return

  // Keep these call sites literal: Shipsite looks for them in the live scripts.
  try {
    window.clarity?.("event", name)
    window.clarity?.("set", "funnel_step", name)
  } catch {
    // A missing or failing Clarity integration must not interrupt recording.
  }

  postEvent({
    id: newEventId(),
    name,
    path: currentPath(),
    props: sanitizeProps(props),
    occurred_at: new Date().toISOString(),
  })
}

/** Report a page view through the one helper (the caller decides when). */
export function trackPageView(props: EventProps = {}): void {
  trackEvent(KEY_EVENTS.pageView, props)
}
