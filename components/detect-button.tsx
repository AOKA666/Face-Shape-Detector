"use client"

import type { MouseEvent, ReactNode } from "react"

export function triggerInlineFaceDetector(fallbackHref = "/#hero"): void {
  if (typeof document === "undefined") return

  const input = document.querySelector<HTMLInputElement>('input[data-face-detector-input="true"]')
  if (input) {
    if (!input.disabled) {
      input.click()
      return
    }
    const panel = document.querySelector<HTMLElement>('[data-face-detector-panel="true"]')
    panel?.scrollIntoView({ behavior: "smooth", block: "start" })
    return
  }

  window.location.assign(fallbackHref)
}

type DetectButtonProps = {
  children: ReactNode
  className?: string
  fallbackHref?: string
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  ariaLabel?: string
}

export function DetectButton({
  children,
  className,
  fallbackHref = "/#hero",
  onClick,
  ariaLabel,
}: DetectButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event)
    if (!event.defaultPrevented) {
      triggerInlineFaceDetector(fallbackHref)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className ? `cursor-pointer ${className}` : "cursor-pointer"}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
