import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { DetectButton } from "@/components/detect-button"

// Force static generation for low TTFB (static export compatible)
export const dynamic = "force-static"

const PAGE_URL = "https://www.yourface.online/how-to-determine-face-shape"

export const metadata: Metadata = {
  title: "How to Determine Face Shape: Measure It in 4 Steps",
  description:
    "How to determine face shape with a tape measure in four steps — forehead width, cheekbone width, jaw width, and face length — plus a six-shape comparison table and a free in-browser detector to confirm the result.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "How to Determine Face Shape: Measure It in 4 Steps",
    description:
      "How to determine face shape with a tape measure in four steps — forehead width, cheekbone width, jaw width, and face length — plus a six-shape comparison table and a free in-browser detector to confirm the result.",
  },
}

const measurementSteps = [
  {
    title: "Forehead width",
    desc: "Pull your hair back so the hairline is fully visible. Place the tape across the widest part of your forehead, above the brow bones, and record the straight distance between the two widest points.",
  },
  {
    title: "Cheekbone width",
    desc: "Measure across the most prominent points of both cheekbones. For most faces this is the widest band — note whether it is wider or narrower than your forehead measurement.",
  },
  {
    title: "Jaw width",
    desc: "Measure straight across between the mandibular angles just below both ears. Also note whether the jawline feels soft and curved or sharp and angular.",
  },
  {
    title: "Face length",
    desc: "Measure vertically from the midpoint of your hairline down to the tip of your chin. Then compare this length against your largest width measurement as a ratio.",
  },
]

const shapes = [
  {
    name: "Oval",
    ratios: "Length is about 1.5× the width",
    forehead: "Slightly wider than the jaw",
    cheekbones: "Widest or near-widest",
    jaw: "Rounded, softer than the forehead",
  },
  {
    name: "Round",
    ratios: "Length roughly equals the width",
    forehead: "Similar to cheeks and jaw",
    cheekbones: "Full, widest impression",
    jaw: "Soft, curved outline",
  },
  {
    name: "Square",
    ratios: "Length roughly equals the width",
    forehead: "Close to cheekbones and jaw",
    cheekbones: "Broad",
    jaw: "Strong, angular, nearly as wide as the forehead",
  },
  {
    name: "Heart",
    ratios: "Length is longer than the width",
    forehead: "Widest feature of the face",
    cheekbones: "High and prominent",
    jaw: "Narrow, tapering to a pointed chin",
  },
  {
    name: "Diamond",
    ratios: "Length is longer than the width",
    forehead: "Narrower than the cheekbones",
    cheekbones: "Clearly the widest point",
    jaw: "Narrow, often with a pointed chin",
  },
  {
    name: "Oblong",
    ratios: "Length is clearly greater than the width",
    forehead: "Similar to cheeks and jaw",
    cheekbones: "Even width throughout",
    jaw: "Soft-to-moderate, rounded",
  },
]

export default function HowToDetermineFaceShapePage() {
  return (
    <main className="min-h-[100dvh] text-white">
      <SiteHeader />

      <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white sm:text-4xl">How to Determine Face Shape: Measure It in 4 Steps</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
              To determine your face shape, take four tape-measure readings — forehead width,
              cheekbone width, jaw width, and face length — then compare the numbers against the
              six common shapes in the table below.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-base text-white/60">
              The direct answer: face shape is determined by the ratio of face length to its
              widest band, plus which of the three widths (forehead, cheekbones, jaw) is largest.
              Length clearly greater than width means a long shape (oval, oblong, heart, or
              diamond); length roughly equal to width means round or square. Forehead widest
              points to heart, cheekbones widest to diamond or oval, and an even line across all
              three widths to square or oblong.
            </p>
            <p className="mt-4 text-sm text-white/50">
              Do not want to measure by hand?{" "}
              <DetectButton className="inline text-lime-300 underline hover:text-lime-200">
                Run the free face shape detector
              </DetectButton>{" "}
              — it works entirely in your browser and never uploads your photo.
            </p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">The 4-Step Tape-Measure Method</h2>
          <p className="mt-4 text-white/60">
            Use a soft tailor&apos;s tape, stand level with a mirror in even light, keep your hair
            pulled back, and take each measurement twice so the numbers are stable. Write all
            four down before comparing them.
          </p>
          <ol className="mt-6 space-y-3">
            {measurementSteps.map((step, i) => (
              <li
                key={step.title}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-white/80"
              >
                <span className="mt-0.5 font-bold text-lime-300">{i + 1}.</span>
                <span>
                  <strong className="text-white">{step.title}:</strong> {step.desc}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-6 space-y-3">
            <p className="text-white/70">How to read the numbers:</p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>• Divide face length by the largest width. Roughly 1.5 or more → long group (oval, oblong, heart, diamond). Close to 1 → round or square.</li>
              <li>• Cheekbones clearly widest with a narrow forehead and jaw → diamond. Only slightly widest → oval or round.</li>
              <li>• Forehead clearly the widest measurement → heart, especially with a narrow, tapering jaw.</li>
              <li>• All three widths within a few millimeters of each other → square if the length is short, oblong if the length is long.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Six Face Shapes: Comparison Table</h2>
            <p className="mt-4 text-lg text-white/60">Match your four measurements against each shape</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/15">
                  <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-lime-300">Shape</th>
                  <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-lime-300">Length vs. width</th>
                  <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-lime-300">Forehead</th>
                  <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-lime-300">Cheekbones</th>
                  <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-lime-300">Jawline</th>
                </tr>
              </thead>
              <tbody>
                {shapes.map((shape) => (
                  <tr key={shape.name} className="border-b border-white/10 hover:bg-white/5">
                    <td className="whitespace-nowrap px-3 py-3 font-semibold text-lime-300">{shape.name}</td>
                    <td className="px-3 py-3 text-white/70">{shape.ratios}</td>
                    <td className="px-3 py-3 text-white/70">{shape.forehead}</td>
                    <td className="px-3 py-3 text-white/70">{shape.cheekbones}</td>
                    <td className="px-3 py-3 text-white/70">{shape.jaw}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm text-white/60">
            Near-ties are normal: photo angle, hair, and facial hair can shift each measurement by
            a few millimeters. If two shapes both fit, treat them as a shortlist and confirm with
            a landmark-based reading instead of re-measuring endlessly.
          </p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Confirm your measurements with the free detector</h2>
            <p className="mt-3 text-sm text-neutral-300 sm:text-base">
              Once you have your four numbers, open the free face shape detector on the homepage.
              It reads 478 facial landmarks from one clear, front-facing photo and returns your
              shape among oval, round, square, heart, diamond, and oblong — with the same ratios
              this page asked you to measure. Everything runs in your browser: the photo is
              analyzed on your device and nothing is uploaded or stored.
            </p>
            <DetectButton className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300">
              Detect My Face Shape Now <span aria-hidden="true">&rarr;</span>
            </DetectButton>
            <p className="mt-3 text-xs text-neutral-400">
              Free, no account, no upload — the analysis happens on your device.
            </p>
          </div>
        </div>
      </section>

      <AppverseFooter />
    </main>
  )
}
