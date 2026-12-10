"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import { AlertCircle, Loader2, RotateCcw, ShieldCheck, Upload } from "lucide-react"

import {
  analyzeFaceImage,
  FaceDetectError,
  FACE_SHAPE_KEYS,
  FACE_SHAPE_LABELS,
  type FaceAnalysisResult,
  type FaceShapeKey,
} from "@/lib/face-detect"
import { cn } from "@/lib/utils"

type FaceDetectorCTAProps = {
  title: string
  description: string
  ctaText: string
  href: string
}

export function FaceDetectorCTA({ title, description, ctaText, href }: FaceDetectorCTAProps) {
  return (
    <section className="mt-10 rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      <p className="mt-2 text-sm text-neutral-300 sm:text-base">{description}</p>
      <Link
        href={href}
        className="mt-5 inline-flex items-center rounded-full bg-lime-400 px-5 py-2 text-sm font-semibold text-black transition hover:bg-lime-300"
      >
        {ctaText}
      </Link>
    </section>
  )
}

/**
 * Fully client-side face shape detector.
 *
 * Privacy contract (matches the actual behavior):
 * - The selected photo is read into a data: URL kept only in React state.
 *   There is no upload call, no /api/upload/init, and no storage request —
 *   the photo never leaves the page.
 * - Analysis runs in the browser via the shared MediaPipe Face Landmarker
 *   engine (lib/face-detect); the panel below renders its output.
 * - Nothing is persisted (no localStorage/sessionStorage/cookies). State is
 *   cleared on reset and dropped on unmount, so refreshing or closing the
 *   tab leaves no image or result behind.
 */

const MAX_FILE_BYTES = 10 * 1024 * 1024

/** 1x1 transparent GIF used only to warm the local engine after page load. */
const WARMUP_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

export type DetectorStatus = "idle" | "analyzing" | "done" | "error"

type FaceDetectorProps = {
  embedded?: boolean
  onStatusChange?: (status: DetectorStatus) => void
}

