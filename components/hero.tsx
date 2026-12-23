"use client"

import { FaceDetectorWidget } from "./face-detector-widget"

export function Hero() {
  return <FaceDetectorWidget variant="hero" inputId="hero-photo-input" audience="men" />
}
