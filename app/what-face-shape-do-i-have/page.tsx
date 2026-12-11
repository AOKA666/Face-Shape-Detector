import { permanentRedirect } from "next/navigation"

// The legacy guide was merged into the canonical self-test page. Keep this
// route only as a permanent compatibility redirect so it cannot be indexed as
// a duplicate guide.
export const dynamic = "force-static"

export default function WhatFaceShapePage() {
  permanentRedirect("/what-is-my-face-shape")
}
