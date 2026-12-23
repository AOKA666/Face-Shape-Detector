import Link from "next/link"
import Script from "next/script"
import type { Metadata } from "next"

import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import { DetectButton } from "@/components/detect-button"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export const dynamic = "force-static"

const PAGE_URL = "https://www.yourface.online/guides/face-shape-quiz/"

export const metadata: Metadata = {
  title: "Face Shape Quiz — Free Face Shape Test for Men and Women",
  description:
    "Take this free face shape quiz and face shape test for men and women. Use the online detector or follow a four-step measurement guide to compare six face shapes.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "Face Shape Quiz — Free Face Shape Test for Men and Women",
    description:
      "A free face shape quiz with instant online detection and a practical four-step self-test for oval, round, square, oblong, heart, and diamond faces.",
  },
}

const faqs = [
  {
    question: "Can my face shape change?",
    answer:
      "Your underlying bone structure stays broadly the same, but weight, aging, hair, and facial hair can change how your face shape looks. Measure your hair-back, clean-shaven baseline for the most consistent result.",
  },
  {
    question: "Is the face shape quiz free?",
    answer:
      "Yes. This guide and the face shape detection tools linked here are free to use, with no account required and no paywall on this page.",
  },
  {
    question: "Do I need to upload a photo to take this face shape test?",
    answer:
      "No. You can complete the four-step manual face shape test without uploading anything. If you prefer an instant result, use the detector with a clear, front-facing photo.",
  },
  {
    question: "Will my photo be uploaded to the server?",
    answer:
      "No. The detector analyzes your photo locally in your browser using MediaPipe. The image is not uploaded or stored, and it is cleared from page memory when you refresh, close the page, or reset the tool.",
  },
]

const shapeRows = [
  ["Oval", "Slightly wider than jaw", "Soft, gently curved", "Near-widest or widest"],
  ["Round", "Similar to cheeks and jaw", "Soft, rounded, few angles", "Full cheeks; often visually widest"],
  ["Square", "Similar to cheekbones and jaw", "Strong, angular, broad", "Broad and level"],
  ["Oblong", "Similar to cheekbones and jaw", "Soft to moderately defined", "Even from forehead through jaw"],
  ["Heart", "Clearly widest feature", "Narrow, tapering", "High and prominent"],
  ["Diamond", "Narrower than cheekbones", "Narrow, tapering", "Clearly the widest point"],
]

const relatedLinks = [
  [
    "What Face Shape Do I Have?",
    "Use a visual self-check to narrow down your shape.",
    "/what-face-shape-do-i-have",
  ],
  [
    "What Is My Face Shape?",
    "Compare mirror, photo-tracing, and four-feature methods.",
    "/what-is-my-face-shape",
  ],
  [
    "Complete Face Shape Guide",
    "See all six shapes with hairstyle, beard, and glasses guidance.",
    "/face-shape-guide",
  ],
  [
    "Face Shape Detector for Men",
    "Continue to male-first haircut, beard, and glasses recommendations.",
    "/face-shape-detector-for-men",
  ],
  [
    "How to Measure Your Face Shape",
    "Read the detailed measuring walkthrough and comparison patterns.",
    "/blog/how-to-measure-your-face-shape",
  ],
  [
    "How to Tell Your Face Shape From a Selfie",
    "Learn how angle, lighting, and hairstyle affect a selfie result.",
    "/blog/how-to-tell-your-face-shape-from-a-selfie",
  ],
]

