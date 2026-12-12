"use client"

import Link from "next/link"
import { useState } from "react"
import { DetectButton } from "./detect-button"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return <div className="studio inset-studio">
    <header className="masthead">
      <Link href="/" className="brand">FaceDetector</Link>
      <nav aria-label="Main">
        <Link href="/face-shape-guide">Face shapes</Link>
        <Link href="/blog">Guides</Link>
        <button type="button" aria-expanded={open} aria-controls="site-links" onClick={() => setOpen(!open)}>Menu {open ? "−" : "+"}</button>
        <DetectButton className="studio-action">Choose a photo</DetectButton>
      </nav>
    </header>
    {open && <div id="site-links" onClick={() => setOpen(false)}>
      {[
        ["/face-shape-detector-online","Online detector"],["/face-shape-detector-from-photo","Photo analysis"],
        ["/face-shape-detector-for-men","For men"],["/face-shape-detector-for-women","For women"],
        ["/face-shape-guide","Face shapes"],["/what-is-my-face-shape","Self-check"],
        ["/guides/face-shape-quiz","Face shape quiz"],["/mens-hairstyles-by-face-shape","Haircuts"],
        ["/beard-styles-by-face-shape","Beards"],["/blog","Guides"],["/about","About"],["/faq","FAQ"]
      ].map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
    </div>}
  </div>
}
