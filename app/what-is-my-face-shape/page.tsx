import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { Scan, Sparkles, Scissors, BookOpen, ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"

// Force static generation for low TTFB (static export compatible)
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "What Is My Face Shape? | Guided Self-Test to Find Out",
  description:
    "Not sure what your face shape is? Follow a guided self-test — mirror observation, photo tracing, and a four-feature comparison of forehead width, cheekbones, jaw, and face length — then confirm with our free AI face shape detector.",
  alternates: {
    canonical: "https://www.yourface.online/what-is-my-face-shape",
  },
  openGraph: {
    type: "article",
    url: "https://www.yourface.online/what-is-my-face-shape",
    title: "What Is My Face Shape? | Guided Self-Test to Find Out",
    description:
      "Follow a guided self-test — mirror observation, photo tracing, and a four-feature comparison — then confirm with our free AI face shape detector.",
  },
}

const shapes = [
  {
    name: "Oval",
    image: "oval-face-shape.webp",
    forehead: "Slightly wider than jaw",
    cheekbones: "Widest or near-widest",
    jaw: "Rounded, softer",
    length: "Noticeably longer than wide",
    chin: "Rounded",
  },
  {
    name: "Round",
    image: "round-face-shape.webp",
    forehead: "Similar to cheeks and jaw",
    cheekbones: "Full, widest impression",
    jaw: "Soft, curved",
    length: "Roughly equal to width",
    chin: "Rounded, curved",
  },
  {
    name: "Square",
    image: "square-face-shape.webp",
    forehead: "Close to cheekbones and jaw",
    cheekbones: "Broad",
    jaw: "Strong, angular, near jaw width",
    length: "Roughly equal to width",
    chin: "Squared off",
  },
  {
    name: "Heart",
    image: "heart-face-shape.webp",
    forehead: "Widest feature",
    cheekbones: "High, prominent",
    jaw: "Narrow, tapering",
    length: "Longer than wide",
    chin: "Pointed",
  },
  {
    name: "Diamond",
    image: "diamond-face-shape.webp",
    forehead: "Narrower than cheekbones",
    cheekbones: "Clearly widest point",
    jaw: "Narrow",
    length: "Longer than wide",
    chin: "Often pointed",
  },
  {
    name: "Oblong",
    image: "oblong-face-shape.webp",
    forehead: "Similar to cheeks and jaw",
    cheekbones: "Even width throughout",
    jaw: "Soft-to-moderate",
    length: "Clearly longer than wide",
    chin: "Rounded",
  },
]

function SectionCTA({
  heading,
  copy,
}: {
  heading: string
  copy: string
}) {
  return (
    <div className="mt-8 rounded-2xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-6">
      <h3 className="text-lg font-bold text-white">{heading}</h3>
      <p className="mt-2 text-sm text-neutral-300">{copy}</p>
      <Link
        href="/"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2 text-sm font-semibold text-black transition hover:bg-lime-300"
      >
        Upload a Photo and Find My Face Shape
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  )
}

