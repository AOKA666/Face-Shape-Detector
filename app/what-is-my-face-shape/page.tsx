import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import Link from "next/link"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "What Is My Face Shape? How to Find Your Face Shape (Guide)",
  description:
    "Wondering what is my face shape? Learn how to find your face shape with mirror and photo measurements of face length, forehead, cheekbones, and jawline, then confirm with the free AI tool.",
  alternates: {
    canonical: "https://www.yourface.online/what-is-my-face-shape",
  },
}

const measurements = [
  {
    label: "Face length",
    how: "Vertical distance from the midpoint of your hairline to the tip of your chin",
    use: "Compare length to the widest band to spot oblong vs square",
  },
  {
    label: "Forehead width",
    how: "Straight distance between the widest points above your brow bones",
    use: "Wide forehead suggests heart or oval; narrow suggests diamond",
  },
  {
    label: "Cheekbone width",
    how: "Distance between the two most prominent points of your cheekbones",
    use: "Widest part of most faces; dominant cheekbones suggest diamond or round",
  },
  {
    label: "Jawline width",
    how: "Distance between the outer endpoints of the mandibular angles below both ears",
    use: "Jawline nearly as wide as cheekbones suggests square",
  },
]

const shapes = [
  {
    name: "Oval",
    traits: "Face length is slightly greater than width, forehead a bit wider than the chin, with a gently rounded jaw. The most versatile shape.",
  },
  {
    name: "Round",
    traits: "Width and length are nearly equal, widest at the cheeks, with soft curves and a rounded chin.",
  },
  {
    name: "Square",
    traits: "Strong, angular jawline roughly as wide as the forehead, with equal width and length and a sharp chin.",
  },
  {
    name: "Heart",
    traits: "Wider forehead narrowing to a pointed chin, often with high cheekbones and a delicate jawline.",
  },
  {
    name: "Diamond",
    traits: "Narrow forehead and jawline with pronounced cheekbones forming a diamond silhouette.",
  },
  {
    name: "Oblong",
    traits: "Noticeably longer than wide, with similar width across forehead, cheeks, and jaw and a soft jawline.",
  },
]

const steps = [
  "Pull all hair back tightly so your hairline and facial contour are fully visible.",
  "Stand square to a mirror or take a straight-on photo in even, front lighting.",
  "Measure your face length from hairline midpoint to chin tip.",
  "Measure your forehead width at the widest points above the brow bones.",
  "Measure your cheekbone width at the most prominent points.",
  "Measure your jawline width between the mandibular angles, then compare ratios and jaw contour with the table below to identify your face shape.",
]

export default function WhatIsMyFaceShapePage() {
  return (
    <main className="min-h-[100dvh] text-white">
      <SiteHeader />

      <section className="relative isolate overflow-hidden py-20 bg-neutral-950">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            What Is My Face Shape?
          </h1>
          <p className="mt-4 text-lg text-white/60">
            Asking "what is my face shape" or "what&apos;s my face shape" is the first step toward better
            haircuts, glasses, and styling. This guide shows how to find your face shape step by step,
            using simple mirror or photo measurements you can do in five minutes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/#hero"
              className="rounded-full bg-lime-400 px-6 py-2 text-sm font-semibold text-black transition hover:bg-lime-300"
            >
              Detect My Face Shape with AI
            </Link>
            <Link
              href="/face-shape-guide"
              className="rounded-full border border-white/20 bg-black/20 px-6 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse the Face Shape Guide
            </Link>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 bg-neutral-900">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            How to Find Your Face Shape in 6 Steps
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Follow these self-check steps to find what shape your face is without any special tools.
          </p>
          <ol className="mt-8 space-y-4">
            {steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-neutral-900/50 p-5 text-white/80"
              >
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime-400/20 text-sm font-bold text-lime-300">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 bg-neutral-950">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Measurement Cheat Sheet
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Use a mirror or a straight-on photo to take these four measurements, then read the
            interpretation column to decide your face shape.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="text-lime-300">
                  <th className="border-b border-white/15 px-4 py-3">Measurement</th>
                  <th className="border-b border-white/15 px-4 py-3">How to take it</th>
                  <th className="border-b border-white/15 px-4 py-3">What it tells you</th>
                </tr>
              </thead>
              <tbody>
                {measurements.map((row) => (
                  <tr key={row.label} className="text-white/80">
                    <td className="border-b border-white/10 px-4 py-4 font-semibold text-white">
                      {row.label}
                    </td>
                    <td className="border-b border-white/10 px-4 py-4">{row.how}</td>
                    <td className="border-b border-white/10 px-4 py-4">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 bg-neutral-900">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            The Six Face Shapes at a Glance
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {shapes.map((shape) => (
              <div
                key={shape.name}
                className="rounded-2xl border border-white/10 bg-neutral-900/50 p-8"
              >
                <h3 className="text-xl font-semibold text-white">{shape.name} face shape</h3>
                <p className="mt-3 text-white/60">{shape.traits}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <FaceDetectorCTA
          title="Stop guessing — check what shape your face is with AI"
          description="Skip the tape measure. Upload a clear, front-facing photo and the browser-based detector returns your face shape, probabilities, and measurements instantly. Then explore the full face shape guide for styling ideas."
          ctaText="Use the Face Shape Detector"
          href="/#hero"
        />
      </section>

      <section className="relative isolate overflow-hidden py-16 bg-neutral-950">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Keep Exploring</h2>
          <p className="mt-3 text-white/60">
            Once you know your face shape, see traits and styling suggestions for each type.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/face-shape-guide"
              className="rounded-full border border-white/20 bg-black/20 px-6 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Face Shape Guide
            </Link>
            <Link
              href="/"
              className="rounded-full bg-lime-400 px-6 py-2 text-sm font-semibold text-black transition hover:bg-lime-300"
            >
              Open the Face Shape Detector
            </Link>
          </div>
        </div>
      </section>

      <AppverseFooter />
    </main>
  )
}