export function FaceDetector({ embedded = false, onStatusChange }: FaceDetectorProps) {
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null)
  const [result, setResult] = useState<FaceAnalysisResult | null>(null)
  const [status, setStatus] = useState<DetectorStatus>("idle")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Drop every in-memory image/result reference when the component unmounts
  // (page navigation, refresh, or tab close).
  useEffect(() => {
    return () => {
      setImageDataUrl(null)
      setResult(null)
      setErrorMessage(null)
      setStatus("idle")
    }
  }, [])

  // Warm the on-device engine once after the page loads so the MediaPipe
  // assets are fetched up front and analysis still completes if the user
  // goes offline afterwards. Best-effort: a 1x1 image contains no face, so
  // any outcome here is intentionally ignored.
  useEffect(() => {
    analyzeFaceImage(WARMUP_PIXEL).catch(() => {
      // Ignored on purpose; the first real analysis retries loading if needed.
    })
  }, [])

  useEffect(() => {
    onStatusChange?.(status)
  }, [onStatusChange, status])

  const reset = useCallback(() => {
    setImageDataUrl(null)
    setResult(null)
    setErrorMessage(null)
    setStatus("idle")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }, [])

  const handleFile = useCallback(async (file?: File | null) => {
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setStatus("error")
      setErrorMessage("Please choose an image file, such as JPG, PNG, or WebP.")
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setStatus("error")
      setErrorMessage("That photo is too large. Please pick an image under 10 MB.")
      return
    }

    setStatus("analyzing")
    setErrorMessage(null)
    setResult(null)

    try {
      // In-memory only: File -> data: URL -> local engine. No network upload.
      const dataUrl = await readFileAsDataUrl(file)
      setImageDataUrl(dataUrl)
      const analysis = await analyzeFaceImage(dataUrl)
      setResult(analysis)
      setStatus("done")
    } catch (error) {
      setImageDataUrl(null)
      setStatus("error")
      setErrorMessage(
        error instanceof FaceDetectError
          ? error.message
          : "Something went wrong while analyzing the photo. Please try again.",
      )
    }
  }, [])

  const topProbability = result
    ? Math.max(...FACE_SHAPE_KEYS.map((key) => result.probabilities[key]))
    : 0

  const Root = embedded ? "div" : "section"

  return (
    <Root
      id={embedded ? undefined : "detector"}
      className={cn(
        embedded ? "w-full" : "mx-auto max-w-4xl px-4 py-16 sm:py-20",
      )}
    >
      {!embedded && (
        <>
          <h2 className="mb-3 text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Detect Your Face Shape Right Here
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-relaxed text-neutral-300 sm:text-base">
            Upload a photo and MediaPipe Face Landmarker analyzes it entirely inside your browser:
            478 3D face landmarks, face shape, probabilities, measurements, and styling advice.
            Your photo never leaves this page.
          </p>
        </>
      )}

      <div
        className={cn(
          "w-full",
          !embedded &&
            "rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-4 sm:p-8",
        )}
      >
        {status === "analyzing" ? (
          <div role="status" className="rounded-2xl border border-white/25 bg-black/30 p-8 text-center sm:p-12">
            <Loader2 className="mx-auto mb-4 h-10 w-10 animate-spin text-lime-300" />
            <p className="text-base font-semibold text-white sm:text-lg">
              Analyzing your face shape…
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              Running MediaPipe Face Landmarker locally in your browser.
            </p>
          </div>
        ) : status === "error" ? (
          <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-8 text-center sm:p-12">
            <AlertCircle className="mx-auto mb-4 h-10 w-10 text-red-300" />
            <p className="text-base font-semibold text-white sm:text-lg">
              We couldn&apos;t analyze that photo
            </p>
            <p className="mx-auto mt-1 max-w-md text-sm text-red-200/90">{errorMessage}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
              Try another photo
            </button>
          </div>
        ) : result && imageDataUrl ? (
          <div>
            {/* Detected face shape summary */}
            <div className="grid gap-4 sm:grid-cols-[200px_1fr]">
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-black/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageDataUrl}
                  alt="Photo used for the face shape analysis"
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center rounded-2xl border border-white/20 bg-black/40 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-lime-300">
                  Detected face shape
                </p>
                <p className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                  {FACE_SHAPE_LABELS[result.shape.faceShape]}
                </p>
                <p className="mt-2 text-sm text-neutral-300">
                  Best match confidence: {(topProbability * 100).toFixed(1)}%
                </p>
                <p className="mt-4 flex items-center gap-1.5 text-xs text-neutral-400">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-lime-300" />
                  Analyzed locally in your browser — nothing was uploaded or stored.
                </p>
              </div>
            </div>

            {/* Probability distribution over the six face shapes */}
            <div className="mt-4 rounded-2xl border border-white/20 bg-black/40 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Face shape probabilities
              </h3>
              <div className="mt-4 space-y-3">
                {FACE_SHAPE_KEYS.map((key: FaceShapeKey) => {
                  const percent = result.probabilities[key] * 100
                  const isTop = key === result.shape.faceShape
                  return (
                    <div key={key}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className={cn("font-medium", isTop ? "text-lime-300" : "text-neutral-300")}>
                          {FACE_SHAPE_LABELS[key]}
                          {isTop ? " · best match" : ""}
                        </span>
                        <span className="text-neutral-400">{percent.toFixed(1)}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={cn("h-full rounded-full", isTop ? "bg-lime-400" : "bg-white/30")}
                          style={{ width: `${Math.max(percent, 2)}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Face measurements */}
            <div className="mt-4 rounded-2xl border border-white/20 bg-black/40 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Face measurements
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <MeasurementStat
                  label="Length / width"
                  value={`${result.measurements.faceLengthRatio.toFixed(2)} : 1`}
                />
                <MeasurementStat
                  label="Forehead"
                  value={`${Math.round(result.measurements.foreheadWidthRatio * 100)}%`}
                />
                <MeasurementStat
                  label="Cheekbones"
                  value={`${Math.round(result.measurements.cheekboneWidthRatio * 100)}%`}
                />
                <MeasurementStat
                  label="Jaw"
                  value={`${Math.round(result.measurements.jawWidthRatio * 100)}%`}
                />
              </div>
              <p className="mt-3 text-xs text-neutral-500">
                Widths are relative to the widest of forehead, cheekbones, and jaw (100% = widest band).
              </p>
            </div>

            {/* Styling recommendations */}
            <div className="mt-4 rounded-2xl border border-white/20 bg-black/40 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Style recommendations for your {FACE_SHAPE_LABELS[result.shape.faceShape]} face shape
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <RecommendationList title="Haircuts" items={result.recommendations.haircuts} />
                <RecommendationList title="Beards" items={result.recommendations.beards} />
                <RecommendationList title="Glasses" items={result.recommendations.glasses} />
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                Analyze another photo
              </button>
              <p className="text-xs text-neutral-500">
                Closing or refreshing this page clears the photo and result from memory.
              </p>
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "rounded-2xl border border-dashed p-8 text-center transition-colors sm:p-12",
              isDragging ? "border-lime-300/70 bg-lime-300/10" : "border-white/25 bg-black/30"
            )}
            onDragOver={(event) => {
              event.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setIsDragging(false)
              void handleFile(event.dataTransfer.files?.[0])
            }}
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-lime-300/10 ring-2 ring-lime-300/30">
              <Upload className="h-6 w-6 text-lime-300" />
            </div>
            <p className="text-base font-semibold text-white sm:text-lg">
              Drop a photo here, or choose one from your device
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              JPG, PNG, or WebP · up to 10 MB · one clear, front-facing face
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
            >
              <Upload className="h-4 w-4" />
              Upload a photo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ""
                void handleFile(file)
              }}
            />
            <p className="mx-auto mt-5 flex max-w-sm items-center justify-center gap-1.5 text-xs text-neutral-400">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-lime-300" />
              Runs 100% on your device — no uploads, no storage, no account needed.
            </p>
          </div>
        )}
      </div>
    </Root>
  )
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error("The selected file could not be read."))
    reader.readAsDataURL(file)
  })
}

function MeasurementStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5 p-4 text-center">
      <p className="text-xs uppercase tracking-wider text-neutral-400">{label}</p>
      <p className="mt-1 text-lg font-bold text-lime-300 sm:text-xl">{value}</p>
    </div>
  )
}

function RecommendationList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5 p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-lime-300">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-neutral-200">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-300" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Fully client-side face shape detector.
 *
 * Privacy contract (matches the actual behavior):
 * - The selected photo is read into a data: URL kept only in React state.
 *   There is no upload call, no /api/upload/init, and no storage request —
 *   the photo never leaves the page.
 * - Analysis runs in the browser via the shared MediaPipe Face Landmarker
 *   engine (lib/face-detect); the panel below renders its output.
 * - Nothing is persisted (no localStorage/sessionStorage/cookies). State is
 *   cleared on reset and dropped on unmount, so refreshing or closing the
 *   tab leaves no image or result behind.
 */

const MAX_FILE_BYTES = 10 * 1024 * 1024

/** 1x1 transparent GIF used only to warm the local engine after page load. */
const WARMUP_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

export type DetectorStatus = "idle" | "analyzing" | "done" | "error"

type FaceDetectorProps = {
  embedded?: boolean
  onStatusChange?: (status: DetectorStatus) => void
}

export function FaceDetector({ embedded = false, onStatusChange }: FaceDetectorProps) {
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null)
  const [result, setResult] = useState<FaceAnalysisResult | null>(null)
  const [status, setStatus] = useState<DetectorStatus>("idle")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Drop every in-memory image/result reference when the component unmounts
  // (page navigation, refresh, or tab close).
  useEffect(() => {
    return () => {
      setImageDataUrl(null)
      setResult(null)
      setErrorMessage(null)
      setStatus("idle")
    }
  }, [])

  // Warm the on-device engine once after the page loads so the MediaPipe
  // assets are fetched up front and analysis still completes if the user
  // goes offline afterwards. Best-effort: a 1x1 image contains no face, so
  // any outcome here is intentionally ignored.
  useEffect(() => {
    analyzeFaceImage(WARMUP_PIXEL).catch(() => {
      // Ignored on purpose; the first real analysis retries loading if needed.
    })
  }, [])

  useEffect(() => {
    onStatusChange?.(status)
  }, [onStatusChange, status])

  const reset = useCallback(() => {
    setImageDataUrl(null)
    setResult(null)
    setErrorMessage(null)
    setStatus("idle")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }, [])

  const handleFile = useCallback(async (file?: File | null) => {
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setStatus("error")
      setErrorMessage("Please choose an image file, such as JPG, PNG, or WebP.")
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setStatus("error")
      setErrorMessage("That photo is too large. Please pick an image under 10 MB.")
      return
    }

    setStatus("analyzing")
    setErrorMessage(null)
    setResult(null)

    try {
      // In-memory only: File -> data: URL -> local engine. No network upload.
      const dataUrl = await readFileAsDataUrl(file)
      setImageDataUrl(dataUrl)
      const analysis = await analyzeFaceImage(dataUrl)
      setResult(analysis)
      setStatus("done")
    } catch (error) {
      setImageDataUrl(null)
      setStatus("error")
      setErrorMessage(
        error instanceof FaceDetectError
          ? error.message
          : "Something went wrong while analyzing the photo. Please try again.",
      )
    }
  }, [])

  const topProbability = result
    ? Math.max(...FACE_SHAPE_KEYS.map((key) => result.probabilities[key]))
    : 0

  const Root = embedded ? "div" : "section"

  return (
    <Root
      id={embedded ? undefined : "detector"}
      className={cn(
        embedded ? "w-full" : "mx-auto max-w-4xl px-4 py-16 sm:py-20",
      )}
    >
      {!embedded && (
        <>
          <h2 className="mb-3 text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Detect Your Face Shape Right Here
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-relaxed text-neutral-300 sm:text-base">
            Upload a photo and MediaPipe Face Landmarker analyzes it entirely inside your browser:
            478 3D face landmarks, face shape, probabilities, measurements, and styling advice.
            Your photo never leaves this page.
          </p>
        </>
      )}

      <div
        className={cn(
          "w-full",
          !embedded &&
            "rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-4 sm:p-8",
        )}
      >
        {status === "analyzing" ? (
          <div role="status" className="rounded-2xl border border-white/25 bg-black/30 p-8 text-center sm:p-12">
            <Loader2 className="mx-auto mb-4 h-10 w-10 animate-spin text-lime-300" />
            <p className="text-base font-semibold text-white sm:text-lg">
              Analyzing your face shape…
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              Running MediaPipe Face Landmarker locally in your browser.
            </p>
          </div>
        ) : status === "error" ? (
          <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-8 text-center sm:p-12">
            <AlertCircle className="mx-auto mb-4 h-10 w-10 text-red-300" />
            <p className="text-base font-semibold text-white sm:text-lg">
              We couldn&apos;t analyze that photo
            </p>
            <p className="mx-auto mt-1 max-w-md text-sm text-red-200/90">{errorMessage}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
              Try another photo
            </button>
          </div>
        ) : result && imageDataUrl ? (
          <div>
            {/* Detected face shape summary */}
            <div className="grid gap-4 sm:grid-cols-[200px_1fr]">
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-black/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageDataUrl}
                  alt="Photo used for the face shape analysis"
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center rounded-2xl border border-white/20 bg-black/40 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-lime-300">
                  Detected face shape
                </p>
                <p className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                  {FACE_SHAPE_LABELS[result.shape.faceShape]}
                </p>
                <p className="mt-2 text-sm text-neutral-300">
                  Best match confidence: {(topProbability * 100).toFixed(1)}%
                </p>
                <p className="mt-4 flex items-center gap-1.5 text-xs text-neutral-400">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-lime-300" />
                  Analyzed locally in your browser — nothing was uploaded or stored.
                </p>
              </div>
            </div>

            {/* Probability distribution over the six face shapes */}
            <div className="mt-4 rounded-2xl border border-white/20 bg-black/40 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Face shape probabilities
              </h3>
              <div className="mt-4 space-y-3">
                {FACE_SHAPE_KEYS.map((key: FaceShapeKey) => {
                  const percent = result.probabilities[key] * 100
                  const isTop = key === result.shape.faceShape
                  return (
                    <div key={key}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className={cn("font-medium", isTop ? "text-lime-300" : "text-neutral-300")}>
                          {FACE_SHAPE_LABELS[key]}
                          {isTop ? " · best match" : ""}
                        </span>
                        <span className="text-neutral-400">{percent.toFixed(1)}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={cn("h-full rounded-full", isTop ? "bg-lime-400" : "bg-white/30")}
                          style={{ width: `${Math.max(percent, 2)}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Face measurements */}
            <div className="mt-4 rounded-2xl border border-white/20 bg-black/40 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Face measurements
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <MeasurementStat
                  label="Length / width"
                  value={`${result.measurements.faceLengthRatio.toFixed(2)} : 1`}
                />
                <MeasurementStat
                  label="Forehead"
                  value={`${Math.round(result.measurements.foreheadWidthRatio * 100)}%`}
                />
                <MeasurementStat
                  label="Cheekbones"
                  value={`${Math.round(result.measurements.cheekboneWidthRatio * 100)}%`}
                />
                <MeasurementStat
                  label="Jaw"
                  value={`${Math.round(result.measurements.jawWidthRatio * 100)}%`}
                />
              </div>
              <p className="mt-3 text-xs text-neutral-500">
                Widths are relative to the widest of forehead, cheekbones, and jaw (100% = widest band).
              </p>
            </div>

            {/* Styling recommendations */}
            <div className="mt-4 rounded-2xl border border-white/20 bg-black/40 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Style recommendations for your {FACE_SHAPE_LABELS[result.shape.faceShape]} face shape
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <RecommendationList title="Haircuts" items={result.recommendations.haircuts} />
                <RecommendationList title="Beards" items={result.recommendations.beards} />
                <RecommendationList title="Glasses" items={result.recommendations.glasses} />
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                Analyze another photo
              </button>
              <p className="text-xs text-neutral-500">
                Closing or refreshing this page clears the photo and result from memory.
              </p>
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "rounded-2xl border border-dashed p-8 text-center transition-colors sm:p-12",
              isDragging ? "border-lime-300/70 bg-lime-300/10" : "border-white/25 bg-black/30"
            )}
            onDragOver={(event) => {
              event.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setIsDragging(false)
              void handleFile(event.dataTransfer.files?.[0])
            }}
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-lime-300/10 ring-2 ring-lime-300/30">
              <Upload className="h-6 w-6 text-lime-300" />
            </div>
            <p className="text-base font-semibold text-white sm:text-lg">
              Drop a photo here, or choose one from your device
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              JPG, PNG, or WebP · up to 10 MB · one clear, front-facing face
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
            >
              <Upload className="h-4 w-4" />
              Upload a photo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ""
                void handleFile(file)
              }}
            />
            <p className="mx-auto mt-5 flex max-w-sm items-center justify-center gap-1.5 text-xs text-neutral-400">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-lime-300" />
              Runs 100% on your device — no uploads, no storage, no account needed.
            </p>
          </div>
        )}
      </div>
    </Root>
  )
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error("The selected file could not be read."))
    reader.readAsDataURL(file)
  })
}

function MeasurementStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5 p-4 text-center">
      <p className="text-xs uppercase tracking-wider text-neutral-400">{label}</p>
      <p className="mt-1 text-lg font-bold text-lime-300 sm:text-xl">{value}</p>
    </div>
  )
}

function RecommendationList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5 p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-lime-300">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-neutral-200">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-300" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
