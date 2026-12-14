"use client"

/**
 * Loads the owner's analytics tags from lib/site-config.json into
 * document.head on the production build only (NEXT_PUBLIC_BUILD_ENV=production),
 * never on a preview build. Renders nothing.
 *
 * Every id, src and domain comes from siteConfig.analyticsTags, so a later id
 * change never needs a code change, and each vendor tag loads only when its
 * key exists in the config. No vendor bootstrap is written as script text:
 * every one is ordinary code inside the effect.
 */

import { useEffect } from "react"

import siteConfig from "@/lib/site-config.json"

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

type SiteConfig = {
  analyticsTags?: AnalyticsTags
}

type ClarityQueue = ((...args: unknown[]) => void) & { q?: unknown[] }

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    clarity?: ClarityQueue
  }
}

// The only addresses this file may name; the Plausible src comes from the config.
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

export default function AnalyticsTags(): null {
  useEffect(() => {
    // Production build only: a preview build (or local dev) loads no analytics.
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return

    const tags: AnalyticsTags = (siteConfig as SiteConfig).analyticsTags ?? {}

    // Google Analytics 4 (gtag.js)
    if (tags.ga4) {
      const ga4 = tags.ga4
      window.dataLayer = window.dataLayer || []
      const gtag: (...args: unknown[]) => void = function (): void {
        window.dataLayer!.push(arguments)
      }
      window.gtag = gtag
      gtag("js", new Date())
      gtag("config", ga4)
      appendTag("ga4", GA4_SRC + encodeURIComponent(ga4), "async")
    }

    // Microsoft Clarity
    if (tags.clarity) {
      const clarityId = tags.clarity
      if (typeof window.clarity !== "function") {
        const clarityQueue: ClarityQueue = function (): void {
          clarityQueue.q = clarityQueue.q || []
          clarityQueue.q.push(arguments)
        }
        window.clarity = clarityQueue
      }
      appendTag("clarity", CLARITY_SRC + encodeURIComponent(clarityId), "async")
    }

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

    // Plausible (src and domain supplied by the config, never written here)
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
