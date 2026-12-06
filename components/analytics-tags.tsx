"use client"

import { useEffect } from "react"
import siteConfig from "@/lib/site-config.json"

type AnalyticsTags = {
  ga4?: string
  clarity?: string
  gtm?: string
  cloudflare?: string
  plausible?: { src: string; domain: string }
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }
}

export function AnalyticsTags() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return
    if (typeof window === "undefined") return

    const tags = (siteConfig as { analyticsTags?: AnalyticsTags }).analyticsTags
    if (!tags) return

    const loadScript = (src: string, attrs: Record<string, string> = {}) => {
      const script = document.createElement("script")
      script.src = src
      script.async = true
      for (const [key, value] of Object.entries(attrs)) {
        script.setAttribute(key, value)
      }
      document.head.appendChild(script)
    }

    // GA4
    if (tags.ga4) {
      window.dataLayer = window.dataLayer || []
      window.gtag = function (...args: unknown[]) {
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        window.dataLayer!.push(args)
      }
      window.gtag("js", new Date())
      window.gtag("config", tags.ga4)
      loadScript(`https://www.googletagmanager.com/gtag/js?id=${tags.ga4}`)
    }

    // Clarity
    if (tags.clarity) {
      const clarity =
        window.clarity ||
        function (...args: unknown[]) {
          const fn = window.clarity as { q?: unknown[] } | undefined
          if (fn) {
            fn.q = fn.q || []
            fn.q.push(args)
          }
        }
      clarity.q = clarity.q || []
      window.clarity = clarity
      loadScript(`https://www.clarity.ms/tag/${tags.clarity}`)
    }

    // Google Tag Manager
    if (tags.gtm) {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" })
      loadScript(`https://www.googletagmanager.com/gtm.js?id=${tags.gtm}`)
    }

    // Cloudflare Web Analytics
    if (tags.cloudflare) {
      loadScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: tags.cloudflare }),
      })
    }

    // Plausible (src always from config)
    if (tags.plausible?.src) {
      loadScript(tags.plausible.src, {
        "data-domain": tags.plausible.domain || "",
      })
    }
  }, [])

  return null
}

export default AnalyticsTags
