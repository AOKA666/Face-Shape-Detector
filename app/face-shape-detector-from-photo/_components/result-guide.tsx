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
        <h2 id="photo-results-heading" className="text-3xl font-bold text-studio-ink sm:text-4xl">What will a photo analysis tell me?</h2>
        <p className="mt-4 leading-relaxed text-studio-muted">
          The free browser tool returns a closest face shape, scores across six categories, relative facial measurements,
          and styling suggestions. This page helps you prepare a usable photo and interpret that output; the{' '}
          <Link href="/face-shape-detector-online" className="text-studio-link underline underline-offset-4">general online detector guide</Link>{' '}
          explains browser access and using the tool without an app.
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
            Treat both as possible styling references, not conflicting diagnoses. The displayed probabilities are the
            classifier&apos;s relative scores for this photo, not a measured guarantee of accuracy. Natural faces often
            combine traits from more than one category. Width measurements are relative proportions, not millimeters
            or eyeglass frame sizes.
          </p>
          <p>
            Retake one neutral, front-facing photo in even light and compare the length, widest area, and jaw outline.
            Do not keep changing angles to chase a preferred label. For a manual comparison, use the{' '}
            <Link href="/what-is-my-face-shape" className="text-studio-link underline underline-offset-4">face shape self-check</Link>.
            Then use the{' '}
            <Link href="/blog/best-glasses-for-your-face-shape" className="text-studio-link underline underline-offset-4">glasses guide</Link>{' '}
            to explore frame styles, with a real fitting before buying.
          </p>
          <h3 className="text-2xl font-bold text-studio-ink">Limits of a photo face reader</h3>
          <p>
            Camera perspective, head tilt, shadows, hair, beards, filters, and landmark detection errors can change the
            apparent outline. A single 2D photo cannot establish an exact anatomical shape. These six labels are broad
            styling categories, not a beauty ranking. This tool does not provide fortune telling, personality readings,
            health assessments, or medical diagnoses.
          </p>
          <p>
            If no face is found, try a clear image of one person with the full forehead and jaw visible. If model loading
            fails, check your connection and retry in a current browser. No result is preferable to treating a poor photo
            as a reliable measurement.
          </p>
          <DetectButton className="inline-flex rounded-full bg-studio-forest px-6 py-3 font-semibold text-white transition hover:bg-studio-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-studio-link">
            Open the free photo detector
          </DetectButton>
        </div>
      </div>
    </section>
  )
}
