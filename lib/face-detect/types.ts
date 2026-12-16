/**
 * Shared data contracts for the browser-side face shape engine.
 *
 * The result shape is intentionally compatible with the existing result panel
 * and `lib/analytics/useResultView.ts` (which reads `result.shape.faceShape`).
 */

export const FACE_SHAPE_KEYS = ["oval", "round", "square", "heart", "diamond", "oblong"] as const

export type FaceShapeKey = (typeof FACE_SHAPE_KEYS)[number]

/** Display labels in the canonical key order used across the site. */
export const FACE_SHAPE_LABELS: Record<FaceShapeKey, string> = {
  oval: "Oval",
  round: "Round",
  square: "Square",
  heart: "Heart",
  diamond: "Diamond",
  oblong: "Oblong",
}

export interface FaceMeasurements {
  /** Face length / face width (width = widest of forehead, cheekbone, jaw). */
  faceLengthRatio: number
  /** Forehead (temple) width / face width. */
  foreheadWidthRatio: number
  /** Cheekbone width / face width. */
  cheekboneWidthRatio: number
  /** Jaw width / face width. */
  jawWidthRatio: number
  /** 0 = a smooth jaw curve, 1 = a sharp jaw corner. */
  jawAngularScore: number
  /** Width of the lower-chin band relative to the jaw-corner width. */
  chinTaperRatio: number
  /** 0 = a rounded chin, 1 = a sharp chin point. */
  chinAngularScore: number
}

export interface FaceRecommendations {
  haircuts: string[]
  beards: string[]
  glasses: string[]
}

/**
 * Confidence percentages (0-100) for the six shapes. Values are whole numbers
 * that sum to 100 so a UI can render them directly as "87%".
 */
export type FaceShapeConfidences = Record<FaceShapeKey, number>

export interface FaceAnalysisResult {
  /** `shape.faceShape` matches the contract consumed by useResultView. */
  shape: { faceShape: FaceShapeKey }
  /** Probability distribution over the six face shapes; values sum to 1. */
  probabilities: Record<FaceShapeKey, number>
  /** Confidence percentage (0-100) per shape; the six values sum to 100. */
  confidences: FaceShapeConfidences
  /** Confidence percentage of the primary shape (`shape.faceShape`). */
  confidence: number
  measurements: FaceMeasurements
  recommendations: FaceRecommendations
}
