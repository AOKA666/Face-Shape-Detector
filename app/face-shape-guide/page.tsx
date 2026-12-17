import { StylePhoto } from "@/components/style-photo"
import { DetectButton } from "@/components/detect-button"
import { ShapePortrait } from "@/components/face-shapes-explained"
import Link from "next/link"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"

// Force static generation for low TTFB (static export compatible)
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Guide | Face Shapes Explained for Men",
  description:
    "A face shape guide covering the six common face shapes — oval, round, square, oblong, heart, and diamond — with how to identify each one, plus hairstyle, beard, and glasses direction. Not sure about my face shape? Run a face shape AI check or follow the guided self-test.",
  alternates: {
    canonical: "https://www.yourface.online/face-shape-guide",
  },
}

const shapes = [
  {
    name: "Oval",
    image: "oval-face-shape.webp",
    identify: [
      "Face length is slightly longer than width",
      "Forehead is a bit wider than the jaw",
      "Jawline is rounded rather than sharp",
      "Overall proportions look balanced with no dominant feature",
    ],
    hair: "You have the most versatile proportions. Textured crops, Ivy League cuts, low quiffs, and side parts all work — just keep height on top controlled so the face does not look over-elongated.",
    beard: "Most beard styles work. Heavy stubble and short boxed beards are reliable; avoid very long pointed beards that drag the face downward.",
    glasses: "Nearly any frame works. Rectangular and wayfarer shapes add a little structure, while round or oversized frames soften the balanced proportions. Keep the frame width close to your cheekbone width.",
  },
  {
    name: "Round",
    image: "round-face-shape.webp",
    identify: [
      "Face length and width are close to equal",
      "Cheeks are the fullest part of the face",
      "Jawline is soft and curved with few sharp angles",
      "Overall silhouette looks circular rather than elongated",
    ],
    hair: "Add vertical definition: textured quiffs, side parts, angular crops, and taper fades create height without widening the cheeks. Skip heavy fringes and wide, bowl-like shapes.",
    beard: "Use beard shape to add structure and length: angular boxed beards, extended goatees, and chin-focused growth help. Avoid big cheek-heavy beards.",
    glasses: "Angular frames are the safest bet: rectangles, squares, and geometric browline styles add definition. Avoid small round frames and perfectly circular shapes that echo the face.",
  },
  {
    name: "Square",
    image: "square-face-shape.webp",
    identify: [
      "Forehead, cheekbones, and jaw are close in width",
      "Jawline is strong, broad, and angular",
      "Face length and width are roughly equal",
      "Chin appears squared off rather than tapered",
    ],
    hair: "Your structure is already strong — add texture and lift instead of width. Textured crops, crew cuts, short quiffs, and side-swept styles work; avoid overly boxy, stiff shapes.",
    beard: "Refine rather than overbuild the jaw: short full beards, designer stubble, and rounded full beards work. Avoid ultra-boxy heavy beards that exaggerate the angles.",
    glasses: "Soften the strong jaw with rounded or oval frames, browline styles, or thin metal rims. Very small or very boxy frames make the face look wider than it is.",
  },
  {
    name: "Oblong",
    image: "oblong-face-shape.webp",
    identify: [
      "Face is clearly longer than it is wide",
      "Forehead, cheekbones, and jaw are similar in width",
      "Side lines look straighter than on oval or round faces",
      "Height-heavy haircuts quickly make the face look longer",
    ],
    hair: "Reduce vertical emphasis: crew cuts, textured fringes, medium layers, and classic side parts with moderate volume add width instead of height. Skip tall pompadours and high fades with big top volume.",
    beard: "Width matters more than length here: heavy stubble, short boxed beards, and wider full beards balance the lower face. Avoid pointed goatees and long bottom-heavy beards.",
    glasses: "Go for frames with depth: oversized squares, aviators, and deep lenses break up the face length. Skip narrow, short frames that leave the face looking even longer.",
  },
  {
    name: "Heart",
    image: "heart-face-shape.webp",
    identify: [
      "Forehead is the widest feature",
      "Cheekbones are high and often prominent",
      "Jaw tapers down to a narrow or pointed chin",
      "Face looks top-heavy compared with the lower face",
    ],
    hair: "Balance the wider forehead with texture lower down: textured fringes, medium layers, and tapered side parts soften the upper face. Avoid extreme volume on top.",
    beard: "Beard can add useful weight to a narrow chin: short boxed beards, moderate full beards, and chin-supporting styles rebalance the face. Avoid bare-chin styles that keep the jaw too narrow.",
    glasses: "Bottom-heavy frames work best: aviators, wayfarers, and rounded-bottom styles add width near the cheekbones. Avoid frames that are very heavy across the top brow line.",
  },
  {
    name: "Diamond",
    image: "diamond-face-shape.webp",
    identify: [
      "Cheekbones are clearly the widest point",
      "Forehead is narrower than the cheekbones",
      "Jawline is narrower than the cheekbones",
      "Chin is often pointed; the face feels widest in the middle",
    ],
    hair: "Keep cheekbones from dominating: side-swept fringes, textured crops, and medium-length layers add width at the forehead or jaw area. Avoid overly tight sides with a flat top.",
    beard: "Support the jaw without adding cheek volume: short boxed beards, heavy stubble, and jaw-focused beards work. Avoid excess volume on the cheeks.",
    glasses: "Cat-eye, oval, and rimless styles soften the cheekbones, and browline frames add width at the top of the face. Skip very narrow frames that emphasize the cheek width.",
  },
]

