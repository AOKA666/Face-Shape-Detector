import { DetectButton } from "@/components/detect-button"
import { ShapePortrait } from "@/components/face-shapes-explained"
import Link from "next/link"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"

// Force static generation for low TTFB (static export compatible)
export const dynamic = "force-static"

const PAGE_URL = "https://www.yourface.online/what-is-my-face-shape"

export const metadata: Metadata = {
  title: "What Is My Face Shape? A 3-Step Self-Test",
  description:
    "Measure forehead, cheekbones, jaw and face length, then match them to six shapes with decision rules — and confirm the result with the in-browser detector.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "What Is My Face Shape? A 3-Step Self-Test",
    description:
      "Measure forehead, cheekbones, jaw and face length, then match them to six shapes with decision rules — and confirm the result with the in-browser detector.",
  },
}

const shapes = [
  {
    name: "Oval",
    image: "oval-face-shape.webp",
    forehead: "Slightly wider than jaw",
    cheekbones: "Widest or near-widest",
    jaw: "Rounded, softer",
    length: "Noticeably longer than wide",
    chin: "Rounded",
    description:
      "Balanced proportions with a gently rounded jaw. The forehead is slightly wider than the chin, and the length is slightly greater than the width. This is considered the most versatile face shape.",
    characteristics: ["Balanced proportions", "Gently rounded jaw", "Versatile styling options"],
  },
  {
    name: "Round",
    image: "round-face-shape.webp",
    forehead: "Similar to cheeks and jaw",
    cheekbones: "Full, widest impression",
    jaw: "Soft, curved",
    length: "Roughly equal to width",
    chin: "Rounded, curved",
    description:
      "Soft curves with equal width and length. The face is widest at the cheeks with a curved chin. Round faces often appear more youthful and friendly.",
    characteristics: ["Soft, curved features", "Widest at cheeks", "Rounded chin line"],
  },
  {
    name: "Square",
    image: "square-face-shape.webp",
    forehead: "Close to cheekbones and jaw",
    cheekbones: "Broad",
    jaw: "Strong, angular, near jaw width",
    length: "Roughly equal to width",
    chin: "Squared off",
    description:
      "Strong, angular features with equal width and length. The jawline is typically as wide as the forehead, creating a square appearance with a sharp, defined chin.",
    characteristics: ["Strong jawline", "Angular features", "Equal forehead and jaw width"],
  },
  {
    name: "Heart",
    image: "heart-face-shape.webp",
    forehead: "Widest feature",
    cheekbones: "High, prominent",
    jaw: "Narrow, tapering",
    length: "Longer than wide",
    chin: "Pointed",
    description:
      "Wider forehead that narrows down to a pointed chin. The face resembles a heart shape, often with high cheekbones and a delicate jawline.",
    characteristics: ["Wider forehead", "Pointed chin", "High cheekbones"],
  },
  {
    name: "Diamond",
    image: "diamond-face-shape.webp",
    forehead: "Narrower than cheekbones",
    cheekbones: "Clearly widest point",
    jaw: "Narrow",
    length: "Longer than wide",
    chin: "Often pointed",
    description:
      "Narrow forehead and jawline with pronounced cheekbones, creating a diamond-like silhouette.",
    characteristics: ["Pronounced cheekbones", "Narrow forehead", "Pointed chin"],
  },
  {
    name: "Oblong",
    image: "oblong-face-shape.webp",
    forehead: "Similar to cheeks and jaw",
    cheekbones: "Even width throughout",
    jaw: "Soft-to-moderate",
    length: "Clearly longer than wide",
    chin: "Rounded",
    description:
      "Longer than it is wide, with a gently rounded jaw and similar width across forehead, cheeks, and jaw.",
    characteristics: ["Longer length", "Even width", "Soft jawline"],
  },
]

