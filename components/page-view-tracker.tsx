"use client"

/**
 * Reports the plan's page_view through the site's one event helper.
 *
 * The component renders nothing: it only calls trackPageView() once when it
 * mounts and again whenever the pathname changes, so a client-side navigation
 * is recorded as a page view instead of being counted as a key event at load.
 * page_view is the only event this file reports.
 */

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { trackPageView, type EventProps } from "@/lib/site-events"

/** utm_source stays a short, plain source name. */
const UTM_SOURCE_PATTERN = /^[a-z0-9][a-z0-9_.-]{0,63}$/i

/** This page load already reported its entrance, so later views are not one. */
let entranceReported = false

/** The host of an outside referrer; never the full address. */
function referrerHost(): string | null {
  if (typeof document === "undefined") return null
  const referrer = document.referrer
  if (!referrer) return null
  try {
    const host = new URL(referrer).hostname
    if (!host || host === window.location.hostname) return null
    return host
  } catch {
    return null
  }
}

function utmSource(): string | null {
  if (typeof window === "undefined") return null
  try {
    const value = new URLSearchParams(window.location.search).get("utm_source")
    if (!value) return null
    return UTM_SOURCE_PATTERN.test(value) ? value : null
  } catch {
    return null
  }
}

/** A visit opens when the referrer is empty or another host and it was no reload. */
function opensVisit(): boolean {
  if (typeof window === "undefined") return false
  try {
    const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[]
    if (nav?.type === "reload") return false
  } catch {
    // No navigation timing: treat the view as an ordinary one.
  }
  return !document.referrer || referrerHost() !== null
}

function pageViewProps(): EventProps {
  if (entranceReported) return {}
  if (!opensVisit()) return {}

  entranceReported = true
  const props: EventProps = { entrance: true }

  const referrer = referrerHost()
  if (referrer) props.referrer = referrer

  const source = utmSource()
  if (source) props.utm_source = source

  return props
}

export function PageViewTracker(): null {
  const pathname = usePathname()

  useEffect(() => {
    trackPageView(pageViewProps())
  }, [pathname])

  return null
}

export default PageViewTracker
