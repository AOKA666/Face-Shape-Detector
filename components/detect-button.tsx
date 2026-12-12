"use client"

import type { ReactNode } from "react"

export function DetectButton({ children, className }: { children: ReactNode; className?: string }) {
  function choosePhoto() {
    const input = document.getElementById("hero-photo-input") as HTMLInputElement | null
    if (input && !input.disabled) input.click()
    else document.getElementById("hero")?.scrollIntoView({ block: "start" })
  }
  return <button type="button" onClick={choosePhoto} className={className}>{children}</button>
}
