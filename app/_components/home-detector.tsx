"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { Camera, Eye, Info, ScanFace, Scissors, ShieldCheck, Sun, Upload } from "lucide-react"
import {
  analyzeFaceImage,
  FACE_SHAPE_KEYS,
  FACE_SHAPE_LABELS,
  type FaceAnalysisResult,
  type FaceShapeConfidences,
  type FaceShapeKey,
} from "@/lib/face-detect"

/**
 * Hands-on detector zone for the homepage, rendered directly below the hero
 * upload area. It adds:
 * - the four shooting tips next to the upload actions,
 * - a "use camera" direct capture option (`capture="user"` opens the front
 *   camera on mobile phones),
 * - an example-results block so users see the output style before uploading,
 * - the six-shape confidence result view (percentages sum to 100, the primary
 *   result is emphasized, and every score links to its guide pages),
 * - method, authorship, and privacy-promise copy.
 *
 * Detection reuses the local `analyzeFaceImage` pipeline, so photo bytes never
 * leave the browser tab.
 */

const SHOOTING_TIPS = [
  {
    icon: ScanFace,
    title: "Face the camera straight on",
    body: "Neutral expression, glasses off, full face in frame — no turning or tilting.",
  },
  {
    icon: Sun,
    title: "Shoot in even lighting",
    body: "Face a window or soft front light so neither side of the jaw sits in shadow.",
  },
  {
    icon: Scissors,
    title: "Pull your hair back",
    body: "Keep the hairline and jaw outline visible; hair hides the landmarks being measured.",
  },
  {
    icon: Eye,
    title: "Hold the camera at eye level",
    body: "Lens at eye height, looking straight into it — high or low angles distort proportions.",
  },
]

/** Sample distribution for the pre-upload example block (the values sum to 100). */
const EXAMPLE_CONFIDENCES: FaceShapeConfidences = {
  oval: 38,
  round: 11,
  square: 16,
  heart: 12,
  diamond: 9,
  oblong: 14,
}

const faceShapeGuideHref = (key: FaceShapeKey) => `/face-shape-guide#${key}`
const hairstyleGuideHref = (key: FaceShapeKey) => `/mens-hairstyles-by-face-shape#${key}`

