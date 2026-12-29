"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ShieldCheck, Upload } from "lucide-react"

import {
  analyzeFaceImage,
  FaceDetectError,
  FACE_SHAPE_KEYS,
  FACE_SHAPE_LABELS,
  getFaceRecommendations,
  type FaceAnalysisResult,
  type FaceMeasurements,
  type FaceShapeKey,
  type RecommendationAudience,
} from "@/lib/face-detect"
import { track } from "@/lib/analytics"
import { useResultView } from "@/lib/analytics/useResultView"

type Phase = "idle" | "analyzing" | "done"

const MEASUREMENT_ROWS: { key: keyof FaceMeasurements; label: string; format: (value: number) => string }[] = [
  { key: "faceLengthRatio", label: "Face length / width", format: formatRatio },
  { key: "foreheadWidthRatio", label: "Forehead / face width", format: formatRatio },
  { key: "cheekboneWidthRatio", label: "Cheekbone / face width", format: formatRatio },
  { key: "jawWidthRatio", label: "Jaw / face width", format: formatRatio },
  { key: "jawAngularScore", label: "Jaw angularity", format: formatScore },
  { key: "chinTaperRatio", label: "Chin taper", format: formatRatio },
  { key: "chinAngularScore", label: "Chin angularity", format: formatScore },
]

function formatRatio(value: number): string {
  return `${(value * 100).toFixed(0)}%`
}

function formatScore(value: number): string {
  return value.toFixed(2)
}

export type FaceDetectorWidgetProps = {
  variant?: "hero" | "inline"
  inputId?: string
  audience?: RecommendationAudience
}

