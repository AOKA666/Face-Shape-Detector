import Link from "next/link"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { StatsView } from "./stats-view"

// Force static generation for low TTFB (static export compatible). The live
// per-shape numbers load client-side from /api/_site/face-shape-stats, which
// aggregates the site's own recorded detection events at request time.
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Statistics | Real Results From Our Face Shape Detector",
  description:
    "Real face shape statistics recorded by our own browser-based face shape detector: the share of oval, round, square, oblong, heart, and diamond results, with the method behind the numbers, its limitations, and citation terms that require a link back.",
  alternates: {
    canonical: "https://www.yourface.online/face-shape-statistics",
  },
  openGraph: {
    type: "website",
    url: "https://www.yourface.online/face-shape-statistics",
    title: "Face Shape Statistics | Real Results From Our Face Shape Detector",
    description:
      "The share of oval, round, square, oblong, heart, and diamond results recorded by our own browser-based face shape detector, with method, limitations, and citation terms.",
  },
}

const methodPoints = [
  "Every figure comes from this site's own detector: when a visitor checks a photo, the classification runs entirely in their browser — MediaPipe Face Landmarker plus the local shape classifier — and the winning shape among the six is recorded as a completion event.",
  "Only the shape name, an anonymous event id, and the page path are recorded. The photo is never uploaded: it is processed on the visitor's device and disappears from memory when the page closes.",
  "The table aggregates those recorded events, grouped by shape, and is refreshed continuously, so the shares always describe the current rolling window of recorded results.",
  "Each shape's share is its percentage of recorded results, rounded to one decimal so the six values sum to 100.",
]

const limitationPoints = [
  "Results count detection completions, not unique visitors: one person re-running the detector is counted again for every run.",
  "The event store keeps a rolling window of roughly the last 90 days, so the numbers describe that window rather than all-time usage.",
  "The sample is self-selected — people who choose to run a face shape detector — not a representative population sample.",
  "Only successfully recorded results are included: a result is lost if the visitor closes the page before the completion event is sent, and any recorded value outside the six shapes is excluded from the shares.",
]

const relatedLinks = [
  {
    href: "/face-shape-detector-online",
    label: "Face shape detector online",
    copy: "Run the check that produces these results — free, and the photo never leaves your device.",
  },
  {
    href: "/face-shape-guide",
    label: "Face shape guide",
    copy: "Identify and style all six shapes, with hair, beard, and glasses direction for each.",
  },
  {
    href: "/what-is-my-face-shape",
    label: "What is my face shape",
    copy: "The guided mirror-and-photo self-test for comparing your proportions step by step.",
  },
  {
    href: "/mens-hairstyles-by-face-shape",
    label: "Haircuts by face shape",
    copy: "Hairstyle direction that keeps each of the six shapes balanced.",
  },
  {
    href: "/beard-styles-by-face-shape",
    label: "Beard styles by face shape",
    copy: "Beard direction that adds structure or softness where a shape needs it.",
  },
  {
    href: "/guides/face-shape-quiz",
    label: "Face shape quiz",
    copy: "A quick question-based check before the photo test.",
  },
]

