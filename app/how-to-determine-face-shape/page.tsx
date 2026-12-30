import Link from "next/link"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"

// Force static generation for low TTFB (static export compatible)
export const dynamic = "force-static"

const PAGE_URL = "https://www.yourface.online/how-to-determine-face-shape"

export const metadata: Metadata = {
  title: "How to Determine Face Shape: Tape-Measure Method + Six-Shape Chart",
  description:
    "The direct answer: compare face length to width, find your widest band, then check jaw and chin. Follow a four-step tape-measure method and a six-shape table, then confirm with the free online face shape detector.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "How to Determine Face Shape: Tape-Measure Method + Six-Shape Chart",
    description:
      "Compare face length to width, find your widest band, then check jaw and chin. Four tape-measure steps, a six-shape chart, and a free detector to confirm the result.",
  },
}

const steps = [
  {
    title: "Face length",
    measure:
      "Measure vertically from the top of your forehead at the center hairline down to the tip of your chin. Keep the tape straight and your head level — a tilted chin adds phantom length.",
    tip: "Pull hair off your forehead first. Bangs hide the hairline and shift the starting point, which is the most common cause of a wrong length number.",
  },
  {
    title: "Forehead width",
    measure:
      "Measure straight across the widest part of your forehead, above the brow bones, from one side of the face to the other.",
    tip: "Hold the tape flat against the skin rather than following the curve of your hairline — you want the straight distance, not the hairline's arc.",
  },
  {
    title: "Cheekbone width",
    measure:
      "Measure across the two most prominent points of your cheekbones, usually the widest band of the face. Feel for the bone points just below and outside your eyes.",
    tip: "Do this in front of a mirror and check that both ends of the tape sit at the same height; cheekbone points are easy to miss on one side.",
  },
  {
    title: "Jaw width and angle",
    measure:
      "Measure between the two jaw angles just below your ears, then run a finger along the jawline to the chin: sharp corners read angular, a continuous curve reads soft. Also note whether the chin is pointed, rounded, or squared off.",
    tip: "Measure clean-shaven if possible. A beard pads the jaw and can add several millimeters of apparent width.",
  },
]

const shapes = [
  {
    name: "Oval",
    traits:
      "Balanced proportions, forehead slightly wider than the jaw, gently rounded jawline.",
    ratios:
      "Length/width about 1.5:1; cheekbones the widest band; forehead slightly wider than jaw; soft jaw corners.",
  },
  {
    name: "Round",
    traits:
      "Soft curves with a rounded chin; widest impression at the cheeks; face looks as wide as it is long.",
    ratios:
      "Length/width near 1.0–1.1:1; cheekbones widest; forehead, cheekbones, and jaw close in width; soft jaw corners.",
  },
  {
    name: "Square",
    traits:
      "Strong, angular jawline with a squared chin; forehead, cheekbones, and jaw read nearly equal.",
    ratios:
      "Length/width near 1.0–1.2:1; all three widths within a few percent of each other; sharp jaw corners.",
  },
  {
    name: "Heart",
    traits:
      "Widest at the forehead, tapering through the cheekbones to a narrow jaw and pointed chin.",
    ratios:
      "Length/width about 1.3–1.5:1; forehead clearly wider than jaw (roughly 1.2x or more); pointed chin.",
  },
  {
    name: "Diamond",
    traits:
      "Narrow forehead and jawline with wide, high cheekbones — the cheekbones dominate the silhouette.",
    ratios:
      "Length/width about 1.3–1.5:1; cheekbones clearly widest; forehead and jaw both noticeably narrower than cheekbones.",
  },
  {
    name: "Oblong",
    traits:
      "Visibly elongated; similar width across forehead, cheekbones, and jaw with a straight cheek line.",
    ratios:
      "Length/width about 1.5:1 or more; all three widths close to equal; jaw soft to moderate, chin rounded or squared.",
  },
]

