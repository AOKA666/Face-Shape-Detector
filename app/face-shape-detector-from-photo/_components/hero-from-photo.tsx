import { Hero } from "@/components/hero"

export function HeroFromPhoto() {
  return (
    <div className="studio inset-studio">
      <Hero
        title="Upload a photo to detect your face shape"
        description="Choose one clear, front-facing photo. The tool measures your outline locally in the browser and reports your face shape, relative measurements, and styling tips in seconds."
      />
    </div>
  )
}