export default function FaceShapeQuizPage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />

        <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">
              Free face shape quiz
            </p>
            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Face Shape Quiz — Free Face Shape Test for Men and Women
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg text-white/70">
              This page is a free face shape quiz and face shape test: the detector is available at the
              top, no registration is needed, and the guide below explains how to identify your shape
              without a tool.
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-sm text-white/50">
              For a quick answer, choose the online detector, the men&apos;s detector, or the homepage
              detection area. To try the face shapes quiz yourself, keep reading for the four-step
              manual test.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <DetectButton
                fallbackHref="/face-shape-detector-online"
                className="inline-flex items-center justify-center rounded-lg bg-lime-400 px-8 py-3 text-sm font-medium text-black transition-all hover:bg-lime-300"
              >
                Start Online Face Shape Test
              </DetectButton>
              <Button
                asChild
                variant="outline"
                className="border-white/20 bg-black/20 px-8 py-3 text-white hover:bg-white/10 hover:text-lime-300"
              >
                <Link href="/face-shape-detector-for-men">Use the Men&apos;s Detector</Link>
              </Button>
              <DetectButton
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-black/20 px-8 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 hover:text-lime-300"
              >
                Open Homepage Detector
              </DetectButton>
            </div>
            <p className="mt-5 text-xs text-neutral-400">
              Free to use · no account · browser-local photo analysis
            </p>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">
                Manual method
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                How to Do the Face Shape Test Without a Tool
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-white/60">
                Use a soft measuring tape, a mirror, or the same measurements on a clear photo. Keep
                every measurement in the same units and repeat borderline measurements twice.
              </p>
            </div>
            <ol className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                {
                  title: "1. Prepare a straight-on photo",
                  body: "Pull hair away from your forehead and jaw, remove glasses, face the camera at eye level, use a neutral expression, and avoid filters, a tilted head, or a wide-angle close-up. The same photo should be used for every measurement.",
                },
                {
                  title: "2. Measure face length",
                  body: "Measure vertically from the center of your visible hairline to the bottom of your chin. Record this as L in centimeters or millimeters.",
                },
                {
                  title: "3. Measure face width",
                  body: "Measure horizontally across the widest visible band of your face. Usually this is across the cheekbones; note whether the forehead, cheekbones, or jaw is wider. Record the maximum width as W.",
                },
                {
                  title: "4. Calculate the length-to-width ratio",
                  body: "Divide L by W. A ratio below 1.35 suggests a round or square face; 1.35–1.55 suggests oval; above 1.55 suggests oblong. Use the three-feature table to distinguish round from square and oval from oblong.",
                },
              ].map((step) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm leading-7 text-white/70"
                >
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-2xl border border-lime-300/20 bg-lime-400/10 p-6">
              <h3 className="text-xl font-bold text-white">Ratio thresholds</h3>
              <ul className="mt-4 grid gap-3 text-sm text-neutral-200 md:grid-cols-3">
                <li><strong className="text-lime-300">L ÷ W &lt; 1.35:</strong> round or square shortlist.</li>
                <li><strong className="text-lime-300">L ÷ W = 1.35–1.55:</strong> oval shortlist.</li>
                <li><strong className="text-lime-300">L ÷ W &gt; 1.55:</strong> oblong shortlist.</li>
              </ul>
              <p className="mt-4 text-xs text-neutral-400">
                These are practical screening thresholds, not medical measurements. Hair, camera
                angle, and facial hair can move a result; use the feature comparison as a tie-breaker.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20">
          <div className="grid gap-6 md:grid-cols-2">
            <FaceDetectorCTA
              title="Confirm Your Result with the Online Quiz"
              description="Use a clear front-facing photo for a fast landmark-based result. The detector runs in your browser, so the photo is not uploaded or stored."
              ctaText="Open Face Shape Detector Online"
              href="/face-shape-detector-online"
            />
            <FaceDetectorCTA
              title="Choosing a Haircut, Beard, or Glasses?"
              description="Continue to the male-first detection path after identifying your face shape and get direction for men's styling."
              ctaText="Open Face Shape Detector for Men"
              href="/face-shape-detector-for-men"
            />
            <div className="rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-6 sm:p-8 md:col-span-2">
              <h2 className="text-2xl font-bold text-white">Prefer the homepage detection area?</h2>
              <p className="mt-2 text-sm text-neutral-300 sm:text-base">
                Start at the homepage detector, then use your result to continue to hairstyle, beard,
                glasses, and optional report guidance.
              </p>
              <DetectButton
                className="mt-5 inline-flex items-center rounded-full bg-lime-400 px-5 py-2 text-sm font-semibold text-black transition hover:bg-lime-300"
              >
                Detect My Face Shape on the Homepage
              </DetectButton>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Six Face Shapes: Three Features to Compare
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-white/60">
                Use the ratio first, then compare forehead width, jawline angle, and cheekbone position
                to find the best match.
              </p>
            </div>
            <div className="mt-10">
              <Table className="border-white/10 text-white">
                <TableHeader>
                  <TableRow className="border-white/15 hover:bg-white/5">
                    <TableHead className="text-lime-300">Face shape</TableHead>
                    <TableHead className="text-lime-300">Forehead width</TableHead>
                    <TableHead className="text-lime-300">Jawline angle</TableHead>
                    <TableHead className="text-lime-300">Cheekbone position</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shapeRows.map((row) => (
                    <TableRow key={row[0]} className="border-white/10 hover:bg-white/5">
                      <TableCell className="whitespace-nowrap font-semibold text-lime-300">{row[0]}</TableCell>
                      <TableCell className="whitespace-normal text-white/70">{row[1]}</TableCell>
                      <TableCell className="whitespace-normal text-white/70">{row[2]}</TableCell>
                      <TableCell className="whitespace-normal text-white/70">{row[3]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 text-sm leading-7 text-neutral-300">
              <strong className="text-white">Tie-breaker:</strong> L ÷ W below 1.35 plus an angular jaw
              suggests square; below 1.35 plus a soft jaw suggests round. A ratio of 1.35–1.55 with
              balanced widths suggests oval, while a ratio above 1.55 with even widths suggests oblong.
              For heart, the forehead is widest and the jaw tapers; for diamond, the cheekbones are
              widest while both forehead and jaw are narrower. If your ratio and outline suggest
              different categories, use the{" "}
              <Link href="/what-is-my-face-shape" className="text-lime-300 underline hover:text-lime-200">
                guided self-test and lookalike-shape comparisons
              </Link>{" "}
              to check the distinguishing features rather than relying on a ratio alone.
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Three Common Face Shape Quiz Mistakes</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                [
                  "Using only one flattering photo",
                  "A single angle or expression changes visible proportions. Take one straight-on photo and use it for all measurements.",
                ],
                [
                  "Ignoring hair and beard coverage",
                  "Bangs, volume, glasses, and facial hair hide the hairline or jawline. Pull hair back and use the clean-shaven jaw as your baseline.",
                ],
                [
                  "Judging the photo instead of bone structure",
                  "Your current outline includes styling and soft tissue. Identify the underlying forehead, jaw angles, cheekbones, and facial length.",
                ],
              ].map(([title, body], index) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm font-bold text-lime-300">Mistake {index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-300">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Frequently Asked Questions</h2>
              <p className="mt-4 text-white/60">About this free face shape quiz and test</p>
            </div>
            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-neutral-900/50 px-6 py-4"
                >
                  <summary className="cursor-pointer text-lg font-semibold text-white marker:text-lime-300 hover:text-lime-300">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-neutral-300">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Related Face Shape Guides</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {relatedLinks.map(([title, description, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-2xl border border-white/10 bg-neutral-950/60 p-6 transition hover:border-lime-300/40 hover:bg-lime-400/5"
                >
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm text-neutral-300">{description}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-lime-300">Read more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <AppverseFooter />
      </main>

      <script
        id="face-shape-quiz-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
    </>
  )
}