export default function HowToDetermineFaceShapePage() {
  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />

        <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                How to Determine Face Shape: Tape-Measure Method + Six-Shape Chart
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
                The direct answer: determine your face shape by comparing face length against
                width, finding which band is widest — forehead, cheekbones, or jaw — and then
                checking your jawline and chin. Roughly equal length and width points to round or
                square; clearly longer points to oval, oblong, heart, or diamond; a forehead-widest
                face reads heart, and cheekbone-widest reads diamond.
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-base text-white/60">
                Below is a four-step tape-measure method that produces the exact numbers you need,
                a six-shape chart that turns those numbers into an answer, and a free in-browser
                detector that confirms the result from one photo. Descriptions alone cannot settle
                it — measuring can.
              </p>
            </div>

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-bold text-white">How to read your four numbers</h2>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                {[
                  "Length vs. width decides the first split: equal-ish means round or square; longer means oval, oblong, heart, or diamond.",
                  "The widest band decides the second split: forehead → heart, cheekbones → diamond or oval, an even forehead-to-jaw line → square or oblong.",
                  "Jaw and chin decide the tie-break: sharp corners → square, a soft curve → round or oval, a pointed chin over a narrow jaw → heart or diamond.",
                  "Widths are easier to compare as percentages: the detector reports forehead, cheekbones, and jaw relative to your widest band, so 100% marks the widest.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lime-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">Measure</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              The Four-Step Tape-Measure Method
            </h2>
            <p className="mt-4 text-white/60">
              Stand in front of a mirror in even lighting, hair pulled back, glasses off, neutral
              expression. Take all four measurements in one sitting so posture stays consistent.
            </p>
            <ol className="mt-8 space-y-4">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-white/10 bg-neutral-900/50 p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-300 text-sm font-bold text-black">
                      {i + 1}
                    </span>
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{step.measure}</p>
                  <p className="mt-3 rounded-xl border border-lime-300/20 bg-lime-400/5 px-4 py-3 text-sm text-white/70">
                    <strong className="text-lime-300">Tip:</strong> {step.tip}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-white/60">
              Write all four numbers down before judging. Ratios, not absolute centimeters, are
              what matter — a 12 cm forehead means nothing on its own, but forehead wider than jaw
              by 15–20% does.
            </p>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
          <div className="mx-auto max-w-5xl px-4">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Six Face Shapes: Match Your Measurements
              </h2>
              <p className="mt-4 text-lg text-white/60">
                Find the row whose traits and ratios fit your four numbers. Near-ties are normal.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/15">
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-lime-300">Shape</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-lime-300">Key traits</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-lime-300">Measurement clues</th>
                  </tr>
                </thead>
                <tbody>
                  {shapes.map((shape) => (
                    <tr key={shape.name} className="border-b border-white/10 hover:bg-white/5">
                      <td className="whitespace-nowrap px-3 py-4 font-semibold text-lime-300">{shape.name}</td>
                      <td className="px-3 py-4 text-white/70">{shape.traits}</td>
                      <td className="px-3 py-4 text-white/70">{shape.ratios}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-bold text-white">If two shapes both fit</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Oval vs. oblong: both are long, but oval tapers toward the jaw while oblong keeps
                forehead, cheekbones, and jaw nearly even. Heart vs. diamond: both can have a
                pointed chin, so compare the upper face — heart is widest at the forehead, diamond
                at the cheekbones. Round vs. square: check the jaw corners; a continuous curve
                reads round, distinct corners read square. Photo angle, hair, and facial hair
                affect every measurement, so treat the closest match as a styling starting point,
                not a medical label.
              </p>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              What to Do With Your Face Shape
            </h2>
            <p className="mt-4 text-white/60">
              A confirmed shape is only useful once it changes what you wear on your head and face.
              These guides turn your measurements into concrete style choices:
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Link
                href="/blog/best-beard-styles-for-your-face-shape"
                className="group rounded-2xl border border-white/10 bg-neutral-900/50 p-8 transition-all hover:border-lime-400/50 hover:bg-lime-400/5"
              >
                <h3 className="mb-2 text-xl font-semibold text-white transition-colors group-hover:text-lime-300">
                  Best Beard Styles for Your Face Shape
                </h3>
                <p className="text-white/60">
                  Beard lengths and lines matched to oval, round, square, heart, diamond, and
                  oblong proportions — including how to add or trim width at the jaw.
                </p>
              </Link>
              <Link
                href="/blog/best-hairstyles-for-oval-face-shape"
                className="group rounded-2xl border border-white/10 bg-neutral-900/50 p-8 transition-all hover:border-lime-400/50 hover:bg-lime-400/5"
              >
                <h3 className="mb-2 text-xl font-semibold text-white transition-colors group-hover:text-lime-300">
                  Best Hairstyles for Oval Face Shape
                </h3>
                <p className="text-white/60">
                  Why oval suits most cuts, and which lengths, parts, and fringe styles make the
                  most of balanced proportions.
                </p>
              </Link>
              <Link
                href="/face-shape-guide"
                className="group rounded-2xl border border-white/10 bg-neutral-900/50 p-8 transition-all hover:border-lime-400/50 hover:bg-lime-400/5"
              >
                <h3 className="mb-2 text-xl font-semibold text-white transition-colors group-hover:text-lime-300">
                  Face Shape Guide: All Six Shapes Explained
                </h3>
                <p className="text-white/60">
                  Every shape in depth, with hairstyle and glasses suggestions for each — the
                  broader companion to the measuring method on this page.
                </p>
              </Link>
              <Link
                href="/what-is-my-face-shape"
                className="group rounded-2xl border border-white/10 bg-neutral-900/50 p-8 transition-all hover:border-lime-400/50 hover:bg-lime-400/5"
              >
                <h3 className="mb-2 text-xl font-semibold text-white transition-colors group-hover:text-lime-300">
                  What Is My Face Shape? A 3-Step Self-Test
                </h3>
                <p className="text-white/60">
                  Prefer to judge without a tape? Mirror observation, photo tracing, and decision
                  rules for when two shapes both seem to fit.
                </p>
              </Link>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-950 pb-20">
          <div className="mx-auto max-w-6xl px-4">
            <FaceDetectorCTA
              title="Skip the Tape: Detect Your Face Shape Online"
              description="One clear, front-facing photo is enough. The free detector measures face length, forehead, cheekbones, and jaw from 478 landmarks, scores all six shapes, and shows the same ratios this guide asked you to measure — entirely in your browser, nothing uploaded or stored."
              ctaText="Open the Free Face Shape Detector Online"
              href="/face-shape-detector-online"
 />
            <p className="mx-auto mt-4 max-w-3xl text-center text-xs text-neutral-500">
              The detector's measurements are styling guidance, not a diagnosis — pose, lighting,
              and hair still affect the read, exactly as they affect a tape measure.
            </p>
          </div>
        </section>

        <AppverseFooter />
      </main>
    </>
  )
}
