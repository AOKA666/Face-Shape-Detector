import { useEffect, useRef, type RefObject } from "react"
import { track } from "../analytics"

type ResultLike = {
  shape?: {
    faceShape?: string
    face_shape?: string
    shape?: string
  }
}

type Params = {
  analysisId: string | null
  result: ResultLike | null
  startAt: number | null
  variant?: string
  site?: string
  tool?: string
  targetRef?: RefObject<Element | null>
}

/**
 * Fires `result_view` once per analysisId after result is present & rendered.
 * When targetRef is supplied, the event waits until the result panel is visible.
 */
export function useResultView({
  analysisId,
  result,
  startAt,
  variant,
  site = "yourface.online",
  tool = "face_shape",
  targetRef,
}: Params) {
  const firedIdsRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    if (!analysisId || !result) return
    if (firedIdsRef.current.has(analysisId)) return

    const resultType =
      result.shape?.faceShape ||
      result.shape?.face_shape ||
      result.shape?.shape ||
      undefined
    if (!resultType) return

    const sendResultView = () => {
      if (firedIdsRef.current.has(analysisId)) return

      const payload: Record<string, any> = {
        site,
        tool,
        result_type: resultType,
        analysis_id: analysisId,
      }

      if (typeof startAt === "number") {
        payload.latency_ms = Math.max(0, Date.now() - startAt)
      }
      if (variant) {
        payload.variant = variant
      }

      // Mirror into Clarity exactly as lib/site-events.ts does, so this call
      // that bypasses the single helper still lands in the funnel step.
      try {
        window.clarity?.("event", "result_view")
        window.clarity?.("set", "funnel_step", "result_view")
      } catch {
        // A missing or failing Clarity integration must not interrupt tracking.
      }

      track("result_view", payload)
      firedIdsRef.current.add(analysisId)
    }

    if (!targetRef) {
      sendResultView()
      return
    }

    const element = targetRef.current
    if (!element) return

    if (typeof IntersectionObserver === "undefined") {
      sendResultView()
      return
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        sendResultView()
        observer.disconnect()
      }
    })
    observer.observe(element)

    return () => observer.disconnect()
  }, [analysisId, result, startAt, variant, site, tool, targetRef])
}
