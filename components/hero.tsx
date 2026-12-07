"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

import {
  FaceDetector,
  type DetectorStatus,
} from "@/components/face-detector-cta"

export function Hero() {
  const [detectorStatus, setDetectorStatus] = useState<DetectorStatus>("idle")
  const detectorContainerRef = useRef<HTMLDivElement>(null)
  const isIdle = detectorStatus === "idle"

  useEffect(() => {
    if (detectorStatus === "done") {
      detectorContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [detectorStatus])

  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-950 to-black scroll-mt-20"
    >
      <div className="container mx-auto flex flex-col px-4 py-8 sm:block sm:py-16">
        {isIdle && (
          <div className="order-2 mt-8 text-center sm:mt-0">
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
        )}

        <div
          ref={detectorContainerRef}
          className={
            isIdle
              ? "order-1 mx-auto grid max-w-5xl items-start justify-center gap-4 scroll-mt-24 sm:order-2 sm:mt-12 sm:gap-6 sm:scroll-mt-28 lg:grid-cols-2 lg:gap-4"
              : "order-1 mx-auto w-full max-w-5xl scroll-mt-24 sm:order-2 sm:scroll-mt-28"
          }
        >
          {isIdle && (
            <div className="relative hidden min-h-[420px] overflow-hidden lg:block">
              <Image
                src="/display.png"
                alt="Face shape detector preview"
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          )}

          <div
            id="upload-box"
            className={
              isIdle
                ? "relative flex min-h-[280px] flex-col items-center justify-center gap-5 rounded-[32px] border border-white/10 bg-neutral-900/80 p-4 backdrop-blur-sm sm:min-h-[420px] sm:p-6"
                : "w-full"
            }
          >
            {isIdle && (
              <h3 className="mb-2 text-center text-xs font-medium uppercase tracking-wider text-lime-300/80 sm:mb-4 sm:text-sm">
                Upload a photo to detect your face shape online
              </h3>
            )}
            <FaceDetector embedded onStatusChange={setDetectorStatus} />
          </div>
        </div>
      </div>
    </section>
  )
}
