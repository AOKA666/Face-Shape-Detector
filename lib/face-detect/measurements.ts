import { FaceDetectError } from "./errors"
import type { FaceMeasurements } from "./types"

/** One normalized landmark as returned by MediaPipe Face Landmarker (x/y in [0,1] image space). */
export interface LandmarkPoint {
  x: number
  y: number
  z?: number
}

export interface ImageDimensions {
  width: number
  height: number
}

/**
 * Landmark indices (MediaPipe FaceMesh topology, 468 face points + 10 iris
 * points). All measurements use x/y only so the numbers stay stable for
 * front-facing photos.
 */
export const LANDMARK_INDICES = {
  /** Top of the forehead on the face outline. */
  foreheadTop: 10,
  /** Bottom of the chin. */
  chinBottom: 152,
  /** Left temple (upper face outline). */
  templeLeft: 21,
  /** Right temple (upper face outline). */
  templeRight: 251,
  /** Left cheekbone (widest outline point at eye level). */
  cheekboneLeft: 234,
  /** Right cheekbone. */
  cheekboneRight: 454,
  /** Left jaw angle. */
  jawLeft: 172,
  /** Right jaw angle. */
  jawRight: 397,
  /** Contour points immediately above the jaw angles. */
  jawUpperLeft: 58,
  jawUpperRight: 288,
  /** Contour points immediately below the jaw angles. */
  jawLowerLeft: 136,
  jawLowerRight: 365,
  /** Three symmetric bands between the jaw angles and the chin. */
  lowerFaceLeftA: 150,
  lowerFaceRightA: 379,
  lowerFaceLeftB: 149,
  lowerFaceRightB: 378,
  lowerFaceLeftC: 176,
  lowerFaceRightC: 400,
  /** Contour points immediately beside the bottom-center chin point. */
  chinLeft: 148,
  chinRight: 377,
} as const

const MIN_LANDMARKS = 468

function distance2D(a: LandmarkPoint, b: LandmarkPoint, image: ImageDimensions): number {
  // MediaPipe normalizes x by image width and y by image height. Comparing
  // those normalized axes directly makes portrait photos look artificially
  // short and landscape photos look artificially long. Convert both axes back
  // to the same pixel coordinate system before measuring facial proportions.
  return Math.hypot((a.x - b.x) * image.width, (a.y - b.y) * image.height)
}

function jawCornerSharpness(
  upper: LandmarkPoint,
  corner: LandmarkPoint,
  lower: LandmarkPoint,
  image: ImageDimensions,
): number {
  const upperX = (upper.x - corner.x) * image.width
  const upperY = (upper.y - corner.y) * image.height
  const lowerX = (lower.x - corner.x) * image.width
  const lowerY = (lower.y - corner.y) * image.height
  const denominator = Math.hypot(upperX, upperY) * Math.hypot(lowerX, lowerY)
  if (!(denominator > 0)) return 0

  const cosine = Math.max(-1, Math.min(1, (upperX * lowerX + upperY * lowerY) / denominator))
  const angle = Math.acos(cosine)

  // A perfectly straight contour is 0; a 90-degree corner is 1.
  return Math.max(0, Math.min(1, (Math.PI - angle) / (Math.PI / 2)))
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}

/**
 * Converts raw landmarks into the width/length ratios consumed by the
 * classifier and displayed as face measurements in the result panel.
 */
export function computeFaceMeasurements(
  landmarks: LandmarkPoint[],
  image: ImageDimensions,
): FaceMeasurements {
  if (!Array.isArray(landmarks) || landmarks.length < MIN_LANDMARKS) {
    throw new FaceDetectError(
      "detection-failed",
      `Expected at least ${MIN_LANDMARKS} face landmarks but received ${landmarks?.length ?? 0}.`,
    )
  }

  if (
    !Number.isFinite(image?.width) ||
    !Number.isFinite(image?.height) ||
    image.width <= 0 ||
    image.height <= 0
  ) {
    throw new FaceDetectError(
      "detection-failed",
      "The decoded image dimensions are invalid, so its facial proportions cannot be measured.",
    )
  }

  const at = (index: number) => landmarks[index]

  const faceLength = distance2D(
    at(LANDMARK_INDICES.foreheadTop),
    at(LANDMARK_INDICES.chinBottom),
    image,
  )
  const foreheadWidth = distance2D(
    at(LANDMARK_INDICES.templeLeft),
    at(LANDMARK_INDICES.templeRight),
    image,
  )
  const cheekboneWidth = distance2D(
    at(LANDMARK_INDICES.cheekboneLeft),
    at(LANDMARK_INDICES.cheekboneRight),
    image,
  )
  const jawWidth = distance2D(
    at(LANDMARK_INDICES.jawLeft),
    at(LANDMARK_INDICES.jawRight),
    image,
  )

  const faceWidth = Math.max(foreheadWidth, cheekboneWidth, jawWidth)

  if (!(faceWidth > 0) || !(faceLength > 0)) {
    throw new FaceDetectError(
      "detection-failed",
      "Face landmarks collapsed into a zero-size region; the photo is likely too small or too blurry.",
    )
  }

  const jawAngularScore =
    (jawCornerSharpness(
      at(LANDMARK_INDICES.jawUpperLeft),
      at(LANDMARK_INDICES.jawLeft),
      at(LANDMARK_INDICES.jawLowerLeft),
      image,
    ) +
      jawCornerSharpness(
        at(LANDMARK_INDICES.jawUpperRight),
        at(LANDMARK_INDICES.jawRight),
        at(LANDMARK_INDICES.jawLowerRight),
        image,
      )) /
    2

  const lowerFaceWidth = median([
    distance2D(at(LANDMARK_INDICES.lowerFaceLeftA), at(LANDMARK_INDICES.lowerFaceRightA), image),
    distance2D(at(LANDMARK_INDICES.lowerFaceLeftB), at(LANDMARK_INDICES.lowerFaceRightB), image),
    distance2D(at(LANDMARK_INDICES.lowerFaceLeftC), at(LANDMARK_INDICES.lowerFaceRightC), image),
  ])

  return {
    faceLengthRatio: faceLength / faceWidth,
    foreheadWidthRatio: foreheadWidth / faceWidth,
    cheekboneWidthRatio: cheekboneWidth / faceWidth,
    jawWidthRatio: jawWidth / faceWidth,
    jawAngularScore,
    chinTaperRatio: lowerFaceWidth / jawWidth,
    chinAngularScore: jawCornerSharpness(
      at(LANDMARK_INDICES.chinLeft),
      at(LANDMARK_INDICES.chinBottom),
      at(LANDMARK_INDICES.chinRight),
      image,
    ),
  }
}