export default function FaceShapeStatisticsPage() {
  return (
    <main className="min-h-[100dvh] text-studio-ink">
      <SiteHeader />

      {/* Intro */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">Live data</p>
          <h1 className="mt-4 text-3xl font-bold text-studio-ink sm:text-5xl">Face Shape Statistics</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-studio-muted">
            The share of oval, round, square, oblong, heart, and diamond results recorded by our own
            browser-based face shape detector. Real usage data, not a survey: every photo is
            classified on the visitor&apos;s device and only the winning shape name is recorded.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/face-shape-detector-online"
              className="inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest"
            >
              Run the detector
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href="#citation"
              className="inline-flex items-center gap-2 rounded-full border border-studio-rule px-6 py-2.5 text-sm font-medium text-studio-link transition hover:bg-studio-mint"
            >
              How to cite these numbers
            </Link>
          </div>
        </div>
      </section>

      {/* Live numbers */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">Results by face shape</h2>
          <p className="mt-3 text-sm leading-relaxed text-studio-muted sm:text-base">
            Live totals from the detector&apos;s own event records. Run the detector yourself and
            your result joins the totals shortly after.
          </p>
          <div className="mt-6">
            <StatsView />
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">How these statistics are collected</h2>
          <ul className="mt-6 space-y-3">
            {methodPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-studio-muted sm:text-base">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-studio-forest" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-xl border border-studio-rule bg-studio-paper px-5 py-4 text-sm leading-relaxed text-studio-muted">
            Privacy note: photos are processed locally in the browser and never uploaded, stored, or
            sent to any server — these statistics therefore contain shape names and counts only,
            never images.
          </p>
        </div>
      </section>

      {/* Limitations */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">Limitations to keep in mind</h2>
          <ul className="mt-6 space-y-3">
            {limitationPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-studio-muted sm:text-base">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-studio-forest" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-studio-muted sm:text-base">
            Want the underlying tool? The{" "}
            <Link href="/face-shape-detector-online" className="text-studio-link underline hover:text-studio-link">
              face shape detector
            </Link>{" "}
            explains how a photo becomes a shape, and the{" "}
            <Link href="/face-shape-guide" className="text-studio-link underline hover:text-studio-link">
              face shape guide
            </Link>{" "}
            profiles all six shapes side by side.
          </p>
        </div>
      </section>

      {/* Citation */}
      <section id="citation" className="relative isolate overflow-hidden bg-studio-wash py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">
            Citing these statistics: attribution with a link back is required
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
            You are welcome to quote these figures in articles, videos, roundups, or research. The
            condition is simple: every use credits YourFace Online with a visible, crawlable
            hyperlink back to this page — the link is the citation. Specifically:
          </p>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-studio-muted sm:text-base">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">1.</span>
              <span>
                Name <strong className="text-studio-ink">YourFace Online</strong> as the source next
                to the figure you quote.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">2.</span>
              <span>
                Link the credit to{" "}
                <a
                  href="https://www.yourface.online/face-shape-statistics"
                  className="text-studio-link underline hover:text-studio-link"
                >
                  https://www.yourface.online/face-shape-statistics
                </a>{" "}
                — a regular link, not nofollow and not wrapped in a redirect.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">3.</span>
              <span>Include the date you accessed the figures: the window rolls, so the totals move.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">4.</span>
              <span>
                Describe the shares as recorded results of one browser-based detector, not as
                population data.
              </span>
            </li>
          </ol>
          <p className="mt-6 text-sm font-semibold text-studio-ink">Suggested HTML attribution</p>
          <pre className="mt-2 overflow-x-auto rounded-xl border border-studio-rule bg-studio-paper p-4 text-xs leading-relaxed text-studio-ink sm:text-sm">
            <code>{`<a href="https://www.yourface.online/face-shape-statistics">Face shape statistics — YourFace Online</a>`}</code>
          </pre>
          <p className="mt-4 text-sm font-semibold text-studio-ink">Plain-text variant</p>
          <pre className="mt-2 overflow-x-auto rounded-xl border border-studio-rule bg-studio-paper p-4 text-xs leading-relaxed text-studio-ink sm:text-sm">
            <code>{`Source: YourFace Online, Face Shape Statistics — https://www.yourface.online/face-shape-statistics (accessed YYYY-MM-DD)`}</code>
          </pre>
        </div>
      </section>

      {/* Related pages */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">The shapes and guides behind the data</h2>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
            Every result in the table maps to one of the six shapes. Use these pages to identify
            your own shape and act on it:
          </p>
          <ul className="mt-6 space-y-3">
            {relatedLinks.map((link) => (
              <li key={link.href} className="rounded-xl border border-studio-rule bg-studio-wash px-5 py-4">
                <Link
                  href={link.href}
                  className="text-sm font-semibold text-studio-link underline hover:text-studio-link sm:text-base"
                >
                  {link.label}
                </Link>
                <p className="mt-1 text-sm text-studio-muted">{link.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AppverseFooter />
    </main>
  )
}