export function FaceDetectorWidget({
  variant = "inline",
  inputId = variant === "hero" ? "hero-photo-input" : "inline-photo-input",
  audience = "men",
}: FaceDetectorWidgetProps) {
  const [phase, setPhase] = useState<Phase>("idle")
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [result, setResult] = useState<FaceAnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [analysisId, setAnalysisId] = useState<string | null>(null)
  const [analysisStartedAt, setAnalysisStartedAt] = useState<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const resultAnchorRef = useRef<HTMLDivElement>(null)
  const resultPanelRef = useRef<HTMLDivElement>(null)
  const trackedActionsRef = useRef<Set<string>>(new Set())

  const isWomen = audience === "women"
  const isHero = variant === "hero"
  const isIdle = phase === "idle"

  useResultView({
    analysisId,
    result,
    startAt: analysisStartedAt,
    targetRef: resultPanelRef,
  })

  useEffect(() => {
    if (phase !== "idle") {
      resultAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [phase])

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  const activeRecommendations = result
    ? getFaceRecommendations(result.shape.faceShape, audience)
    : null

  async function processFile(file: File | undefined | null) {
    if (!file) return

    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
      setAnalysisId(null)
      setPreviewUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous)
        return null
      })
      setResult(null)
      setError("Choose an image up to 10 MB.")
      setPhase("done")
      return
    }

    const nextAnalysisId = crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join("-")
    const startedAt = Date.now()
    const useEventKey = `use:${nextAnalysisId}`

    setError(null)
    setResult(null)
    setAnalysisId(nextAnalysisId)
    setAnalysisStartedAt(startedAt)
    setPhase("analyzing")
    track("task_start", { attempt_id: nextAnalysisId })

    if (!trackedActionsRef.current.has(useEventKey)) {
      track("fun_use", {
        site: "yourface.online",
        tool: "face_shape",
        analysis_id: nextAnalysisId,
      })
      trackedActionsRef.current.add(useEventKey)
    }

    const nextUrl = URL.createObjectURL(file)
    setPreviewUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous)
      return nextUrl
    })

    try {
      // Fully local: analyzeFaceImage lazily loads the shared MediaPipe engine
      // and never sends the photo anywhere.
      const analysis = await analyzeFaceImage(file)
      const resultEventKey = `result:${nextAnalysisId}`

      if (!trackedActionsRef.current.has(resultEventKey)) {
        track("fun_result", {
          site: "yourface.online",
          tool: "face_shape",
          analysis_id: nextAnalysisId,
          result_type: analysis.shape.faceShape,
          latency_ms: Math.max(0, Date.now() - startedAt),
        })
        trackedActionsRef.current.add(resultEventKey)
      }

      setResult(analysis)
      setPhase("done")
      track("task_complete", { attempt_id: nextAnalysisId })
    } catch (caught) {
      track("task_error", { attempt_id: nextAnalysisId, reason: "provider_error" })
      const message =
        caught instanceof FaceDetectError
          ? caught.message
          : "Detection failed. Please try a clear, front-facing photo in good light."
      setError(message)
      setPhase("done")
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    void processFile(file)
  }

  function handleReset() {
    setPreviewUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous)
      return null
    })
    setResult(null)
    setError(null)
    setAnalysisId(null)
    setAnalysisStartedAt(null)
    setPhase("idle")
  }

  const analysisContent = (
    <div className="flex flex-col gap-6">
      {previewUrl && (
        <div className="scan-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-clarity-mask="true" src={previewUrl} alt="Uploaded photo preview" />
          {phase === "analyzing" && (
            <span aria-hidden="true" className="scan-frame">
              <span className="scan-line" />
            </span>
          )}
        </div>
      )}

      {phase === "analyzing" && (
        <p role="status" className="text-center text-sm text-white/70">
          Detecting your face shape locally… loading the model on first use.
        </p>
      )}

      {error && (
        <div className="flex flex-col items-center gap-4">
          <p className="text-center text-sm text-red-300" role="alert">
            {error}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full bg-lime-400 px-6 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
          >
            Try another photo
          </button>
        </div>
      )}

      {result && (
        <div ref={resultPanelRef} className="flex flex-col gap-6">
          <div className="text-center">
            <p className="text-xs uppercase tracking-wider text-white/50">Detected face shape</p>
            <p className="mt-1 text-3xl font-extrabold text-lime-300">
              {FACE_SHAPE_LABELS[result.shape.faceShape]}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Shape probabilities
            </h4>
            <ul className="mt-3 flex flex-col gap-2">
              {FACE_SHAPE_KEYS.map((key: FaceShapeKey) => (
                <li key={key} className="flex items-center gap-3">
                  <span className="w-20 text-sm text-white/70">{FACE_SHAPE_LABELS[key]}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span
                      className="block h-full rounded-full bg-lime-400"
                      style={{ width: `${Math.round(result.probabilities[key] * 100)}%` }}
                    />
                  </span>
                  <span className="w-12 text-right text-sm tabular-nums text-white/70">
                    {(result.probabilities[key] * 100).toFixed(0)}%
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Face measurements
            </h4>
            <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {MEASUREMENT_ROWS.map((row) => (
                <div key={row.key} className="flex items-center justify-between gap-4">
                  <dt className="text-sm text-white/70">{row.label}</dt>
                  <dd className="text-sm tabular-nums text-white">
                    {row.format(result.measurements[row.key])}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={isWomen ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : "grid grid-cols-1 gap-4 sm:grid-cols-3"}>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">
                {isWomen ? "Hairstyles" : "Haircuts"}
              </h4>
              <ul className="mt-2 flex flex-col gap-1">
                {(activeRecommendations ?? result.recommendations).haircuts.map((item) => (
                  <li key={item} className="text-sm text-white/80">{item}</li>
                ))}
              </ul>
            </div>
            {!isWomen && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">Beards</h4>
                <ul className="mt-2 flex flex-col gap-1">
                  {(activeRecommendations ?? result.recommendations).beards.map((item) => (
                    <li key={item} className="text-sm text-white/80">{item}</li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">Glasses</h4>
              <ul className="mt-2 flex flex-col gap-1">
                {(activeRecommendations ?? result.recommendations).glasses.map((item) => (
                  <li key={item} className="text-sm text-white/80">{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="mx-auto rounded-full border border-white/20 px-6 py-2 text-sm font-semibold text-white transition hover:border-lime-300 hover:text-lime-300"
          >
            Analyze another photo
          </button>
        </div>
      )}
    </div>
  )

  const fileInput = (
    <input
      id={inputId}
      type="file"
      accept="image/*"
      disabled={phase === "analyzing"}
      data-face-detector-input="true"
      onChange={handleFileChange}
      className="sr-only"
    />
  )

  if (!isHero) {
    return (
      <section
        id="detector"
        data-face-detector-panel="true"
        className="container mx-auto max-w-4xl px-4 py-10 sm:py-14 scroll-mt-24"
      >
        <div
          ref={resultAnchorRef}
          className={`rounded-3xl border border-[#dce5de] bg-[#f3f6f2] p-6 sm:p-8 shadow-[0_1px_2px_rgba(23,47,42,0.04),0_10px_28px_rgba(23,47,42,0.05)] scroll-mt-24 ${
            isDragging ? "border-[#7ea893] bg-[#e2efe7]" : ""
          }`}
          onDragOver={(event) => {
            if (!isIdle) return
            event.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            if (!isIdle) return
            event.preventDefault()
            setIsDragging(false)
            void processFile(event.dataTransfer.files?.[0])
          }}
        >
          {fileInput}
          {isIdle ? (
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e2efe7] text-[#184c3e]">
                <Upload className="h-5 w-5" />
              </div>
              <p className="text-base font-semibold text-[#172f2a] sm:text-lg">
                Upload a photo to detect your face shape online
              </p>
              <label
                htmlFor={inputId}
                className="cursor-pointer rounded-full bg-[#184c3e] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(24,76,62,0.2)] transition hover:bg-[#28634f]"
              >
                Choose a photo
              </label>
              <p className="flex max-w-sm items-center justify-center gap-1.5 text-xs text-[#52675e]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#27654f]" />
                Analysis runs entirely in your browser. Your photo never leaves your device.
              </p>
            </div>
          ) : (
            analysisContent
          )}
        </div>
      </section>
    )
  }

  return (
    <section
      id="hero"
      data-face-detector-panel="true"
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
          ref={resultAnchorRef}
          className={
            isIdle
              ? "order-1 mx-auto grid max-w-5xl items-start justify-center gap-4 scroll-mt-24 sm:order-2 sm:mt-12 sm:gap-6 sm:scroll-mt-28 lg:grid-cols-2 lg:gap-4"
              : "order-1 mx-auto w-full max-w-5xl scroll-mt-24 sm:order-2 sm:scroll-mt-28"
          }
        >
          {isIdle && (
            <div className="relative hidden min-h-[420px] overflow-hidden lg:block">
              <Image
                src="/display.webp"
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
            {fileInput}
            {isIdle && (
              <>
                <h3 className="mb-2 text-center text-xs font-medium uppercase tracking-wider text-lime-300/80 sm:mb-4 sm:text-sm">
                  Upload a photo to detect your face shape online
                </h3>

                <div className="flex flex-col items-center gap-4">
                  <label
                    htmlFor={inputId}
                    className="cursor-pointer rounded-full bg-lime-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-lime-300"
                  >
                    Choose a photo
                  </label>
                  <p className="max-w-xs text-center text-xs text-white/50">
                    Analysis runs entirely in your browser. Your photo never leaves your device.
                  </p>
                </div>
              </>
            )}

            {!isIdle && analysisContent}
          </div>
        </div>
      </div>
    </section>
  )
}
