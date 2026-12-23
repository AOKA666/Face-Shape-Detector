"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronUp } from "lucide-react"

import { Slider } from "@/components/ui/slider"

function getMaxScrollTop() {
  const doc = document.documentElement
  return Math.max(0, doc.scrollHeight - window.innerHeight)
}

export function BackToTopControl() {
  const [progress, setProgress] = useState(0)
  const [showButton, setShowButton] = useState(false)
  const [maxScrollTop, setMaxScrollTop] = useState(0)

  const syncFromScroll = useCallback(() => {
    const max = getMaxScrollTop()
    const top = window.scrollY || 0

    setMaxScrollTop(max)
    setShowButton(top > 260)
    setProgress(max > 0 ? Math.min(100, (top / max) * 100) : 0)
  }, [])

  useEffect(() => {
    syncFromScroll()

    window.addEventListener("scroll", syncFromScroll, { passive: true })
    window.addEventListener("resize", syncFromScroll)

    return () => {
      window.removeEventListener("scroll", syncFromScroll)
      window.removeEventListener("resize", syncFromScroll)
    }
  }, [syncFromScroll])

  const handleSliderChange = (values: number[]) => {
    const next = values[0] ?? 0
    setProgress(next)

    if (maxScrollTop <= 0) {
      return
    }

    const nextTop = (next / 100) * maxScrollTop
    window.scrollTo({ top: nextTop, behavior: "auto" })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (maxScrollTop <= 0) {
    return null
  }

  return (
    <div className="fixed bottom-6 right-4 z-[70] flex items-center gap-2 rounded-full border border-[#dce5de] bg-[#fdfdfa]/92 px-3 py-2 shadow-[0_6px_22px_rgba(23,47,42,0.08)] backdrop-blur-md">
      <Slider
        value={[progress]}
        min={0}
        max={100}
        step={1}
        onValueChange={handleSliderChange}
        aria-label="Page scroll progress"
        className="w-28"
      />
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dce5de] bg-[#e2efe7] text-[#184c3e] transition-all hover:bg-[#184c3e] hover:text-white ${
          showButton ? "opacity-100" : "opacity-75"
        }`}
      >
        <ChevronUp className="h-4 w-4" />
      </button>
    </div>
  )
}
