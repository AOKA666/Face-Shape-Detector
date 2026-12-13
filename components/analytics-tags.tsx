"use client"

/**
 * Loads the owner's analytics tags from lib/measurement-settings.ts into
 * document.head on the production build only. Renders nothing.
 *
 * Every id and domain is read from measurementSettings.analyticsTags, so changing a
 * tag never needs a code change; the Clarity project id comes from the site's
 * own settings API (site_settings in the Worker's D1), with the local tag as
 * a fallback. No vendor bootstrap is written as script
 * text: each one is ordinary code inside the effect.
 */

import { useEffect } from "react"

import { measurementSettings } from "@/lib/measurement-settings"

type PlausibleTags = {
  src?: string
  domain?: string
}

type AnalyticsTags = {
  ga4?: string
  clarity?: string
  cloudflare?: string
  gtm?: string
  plausible?: PlausibleTags
}

type ClarityQueue = ((...args: unknown[]) => void) & { q?: unknown[] }

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    clarity?: ClarityQueue
  }
}

// The only addresses this file may name.
const GA4_SRC = "https://www.googletagmanager.com/gtag/js?id="
const GTM_SRC = "https://www.googletagmanager.com/gtm.js?id="
const CLARITY_SRC = "https://www.clarity.ms/tag/"
const CLOUDFLARE_SRC = "https://static.cloudflareinsights.com/beacon.min.js"

const MARKER = "data-shipsite-analytics"

type LoadMode = "async" | "defer"

function isInjected(vendor: string): boolean {
  return document.querySelector(`script[${MARKER}="${vendor}"]`) !== null
}

function appendTag(
  vendor: string,
  src: string,
  mode: LoadMode,
  attributes: Record<string, string> = {},
): void {
  if (!src || isInjected(vendor)) return

  const script = document.createElement("script")
  if (mode === "defer") {
    script.defer = true
  } else {
    script.async = true
  }
  script.src = src
  script.setAttribute(MARKER, vendor)

  for (const [name, value] of Object.entries(attributes)) {
    script.setAttribute(name, value)
  }

  document.head.appendChild(script)
}

/** Clarity project id as the site's settings API (GET /api/_site/events) serves it. */
type SiteSettingsResponse = {
  clarity_id?: string
}

/**
 * Loads Clarity with the id the site's settings API serves (site_settings in
 * the Worker's D1). When the API answers without an id yet, the local
 * analyticsTags value keeps the script loading, so measurement never
 * regresses while the setting is being seeded.
 */
async function loadClarity(localId: string | undefined): Promise<void> {
  let clarityId = ""
  try {
    const response = await fetch("/api/_site/events", { cache: "no-store" })
    if (response.ok) {
      const settings = (await response.json()) as SiteSettingsResponse
      if (typeof settings.clarity_id === "string") {
        clarityId = settings.clarity_id.trim()
      }
    }
  } catch {
    // The settings route is unreachable: the fallback below still applies.
  }

  if (!clarityId && localId) clarityId = localId.trim()
  if (!clarityId) return

  // Queue calls until the script arrives, exactly as Clarity's snippet does.
  if (typeof window.clarity !== "function") {
    const clarityQueue: ClarityQueue = (...args: unknown[]): void => {
      clarityQueue.q = clarityQueue.q || []
      clarityQueue.q.push(args)
    }
    window.clarity = clarityQueue
  }
  appendTag("clarity", CLARITY_SRC + encodeURIComponent(clarityId), "async")
}

export default function AnalyticsTags(): null {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return

    const tags: AnalyticsTags =
      (measurementSettings as { analyticsTags?: AnalyticsTags }).analyticsTags ?? {}

    // Google Analytics 4 (gtag.js)
    if (tags.ga4) {
      const ga4 = tags.ga4
      window.dataLayer = window.dataLayer || []
      const gtag = function (...args: unknown[]): void {
        window.dataLayer!.push(args)
      }
      window.gtag = gtag
      gtag("js", new Date())
      gtag("config", ga4)
      appendTag("ga4", GA4_SRC + encodeURIComponent(ga4), "async")
    }

    // Microsoft Clarity: the configured project id is served by the site's
    // own settings API (site_settings in the Worker's D1); the local tag is
    // only a fallback while no id is stored yet.
    void loadClarity(tags.clarity)

    // Google Tag Manager
    if (tags.gtm) {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" })
      appendTag("gtm", GTM_SRC + encodeURIComponent(tags.gtm), "async")
    }

    // Cloudflare Web Analytics
    if (tags.cloudflare) {
      appendTag("cloudflare", CLOUDFLARE_SRC, "defer", {
        "data-cf-beacon": JSON.stringify({ token: tags.cloudflare }),
      })
    }

    // Plausible (address supplied by the config, never written here)
    const plausible = tags.plausible
    if (plausible?.src) {
      const attributes: Record<string, string> = {}
      if (plausible.domain) {
        attributes["data-domain"] = plausible.domain
      }
      appendTag("plausible", plausible.src, "defer", attributes)
    }
  }, [])

  return null
}
