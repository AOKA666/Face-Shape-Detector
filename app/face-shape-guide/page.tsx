import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"

export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Guide: Types, Features & Best Styles | YourFace Online",
  description:
    "A complete face shape guide: compare oval, round, square, oblong, heart, and diamond face shapes, with men's and women's hairstyle and glasses recommendations. Find my face shape and try our face shape AI tool.",
  alternates: {
    canonical: "https://www.yourface.online/face-shape-guide",
  },
}

const shapeGuides = [
  {
    name: "Oval",
    slug: "oval-face-shape",
    features:
      "Face length is slightly greater than width; forehead is a bit wider than the jaw, with a gently rounded chin. Widely considered the most balanced face shape.",
    hairMen: "Textured crop, Ivy League, low quiff, side part",
    hairWomen: "Long layers, blunt lob, soft waves, curtain bangs",
    glasses: "Almost any frame works; wayfarer and aviator are safe picks",
  },
  {
    name: "Round",
    slug: "round-face-shape",
    features:
      "Width and length are close to equal with soft, curved lines. Cheekbones are the widest point and the jawline is full and rounded.",
    hairMen: "Angular crop, textured quiff, taper fade, side part",
    hairWomen: "Long layers, deep side part, angled bob, high volume updos",
    glasses: "Angular and rectangular frames that add definition",
  },
  {
    name: "Square",
    slug: "square-face-shape",
    features:
      "Forehead, cheekbones, and jaw are about the same width, with a strong, angular jawline and straight sides.",
    hairMen: "Textured crop, crew cut, side-swept styles, short quiff",
    hairWomen: "Soft waves, layered lob, wispy bangs, side-parted styles",
    glasses: "Round and oval frames that soften strong angles",
  },
  {
    name: "Oblong",
    slug: "oblong-face-shape",
    features:
      "Face length is noticeably greater than width, with a long, straight cheek line and minimal curve at the chin.",
    hairMen: "Crew cut, textured fringe, medium layers, classic side part",
    hairWomen: "Chin-length bob, shoulder-length layers, blunt bangs",
    glasses: "Tall frames and oversized lenses that reduce visual length",
  },
  {
    name: "Heart",
    slug: "heart-face-shape",
    features:
      "Forehead and cheekbones are wider than the jaw, tapering to a narrow, pointed chin.",
    hairMen: "Textured fringe, medium layers, tapered side part",
    hairWomen: "Chin-length or shoulder-length cuts, side-swept bangs, wavy lobs",
    glasses: "Bottom-heavy frames and rimless styles that balance the forehead",
  },
  {
    name: "Diamond",
    slug: "diamond-face-shape",
    features:
      "Forehead and jawline are narrow while the cheekbones are wide and high, creating the narrowest forehead and chin of all face shapes.",
    hairMen: "Side-swept fringe, textured crop, medium-length layers",
    hairWomen: "Fringe with volume at the crown, chin-length bob, soft curls",
    glasses: "Oval and browline frames that widen the forehead visually",
  },
]

export default function FaceShapeGuidePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://www.yourface.online/face-shape-guide#collection",
    url: "https://www.yourface.online/face-shape-guide",
    name: "Face Shape Guide: Types, Features & Best Styles",
    description:
      "A complete face shape guide comparing oval, round, square, oblong, heart, and diamond face shapes with hairstyle and glasses recommendations for men and women.",
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <header className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">Face shape guide</p>
            <h1 className="mt-4 text-3xl font-bold sm:text-5xl">Face Shape Guide: Every Face Shape Explained</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-neutral-300 sm:text-base">
              Wondering what your face shape is and which face shapes suit your features best? This guide compares the six common face shape types — oval, round, square, oblong, heart, and diamond — with characteristics plus hairstyle and glasses recommendations for both men and women. If you prefer, our face shape AI tool can find my face shape from a single selfie in seconds.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-neutral-300">
              <Link href="/" className="rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-2 text-lime-300 hover:bg-lime-300/15">Detect my face shape with AI</Link>
              <Link href="/what-is-my-face-shape" className="rounded-full border border-white/15 px-4 py-2 hover:border-lime-300/40 hover:text-lime-300">How to find your face shape step by step</Link>
            </div>
          </header>

          <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {shapeGuides.map((shape) => (
              <article key={shape.name} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <h2 className="text-2xl font-semibold text-white">{shape.name} Face Shape</h2>
                <p className="mt-3 text-sm leading-7 text-neutral-300">{shape.features}</p>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-lime-300">Men&apos;s hairstyles</h3>
                  <p className="mt-2 text-sm text-neutral-200">{shape.hairMen}</p>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-lime-300">Women&apos;s hairstyles</h3>
                  <p className="mt-2 text-sm text-neutral-200">{shape.hairWomen}</p>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-lime-300">Glasses</h3>
                  <p className="mt-2 text-sm text-neutral-200">{shape.glasses}</p>
                </div>
              </article>
            ))}
          </section>

          <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-10">
            <h2 className="text-2xl font-semibold text-white">What is my face shape? Two ways to find out</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-300 sm:text-base">
              You can identify your face shape by measuring face length, cheekbone width, forehead width, and jawline with a mirror or photo — or you can skip the guesswork. Our face shape AI analyzes a front-facing selfie against the six common face shape types above and returns your result instantly, all processed in your browser.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <Link href="/" className="rounded-full bg-lime-300 px-5 py-2 font-semibold text-black hover:bg-lime-200">Use the face shape AI tool</Link>
              <Link href="/what-is-my-face-shape" className="rounded-full border border-white/15 px-5 py-2 text-neutral-200 hover:border-lime-300/40 hover:text-lime-300">Read the measuring guide</Link>
            </div>
          </section>

          <FaceDetectorCTA
            title="Still guessing which face shape you have?"
            description="Compare the face shapes above with your own proportions, then confirm your result with the free AI detector before committing to a haircut, beard, or glasses change."
            ctaText="Open the Face Shape Detector"
            href="/"
          />
        </section>
        <AppverseFooter />
      </main>
      <Script
        id="face-shape-guide-structured-data"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  )
}
