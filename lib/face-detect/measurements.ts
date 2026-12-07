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
} as const

const MIN_LANDMARKS = 468

function distance2D(a: LandmarkPoint, b: LandmarkPoint, image: ImageDimensions): number {
  // MediaPipe normalizes x by image width and y by image height. Comparing
  // those normalized axes directly makes portrait photos look artificially
  // short and landscape photos look artificially long. Convert both axes back
  // to the same pixel coordinate system before measuring facial proportions.
  return Math.hypot((a.x - b.x) * image.width, (a.y - b.y) * image.height)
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

  return {
    faceLengthRatio: faceLength / faceWidth,
    foreheadWidthRatio: foreheadWidth / faceWidth,
    cheekboneWidthRatio: cheekboneWidth / faceWidth,
    jawWidthRatio: jawWidth / faceWidth,
  }
}