export default function WhatIsMyFaceShapePage() {
  return (
    <main className="min-h-[100dvh] text-white">
      <SiteHeader />

      {/* Intro */}
      <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              What Is My Face Shape?
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
              Most people cannot objectively see their own face proportions — mirrors, angles,
              and hair get in the way. This guided self-test takes under five minutes, and you
              can confirm the result for free with our in-browser detector.
            </p>
            <p className="mt-4 text-sm text-white/50">
              Want to skip ahead?{" "}
              <Link href="/" className="text-lime-300 underline hover:text-lime-200">
                Upload a photo to the homepage tool
              </Link>{" "}
              and let AI read your proportions directly.
            </p>
          </div>
          <SectionCTA
            heading="Skip the guessing"
            copy="If you'd rather let AI measure your forehead, cheekbones, jaw, and face length for you, upload a photo to our free face shape detector — it runs in your browser and nothing is stored."
          />
        </div>
      </section>

      {/* Step 1: Mirror observation */}
      <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Step 1: Observe Your Face in a Mirror
          </h2>
          <ul className="mt-6 space-y-3">
            {[
              "Pull your hair back fully so the hairline and jaw outline are visible.",
              "Face a mirror straight on, in even lighting, with a neutral expression and head level.",
              "Note your first impression: does your face look longer than it is wide? Where does it look widest — forehead, cheekbones, or jaw?",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-white/80">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lime-400" />
                {item}
              </li>
            ))}
          </ul>
          <SectionCTA
            heading="Get a second opinion in seconds"
            copy="Mirror impressions can be biased. Upload a clear front-facing photo and get an instant, private face shape read — free, no account needed."
          />
        </div>
      </section>

      {/* Step 2: Photo tracing */}
      <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Step 2: Trace Your Face From a Photo
          </h2>
          <ul className="mt-6 space-y-3">
            {[
              "Take a straight-on selfie in good light, hair pulled back, neutral face.",
              "Print it or open it in any drawing app and trace along the outline of your face.",
              "The traced silhouette makes proportions much easier to judge than a live reflection — you can compare width at different heights without moving.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-white/80">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lime-400" />
                {item}
              </li>
            ))}
          </ul>
          <SectionCTA
            heading="Let AI do the tracing"
            copy="Our detector reads 478 facial landmarks from your photo and compares your proportions automatically. All analysis happens on your device — your photo never leaves the page."
          />
        </div>
      </section>

      {/* Step 3: Four-feature comparison */}
      <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Step 3: Compare Your Four Key Features
          </h2>
          <p className="mt-4 text-white/60">
            Face shape is judged from four measurements:
          </p>
          <ol className="mt-6 space-y-3">
            {[
              ["Forehead width", "Straight distance across the widest part of the forehead, above the brow bones."],
              ["Cheekbone width", "Across the most prominent cheekbone points — usually the widest band."],
              ["Jaw width", "Across the mandibular angles below both ears; also note whether the jawline is soft/curved or sharp/angular."],
              ["Face length ratio", "Vertical distance from mid-hairline to chin tip, compared against maximum face width."],
            ].map(([title, desc], i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-white/80">
                <span className="mt-0.5 font-bold text-lime-300">{i + 1}.</span>
                <span>
                  <strong className="text-white">{title}:</strong> {desc}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-6 space-y-3">
            <p className="text-white/70">Guiding questions:</p>
            <ul className="space-y-2">
              {["Is your face clearly longer than it is wide? (Yes → oval/oblong lean. Roughly equal → round/square lean.)", "Which band looks widest — forehead, cheekbones, or jaw?", "Is your chin pointed, rounded, or squared off?"].map((q, i) => (
                <li key={i} className="text-sm text-white/70">• {q}</li>
              ))}
            </ul>
          </div>
          <SectionCTA
            heading="Don't want to measure by hand?"
            copy="The free detector returns your forehead, cheekbone, and jaw ratios plus your length-to-width number in one pass — the same four numbers this guide walks you through."
          />
        </div>
      </section>

      {/* Six-shape quick-reference table */}
      <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Six Face Shapes: Quick-Reference Table
            </h2>
            <p className="mt-4 text-lg text-white/60">
              Match your four measurements against the six common face shapes
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/15">
                  {["Shape", "", "Forehead width", "Cheekbones", "Jawline", "Length vs. width", "Chin"].map((h, i) =>
                    i === 1 ? null : (
                      <th key={i} className="px-3 py-3 text-left font-semibold text-lime-300 whitespace-nowrap">
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {shapes.map((shape) => (
                  <tr key={shape.name} className="border-b border-white/10 hover:bg-white/5">
                    <td className="px-3 py-3 font-semibold text-lime-300 whitespace-nowrap">{shape.name}</td>
                    <td className="px-3 py-3">
                      <div className="relative h-16 w-16 overflow-hidden rounded-lg bg-white/5">
                        <Image
                          src={`/images/faces-shape/${shape.image}`}
                          alt={`${shape.name} face shape illustration`}
                          fill
                          className="object-contain"
                          sizes="64px"
                        />
                      </div>
                    </td>
                    <td className="px-3 py-3 text-white/70">{shape.forehead}</td>
                    <td className="px-3 py-3 text-white/70">{shape.cheekbones}</td>
                    <td className="px-3 py-3 text-white/70">{shape.jaw}</td>
                    <td className="px-3 py-3 text-white/70">{shape.length}</td>
                    <td className="px-3 py-3 text-white/70">{shape.chin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Common misjudgments */}
      <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Common Misjudgments</h2>
          <ul className="mt-6 space-y-3">
            {[
              ["Hair covering the outline", "Bangs or side hair hide forehead width and jaw shape — always pull hair back first."],
              ["Camera angle distortion", "Selfies taken above or below eye level stretch or compress the jaw and forehead; shoot at eye level."],
              ["Confusing round with oval", "Round means length ≈ width with soft curves; oval is visibly longer than wide."],
              ["Judging from the chin alone", "A pointed chin can appear on heart, diamond, and even oval faces — judge the full outline."],
              ["Weight and facial hair effects", "Softness from weight change or a beard changes the visible outline but not the underlying bone structure; judge from the clean-shaven, hair-back baseline when possible."],
            ].map(([title, desc], i) => (
              <li key={i} className="rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-white/80">
                <strong className="text-white">{title}.</strong> {desc}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/60">
            For a full step-by-step walkthrough with measurement photos, see the{" "}
            <Link href="/what-face-shape-do-i-have" className="text-lime-300 underline hover:text-lime-200">
              complete guide to finding your face shape
            </Link>.
          </p>
          <SectionCTA
            heading="Remove the bias"
            copy="AI analysis uses standardized landmarks, so hair angles and mirror bias don't skew the result. Upload one clear photo and get a consistent answer."
          />
        </div>
      </section>

      {/* Final conversion */}
      <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-8">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-lime-400/20">
              <Scan className="h-6 w-6 text-lime-300" />
            </div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Find your face shape and what suits it
            </h2>
            <p className="mt-3 text-sm text-neutral-300 sm:text-base">
              Upload a photo to the free detector: it identifies your face shape among oval, round,
              square, heart, diamond, and oblong, then suggests haircuts, beards, and glasses that
              fit your proportions. 100% in-browser, nothing uploaded or stored.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
            >
              <Scan className="h-4 w-4" />
              Detect My Face Shape Now
            </Link>
          </div>

          {/* Related guides */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white">Related Guides</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Face Shape Detector Online",
                  description: "Upload a photo and get your face shape analyzed instantly in your browser.",
                  icon: <Sparkles className="h-6 w-6 text-white/60" />,
                  href: "/face-shape-detector-online",
                },
                {
                  title: "Face Shape Types Explained",
                  description: "Review all six face shape categories and key differences in one place.",
                  icon: <BookOpen className="h-6 w-6 text-white/60" />,
                  href: "/blog/face-shape-types-explained",
                },
                {
                  title: "How to Tell Your Face Shape From a Selfie",
                  description: "Quick selfie-based method to validate your first face shape guess.",
                  icon: <Scan className="h-6 w-6 text-white/60" />,
                  href: "/blog/how-to-tell-your-face-shape-from-a-selfie",
                },
                {
                  title: "Best Hairstyles for Oval Face Shape",
                  description: "Style ideas once your proportions are confirmed.",
                  icon: <Scissors className="h-6 w-6 text-white/60" />,
                  href: "/blog/best-hairstyles-for-oval-face-shape",
                },
              ].map((link, i) => (
                <Link
                  key={i}
                  href={link.href}
                  className="group rounded-2xl border border-white/10 bg-neutral-900/50 p-8 transition-all hover:border-lime-400/50 hover:bg-lime-400/5"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                    {link.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white group-hover:text-lime-300 transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-white/60">{link.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AppverseFooter />
    </main>
  )
}