const faqs = [
  {
    question: "What shape is my face?",
    answer:
      "Judge three things in order: (1) length versus width — clearly longer points to oval, oblong, heart, or diamond; roughly equal points to round or square; (2) the widest band — forehead (heart), cheekbones (diamond, oval, round), or an even forehead-to-jaw line (square); (3) the jaw and chin — soft and curved reads round or oval, sharp corners read square, a pointed chin with a narrow jaw reads heart or diamond. If two shapes fit, pick the one whose widest band matches your photo, then confirm with the detector.",
  },
  {
    question: "Can I identify my face shape without a photo tool?",
    answer:
      "Yes. Follow the mirror, photo-tracing, and four-feature comparison steps on this page without submitting a photo to a tool. Keep your head level and hair away from the outline, then compare forehead, cheekbone and jaw widths with face length. These manual measurements are a guide, not an exact equivalent of the detector's landmark-based ratios.",
  },
  {
    question: "What if two face shapes both fit?",
    answer:
      "Keep both as a shortlist. Compare the feature that separates them: length for round versus oval, even side widths for oval versus oblong, or forehead versus cheekbone width for heart versus diamond. The detector's displayed probabilities help compare its six categories; they are not a guarantee that a label is correct. If the tool and your self-check disagree, retry a level, evenly lit photo before choosing styling advice.",
  },
  {
    question: "Can my face shape change?",
    answer:
      "Your bone structure stays essentially the same, but weight changes, aging, facial hair, and hairstyle change the visible outline. Measure from a clean-shaven, hair-back baseline so styling does not mask your real proportions.",
  },
  {
    question: "Is one face shape better than another?",
    answer:
      "No. Every shape simply has different balance points. The only thing that matters is knowing your shape so haircuts, beards, and glasses add width or length where your face needs it rather than fighting your proportions.",
  },
  {
    question: "Do I have to upload a photo to the detector?",
    answer:
      "No upload happens. You choose a photo from your device and the analysis runs entirely inside your browser — the image is never sent to a server and nothing is stored. You can also skip the photo and use the mirror and tracing methods in this guide.",
  },
]

function SectionCTA({ heading, copy }: { heading: string; copy: string }) {
  return (
    <div className="mt-8 rounded-2xl border border-studio-rule bg-studio-mist from-lime-400/10 via-emerald-400/5 to-transparent p-6">
      <h3 className="text-lg font-bold text-studio-ink">{heading}</h3>
      <p className="mt-2 text-sm text-studio-muted">{copy}</p>
      <DetectButton
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-studio-forest px-5 py-2 text-sm font-semibold text-white transition hover:bg-studio-forest"
      >
        Open the Free Detector
        <span aria-hidden="true">&rarr;</span>
      </DetectButton>
      <p className="mt-3 text-xs text-studio-muted">
        Free, no account, no paywall — the photo is analyzed on your device and never uploaded.
      </p>
    </div>
  )
}