export function HomeDetector() {
  const [result, setResult] = useState<FaceAnalysisResult | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const cameraInputRef = useRef<HTMLInputElement | null>(null)

  async function handleFile(file: File | null | undefined) {
    if (!file || analyzing) return
    setAnalyzing(true)
    setError(null)
    try {
      setResult(await analyzeFaceImage(file))
    } catch (detectError) {
      setResult(null)
      setError(
        detectError instanceof Error
          ? detectError.message
          : "That photo could not be analyzed. Try another clear, front-facing shot.",
      )
    } finally {
      setAnalyzing(false)
      // Reset the inputs so choosing the same file again still fires a change event.
      if (fileInputRef.current) fileInputRef.current.value = ""
      if (cameraInputRef.current) cameraInputRef.current.value = ""
    }
  }

  return (
    <section id="home-detector" className="mx-auto w-full max-w-4xl px-4 pb-10 sm:pb-14">
      <div className="rounded-2xl border-2 border-dashed border-studio-sage bg-studio-wash p-6 sm:p-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-studio-mint ring-2 ring-studio-sage/40">
            <ScanFace className="h-6 w-6 text-studio-forest" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-studio-ink sm:text-2xl">
            Upload a photo — or shoot one with your camera
          </h2>
          <p className="max-w-md text-sm text-studio-muted">
            One clear, front-facing photo is enough. The photo is measured in your browser and never
            leaves your device.
          </p>
          <div className="mt-1 flex flex-col items-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={analyzing}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Upload a photo
            </button>
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              disabled={analyzing}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-studio-forest bg-studio-paper px-6 py-2.5 text-sm font-semibold text-studio-forest transition hover:bg-studio-mint disabled:opacity-60"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Use camera
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(event) => handleFile(event.target.files?.[0])}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="user"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(event) => handleFile(event.target.files?.[0])}
          />
          <p className="text-xs text-studio-muted">
            On phones, “Use camera” opens the front camera so you can shoot directly; on desktop it
            opens a photo picker.
          </p>
        </div>

        <div className="mt-6 border-t border-studio-rule pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-studio-link">
            Four tips for a photo that measures well
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {SHOOTING_TIPS.map((tip) => (
              <li
                key={tip.title}
                className="flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-paper px-4 py-3"
              >
                <tip.icon className="mt-0.5 h-4 w-4 shrink-0 text-studio-forest" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-studio-ink">{tip.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-studio-muted">{tip.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {analyzing && (
        <p className="mt-4 text-center text-sm font-medium text-studio-forest" role="status">
          Measuring your face locally — 478 landmarks, usually a few seconds. Your photo stays on this
          device.
        </p>
      )}

      {error && (
        <p className="mt-4 text-center text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      {!result && !analyzing && (
        <div className="mt-6 rounded-2xl border border-studio-rule bg-studio-mist p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-studio-ink sm:text-xl">
              Example result — what you will get
            </h3>
            <span className="rounded-full bg-studio-mint px-3 py-1 text-xs font-semibold uppercase tracking-wider text-studio-forest">
              Sample data
            </span>
          </div>
          <p className="mt-2 text-sm text-studio-muted">
            Before you upload anything, this is the exact output style: all six face shapes scored as
            percentages that add up to 100, your primary shape highlighted, and every score linked to
            its face-shape page and hairstyle guide.
          </p>
          <div className="mt-5">
            <ConfidenceBars confidences={EXAMPLE_CONFIDENCES} primary="oval" />
          </div>
        </div>
      )}

      {result && (
        <div className="mt-6 rounded-2xl border border-studio-forest bg-studio-paper p-6 sm:p-8">
          <h3 className="text-lg font-bold text-studio-ink sm:text-xl">
            Your face shape: {FACE_SHAPE_LABELS[result.shape.faceShape]} ({result.confidence}% match)
          </h3>
          <p className="mt-2 text-sm text-studio-muted">
            All six shapes were scored from your photo&apos;s measurements; the primary result is
            highlighted. Torn between two shapes? Compare their percentages, then re-shoot with the
            tips above — every score links to the matching guides.
          </p>
          <div className="mt-5">
            <ConfidenceBars confidences={result.confidences} primary={result.shape.faceShape} />
          </div>

          <div className="mt-6 grid gap-5 border-t border-studio-rule pt-5 text-sm sm:grid-cols-3">
            <div>
              <p className="font-semibold text-studio-ink">Haircuts that fit</p>
              <ul className="mt-1 space-y-1 text-studio-muted">
                {result.recommendations.haircuts.map((cut) => (
                  <li key={cut}>{cut}</li>
                ))}
              </ul>
              <Link
                href={hairstyleGuideHref(result.shape.faceShape)}
                className="mt-2 inline-block text-xs text-studio-link underline hover:text-studio-link"
              >
                Full haircut guide ↗
              </Link>
            </div>
            <div>
              <p className="font-semibold text-studio-ink">Beard direction</p>
              <ul className="mt-1 space-y-1 text-studio-muted">
                {result.recommendations.beards.map((beard) => (
                  <li key={beard}>{beard}</li>
                ))}
              </ul>
              <Link
                href="/beard-styles-by-face-shape"
                className="mt-2 inline-block text-xs text-studio-link underline hover:text-studio-link"
              >
                Beard styles by face shape ↗
              </Link>
            </div>
            <div>
              <p className="font-semibold text-studio-ink">Glasses direction</p>
              <ul className="mt-1 space-y-1 text-studio-muted">
                {result.recommendations.glasses.map((frame) => (
                  <li key={frame}>{frame}</li>
                ))}
              </ul>
              <Link
                href="/blog#glasses"
                className="mt-2 inline-block text-xs text-studio-link underline hover:text-studio-link"
              >
                Glasses guide ↗
              </Link>
            </div>
          </div>

          <p className="mt-5 text-xs text-studio-muted">
            This result was computed on your device and disappears when you close or refresh the tab.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-studio-rule bg-studio-wash p-5">
          <ShieldCheck className="h-5 w-5 text-studio-forest" aria-hidden="true" />
          <h3 className="mt-2 text-sm font-bold text-studio-ink">Privacy promise: photos never upload</h3>
          <p className="mt-1 text-xs leading-relaxed text-studio-muted">
            Detection runs entirely in your browser. Your photo is processed in memory on your own
            device — never uploaded, stored, or sent to any server — and it is cleared when you close
            or refresh the tab.
          </p>
        </div>
        <div className="rounded-2xl border border-studio-rule bg-studio-wash p-5">
          <ScanFace className="h-5 w-5 text-studio-forest" aria-hidden="true" />
          <h3 className="mt-2 text-sm font-bold text-studio-ink">Method: measured, not guessed</h3>
          <p className="mt-1 text-xs leading-relaxed text-studio-muted">
            Google&apos;s open-source MediaPipe Face Landmarker tracks 478 facial landmarks. The
            classifier measures face length, forehead, cheekbone, and jaw widths plus jaw and chin
            shape, then scores all six shapes into percentages that sum to 100.
          </p>
        </div>
        <div className="rounded-2xl border border-studio-rule bg-studio-wash p-5">
          <Info className="h-5 w-5 text-studio-forest" aria-hidden="true" />
          <h3 className="mt-2 text-sm font-bold text-studio-ink">Who is behind this</h3>
          <p className="mt-1 text-xs leading-relaxed text-studio-muted">
            Written and maintained by the YourFace men&apos;s-grooming editorial team. The shape
            profiles are calibrated from MediaPipe&apos;s published landmark model — no personal
            photos or results are used, sold, or shared.
          </p>
        </div>
      </div>
    </section>
  )
}

function ConfidenceBars({
  confidences,
  primary,
}: {
  confidences: FaceShapeConfidences
  primary: FaceShapeKey
}) {
  const total = FACE_SHAPE_KEYS.reduce((sum, key) => sum + (confidences[key] ?? 0), 0)

  return (
    <div>
      <ul className="space-y-2.5">
        {FACE_SHAPE_KEYS.map((key) => {
          const pct = Math.min(100, Math.max(0, Math.round(confidences[key] ?? 0)))
          const isPrimary = key === primary
          return (
            <li
              key={key}
              className={
                isPrimary
                  ? "rounded-xl border border-studio-forest bg-studio-mint px-4 py-3"
                  : "rounded-xl border border-studio-rule/50 px-4 py-3"
              }
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={
                    isPrimary
                      ? "text-sm font-bold text-studio-ink"
                      : "text-sm font-medium text-studio-muted"
                  }
                >
                  {FACE_SHAPE_LABELS[key]}
                  {isPrimary && (
                    <span className="ml-2 rounded-full bg-studio-forest px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      Best match
                    </span>
                  )}
                </span>
                <span
                  className={
                    isPrimary ? "text-base font-bold text-studio-ink" : "text-sm text-studio-muted"
                  }
                >
                  {pct}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-studio-rule/60">
                <div
                  className={
                    isPrimary
                      ? "h-full rounded-full bg-studio-forest"
                      : "h-full rounded-full bg-studio-sage/70"
                  }
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed">
                <Link
                  href={faceShapeGuideHref(key)}
                  className="text-studio-link underline hover:text-studio-link"
                >
                  {FACE_SHAPE_LABELS[key]} face shape guide
                </Link>
                <span className="mx-2 text-studio-rule">·</span>
                <Link
                  href={hairstyleGuideHref(key)}
                  className="text-studio-link underline hover:text-studio-link"
                >
                  Haircuts for {FACE_SHAPE_LABELS[key].toLowerCase()} faces
                </Link>
              </p>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-xs text-studio-muted">
        The six percentages always add up to {total}%, so read them as relative shares rather than
        absolutes.
      </p>
    </div>
  )
}
