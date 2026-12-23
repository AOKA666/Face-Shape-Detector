import { FACE_SHAPE_LABELS, type FaceRecommendations, type FaceShapeKey } from "./types"

/**
 * Men-first styling suggestions per face shape. Kept as short display strings
 * so the existing result panel can render them without extra formatting logic.
 */
const RECOMMENDATIONS: Record<FaceShapeKey, FaceRecommendations> = {
  oval: {
    haircuts: ["Textured crop", "Side part", "Ivy League", "Low quiff"],
    beards: ["Light stubble", "Short boxed beard", "Clean shaven"],
    glasses: ["Wayfarer", "Aviator", "Most frame shapes work well"],
  },
  round: {
    haircuts: ["High-volume pompadour", "Faux hawk", "Undercut with a tall top"],
    beards: ["Goatee or chin strap to add length", "Short beard with faded cheeks"],
    glasses: ["Rectangular frames", "Square frames", "Angular browline"],
  },
  square: {
    haircuts: ["Side-swept fringe", "Textured crop", "Layered medium-length cut"],
    beards: ["Light stubble", "Rounded beard to soften the jawline"],
    glasses: ["Round frames", "Oval frames", "Aviator"],
  },
  heart: {
    haircuts: ["Medium side part", "Textured fringe", "Layers that add weight at the sides"],
    beards: ["Full beard to balance a narrow jaw", "Balbo beard"],
    glasses: ["Bottom-heavy frames", "Rimless frames", "Aviator"],
  },
  diamond: {
    haircuts: ["Fringe to widen the forehead", "Slicked back with volume", "Curly textured top"],
    beards: ["Light stubble", "Chin-strap beard"],
    glasses: ["Browline frames", "Oval frames", "Thin rectangular frames"],
  },
  oblong: {
    haircuts: ["Medium length with side volume", "Straight fringe", "Blunt-edged crop"],
    beards: ["Fuller beard with short cheeks", "Extended goatee"],
    glasses: ["Tall frames", "Wayfarer", "Oversized square frames"],
  },
}

const WOMEN_RECOMMENDATIONS: Record<FaceShapeKey, FaceRecommendations> = {
  oval: {
    haircuts: ["Long layers", "Shoulder-length lob", "Soft curtain bangs", "Blunt bob"],
    beards: [],
    glasses: ["Cat-eye frames", "Wayfarer", "Most frame shapes work well"],
  },
  round: {
    haircuts: ["Long layers past the chin", "Deep side part", "Angled lob", "Wispy side-swept bangs"],
    beards: [],
    glasses: ["Rectangular frames", "Cat-eye frames", "Geometric square frames"],
  },
  square: {
    haircuts: ["Soft layered waves", "Side-swept bangs", "Textured lob below the jaw", "Feathered face framing"],
    beards: [],
    glasses: ["Round frames", "Oval frames", "Softened cat-eye frames"],
  },
  heart: {
    haircuts: ["Chin-length bob with volume", "Side-swept bangs", "Collarbone layers", "Soft waves at the ends"],
    beards: [],
    glasses: ["Round frames", "Bottom-heavy frames", "Thin oval or rimless frames"],
  },
  diamond: {
    haircuts: ["Curtain bangs", "Chin-length bob", "Side-swept layers", "Volume around the jawline"],
    beards: [],
    glasses: ["Oval frames", "Cat-eye frames", "Browline frames"],
  },
  oblong: {
    haircuts: ["Curtain or blunt bangs", "Wavy lob with side volume", "Layered shoulder-length cut", "Bob hitting the jaw"],
    beards: [],
    glasses: ["Oversized square frames", "Tall round frames", "Cat-eye frames"],
  },
}

export type RecommendationAudience = "men" | "women"

export function getFaceRecommendations(
  faceShape: FaceShapeKey,
  audience: RecommendationAudience = "men",
): FaceRecommendations {
  return audience === "women" ? WOMEN_RECOMMENDATIONS[faceShape] : RECOMMENDATIONS[faceShape]
}

export function getFaceShapeLabel(faceShape: FaceShapeKey): string {
  return FACE_SHAPE_LABELS[faceShape]
}
