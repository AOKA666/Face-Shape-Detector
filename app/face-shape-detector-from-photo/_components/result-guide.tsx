import { DetectButton } from "@/components/detect-button"
import Link from "next/link"

const shapes = [
  { name: "Oval", detail: "Length is moderately greater than width, with a gently rounded jaw and balanced proportions." },
  { name: "Round", detail: "Length and width are relatively close, with a softer jaw and fuller-looking cheek area." },
  { name: "Square", detail: "Forehead, cheekbones, and jaw have similar widths, with more pronounced jaw corners." },
  { name: "Heart", detail: "The upper face is broader than the jaw, tapering toward a narrower chin." },
  { name: "Diamond", detail: "Cheekbones are the widest area, with a narrower forehead and jaw." },
  { name: "Oblong", detail: "Length is noticeably greater than width, often with relatively straight sides." },
]

export function ResultGuide() {
  return (
    <section aria-labelledby="photo-results-heading" className="bg-studio-wash py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4">
        <h2 id="photo-results-heading" className="text-3xl font-bold text-studio-ink sm:text-4xl">Reading your result: the face shapes compared</h2>
        <p className="mt-4 leading-relaxed text-studio-muted">
          A face shape from photo analysis returns a closest match, relative scores across the six categories the detector measures, and styling suggestions. The six categories below are exactly what the tool compares — use them to sanity-check your output. For browser access details, see the{' '}
          <Link href="/face-shape-detector-online" className="text-studio-link underline underline-offset-4">online detector guide</Link>.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {shapes.map((shape) => (
            <article key={shape.name} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
              <h3 className="text-xl font-semibold text-studio-link">{shape.name}</h3>
              <p className="mt-2 leading-relaxed text-studio-muted">{shape.detail}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 space-y-4 leading-relaxed text-studio-muted">
          <h3 className="text-2xl font-bold text-studio-ink">If two results are close</h3>
          <p>
            Close scores mean mixed features, not a broken tool — the labels are broad styling categories, not a measured guarantee or a beauty ranking. Retake one neutral, front-facing photo in even light and compare face length, the widest area, and the jaw outline; for a manual check, use the{' '}
            <Link href="/what-is-my-face-shape" className="text-studio-link underline underline-offset-4">face shape self-check</Link>.
          </p>
          <p>
            Camera perspective, head tilt, shadows, hair, beards, and filters can all change the apparent outline, and a single 2D photo cannot establish an exact anatomical shape. If no face is found or the model fails to load, fix the photo or connection and retry — no result is better than trusting a poor photo. The tool reads proportions only, never personality or health.
          </p>
          <DetectButton className="inline-flex rounded-full bg-studio-forest px-6 py-3 font-semibold text-white transition hover:bg-studio-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-studio-link">
            Analyze a photo now
          </DetectButton>
        </div>
      </div>
    </section>
  )
}
