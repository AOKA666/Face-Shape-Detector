import Link from "next/link"
import type { Metadata } from "next"

// Force static generation for low TTFB (static export compatible)
export const dynamic = "force-static"

const DESTINATION = "/what-is-my-face-shape"
const DESTINATION_URL = "https://www.yourface.online/what-is-my-face-shape"

export const metadata: Metadata = {
  title: "What Face Shape Do I Have? (Moved)",
  description:
    "This guide has merged into What Is My Face Shape? Measure It in 3 Steps at Home — the same step-by-step method, six shape profiles, and the free in-browser detector.",
  alternates: {
    canonical: DESTINATION_URL,
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function WhatFaceShapeDoIHavePage() {
  return (
    <main className="min-h-[100dvh] bg-studio-wash text-studio-ink">
      {/* Static export cannot emit a server-side 301 from a page file, so use
          an immediate meta-refresh/client redirect with a crawlable link and a
          canonical pointing at the merged page. */}
      <meta httpEquiv="refresh" content={`0; url=${DESTINATION_URL}`} />
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">This guide has moved</h1>
        <p className="mt-4 text-studio-muted">
          The what-face-shape-do-i-have guide has merged into{" "}
          <Link href={DESTINATION} className="text-studio-link underline hover:text-studio-link">
            What Is My Face Shape? Measure It in 3 Steps at Home
          </Link>
          . You will be redirected there in a moment.
        </p>
        <p className="mt-3 text-sm text-studio-muted">
          Prefer answering questions instead of measuring? Take the{" "}
          <Link href="/guides/face-shape-quiz" className="text-studio-link underline hover:text-studio-link">
            face shape quiz
          </Link>
          .
        </p>
        <p className="mt-3 text-sm text-studio-muted">
          Or skip the questions: the in-browser detector answers{" "}
          <Link href="/face-shape-detector-online" className="text-studio-link underline hover:text-studio-link">
            what is my face shape
          </Link>{" "}
          from one photo, with nothing uploaded or stored.
        </p>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.location.replace(${JSON.stringify(DESTINATION_URL)})`,
          }}
        />
      </div>
    </main>
  )
}
