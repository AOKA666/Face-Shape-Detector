"use client"

import { FaceDetector } from "@/components/face-detector-cta"

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-950 to-black scroll-mt-20"
    >
      <div className="container mx-auto px-4 py-8 sm:py-16">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300 sm:text-sm">
            Male-first face shape detector
          </p>
          <h1 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:mt-6 sm:text-4xl lg:text-5xl">
            Face Shape Detector for Men: Haircuts, Beards, and Glasses
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-sm text-white/70 sm:mt-4 sm:text-base lg:text-lg">
            Upload a clear photo for more accurate face shape analysis, then use the result to choose better men&apos;s haircuts, beard styles, and glasses without guessing.
          </p>
        </div>

        <FaceDetector embedded />
      </div>
    </section>
  )
}
