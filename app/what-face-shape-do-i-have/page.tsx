import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { Intro } from "./_components/intro"
import { HowToFindFaceShape } from "./_components/how-to-find-face-shape"

// This route serves the face shape query directly: metadata for the
// "what face shape do I have / what is my face shape" intent, a direct
// answer and self-test at the top, then the existing measurement guide.
export const dynamic = "force-static"

const PAGE_URL = "https://www.yourface.online/what-face-shape-do-i-have"

export const metadata: Metadata = {
  title: "What Face Shape Do I Have? How to Tell in 4 Steps",
  description:
    "Quick answer: your face shape comes from four comparisons — face length, forehead width, cheekbone width, and jaw width. Measure them on a front-facing photo, match the result to oval, round, square, heart, diamond, or oblong, then confirm it with the free AI face shape detector.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "What Face Shape Do I Have? How to Tell in 4 Steps",
    description:
      "Quick answer: your face shape comes from four comparisons — face length, forehead width, cheekbone width, and jaw width. Measure them on a front-facing photo, match the result to oval, round, square, heart, diamond, or oblong, then confirm it with the free AI face shape detector.",
  },
}

export default function WhatFaceShapePage() {
  return (
    <main className="min-h-[100dvh] text-white">
      <SiteHeader />
      <Intro />
      <HowToFindFaceShape />
      <AppverseFooter />
    </main>
  )
}
