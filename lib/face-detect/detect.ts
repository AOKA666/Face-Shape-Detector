import { classifyFaceShape } from "./classifier"
import { getSharedFaceEngine } from "./engine"
import { FaceDetectError } from "./errors"
import { computeFaceMeasurements } from "./measurements"
import { getFaceRecommendations } from "./recommendations"
import type { FaceAnalysisResult } from "./types"

/**
 * Entry point for the local face shape analysis pipeline.
 *
 * Privacy contract:
 * - Inputs are memory-only: a Blob/File (turned into a short-lived blob: URL,
 *   revoked right after inference) or a data:/blob: URL string.
 * - Remote http(s) URLs are rejected so the engine can never download photo
 *   content, and nothing here uploads photo content either. The only network
 *   traffic is one-time asset loading handled by engine.ts.
 * - Results are returned to the caller; nothing is persisted by this module.
 */
export type FaceImageInput = Blob | string

const IN_MEMORY_URL_PATTERN = /^(data:image\/|blob:)/i

export async function analyzeFaceImage(input: FaceImageInput): Promise<FaceAnalysisResult> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new FaceDetectError(
      "unsupported-environment",
      "analyzeFaceImage must run in the browser so photo bytes never leave the page.",
    )
  }
  if (!input) {
    throw new FaceDetectError("detection-failed", "No image was provided.")
  }
  if (typeof input === "string" && !IN_MEMORY_URL_PATTERN.test(input)) {
    throw new FaceDetectError(
      "detection-failed",
      "Only in-memory images (Blob/File or data:/blob: URL) are supported.",
    )
  }

  const objectUrl = typeof input === "string" ? null : URL.createObjectURL(input)
  const image = new Image()

  try {
    await loadImageElement(image, typeof input === "string" ? input : (objectUrl as string))

    const engine = getSharedFaceEngine()
    const landmarks = await engine.detectLandmarks(image)

    const measurements = computeFaceMeasurements(landmarks, {
      width: image.naturalWidth,
      height: image.naturalHeight,
    })
    const { faceShape, probabilities, confidences } = classifyFaceShape(measurements)

    return {
      shape: { faceShape },
      probabilities,
      confidences,
      confidence: confidences[faceShape],
      measurements,
      recommendations: getFaceRecommendations(faceShape),
    }
  } finally {
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl)
    }
    image.onload = null
    image.onerror = null
  }
}

function loadImageElement(image: HTMLImageElement, src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    image.onload = () => resolve()
    image.onerror = () => {
      image.onload = null
      reject(new FaceDetectError("detection-failed", "The selected file could not be decoded as an image."))
    }
    image.src = src
  })
}
