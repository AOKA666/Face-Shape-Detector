import { Hero } from "@/components/hero"

export function HeroOnline() {
  return (
    <div className="studio inset-studio">
      <Hero title="Face Shape Detector Online: Free, No Upload, Instant Results" description="Use our free face shape detector online — choose a clear selfie and your browser detects your face shape instantly. No upload required, results in seconds, compared across six shapes." />
      <p className="mx-auto max-w-2xl px-4 pb-8 text-center text-studio-muted">
        Wondering what is my face shape? Pick a photo in the browser detector above — it reads six-shape probabilities and your length-to-width ratio locally in seconds, and the photo is never uploaded.
      </p>
    </div>
  )
}
