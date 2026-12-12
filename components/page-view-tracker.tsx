"use client"

/**
 * Reports client-side navigations through the site's one event helper.
 *
 * The initial render is deliberately skipped: mounting the shared root does
 * not itself describe a visitor action. A later pathname change is reported
 * as page_view at the navigation moment.
 */

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { trackPageView } from "@/lib/site-events"

export function PageViewTracker(): null {
  const pathname = usePathname()
  const initialPathname = useRef(pathname)

  useEffect(() => {
    if (pathname === initialPathname.current) {
      trackPageView()
      return
    }
    trackPageView()
  }, [pathname])

  return null
}

export default PageViewTracker