const howToSteps = [
  {
    title: "1. Compare the four features",
    copy: "Face length, forehead width, cheekbone width, and jawline shape decide which of the face shapes you land in.",
  },
  {
    title: "2. Confirm with a face shape AI check",
    copy: "A face shape AI scan on a clear, front-facing photo removes most of the guesswork between lookalike shapes such as oval vs oblong.",
  },
  {
    title: "3. Apply it to hair, beard, glasses",
    copy: "Each section below lists the hairstyle, beard, and glasses direction that keeps that shape balanced.",
  },
]

function SectionCTA({ shapeName }: { shapeName: string }) {
  return (
    <div className="mt-8 rounded-2xl border border-studio-rule bg-studio-mist from-lime-400/10 via-emerald-400/5 to-transparent p-6">
      <h3 className="text-lg font-bold text-studio-ink">Confirm your {shapeName.toLowerCase()} result</h3>
      <p className="mt-2 text-sm text-studio-muted">
        Not 100% sure you fit this category? Run a quick check with the free face shape AI detector, or
        follow the guided self-test to compare your forehead, cheekbones, jaw, and face length step by step.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <DetectButton
          className="inline-flex items-center gap-2 rounded-full bg-studio-forest px-5 py-2 text-sm font-semibold text-white transition hover:bg-studio-forest"
        >
          Detect My Face Shape
          <span aria-hidden="true">&rarr;</span>
        </DetectButton>
        <Link
          href="/what-is-my-face-shape"
          className="inline-flex items-center gap-2 rounded-full border border-studio-rule px-5 py-2 text-sm font-medium text-studio-link transition hover:bg-studio-mint"
        >
          Guided Self-Test
        </Link>
      </div>
    </div>
  )
}

