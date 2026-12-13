import { useEffect, useRef, type RefObject } from "react"
import { track } from "../analytics"

type Params = {
  targetRef: RefObject<Element | null>
  analysisId: string | null
  enabled?: boolean
  variant?: string
  site?: string
  tool?: string
}

const VISIBLE_THRESHOLD = 0.5
const STABLE_MS = 800

/**
 * Fires `submit_view` once per analysisId when the CTA card is stably visible in viewport.
 */
export function useSubmitViewInPage({
  targetRef,
  analysisId,
  enabled = true,
  variant,
  site = "yourface.online",
  tool = "face_shape",
}: Params) {
  const firedIdsRef = useRef<Set<string>>(new Set())
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const el = targetRef.current
    if (!el || !analysisId || !enabled) return

    const clearTimer = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }

    const handleEntries: IntersectionObserverCallback = (entries) => {
      const entry = entries[0]
      if (!entry) return
      if (firedIdsRef.current.has(analysisId)) {
        clearTimer()
        return
      }

      const isVisible = entry.isIntersecting && entry.intersectionRatio >= VISIBLE_THRESHOLD
      if (isVisible) {
        if (!timerRef.current) {
          timerRef.current = setTimeout(() => {
            if (firedIdsRef.current.has(analysisId)) return
            const payload: Record<string, any> = {
              site,
              placement: "inpage",
              analysis_id: analysisId,
            }
            if (variant) payload.variant = variant
            if (tool) payload.tool = tool

            // Mirror into Clarity exactly as lib/site-events.ts does, so this
            // call that bypasses the single helper still lands in the funnel.
            try {
              window.clarity?.("event", "submit_view")
              window.clarity?.("set", "funnel_step", "submit_view")
            } catch {
              // A missing or failing Clarity integration must not break tracking.
            }

            track("submit_view", payload)
            firedIdsRef.current.add(analysisId)
          }, STABLE_MS)
        }
      } else {
        clearTimer()
      }
    }

    observerRef.current = new IntersectionObserver(handleEntries, {
      threshold: [VISIBLE_THRESHOLD],
    })
    observerRef.current.observe(el)

    return () => {
      clearTimer()
      observerRef.current?.disconnect()
      observerRef.current = null
    }
  }, [analysisId, targetRef, enabled, variant, site, tool])
}