export default function WhatIsMyFaceShapePage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  return (
    <>
      <main className="min-h-[100dvh] text-studio-ink">
        <SiteHeader />

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-studio-ink sm:text-4xl">What Is My Face Shape? A 3-Step Self-Test</h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-studio-muted">
                To identify your face shape, compare face length with width, find the widest part
                of your face, then check your jawline. Shorter, curved outlines suggest round;
                shorter, angular outlines suggest square. Longer outlines may be oval or oblong;
                a wider forehead suggests heart, while distinctly wider cheekbones suggest diamond.
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-base text-studio-muted">
                You cannot determine your individual shape from a description alone. Use the
                existing three-step self-test below to compare your proportions without a tool,
                or choose a photo in the free browser-local detector for a six-shape result,
                relative scores, and facial measurements. Near-ties are normal.
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-studio-muted">
                Want the broader overview of all six face shapes with hairstyle and glasses
                suggestions? Read the{" "}
                <Link href="/face-shape-guide" className="text-studio-link underline hover:text-studio-link">
                  complete face shape guide
                </Link>
                .
              </p>
              <p className="mt-4 text-sm text-studio-muted">
                Want to skip straight to a measurement?{" "}
                <DetectButton className="text-studio-link underline hover:text-studio-link">
                  Run the free detector here
                </DetectButton>{" "}
                — it works in your browser and never uploads your photo.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                <h2 className="text-xl font-bold text-studio-ink">Why it is hard to judge yourself</h2>
                <ul className="mt-4 space-y-3 text-sm text-studio-muted">
                  {[
                    "You are used to your own face, so you read it as a whole instead of as proportions — widths and ratios blur together.",
                    "Hair, beards, and glasses cover the exact landmarks (hairline, cheekbone points, mandibular angles) the answer depends on.",
                    "Selfies distort: a camera above eye level lengthens the forehead and shrinks the jaw, and a lens held close exaggerates the center of the face.",
                    "Mirrors flip your face, and small head tilts shift where the widest band appears to sit.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-studio-forest" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                <h2 className="text-xl font-bold text-studio-ink">What you will do on this page</h2>
                <ol className="mt-4 space-y-3 text-sm text-studio-muted">
                  {[
                    "Step 1 — observe your outline in a mirror under even light.",
                    "Step 2 — trace your outline from a straight-on photo so proportions become visible.",
                    "Step 3 — compare four features: forehead width, cheekbone width, jaw width, and face length.",
                    "Then match your four numbers against the six-shape table and its decision rules.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-studio-forest" />
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <SectionCTA
              heading="Skip the guessing"
              copy="If you would rather have your forehead, cheekbones, jaw, and face length measured for you, open the free face shape detector here — it runs entirely in your browser and nothing is stored."
            />
            <div className="mt-8 rounded-xl border border-studio-rule bg-studio-wash p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-studio-ink">Use the detector to verify your answer</h2>
              <p className="mt-2 text-sm text-studio-muted">
                After you finish the guide, upload one clear, front-facing photo to the existing
                in-browser detector. It measures your proportions and returns your result on the
                same page.
              </p>
              <div className="mt-5">
                <DetectButton
                  className="inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest"
                >
                  Open the detector and get my result <span aria-hidden="true">&rarr;</span>
                </DetectButton>
              </div>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">Step 1</p>
            <h2 className="mt-3 text-3xl font-bold text-studio-ink sm:text-4xl">Observe Your Face in a Mirror</h2>
            <ul className="mt-6 space-y-3">
              {[
                "Pull your hair back fully so the hairline and jaw outline are visible, and remove glasses.",
                "Face a mirror straight on, in even front lighting, with a neutral expression and your head level.",
                "Note your first impression: does your face look longer than it is wide? Where does it look widest — forehead, cheekbones, or jaw?",
                "Write the impression down before you move on; a first read is useful to compare against the traced result later.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-studio-forest" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-studio-muted">
              The mirror gives you a starting read, not a final answer — the outline you see is
              still influenced by the pose you happen to hold.
            </p>
            <SectionCTA
              heading="Get a second opinion in seconds"
              copy="Mirror impressions can be biased. Choose a clear front-facing photo and get an instant, private face shape read — free, no account needed, nothing leaves your device."
            />
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">Step 2</p>
            <h2 className="mt-3 text-3xl font-bold text-studio-ink sm:text-4xl">Trace Your Face From a Photo</h2>
            <ul className="mt-6 space-y-3">
              {[
                "Take a straight-on photo at eye level in good light, hair pulled back, neutral face — no smiling, no head tilt.",
                "Print it or open it in any drawing app and trace along the outline of your face from hairline to chin.",
                "The traced silhouette makes proportions much easier to judge than a live reflection — you can compare width at different heights without moving.",
                "Optionally draw horizontal guide lines at the hairline, cheekbone points, and jaw corners to read relative widths at a glance.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-studio-forest" />
                  {item}
                </li>
              ))}
            </ul>
            <SectionCTA
              heading="Let the detector do the tracing"
              copy="Our detector reads 478 facial landmarks from your photo and compares your proportions automatically. All analysis happens on your device — your photo never leaves the page."
            />
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">Step 3</p>
            <h2 className="mt-3 text-3xl font-bold text-studio-ink sm:text-4xl">Compare Your Four Key Features</h2>
            <p className="mt-4 text-studio-muted">
              Face shape is judged from four measurements. Take them off your traced photo so the
              numbers come from the same image:
            </p>
            <ol className="mt-6 space-y-3">
              {[
                { title: "Forehead width", desc: "Straight distance across the widest part of the forehead, above the brow bones." },
                { title: "Cheekbone width", desc: "Across the most prominent cheekbone points — usually the widest band of the face." },
                { title: "Jaw width", desc: "Across the mandibular angles below both ears; also note whether the jawline is soft/curved or sharp/angular." },
                { title: "Face length", desc: "Vertical distance from mid-hairline to chin tip, compared against the maximum face width as a ratio." },
              ].map((item, i) => (
                <li key={item.title} className="flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted">
                  <span className="mt-0.5 font-bold text-studio-link">{i + 1}.</span>
                  <span><strong className="text-studio-ink">{item.title}:</strong> {item.desc}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 space-y-3">
              <p className="text-studio-muted">Turn the four numbers into a shape with these questions:</p>
              <ul className="space-y-2">
                {[
                  "Is your face clearly longer than it is wide? Yes → oval / oblong / heart / diamond lean. Roughly equal → round / square lean.",
                  "Which band is widest — forehead, cheekbones, or is everything even? Forehead widest → heart. Cheekbones widest → diamond or oval. Cheekbones only slightly widest with even sides → round. Even across forehead, cheeks, and jaw → square or oblong.",
                  "Is your chin pointed, rounded, or squared off? Pointed with a narrow jaw → heart or diamond. Rounded → oval, round, or oblong. Squared → square.",
                  "If two shapes both fit, choose the one whose widest band matches your photo; near-ties are common and the detector reports them as probabilities.",
                ].map((q, i) => <li key={i} className="text-sm text-studio-muted">• {q}</li>)}
              </ul>
            </div>
            <SectionCTA
              heading="Do not want to measure by hand?"
              copy="The free detector returns your forehead, cheekbone, and jaw ratios plus your length-to-width number in one pass — the same four numbers this guide walks you through."
            />
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-5xl px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Six Face Shapes: Quick-Reference Table</h2>
              <p className="mt-4 text-lg text-studio-muted">Match your four measurements against the six common face shapes</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-studio-rule">
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Shape</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link"><span className="sr-only">Illustration</span></th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Forehead width</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Cheekbones</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Jawline</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Length vs. width</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Chin</th>
                  </tr>
                </thead>
                <tbody>
                  {shapes.map((shape) => (
                    <tr key={shape.name} className="border-b border-studio-rule hover:bg-studio-wash">
                      <td className="whitespace-nowrap px-3 py-3 font-semibold text-studio-link">{shape.name}</td>
                      <td className="px-3 py-3">
                        <div className="relative h-16 w-16 overflow-hidden rounded-lg bg-studio-wash">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <ShapePortrait name={shape.name} />
                        </div>
                      </td>
                      <td className="px-3 py-3 text-studio-muted">{shape.forehead}</td>
                      <td className="px-3 py-3 text-studio-muted">{shape.cheekbones}</td>
                      <td className="px-3 py-3 text-studio-muted">{shape.jaw}</td>
                      <td className="px-3 py-3 text-studio-muted">{shape.length}</td>
                      <td className="px-3 py-3 text-studio-muted">{shape.chin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-10 rounded-2xl border border-studio-rule bg-studio-wash p-6">
              <h3 className="text-xl font-bold text-studio-ink">Decision rules (apply in order)</h3>
              <ol className="mt-4 space-y-3 text-sm text-studio-muted">
                {[
                  "Length first. If face length is clearly greater than width, you are in the long group (oval, oblong, heart, diamond). If length and width are roughly equal, you are in the short group (round, square).",
                  "Then widest band. Forehead clearly widest → heart. Cheekbones clearly widest with a narrower forehead and jaw → diamond. Sides even and cheekbones only marginally widest → round or oval depending on length.",
                  "Then jaw and chin. Sharp corners with an even forehead-to-jaw line → square. Soft continuous curve → round or oval. Narrow jaw into a pointed chin → heart or diamond.",
                  "Finally break ties with length. Grey area between oval and round → longer wins oval, equal wins round. Between oblong and square → longer with soft jaw wins oblong, equal with sharp corners wins square.",
                ].map((rule, i) => (
                  <li key={i} className="flex items-start gap-3"><span className="mt-0.5 font-bold text-studio-link">{i + 1}.</span><span>{rule}</span></li>
                ))}
              </ol>
            </div>
            <div className="mt-8 rounded-2xl border border-studio-rule bg-studio-wash p-6">
              <h3 className="text-xl font-bold text-studio-ink">Still between two shapes?</h3>
              <dl className="mt-4 space-y-4 text-sm leading-7 text-studio-muted">
                <div>
                  <dt className="font-semibold text-studio-link">Oval vs. oblong</dt>
                  <dd>Both are longer than wide. Oval tapers gently toward the jaw with curved sides; oblong looks more elongated with similar forehead, cheekbone, and jaw widths. Length alone does not separate them.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-studio-link">Heart vs. diamond</dt>
                  <dd>Both can have a narrow jaw and pointed chin. Compare the upper face: heart is widest at the forehead; diamond is widest at the cheekbones with a narrower forehead. A pointed chin alone is not enough.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-studio-link">Round vs. square</dt>
                  <dd>Both can have similar length and width. Look at the jaw corners: a continuous soft curve suggests round, while a broad jaw with distinct corners suggests square. Do not use cheek fullness alone.</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-7 text-studio-muted">If the difference is small, keep both categories as styling references. Photo angle, hair, and facial hair can affect both manual checks and detector results; neither method gives a definitive label.</p>
            </div>
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-studio-ink">The six face shapes explained</h3>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {shapes.map((shape) => (
                  <article key={shape.name} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                    <h4 className="text-xl font-semibold text-studio-link">{shape.name} Face</h4>
                    <p className="mt-3 text-sm text-studio-muted">{shape.description}</p>
                    <p className="mt-4 text-sm font-semibold text-studio-ink">Key characteristics:</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-studio-muted">
                      {shape.characteristics.map((characteristic) => <li key={characteristic}>{characteristic}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">6-Question Face Shape Self-Test</h2>
            <p className="mt-4 text-studio-muted">Answer these after your measurements to get a candidate shape before using the detector.</p>
            <ol className="mt-6 space-y-3">
              {[
                "Is your face clearly longer than it is wide? No points to round or square; yes points to oval, oblong, heart, or diamond.",
                "Which band is widest? Forehead points to heart, cheekbones to diamond or oval, and evenly matched sides to round or square.",
                "Is your jawline sharply angular? That points to square; a smooth curve points to oval or round.",
                "Is your jaw narrow with a pointed chin? That points to heart or diamond.",
                "Are your forehead and jaw similar widths with a squared chin? That points to square.",
                "Are the three widths similar while the face is visibly long? That points to oblong; if the face is equally long and wide, round is the tie-breaker.",
              ].map((question, i) => (
                <li key={i} className="rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted">
                  <strong className="text-studio-ink">{i + 1}.</strong> {question}
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-studio-muted">Your first candidate is a hypothesis, not a final label. Use the detector next to validate it.</p>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Verify Your Result With the Face Shape Detector</h2>
            <p className="mt-4 text-studio-muted">Use one clear, front-facing photo. The in-browser detector measures the same landmarks and returns a result you can compare with your self-test.</p>
            <DetectButton className="mt-6 inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest">
              Open the Detector and Get My Result <span aria-hidden="true">&rarr;</span>
            </DetectButton>
            <p className="mt-3 text-xs text-studio-muted">The photo is analyzed on your device and is never uploaded.</p>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Common Misjudgments and Fixes</h2>
            <ul className="mt-6 space-y-3">
              {[
                { title: "Hair covering the outline", desc: "Bangs or side hair hide forehead width and jaw shape — always pull hair back first." },
                { title: "Camera angle distortion", desc: "Selfies taken above or below eye level stretch or compress the jaw and forehead; shoot at eye level." },
                { title: "Confusing round with oval", desc: "Round means length ≈ width with soft curves; oval is visibly longer than wide." },
                { title: "Judging from the chin alone", desc: "A pointed chin can appear on heart, diamond, and even oval faces — judge the full outline." },
                { title: "Weight and facial hair effects", desc: "Softness from weight change or a beard changes the visible outline but not the underlying bone structure; judge from the clean-shaven, hair-back baseline when possible." },
              ].map((item) => (
                <li key={item.title} className="rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted"><strong className="text-studio-ink">{item.title}.</strong> {item.desc}</li>
              ))}
            </ul>
            <SectionCTA heading="Cross-check your shortlist" copy="Compare your manual read with a landmark-based result from one clear, front-facing photo. Pose, lighting, and covered features can still affect the analysis, so treat it as styling guidance rather than a definitive label." />
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Haircuts, Beards, and Glasses by Face Shape</h2>
            <p className="mt-4 text-studio-muted">Use your confirmed shape to choose styles that work with your proportions. These general ideas are a starting point, not a prescription.</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {[
                ["Oval", "Most short and medium cuts work; choose texture and balance rather than a strict length."],
                ["Round", "Add height and length; avoid very wide, chin-length styles that shorten the face."],
                ["Square", "Use softer layers, texture, or fringe to balance a strong jawline."],
                ["Heart", "Add width around the jaw with fuller sides or volume below the cheekbones."],
                ["Diamond", "Soften or fill the temples and chin while keeping attention on balanced cheekbones."],
                ["Oblong", "Create width across the forehead and cheeks; shorter side volume can reduce apparent length."],
              ].map(([shape, advice]) => (
                <article key={shape} className="rounded-2xl border border-studio-rule bg-studio-wash p-6"><h3 className="text-xl font-semibold text-studio-link">{shape}</h3><p className="mt-2 text-sm text-studio-muted">{advice}</p></article>
              ))}
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-studio-rule bg-studio-wash p-6"><h3 className="text-xl font-bold text-studio-ink">Beard direction</h3><p className="mt-2 text-sm text-studio-muted">Round faces often benefit from vertical definition; long faces can use width at the cheeks; diamond faces can benefit from volume near the chin.</p></div>
              <div className="rounded-2xl border border-studio-rule bg-studio-wash p-6"><h3 className="text-xl font-bold text-studio-ink">Eyeglass direction</h3><p className="mt-2 text-sm text-studio-muted">Match frame width to your widest facial band and use height or angle to reinforce the shape you want to emphasize.</p></div>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="mb-12 text-center"><h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Frequently Asked Questions</h2><p className="mt-4 text-lg text-studio-muted">“What shape is my face?” and other questions about this self-test</p></div>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-2xl border border-studio-rule bg-studio-wash px-6 py-4">
                  <summary className="cursor-pointer text-lg font-semibold text-studio-ink marker:text-studio-link hover:text-studio-link">{faq.question}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-studio-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="rounded-xl border border-studio-rule bg-studio-mist from-lime-400/10 via-emerald-400/5 to-transparent p-8">
              <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">Confirm what your face shape is — free, in your browser</h2>
              <p className="mt-3 text-sm text-studio-muted sm:text-base">Open the free detector here: it identifies your face shape among oval, round, square, heart, diamond, and oblong, then suggests haircuts, beards, and glasses that fit your proportions. 100% in-browser — the photo is analyzed on your device and nothing is uploaded or stored. The shape result itself is always free; styling upgrades are entirely optional.</p>
              <DetectButton className="mt-6 inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest">Detect My Face Shape Now <span aria-hidden="true">&rarr;</span></DetectButton>
              <p className="mt-3 text-xs text-studio-muted">No upload, no account, no paywall on this guide.</p>
            </div>
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-studio-ink">Related Guides</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {[
                  { title: "Find My Face Shape: The 4-Step At-Home Self-Test", description: "Want to find your face shape without a tool? The homepage's at-home self-test walks through taking the right photo, tracing your outline, reading your results, and an FAQ — then hands off to the detector.", href: "/" },
                  { title: "Face Shape Guide: All Six Shapes Explained", description: "Compare every face shape with men's and women's hairstyle and glasses suggestions, then come back here to confirm your own proportions.", href: "/face-shape-guide" },
                  { title: "Face Shape Detector Online", description: "Open the in-browser detector page and go straight to a photo-based reading.", href: "/face-shape-detector-online" },
                  { title: "Face Shape Detector for Men", description: "Male-first path for haircut, beard, and glasses decisions once your shape is confirmed.", href: "/face-shape-detector-for-men" },
                  { title: "Face Shape Types Explained", description: "Review all six face shape categories and key differences in one place.", href: "/blog/face-shape-types-explained" },
                  { title: "How to Tell Your Face Shape From a Selfie", description: "Quick selfie-based method to validate your first face shape guess.", href: "/blog/how-to-tell-your-face-shape-from-a-selfie" },
                ].map((link) => (
                  <Link key={link.href} href={link.href} className="group rounded-2xl border border-studio-rule bg-studio-wash p-8 transition-all hover:border-studio-rule hover:bg-studio-mint">
                    <h3 className="mb-2 text-xl font-semibold text-studio-ink transition-colors group-hover:text-studio-link">{link.title}</h3>
                    <p className="text-studio-muted">{link.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <AppverseFooter />
      </main>
      <script id="what-is-my-face-shape-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
    </>
  )
}
