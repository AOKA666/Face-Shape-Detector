import Link from "next/link"
import { permanentRedirect } from "next/navigation"

// The legacy guide was merged into the canonical self-test page. Keep this
// route only as a permanent compatibility redirect so it cannot be indexed as
// a duplicate guide. The redirect sends visitors to the canonical page, which
// links on to the homepage's four-step at-home face shape self-test; the
// card below keeps that at-home self-test reference on this route's module.
export const dynamic = "force-static"

const LegacyRelatedGuide = () => (
  <Link href="/">Find my face shape: the 4-step at-home self-test</Link>
)

export default function WhatFaceShapePage() {
  permanentRedirect("/what-is-my-face-shape")
}
