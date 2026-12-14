import { DetectButton } from "@/components/detect-button"
import Link from "next/link"

const shapes = [
  { name: "Oval", detail: "Face length is moderately greater than width, with a gently rounded jaw and balanced proportions." },
  { name: "Round", detail: "Length and width are relatively close, with a soft, curved jaw and a fuller-looking cheek area." },
  { name: "Square", detail: "Forehead, cheekbones, and jaw have similar widths, with more pronounced jaw corners." },
  { name: "Oblong (rectangle)", detail: "Length is noticeably greater than width, often with relatively straight sides." },
  { name: "Heart", detail: "The forehead or upper face is the widest band, tapering toward a narrower chin." },
  { name: "Diamond", detail: "Cheekbones are the widest area, with a narrower forehead and jaw and often a pointed chin." },
  { name: "Triangle (pear)", detail: "The jaw is the widest band, with the forehead noticeably narrower than the lower face." },
  { name: "Inverted triangle", detail: "The forehead is clearly the widest band, tapering down to a narrow jaw and chin." },
]

export function ResultGuide() {
  return (
    <section aria-labelledby="photo-results-heading" className="bg-studio-wash py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4">
        <h2 id="photo-results-heading" className="text-3xl font-bold text-studio-ink sm:text-4xl">Result interpretation: the eight face shapes</h2>
        <p className="mt-4 leading-relaxed text-studio-muted">
          After you choose a photo, the tool reports a closest match, scores across the shape categories, relative
          facial measurements, and styling suggestions. Use the reference below to read your result; the{' '}
          <Link href="/face-shape-detector-online" className="text-studio-link underline underline-offset-4">general online detector guide</Link>{' '}
          covers browser setup and running the tool without an app.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {shapes.map((shape) => (
            <article key={shape.name} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
              <h3 className="text-xl font-semibold text-studio-link">{shape.name}</h3>
              <p className="mt-2 leading-relaxed text-studio-muted">{shape.detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 leading-relaxed text-studio-muted">
          The classifier scores the core categories directly; triangle and inverted triangle are read from the same
          width pattern when your forehead or jaw clearly dominates the measurements. All labels are broad styling
          categories, not a beauty ranking, and this tool does not provide fortune telling, personality readings, or
          health assessments.
        </p>
        <div className="mt-8 space-y-4 leading-relaxed text-studio-muted">
          <h3 className="text-2xl font-bold text-studio-ink">If two results are close</h3>
          <p>
            Treat both as possible styling references, not conflicting diagnoses. The displayed probabilities are the
            classifier&apos;s relative scores for this photo, not a measured guarantee of accuracy, and natural faces
            often combine traits from more than one category. Retake one neutral, front-facing photo in even light and
            compare the length, widest area, and jaw outline; for a manual cross-check, use the{' '}
            <Link href="/what-is-my-face-shape" className="text-studio-link underline underline-offset-4">face shape self-check</Link>.
          </p>
          <DetectButton className="inline-flex rounded-full bg-studio-forest px-6 py-3 font-semibold text-white transition hover:bg-studio-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-studio-link">
            Open the free photo detector
          </DetectButton>
        </div>
      </div>
    </section>
  )
}
