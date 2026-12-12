"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { trackPageView } from "@/lib/site-events"

export function PageViewTracker(): null {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) return
    const initial = lastPath.current === null
    lastPath.current = pathname
    const props: { entrance?: boolean; referrer?: string; utm_source?: string } = {}
    if (initial) {
      let referrer = ""
      try {
        if (document.referrer) referrer = new URL(document.referrer).hostname
      } catch {
        // Ignore an invalid referrer.
      }
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
      if ((!referrer || referrer !== location.hostname) && navigation?.type !== "reload") {
        props.entrance = true
        if (referrer && referrer !== location.hostname) props.referrer = referrer
        const source = new URLSearchParams(location.search).get("utm_source")
        if (source) props.utm_source = source.slice(0, 64)
      }
    }
    trackPageView(props)
  }, [pathname])

  return null
}

export default PageViewTracker
