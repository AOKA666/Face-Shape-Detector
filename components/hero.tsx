"use client"

import Image from "next/image"
import type React from "react"
import { useState, useCallback, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Hourglass, Upload, X } from "lucide-react"
import { track } from "@/lib/analytics"
import { useResultView } from "@/lib/analytics/useResultView"
import {
  analyzeFaceImage,
  FACE_SHAPE_LABELS,
  type FaceAnalysisResult,
} from "@/lib/face-detect"

const MAX_UPLOAD_SIDE = 1024

const ANALYTICS_SITE = "yourface.online"
const ANALYTICS_TOOL = "face_shape"
const ANALYTICS_VARIANT = process.env.NEXT_PUBLIC_EXPERIMENT_VARIANT

const probabilityKeyOrder = ["oval", "round", "square", "heart", "diamond", "oblong"] as const

function generateAnalysisId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

async function resizeImageFile(
  file: File,
  maxSide = MAX_UPLOAD_SIDE
): Promise<{ dataUrl: string; width: number; height: number }> {
  const bitmap = await createImageBitmap(file)
  const longest = Math.max(bitmap.width, bitmap.height)
  let targetWidth = bitmap.width
  let targetHeight = bitmap.height

  if (longest > maxSide) {
    const ratio = maxSide / longest
    targetWidth = Math.max(1, Math.round(bitmap.width * ratio))
    targetHeight = Math.max(1, Math.round(bitmap.height * ratio))
  }

  const canvas = document.createElement("canvas")
  canvas.width = targetWidth
  canvas.height = targetHeight
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = "high"
    ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight)
  }
  bitmap.close()

  return {
    dataUrl: canvas.toDataURL("image/jpeg", 0.95),
    width: targetWidth,
    height: targetHeight,
  }
}

function formatRatio(value: number): string {
  return `${value.toFixed(2)} : 1.00`
}

function ProbabilityBars({ probabilities }: { probabilities: FaceAnalysisResult["probabilities"] }) {
  const entries = probabilityKeyOrder.map((key) => ({
    key,
    label: FACE_SHAPE_LABELS[key],
    value: probabilities[key] ?? 0,
  }))

  return (
    <div className="space-y-3">
      {entries.map(({ key, label, value }) => {
        const percent = Math.round(value * 1000) / 10
        return (
          <div
            key={key}
            className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-white/60"
          >
            <span className="w-20 text-left text-[11px]">{label}</span>
            <div className="flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-1 rounded-full bg-amber-400"
                style={{ width: `${Math.min(Math.max(percent, 0), 100)}%` }}
              />
            </div>
            <span className="text-[11px] text-white">{`${percent}%`}</span>
          </div>
        )
      })}
    </div>
  )
}

function MeasurementGrid({ measurements }: { measurements: FaceAnalysisResult["measurements"] }) {
  const entries: [string, string][] = [
    ["Face length / width", formatRatio(measurements.faceLengthRatio)],
    ["Forehead / width", formatRatio(measurements.foreheadWidthRatio)],
    ["Cheekbone / width", formatRatio(measurements.cheekboneWidthRatio)],
    ["Jaw / width", formatRatio(measurements.jawWidthRatio)],
  ]

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {entries.map(([label, value]) => (
        <div
          key={label}
          className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-xs text-white/60"
        >
          <p className="text-[11px] uppercase tracking-wide text-white/50">{label}</p>
          <p className="mt-1 text-base font-semibold text-white">{value}</p>
        </div>
      ))}
    </div>
  )
}

