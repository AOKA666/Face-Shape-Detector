import { FACE_SHAPE_KEYS, type FaceMeasurements, type FaceShapeKey } from "./types"

export interface FaceShapeClassification {
  faceShape: FaceShapeKey
  probabilities: Record<FaceShapeKey, number>
}

/**
 * Ideal ratio profiles for the six shapes. Widths are normalized by the widest
 * of forehead/cheekbone/jaw, so 1.0 marks "this band is the widest".
 */
const PROTOTYPES: Record<FaceShapeKey, FaceMeasurements> = {
  oval: { faceLengthRatio: 1.45, foreheadWidthRatio: 0.94, cheekboneWidthRatio: 1.0, jawWidthRatio: 0.86 },
  round: { faceLengthRatio: 1.15, foreheadWidthRatio: 0.96, cheekboneWidthRatio: 1.0, jawWidthRatio: 0.94 },
  square: { faceLengthRatio: 1.28, foreheadWidthRatio: 0.97, cheekboneWidthRatio: 1.0, jawWidthRatio: 1.0 },
  heart: { faceLengthRatio: 1.42, foreheadWidthRatio: 1.0, cheekboneWidthRatio: 0.97, jawWidthRatio: 0.72 },
  diamond: { faceLengthRatio: 1.5, foreheadWidthRatio: 0.8, cheekboneWidthRatio: 1.0, jawWidthRatio: 0.72 },
  oblong: { faceLengthRatio: 1.7, foreheadWidthRatio: 0.9, cheekboneWidthRatio: 1.0, jawWidthRatio: 0.86 },
}

const FEATURES = ["faceLengthRatio", "foreheadWidthRatio", "cheekboneWidthRatio", "jawWidthRatio"] as const

const FEATURE_WEIGHTS: Record<(typeof FEATURES)[number], number> = {
  faceLengthRatio: 1.2,
  foreheadWidthRatio: 1.0,
  cheekboneWidthRatio: 0.6,
  jawWidthRatio: 1.0,
}

/** Gaussian spread of the similarity kernel; smaller = sharper decisions. */
const SPREAD = 0.16

/**
 * Pure, deterministic classifier: converts measurement ratios into a
 * probability distribution over the six face shapes (values sum to 1) and
 * picks the argmax as the detected shape. No WASM involved, easy to unit test.
 */
export function classifyFaceShape(measurements: FaceMeasurements): FaceShapeClassification {
  const entries = FACE_SHAPE_KEYS.map((key) => {
    const prototype = PROTOTYPES[key]
    let squaredDistance = 0
    for (const feature of FEATURES) {
      const diff = measurements[feature] - prototype[feature]
      squaredDistance += FEATURE_WEIGHTS[feature] * diff * diff
    }
    return { key, similarity: Math.exp(-squaredDistance / (2 * SPREAD * SPREAD)) }
  })

  const similaritySum = entries.reduce((sum, entry) => sum + entry.similarity, 0)

  const probabilities = {} as Record<FaceShapeKey, number>
  let faceShape: FaceShapeKey = "oval"
  let bestProbability = 0

  for (const entry of entries) {
    const probability = similaritySum > 0 ? entry.similarity / similaritySum : 1 / FACE_SHAPE_KEYS.length
    probabilities[entry.key] = probability
    if (probability > bestProbability) {
      bestProbability = probability
      faceShape = entry.key
    }
  }

  return { faceShape, probabilities }
}
