import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { Scissors, Scan, ArrowRight, Ruler } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"

// Force static generation for low TTFB (static export compatible)
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Guide | How to Identify Your Face Shape for Men",
  description:
    "A men's face shape guide covering oval, round, square, oblong, heart, and diamond faces — how to identify each shape, plus matching hairstyle and beard direction.",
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
  },
]

function SectionCTA({ shapeName }: { shapeName: string }) {
  return (
    <div className="mt-8 rounded-2xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-6">
      <h3 className="text-lg font-bold text-white">Confirm your {shapeName.toLowerCase()} result</h3>
      <p className="mt-2 text-sm text-neutral-300">
        Not 100% sure you fit this category? Run a quick check with the free AI detector, or follow
        the guided self-test to compare your forehead, cheekbones, jaw, and face length step by step.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2 text-sm font-semibold text-black transition hover:bg-lime-300"
        >
          Detect My Face Shape
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/what-is-my-face-shape"
          className="inline-flex items-center gap-2 rounded-full border border-lime-300/40 px-5 py-2 text-sm font-medium text-lime-300 transition hover:bg-lime-300/10"
        >
          Guided Self-Test
        </Link>
      </div>
    </div>
  )
}

export default function FaceShapeGuidePage() {
  return (
    <main className="min-h-[100dvh] text-white">
      <SiteHeader />

      {/* Intro */}
      <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">Male grooming guide</p>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-5xl">Face Shape Guide for Men</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            Six common male face shapes — oval, round, square, oblong, heart, and diamond — with
            simple identification checks and matching hairstyle and beard direction for each.
          </p>
          <p className="mt-4 text-sm text-white/50">
            Want an objective answer first?{" "}
            <Link href="/" className="text-lime-300 underline hover:text-lime-200">
              Upload a photo to the homepage detector
            </Link>{" "}
            or walk through the{" "}
            <Link href="/what-is-my-face-shape" className="text-lime-300 underline hover:text-lime-200">
              guided self-test
            </Link>.
          </p>
        </div>
      </section>

      {/* Six face shape sections */}
      {shapes.map((shape, index) => (
        <section
          key={shape.name}
          className={`relative isolate overflow-hidden py-20 ${index % 2 === 0 ? "bg-neutral-900" : "bg-neutral-950"}`}
        >
          <div className="mx-auto max-w-4xl px-4">
            <div className="flex items-center gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white/5">
                <Image
                  src={`/images/faces-shape/${shape.image}`}
                  alt={`${shape.name} face shape illustration`}
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">{shape.name} Face Shape</h2>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/20">
                  <Ruler className="h-5 w-5 text-lime-300" />
                </div>
                <h3 className="text-xl font-semibold text-white">How to identify it</h3>
              </div>
              <ul className="mt-4 space-y-2">
                {shape.identify.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lime-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/20">
                    <Scissors className="h-5 w-5 text-lime-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Hairstyle direction</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-neutral-300">{shape.hair}</p>
                <Link
                  href="/mens-hairstyles-by-face-shape"
                  className="mt-4 inline-block text-sm font-medium text-lime-300 hover:text-lime-200"
                >
                  See men&apos;s haircuts by face shape
                </Link>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/20">
                    <Scan className="h-5 w-5 text-lime-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Beard direction</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-neutral-300">{shape.beard}</p>
                <Link
                  href="/beard-styles-by-face-shape"
                  className="mt-4 inline-block text-sm font-medium text-lime-300 hover:text-lime-200"
                >
                  See beard styles by face shape
                </Link>
              </div>
            </div>

            <SectionCTA shapeName={shape.name} />
          </div>
        </section>
      ))}

      {/* Final conversion */}
      <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-8">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Not sure which shape you have?</h2>
            <p className="mt-3 text-sm text-neutral-300 sm:text-base">
              Upload a clear front-facing photo to the free AI detector — it identifies your shape
              among oval, round, square, oblong, heart, and diamond, then points you to haircuts,
              beards, and glasses that fit. Prefer a manual method? Follow the guided self-test with
              mirror observation, photo tracing, and a four-feature comparison.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
              >
                <Scan className="h-4 w-4" />
                Detect My Face Shape Now
              </Link>
              <Link
                href="/what-is-my-face-shape"
                className="inline-flex items-center gap-2 rounded-full border border-lime-300/40 px-6 py-2.5 text-sm font-medium text-lime-300 transition hover:bg-lime-300/10"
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
