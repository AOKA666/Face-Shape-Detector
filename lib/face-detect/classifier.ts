import {
  FACE_SHAPE_KEYS,
  type FaceMeasurements,
  type FaceShapeConfidences,
  type FaceShapeKey,
} from "./types"

export interface FaceShapeClassification {
  faceShape: FaceShapeKey
  probabilities: Record<FaceShapeKey, number>
  /** Whole-number percentages (0-100) per shape; the six values sum to 100. */
  confidences: FaceShapeConfidences
}

type ClassifierFeature = Exclude<keyof FaceMeasurements, "cheekboneWidthRatio">
type FaceShapePrototype = Pick<FaceMeasurements, ClassifierFeature>

/**
 * MediaPipe-specific profiles measured from clear, front-facing faces.
 *
 * Some shapes need two profiles because the same visual category can be
 * expressed differently: a square face may be short and angular or slightly
 * longer with a broad, straight jaw; an oblong face may keep either a broad or
 * a tapered lower face. The nearest profile represents the category.
 *
 * Cheekbone width is excluded because every width is normalized by the widest
 * face band, which makes that feature 1.0 for almost every MediaPipe sample.
 */
const PROTOTYPES: Record<FaceShapeKey, FaceShapePrototype[]> = {
  oval: [
    {
      faceLengthRatio: 1.21,
      foreheadWidthRatio: 0.94,
      jawWidthRatio: 0.81,
      jawAngularScore: 0.135,
      chinTaperRatio: 0.565,
      chinAngularScore: 0.085,
    },
  ],
  round: [
    {
      faceLengthRatio: 1.13,
      foreheadWidthRatio: 0.955,
      jawWidthRatio: 0.78,
      jawAngularScore: 0.14,
      chinTaperRatio: 0.547,
      chinAngularScore: 0.118,
    },
  ],
  square: [
    {
      faceLengthRatio: 1.16,
      foreheadWidthRatio: 0.97,
      jawWidthRatio: 0.81,
      jawAngularScore: 0.17,
      chinTaperRatio: 0.55,
      chinAngularScore: 0.095,
    },
    {
      faceLengthRatio: 1.2,
      foreheadWidthRatio: 0.94,
      jawWidthRatio: 0.81,
      jawAngularScore: 0.115,
      chinTaperRatio: 0.58,
      chinAngularScore: 0.115,
    },
  ],
  heart: [
    {
      faceLengthRatio: 1.23,
      foreheadWidthRatio: 0.95,
      jawWidthRatio: 0.77,
      jawAngularScore: 0.12,
      chinTaperRatio: 0.535,
      chinAngularScore: 0.145,
    },
  ],
  diamond: [
    {
      faceLengthRatio: 1.22,
      foreheadWidthRatio: 0.88,
      jawWidthRatio: 0.75,
      jawAngularScore: 0.12,
      chinTaperRatio: 0.54,
      chinAngularScore: 0.14,
    },
  ],
  oblong: [
    {
      faceLengthRatio: 1.26,
      foreheadWidthRatio: 0.95,
      jawWidthRatio: 0.78,
      jawAngularScore: 0.12,
      chinTaperRatio: 0.56,
      chinAngularScore: 0.14,
    },
    {
      faceLengthRatio: 1.22,
      foreheadWidthRatio: 0.95,
      jawWidthRatio: 0.75,
      jawAngularScore: 0.11,
      chinTaperRatio: 0.55,
      chinAngularScore: 0.12,
    },
  ],
}

const FEATURES: ClassifierFeature[] = [
  "faceLengthRatio",
  "foreheadWidthRatio",
  "jawWidthRatio",
  "jawAngularScore",
  "chinTaperRatio",
  "chinAngularScore",
]

/** Typical real-world variation for each MediaPipe-derived measurement. */
const FEATURE_SCALES: Record<ClassifierFeature, number> = {
  faceLengthRatio: 0.055,
  foreheadWidthRatio: 0.035,
  jawWidthRatio: 0.04,
  jawAngularScore: 0.045,
  chinTaperRatio: 0.035,
  chinAngularScore: 0.045,
}

const FEATURE_WEIGHTS: Record<ClassifierFeature, number> = {
  faceLengthRatio: 1.5,
  foreheadWidthRatio: 0.7,
  jawWidthRatio: 0.8,
  jawAngularScore: 0.5,
  chinTaperRatio: 0.7,
  chinAngularScore: 0.5,
}

function standardizedDistance(
  measurements: FaceMeasurements,
  prototype: FaceShapePrototype,
): number {
  return FEATURES.reduce((distance, feature) => {
    const normalizedDifference =
      (measurements[feature] - prototype[feature]) / FEATURE_SCALES[feature]
    return distance + FEATURE_WEIGHTS[feature] * normalizedDifference * normalizedDifference
  }, 0)
}

/**
 * Converts a probability distribution (values in [0, 1] summing to 1) into
 * whole-number confidence percentages (0-100) that sum to exactly 100.
 * Largest-remainder rounding keeps the total pinned at 100 after rounding;
 * ties are broken in the canonical FACE_SHAPE_KEYS order so output stays
 * deterministic.
 */
export function normalizeConfidencePercentages(
  probabilities: Record<FaceShapeKey, number>,
): FaceShapeConfidences {
  const exact = FACE_SHAPE_KEYS.map((key) => ({
    key,
    value: Math.max(0, Math.min(1, probabilities[key] ?? 0)) * 100,
  }))

  const confidences = {} as FaceShapeConfidences
  let pointsLeft = 100

  for (const { key, value } of exact) {
    const floored = Math.floor(value)
    confidences[key] = floored
    pointsLeft -= floored
  }

  const byLargestRemainder = [...exact].sort(
    (a, b) =>
      b.value - Math.floor(b.value) - (a.value - Math.floor(a.value)) ||
      FACE_SHAPE_KEYS.indexOf(a.key) - FACE_SHAPE_KEYS.indexOf(b.key),
  )
  for (const { key } of byLargestRemainder) {
    if (pointsLeft <= 0) break
    confidences[key] += 1
    pointsLeft -= 1
  }

  return confidences
}

/**
 * Pure, deterministic classifier. Each shape receives the similarity of its
 * nearest MediaPipe-calibrated profile, then the similarities are normalized
 * into a relative probability distribution (sum = 1) plus whole-number
 * confidence percentages (0-100, sum = 100).
 */
export function classifyFaceShape(measurements: FaceMeasurements): FaceShapeClassification {
  const entries = FACE_SHAPE_KEYS.map((key) => {
    const squaredDistance = Math.min(
      ...PROTOTYPES[key].map((prototype) => standardizedDistance(measurements, prototype)),
    )
    return { key, similarity: Math.exp(-squaredDistance / 2) }
  })

  const similaritySum = entries.reduce((sum, entry) => sum + entry.similarity, 0)
  const probabilities = {} as Record<FaceShapeKey, number>
  let faceShape: FaceShapeKey = "oval"
  let bestProbability = 0

  for (const entry of entries) {
    const probability =
      similaritySum > 0 ? entry.similarity / similaritySum : 1 / FACE_SHAPE_KEYS.length
    probabilities[entry.key] = probability
    if (probability > bestProbability) {
      bestProbability = probability
      faceShape = entry.key
    }
  }

  return { faceShape, probabilities, confidences: normalizeConfidencePercentages(probabilities) }
}