function RecommendationList({ title, items }: { title: string; items: string[] }) {
  if (!items?.length) return null
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">{title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] text-white/70">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export function Hero() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [result, setResult] = useState<FaceAnalysisResult | null>(null)
  const [analysisId, setAnalysisId] = useState<string | null>(null)
  const [analysisStartAt, setAnalysisStartAt] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const fileInputId = "hero-upload-input"
  const uploadViewTracked = useRef(false)
  const analyticsVariant = ANALYTICS_VARIANT ?? undefined
  const isAnalyzing = loading

  useEffect(() => {
    if (uploadViewTracked.current) return
    track("upload_view", { site: ANALYTICS_SITE, placement: "hero_upload", variant: analyticsVariant, tool: ANALYTICS_TOOL })
    uploadViewTracked.current = true
  }, [analyticsVariant])

  const analyzeLocally = useCallback(
    async (dataUrl: string) => {
      const newAnalysisId = generateAnalysisId()
      setAnalysisId(newAnalysisId)
      setAnalysisStartAt(Date.now())
      setResult(null)
      setError(null)
      setLoading(true)
      track("upload_start", {
        site: ANALYTICS_SITE,
        analysis_id: newAnalysisId,
        tool: ANALYTICS_TOOL,
        variant: analyticsVariant,
        startAt: Date.now(),
      })
      try {
        const localResult = await analyzeFaceImage(dataUrl)
        setResult(localResult)
      } catch (err) {
        const message =
          err instanceof Error && err.message
            ? err.message
            : "Could not analyze this photo. Please try another clear, front-facing photo."
        setError(message)
      } finally {
        setLoading(false)
      }
    },
    [analyticsVariant]
  )

  const processFile = useCallback(
    async (file: File | null) => {
      if (!file) return
      setError(null)
      setResult(null)
      try {
        const prepared = await resizeImageFile(file, MAX_UPLOAD_SIDE)
        setUploadedImage(prepared.dataUrl)
        await analyzeLocally(prepared.dataUrl)
      } catch (err) {
        const message =
          err instanceof Error && err.message
            ? err.message
            : "Could not process the image. Please try another photo."
        setError(message)
        setLoading(false)
      }
    },
    [analyzeLocally]
  )

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault()
      setIsDragging(false)
      const file = event.dataTransfer.files[0]
      if (file && file.type.startsWith("image/")) {
        void processFile(file)
      }
    },
    [processFile]
  )

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
  }, [])

  const handleFileSelect = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (file && file.type.startsWith("image/")) {
        void processFile(file)
      }
    },
    [processFile]
  )

  const triggerFilePicker = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const clearImage = useCallback(() => {
    setUploadedImage(null)
    setResult(null)
    setAnalysisId(null)
    setAnalysisStartAt(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }, [])

  useResultView({
    analysisId,
    result,
    startAt: analysisStartAt,
    variant: analyticsVariant,
    site: ANALYTICS_SITE,
    tool: ANALYTICS_TOOL,
  })

  const bestShapeLabel = result ? FACE_SHAPE_LABELS[result.shape.faceShape] : null

  const uploadDropArea = (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`rounded-2xl border border-dashed bg-white/5 p-3 sm:p-6 transition ${
        isDragging ? "border-lime-400 bg-lime-400/10" : "border-white/20"
      }`}
    >
      <label
        htmlFor={fileInputId}
        className="flex flex-col items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-white/70 cursor-pointer"
        onClick={(event) => {
          event.preventDefault()
          triggerFilePicker()
        }}
      >
        <Upload className="h-8 w-8 sm:h-10 sm:w-10 text-lime-300" />
        <span className="hidden sm:block">Drag or click to upload a photo</span>
        <span className="block sm:hidden">Tap to upload a photo</span>
        <span className="text-[10px] sm:text-xs text-white/50">Supports JPG / PNG — analyzed privately in your browser</span>
      </label>
    </div>
  )

  const initialLayout = (
    <div className="mx-auto mt-4 grid max-w-5xl gap-4 sm:mt-12 sm:gap-6 lg:gap-4 lg:grid-cols-2 items-stretch justify-center">
      <div className="relative h-full min-h-[280px] sm:min-h-[420px] overflow-hidden">
        <Image
          src="/display.png"
          alt="Face shape detector preview"
          fill
          className="object-contain"
          sizes="(min-width: 1024px) 50vw, 100vw"
          style={{ objectFit: "contain" }}
        />
      </div>
      <div
        id="upload-box"
        className="relative h-full min-h-[280px] sm:min-h-[420px] rounded-[32px] border border-white/10 bg-neutral-900/80 p-4 sm:p-6 backdrop-blur-sm flex flex-col items-center justify-center gap-5 scroll-mt-24 sm:scroll-mt-28"
      >
        <h3 className="mb-2 sm:mb-4 text-center text-xs sm:text-sm font-medium uppercase tracking-wider text-lime-300/80">
          Upload a photo to detect your face shape online
        </h3>
        {uploadDropArea}
        <p className="text-[11px] text-white/50">Your photo never leaves your device.</p>
      </div>
    </div>
  )

  const analysisLayout = (
    <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      {/* Left Column: Image + Result Summary */}
      <div className="space-y-6 rounded-3xl border border-white/10 bg-neutral-900/80 p-6 shadow-2xl shadow-black/40">
        <div
          className="group relative aspect-[3/4] mx-auto max-h-[360px] max-w-[320px] overflow-hidden rounded-3xl border border-white/5"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          {uploadedImage && (
            <Image
              src={uploadedImage}
              alt="Uploaded face"
              fill
              className="object-contain bg-black"
              priority
              sizes="(min-width: 1024px) 25vw, 80vw"
              style={{ objectFit: "contain" }}
            />
          )}
          {uploadedImage && loading && (
            <div className="scan-overlay">
              <div className="scan-line" />
              <div className="scan-line scan-line--secondary" />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-white/80">Photo loaded — analyzed locally in your browser</p>
          <div className="flex gap-3">
            <Button
              size="sm"
              variant="outline"
              onClick={triggerFilePicker}
              className="border-white/10 bg-transparent text-white hover:border-white/40"
            >
              Replace photo
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={clearImage}
              className="border-white/10 bg-transparent text-white hover:border-white/40"
            >
              <X className="mr-2 h-4 w-4" />
              Clear
            </Button>
          </div>
        </div>

        <Button
          className="w-full bg-lime-400 text-black hover:bg-lime-300"
          disabled={!uploadedImage || loading}
          onClick={() => {
            if (uploadedImage) {
              void analyzeLocally(uploadedImage)
            }
          }}
        >
          {loading ? "Analyzing..." : result ? "Re-run analysis" : "Run analysis"}
        </Button>
        {error && <p className="text-sm text-red-400">{error}</p>}

        {!isAnalyzing && result && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-white/50">Analysis results</p>
                <p className="text-2xl font-semibold text-white">Face Shape Summary</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/50">Detected</p>
                <p className="text-3xl font-bold text-lime-300">{bestShapeLabel ?? "--"}</p>
              </div>
            </div>
            <MeasurementGrid measurements={result.measurements} />
          </div>
        )}
      </div>

      {/* Right Column: Result details */}
      <div className="space-y-6 rounded-3xl border border-white/10 bg-neutral-950/60 p-6 shadow-2xl shadow-black/40">
        {isAnalyzing ? (
          <div className="flex h-full flex-col items-center justify-center gap-6 py-16 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">analyzing...</p>
            <p className="text-sm text-white/50">Running on-device detection, please wait...</p>
            <Hourglass className="h-14 w-14 text-white/70 hourglass-spin" />
          </div>
        ) : result ? (
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-white">Shape probabilities</p>
              <div className="mt-3">
                <ProbabilityBars probabilities={result.probabilities} />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Facial measurements</p>
              <div className="mt-3">
                <MeasurementGrid measurements={result.measurements} />
              </div>
            </div>
            <div className="space-y-5 rounded-3xl border border-white/5 bg-neutral-950/30 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white">Styling recommendations</p>
                {bestShapeLabel && (
                  <span className="rounded-full bg-lime-500/20 px-3 py-1 text-[11px] font-semibold text-lime-300">
                    {bestShapeLabel}
                  </span>
                )}
              </div>
              <RecommendationList title="Haircuts" items={result.recommendations.haircuts} />
              <RecommendationList title="Beards" items={result.recommendations.beards} />
              <RecommendationList title="Glasses" items={result.recommendations.glasses} />
            </div>
          </div>
        ) : (
          <p className="text-sm text-white/60">Upload a photo to start the local analysis.</p>
        )}
      </div>
    </div>
  )

  return (
    <>
      <section
        id="hero"
        className="relative isolate overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-950 to-black scroll-mt-20"
      >
        <div className="container mx-auto px-4 py-4 sm:py-16">
          {uploadedImage && (
            <div className="flex justify-start mb-8">
              <button
                type="button"
                onClick={clearImage}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-lime-400 hover:text-lime-200"
              >
                ← Return home
              </button>
            </div>
          )}
          <div className="text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-lime-300">Male-first face shape detector</p>
            <h1 className="mt-2 sm:mt-6 text-2xl sm:text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Face Shape Detector for Men: Haircuts, Beards, and Glasses
            </h1>
            <p className="mx-auto mt-2 sm:mt-4 max-w-3xl text-sm text-white/70 sm:text-base lg:text-lg">
              Upload a clear photo for more accurate face shape analysis, then use the result to choose better men&apos;s haircuts, beard styles, and glasses without guessing.
            </p>
          </div>
          <input
            id={fileInputId}
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleFileSelect}
            className="hidden"
          />
          {uploadedImage ? analysisLayout : initialLayout}
        </div>
      </section>
      <style jsx>{`
        .scan-overlay {
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
          overflow: hidden;
          background: radial-gradient(circle at 50% 50%, rgba(163, 230, 53, 0.1), transparent 55%);
        }

        .scan-line {
          position: absolute;
          left: 0;
          right: 0;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(180deg, transparent, rgba(163, 230, 53, 1), transparent);
          box-shadow: 0 0 30px rgba(163, 230, 53, 0.6), 0 0 60px rgba(163, 230, 53, 0.4);
          animation: scanMotion 2.4s linear infinite;
        }

        .scan-line--secondary {
          animation-delay: 1.1s;
          opacity: 0.6;
        }

        @keyframes scanMotion {
          0% {
            transform: translateY(-120%);
          }
          100% {
            transform: translateY(120%);
          }
        }

        .hourglass-spin {
          animation: hourglassRotate 1.4s linear infinite;
        }

        @keyframes hourglassRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  )
}
