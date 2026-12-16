import Link from "next/link"
import { Camera, Ruler, Columns3, ScanFace } from "lucide-react"
import { GuidePhoto } from "@/components/guide-photo"

// At-home four-step self-test targeting "find my face shape". The detector
// tool stays at the top of the homepage; this section renders below it.
const steps = [
  {
    icon: Camera,
    title: "Step 1 — Set up your photo",
    body: "Pull your hair back so the hairline and jaw outline are visible, and take off glasses. Face a window so light falls evenly on your face with no strong side shadows. Hold the camera at eye level, look straight into the lens, and keep a neutral expression — no smiling, no chin lifted, no head tilt. A straight-on, evenly lit photo is the single biggest factor when you want to find your face shape accurately.",
  },
  {
    icon: Ruler,
    title: "Step 2 — Compare face length with width",
    body: "Take two numbers from your photo: face length, from the middle of the hairline down to the tip of the chin, and face width, across the widest part of the cheekbones. If length is clearly greater than width — roughly one and a half times or more — you are in the long family (oval, oblong, heart, or diamond). If length and width are roughly equal, you are in the short family (round or square).",
  },
  {
    icon: Columns3,
    title: "Step 3 — Compare the three widths",
    body: "Measure across three bands: the forehead at its widest point above the brows, the cheekbones at their most prominent points, and the jaw at the corners below both ears. Note which band is widest — forehead widest leans heart, cheekbones clearly widest leans diamond or oval, and even widths across all three lean square, round, or oblong.",
  },
  {
    icon: ScanFace,
    title: "Step 4 — Read the jawline and chin",
    body: "Finish with the lower third of the face. A soft, continuous curve from ear to chin reads round or oval. Distinct square corners with a jaw as wide as the forehead read square. A narrow jaw tapering into a pointed chin reads heart or diamond. If two shapes still fit, keep the one whose widest band from Step 3 matches your photo.",
  },
]

const readingRules = [
  "Length first — clearly longer than wide points to oval, oblong, heart, or diamond; roughly equal points to round or square.",
  "Widest band second — forehead widest points to heart; cheekbones clearly widest with a narrower forehead and jaw points to diamond; cheekbones only marginally widest with even sides points to round or oval.",
  "Jaw and chin third — sharp corners with an even forehead-to-jaw line mean square; a soft continuous curve means round or oval; a narrow jaw into a pointed chin means heart or diamond.",
  "Break ties with length — between oval and round, the longer face wins oval; between oblong and square, longer with a soft jaw wins oblong and equal length with sharp corners wins square.",
]

const faqs = [
  {
    question: "How can I find my face shape without a tool?",
    answer:
      "Follow the four steps above: shoot one straight-on photo with hair pulled back and even lighting, compare face length against width, compare the forehead, cheekbone, and jaw widths, then read the jawline and chin. Matching those four observations against the decision rules gives you a candidate shape in a few minutes.",
  },
  {
    question: "What kind of photo works best when I want to find my face shape?",
    answer:
      "A front-facing photo taken at eye level in even light, with hair pulled back, glasses off, and a neutral expression. Selfies taken above or below eye level stretch the forehead or jaw, and hair covering the outline hides the exact landmarks the answer depends on.",
  },
  {
    question: "My measurements fit two shapes — which one is mine?",
    answer:
      "Near-ties are normal. Break the tie with the widest band: a clearly widest forehead leans heart, clearly widest cheekbones lean diamond or oval, and even sides lean square, round, or oblong depending on your length ratio. Then confirm with the detector at the top of this page, which reports its top candidates as relative scores.",
  },
  {
    question: "Is this self-test as accurate as the AI face shape detector?",
    answer:
      "The self-test and the detector read the same four features, but the detector measures 478 facial landmarks and corrects for image proportions, so it is more consistent — it reports all six shapes as confidence percentages that sum to 100, with the best match highlighted. Use the self-test to form a hypothesis and the detector to verify it — when both agree, you can trust the result for haircut, beard, and glasses decisions.",
  },
  {
    question: "Does my face shape change over time?",
    answer:
      "Your bone structure stays essentially the same, but weight changes, aging, beards, and hairstyles change the visible outline. Re-run the self-test from a clean-shaven, hair-back baseline whenever your look changes significantly.",
  },
]

export function HomeSelfTest() {
  return (
    <section id="self-test" className="mx-auto w-full max-w-4xl px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">At-home self-test</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-studio-ink sm:text-4xl">
          Find My Face Shape at Home: The Four-Step Self-Test
        </h2>
        <p className="mt-4 text-lg text-studio-muted">
          Want to find your face shape without guessing? These four steps use one photo and four
          measurements — face length, forehead, cheekbones, and jaw — to narrow your shape down in
          a few minutes. Then confirm the result with the detector at the top of this page.
        </p>
      </div>

      <ol className="mt-12 space-y-4">
        {steps.map((item) => (
          <li key={item.title} className="rounded-2xl border border-studio-rule bg-studio-wash p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-studio-mint ring-2 ring-studio-sage/40">
                <item.icon className="h-5 w-5 text-studio-forest" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-studio-ink sm:text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-studio-muted">{item.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-8 max-w-xl">
        <GuidePhoto kind="portrait" caption />
      </div>

      <div className="mt-10 rounded-2xl border border-studio-rule bg-studio-mist p-6 sm:p-8">
        <h3 className="text-xl font-bold text-studio-ink sm:text-2xl">How to read your results</h3>
        <p className="mt-2 text-sm text-studio-muted">
          Match your four observations against these rules, in order:
        </p>
        <ol className="mt-4 space-y-3 text-sm text-studio-muted">
          {readingRules.map((rule, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">{i + 1}.</span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-studio-muted">
          Want the full written walkthrough with the six-shape comparison table? Read{" "}
          <Link href="/what-is-my-face-shape" className="text-studio-link underline hover:text-studio-link">
            What is my face shape? A 3-step self-test
          </Link>
          , or compare every shape side by side in the{" "}
          <Link href="/face-shape-guide" className="text-studio-link underline hover:text-studio-link">
            complete face shape guide
          </Link>
          .
        </p>
      </div>

      <div className="mt-12">
        <h3 className="text-2xl font-bold text-studio-ink sm:text-3xl">Find my face shape: common questions</h3>
        <div className="mt-6 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="rounded-xl border border-studio-rule bg-studio-wash px-5 py-4">
              <summary className="cursor-pointer text-base font-semibold text-studio-ink marker:text-studio-link hover:text-studio-link sm:text-lg">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-studio-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-sm text-studio-muted">
          Ready for a measured result? Scroll back to the detector at the top of the page — it runs
          entirely in your browser, never uploads your photo, and on mobile you can shoot a fresh
          picture straight from the camera button.
        </p>
      </div>
    </section>
  )
}
