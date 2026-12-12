"use client"

import { ShapeViewer } from "./face-shapes-explained"
import { useEffect, useRef, useState } from "react"

import { analyzeFaceImage } from "@/lib/face-detect"
import { FaceDetectError } from "@/lib/face-detect"
import { track } from "@/lib/analytics"
import { useResultView } from "@/lib/analytics/useResultView"
import {
  FACE_SHAPE_KEYS,
  FACE_SHAPE_LABELS,
  type FaceAnalysisResult,
  type FaceMeasurements,
  type FaceShapeKey,
} from "@/lib/face-detect"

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

type HeroProps = { title?: string; description?: string; compact?: boolean; women?: boolean }

export function Hero({ title, description, compact, women }: HeroProps) {
  const [phase, setPhase] = useState<Phase>("idle")
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [result, setResult] = useState<FaceAnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [analysisId, setAnalysisId] = useState<string | null>(null)
  const [analysisStartedAt, setAnalysisStartedAt] = useState<number | null>(null)
  const resultAnchorRef = useRef<HTMLDivElement>(null)
  const resultPanelRef = useRef<HTMLDivElement>(null)
  const trackedActionsRef = useRef<Set<string>>(new Set())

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

  const isIdle = phase === "idle"

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return

    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
      setAnalysisId(null)
      setPreviewUrl(null)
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
      track("fun:use", {
        site: "yourface.online",
        tool: "face_shape",
        analysis_id: nextAnalysisId,
      })
      trackedActionsRef.current.add(useEventKey)
    }

    const nextUrl = URL.createObjectURL(file)
    setPreviewUrl(nextUrl)

    try {
      // Fully local: analyzeFaceImage lazily loads the shared MediaPipe engine
      // and never sends the photo anywhere.
      const analysis = await analyzeFaceImage(file)
      const resultEventKey = `result:${nextAnalysisId}`

      if (!trackedActionsRef.current.has(resultEventKey)) {
        track("fun:result", {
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

  function handleReset() {
    setPreviewUrl(null)
    setResult(null)
    setError(null)
    setAnalysisId(null)
    setAnalysisStartedAt(null)
    setPhase("idle")
  }

  return (
    <section id="hero" className={compact ? "compact-detector" : undefined}>
      <div ref={resultAnchorRef} className={isIdle ? "intro" : "analysis"}>
        <div id="upload-box">
          <input id="hero-photo-input" type="file" aria-label="Choose a face photo" disabled={phase === "analyzing"} hidden={!isIdle} accept="image/*" onChange={handleFileChange} className="sr-only"/>
          {isIdle && <>
            {compact ? <h2>Check your face shape</h2> :
              <h1>{title || <>Find your<br/>face shape</>}<span>.</span></h1>}
            <p>{description || "Choose a clear, front-facing photo to find your face shape and explore styles that suit you."}</p>

            <label htmlFor="hero-photo-input">Choose a photo <span aria-hidden="true">↑</span></label>
            <small>Up to 10 MB · Your photo stays on your device.</small>
          </>}
          {!isIdle && (
              <div className="flex flex-col gap-6">
                {previewUrl && (
                  <div className="scan-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={previewUrl} alt="Uploaded photo preview" />
                    {phase === "analyzing" && (
                      <span aria-hidden="true" className="scan-frame">
                        <span className="scan-line" />
                      </span>
                    )}
                  </div>
                )}

                {phase === "analyzing" && (
                  <p role="status" className="text-center text-sm text-white/70">
                    Scanning your face shape on this device…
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

                    <div className={women ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-3"}>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">Haircuts</h4>
                        <ul className="mt-2 flex flex-col gap-1">
                          {result.recommendations.haircuts.map((item) => (
                            <li key={item} className="text-sm text-white/80">{item}</li>
                          ))}
                        </ul>
                      </div>
                      {!women && <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">Beards</h4>
                        <ul className="mt-2 flex flex-col gap-1">
                          {result.recommendations.beards.map((item) => (
                            <li key={item} className="text-sm text-white/80">{item}</li>
                          ))}
                        </ul>
                      </div>}
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">Glasses</h4>
                        <ul className="mt-2 flex flex-col gap-1">
                          {result.recommendations.glasses.map((item) => (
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
            )}
        </div>
        {isIdle && !compact && <ShapeViewer photos={!women} />}
      </div>
    </section>
  )
}