export default function FaceShapeGuidePage() {
  return (
    <main className="min-h-[100dvh] text-studio-ink">
      <SiteHeader />

      {/* Intro */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">Male grooming guide</p>
          <h1 className="mt-4 text-3xl font-bold text-studio-ink sm:text-5xl">Face Shape Guide for Men</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-studio-muted">
            Six common male face shapes — oval, round, square, oblong, heart, and diamond — with
            simple identification checks and matching hairstyle, beard, and glasses direction for each.
          </p>
          <p className="mt-4 text-sm text-studio-muted">
            Before applying the styling advice, use the{" "}
            <Link href="/what-is-my-face-shape" className="text-studio-link underline hover:text-studio-link">
              guided face shape self-test
            </Link>{" "}
            to compare your proportions and separate lookalike shapes, or{" "}
            <DetectButton className="text-studio-link underline hover:text-studio-link">
              choose a photo here
            </DetectButton>{" "}
            for a browser-local result.
          </p>
        </div>
      </section>

      {/* How to use */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">How to use this face shape guide</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {howToSteps.map((step) => (
              <div key={step.title} className="rounded-2xl border border-studio-rule bg-studio-wash p-5">
                <h3 className="text-base font-semibold text-studio-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-studio-muted">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six face shape sections */}
      {shapes.map((shape, index) => (
        <section
          key={shape.name}
          className={`relative isolate overflow-hidden py-20 ${index % 2 === 0 ? "bg-studio-wash" : "bg-studio-wash"}`}
        >
          <div className="mx-auto max-w-4xl px-4">
            <div className="flex items-center gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-studio-wash">

                <ShapePortrait name={shape.name} />
              </div>
              <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">{shape.name} Face Shape</h2>
            </div>

            <div className="mt-8 rounded-2xl border border-studio-rule bg-studio-wash p-6">
              <StylePhoto name={shape.name} />
              <h3 className="text-xl font-semibold text-studio-ink">How to identify it</h3>
              <ul className="mt-4 space-y-2">
                {shape.identify.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-studio-muted">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-studio-forest" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                <h3 className="text-lg font-semibold text-studio-ink">Hairstyle direction</h3>
                <p className="mt-4 text-sm leading-7 text-studio-muted">{shape.hair}</p>
                <Link
                  href="/mens-hairstyles-by-face-shape"
                  className="mt-4 inline-block text-sm font-medium text-studio-link hover:text-studio-link"
                >
                  See men&apos;s haircuts by face shape
                </Link>
              </div>
              <div className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                <h3 className="text-lg font-semibold text-studio-ink">Beard direction</h3>
                <p className="mt-4 text-sm leading-7 text-studio-muted">{shape.beard}</p>
                <Link
                  href="/beard-styles-by-face-shape"
                  className="mt-4 inline-block text-sm font-medium text-studio-link hover:text-studio-link"
                >
                  See beard styles by face shape
                </Link>
              </div>
              <div className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                <h3 className="text-lg font-semibold text-studio-ink">Glasses direction</h3>
                <p className="mt-4 text-sm leading-7 text-studio-muted">{shape.glasses}</p>
                <Link
                  href="/blog/best-glasses-for-your-face-shape"
                  className="mt-4 inline-block text-sm font-medium text-studio-link hover:text-studio-link"
                >
                  Read the glasses guide
                </Link>
              </div>
            </div>

            <SectionCTA shapeName={shape.name} />
          </div>
        </section>
      ))}

      {/* Face shape AI explainer */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">Manual guide vs face shape AI</h2>
          <p className="mt-4 text-sm leading-7 text-studio-muted sm:text-base">
            The manual checks above are reliable when the lighting is good and you can see your full
            face straight on. A face shape AI check is faster and more consistent, because it measures
            face length, forehead width, cheekbone width, and jaw width from the landmarks in your
            photo instead of eyeballing them. Use both: read the section that matches your result, then
            confirm your shortlist with the{" "}
            <Link href="/face-shape-detector-online" className="text-studio-link underline hover:text-studio-link">
              face shape detector online
            </Link>
            .
          </p>
          <ul className="mt-6 space-y-2 text-sm text-studio-muted">
            <li>• Face shape AI is most accurate with a front-facing, evenly lit photo and no heavy tilt.</li>
            <li>• Hair volume and beards change the outline — pull hair back where you can.</li>
            <li>• If two shapes look close, compare face length first, then jaw angularity.</li>
          </ul>
          <p className="mt-4 text-sm text-studio-muted">
            Want the step-by-step version instead? The{" "}
            <Link href="/what-is-my-face-shape" className="text-studio-link underline hover:text-studio-link">
              what is my face shape guide
            </Link>{" "}
            walks through mirror checks, photo tracing, and a four-feature comparison table. You can also
            open the{' '}
            <Link href="/face-shape-detector-for-men" className="text-studio-link underline hover:text-studio-link">
              face types detector for men
            </Link>{' '}
            for the men-focused detector and style guide.
          </p>
        </div>
      </section>

      {/* Merged from the retired face-shape-types-explained guide */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">Fast self-check flow</h2>
          <p className="mt-4 text-sm leading-7 text-studio-muted sm:text-base">
            Face shape is not about perfection — it is about proportions: width, length, forehead
            line, cheekbone prominence, and jawline angle. Knowing your type helps you choose
            haircuts with better balance, glasses that complement your structure, and beard and
            grooming direction. Run this quick check before reading the shape sections:
          </p>
          <ol className="mt-6 space-y-3">
            {[
              "Pull hair back and use a front-facing photo.",
              "Compare face length versus width.",
              "Identify your widest area: forehead, cheekbones, or jawline.",
              "Check whether the jawline is soft, angular, or narrow.",
              "Match the closest category above, then validate with AI.",
            ].map((item, i) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted">
                <span className="mt-0.5 font-bold text-studio-link">{i + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-2xl border border-studio-rule bg-studio-wash p-6">
            <h3 className="text-lg font-bold text-studio-ink">Common misclassification pairs</h3>
            <p className="mt-2 text-sm leading-7 text-studio-muted">
              Round vs. oval, square vs. oblong, and heart vs. diamond are the pairs people switch
              between most often. Compare face length first, then the widest band, then jawline
              profile. If you keep landing between two categories, compare your manual checks with
              a clean upload to the detector instead of guessing — that combination is usually the
              most reliable.
            </p>
          </div>
        </div>
      </section>

      {/* Final conversion */}
      <section className="relative isolate overflow-hidden bg-studio-wash py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-xl border border-studio-rule bg-studio-mist from-lime-400/10 via-emerald-400/5 to-transparent p-8">
            <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">Not sure which shape you have?</h2>
            <p className="mt-3 text-sm text-studio-muted sm:text-base">
              Upload a clear front-facing photo to the free face shape AI detector — it identifies your
              shape among oval, round, square, oblong, heart, and diamond, then points you to haircuts,
              beards, and glasses that fit. Prefer a manual method? Follow the guided self-test with
              mirror observation, photo tracing, and a four-feature comparison.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <DetectButton
                className="inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest"
              >
                Detect My Face Shape Now
                <span aria-hidden="true">&rarr;</span>
              </DetectButton>
              <Link
                href="/what-is-my-face-shape"
                className="inline-flex items-center gap-2 rounded-full border border-studio-rule px-6 py-2.5 text-sm font-medium text-studio-link transition hover:bg-studio-mint"
              >
                Start the Guided Self-Test
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AppverseFooter />
    </main>
  )
}
