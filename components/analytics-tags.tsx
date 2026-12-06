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

const analyticsTags = siteConfig.analyticsTags as AnalyticsTags

function appendScript(src: string, attributes?: Record<string, string>) {
  const script = document.createElement("script")
  script.src = src
  script.async = true
  if (attributes) {
    Object.entries(attributes).forEach(([key, value]) => {
      script.setAttribute(key, value)
    })
  }
  document.head.appendChild(script)
}

export function AnalyticsTags() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return

    const { ga4, clarity, gtm, cloudflare, plausible } = analyticsTags

    if (ga4) {
      const dataLayer = (window as any).dataLayer || []
      ;(window as any).dataLayer = dataLayer
      ;(window as any).gtag = function () {
        dataLayer.push(arguments)
      }
      ;(window as any).gtag("js", new Date())
      ;(window as any).gtag("config", ga4)
      appendScript(`https://www.googletagmanager.com/gtag/js?id=${ga4}`)
    }

    if (clarity) {
      const w = window as any
      w.clarity =
        w.clarity ||
        function () {
          ;(w.clarity.q = w.clarity.q || []).push(arguments)
        }
      appendScript(`https://www.clarity.ms/tag/${clarity}`)
    }

    if (gtm) {
      const dataLayer = (window as any).dataLayer || []
      ;(window as any).dataLayer = dataLayer
      dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" })
      appendScript(`https://www.googletagmanager.com/gtm.js?id=${gtm}`)
    }

    if (cloudflare) {
      appendScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: cloudflare }),
      })
    }

    if (plausible && plausible.src && plausible.domain) {
      appendScript(plausible.src, { "data-domain": plausible.domain })
    }
  }, [])

  return null
}
