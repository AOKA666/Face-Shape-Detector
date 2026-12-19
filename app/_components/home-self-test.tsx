"use client"

import { useState } from "react"
import Link from "next/link"
import { Camera, Ruler, Columns3, ScanFace, Calculator, ListChecks } from "lucide-react"
import { GuidePhoto } from "@/components/guide-photo"

// At-home four-step self-test targeting "find my face shape". The detector
// tool stays at the top of the homepage; this section renders below it.
// The scored four-question quiz targets "face shape test" queries and shows
// an on-the-spot tendency without any upload.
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

// The six shapes scored by the quick quiz below. Each answer adds points to
// one or more shapes; the highest total after four answers is the tendency.
const SHAPES = ["Oval", "Round", "Square", "Oblong", "Heart", "Diamond"] as const

type ShapeTendency = (typeof SHAPES)[number]

const testQuestions: {
  id: string
  question: string
  options: { label: string; scores: Partial<Record<ShapeTendency, number>> }[]
}[] = [
  {
    id: "length",
    question: "Question 1 · Face length — how does the hairline-to-chin length compare with the width at the widest cheekbone point?",
    options: [
      { label: "Clearly longer — about 1.5× the width or more", scores: { Oblong: 3, Oval: 1, Heart: 1, Diamond: 1 } },
      { label: "Somewhat longer — longer than it is wide, but under 1.5×", scores: { Oval: 2, Round: 1, Heart: 1, Diamond: 1 } },
      { label: "About equal — length and width are close", scores: { Round: 2, Square: 2 } },
    ],
  },
  {
    id: "widest",
    question: "Question 2 · Widest band — which band is widest across your face?",
    options: [
      { label: "The forehead, clearly wider than cheekbones and jaw", scores: { Heart: 2, Oval: 1 } },
      { label: "The cheekbones, clearly wider than forehead and jaw", scores: { Diamond: 2, Oval: 1 } },
      { label: "The cheekbones, but only slightly wider than the rest", scores: { Oval: 1, Round: 1, Diamond: 1 } },
      { label: "None in particular — forehead, cheekbones, and jaw are about even", scores: { Square: 2, Oblong: 2, Round: 1 } },
    ],
  },
  {
    id: "jaw",
    question: "Question 3 · Jawline — how does your jawline read from ear to chin?",
    options: [
      { label: "Soft and curved, with no sharp corners", scores: { Round: 1, Oval: 1 } },
      { label: "Sharp square corners, about as wide as the forehead", scores: { Square: 2, Oblong: 1 } },
      { label: "Narrow, tapering down toward the chin", scores: { Diamond: 2, Heart: 1, Oval: 1 } },
    ],
  },
  {
    id: "chin",
    question: "Question 4 · Chin — which description fits your chin best?",
    options: [
      { label: "Rounded", scores: { Round: 1, Oval: 1 } },
      { label: "Square or flat", scores: { Square: 1, Oblong: 1 } },
      { label: "Pointed", scores: { Heart: 2, Diamond: 1 } },
    ],
  },
]

function scoreTest(answers: (number | null)[]): ShapeTendency[] {
  const totals: Record<ShapeTendency, number> = { Oval: 0, Round: 0, Square: 0, Oblong: 0, Heart: 0, Diamond: 0 }
  answers.forEach((choice, questionIndex) => {
    if (choice === null) return
    const scores = testQuestions[questionIndex].options[choice].scores
    for (const shape of SHAPES) {
      totals[shape] += scores[shape] ?? 0
    }
  })
  const best = Math.max(...SHAPES.map((shape) => totals[shape]))
  return SHAPES.filter((shape) => totals[shape] === best)
}

const faqs = [
  {
    question: "What do I need for this face shape test?",
    answer:
      "Four numbers and a few minutes: a straight-on photo or a mirror, something to measure with (a soft tape, an on-screen ruler, or a bank card as a unit), hair pulled back, and glasses off so the hairline and jaw are visible. The quiz itself needs no upload — the detector at the top of this page asks for a photo only when you want the automated cross-check.",
  },
  {
    question: "How accurate is this face shape test?",
    answer:
      "Accurate enough to form a solid tendency, but it inherits every measurement error you make: rounded numbers, hair volume, and a tilted camera can each shift the result one shape over. The AI detector is the stronger check — it measures 478 facial landmarks and corrects for image proportions — so predict with the quiz, verify with the detector, and treat agreement between the two as the go-ahead for haircut, beard, and glasses decisions.",
  },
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
      "The self-test and the detector read the same four features, but the detector measures 478 facial landmarks and corrects for image proportions, so it is more consistent. Use the self-test to form a hypothesis and the detector to verify it — when both agree, you can trust the result for haircut, beard, and glasses decisions.",
  },
  {
    question: "Does my face shape change over time?",
    answer:
      "Your bone structure stays essentially the same, but weight changes, aging, beards, and hairstyles change the visible outline. Re-run the self-test from a clean-shaven, hair-back baseline whenever your look changes significantly.",
  },
]

export function HomeSelfTest() {
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null, null])
  const answered = answers.filter((answer) => answer !== null).length
  const leaders = answered === testQuestions.length ? scoreTest(answers) : null

  const selectOption = (questionIndex: number, optionIndex: number) => {
    setAnswers((prev) => prev.map((value, index) => (index === questionIndex ? optionIndex : value)))
  }

  const resetTest = () => {
    setAnswers([null, null, null, null])
  }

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

      <div className="mt-10 rounded-2xl border border-studio-rule bg-studio-wash p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-studio-mint ring-2 ring-studio-sage/40">
            <ListChecks className="h-5 w-5 text-studio-forest" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-studio-ink sm:text-2xl">
            Quick face shape test: four questions, one tendency
          </h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
          Have your four numbers ready — or measuring from a mirror right now? Answer the four
          questions below. Each answer scores points toward one of the six shapes, so if you have
          been wondering what shape is my face, your tendency appears on the spot when the fourth
          answer lands. Not sure how to measure? Follow the four steps above first.
        </p>
        <ol className="mt-6 space-y-6">
          {testQuestions.map((question, questionIndex) => (
            <li key={question.id}>
              <p className="text-base font-bold text-studio-ink">{question.question}</p>
              <div className="mt-3 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const selected = answers[questionIndex] === optionIndex
                  return (
                    <button
                      key={option.label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => selectOption(questionIndex, optionIndex)}
                      className={
                        selected
                          ? "w-full rounded-xl border border-studio-forest bg-studio-forest px-4 py-3 text-left text-sm font-semibold text-white transition"
                          : "w-full rounded-xl border border-studio-rule bg-white px-4 py-3 text-left text-sm font-medium text-studio-ink transition hover:border-studio-sage"
                      }
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </li>
          ))}
        </ol>
        {leaders ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 rounded-2xl border border-studio-sage/60 bg-studio-mint p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">Your face shape tendency</p>
            <p className="mt-2 text-2xl font-extrabold text-studio-ink">
              {leaders.length > 1 ? leaders.join(" / ") : leaders[0]}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-studio-muted">
              {leaders.length > 1
                ? `Close call — your answers fit ${leaders.join(" and ")} almost equally. Re-measure the number that separates them (usually face length or the widest band), or settle it with the detector at the top of this page.`
                : `With these four answers your face leans ${leaders[0]}. That is a tendency, not a verdict — follow the worked example below with your own numbers, then let the detector at the top of this page verify it from a photo.`}
            </p>
          </div>
        ) : (
          <p className="mt-6 text-sm text-studio-muted">
            Answer all four questions and your tendency shows up here instantly.
          </p>
        )}
        {answered > 0 && (
          <button
            type="button"
            onClick={resetTest}
            className="mt-4 text-sm font-semibold text-studio-link underline hover:text-studio-ink"
          >
            Start over
          </button>
        )}
      </div>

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

      <div className="mt-10 rounded-2xl border border-studio-rule bg-studio-wash p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-studio-mint ring-2 ring-studio-sage/40">
            <Calculator className="h-5 w-5 text-studio-forest" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-studio-ink sm:text-2xl">
            Worked example: four real numbers, one answer
          </h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
          Here is the whole face shape test worked end to end on one set of real measurements:{" "}
          <strong className="text-studio-ink">
            face length 18.5 cm, forehead 13 cm, cheekbones 13.5 cm, jaw 12.5 cm
          </strong>
          .
        </p>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-studio-muted sm:text-base">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 font-bold text-studio-link">1.</span>
            <span>
              <strong className="text-studio-ink">Length first.</strong> 18.5 ÷ 13.5 ≈ 1.37 — longer than wide, but
              under the 1.5× mark. Round and square need length ≈ width, and oblong needs more than 1.5×, so all three
              drop out; oval, heart, and diamond stay in the running.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 font-bold text-studio-link">2.</span>
            <span>
              <strong className="text-studio-ink">Widest band second.</strong> The cheekbones (13.5 cm) edge the
              forehead (13 cm) by just 0.5 cm — slightly widest, not clearly widest. Heart needs the forehead on top
              and diamond needs a clearly dominant cheekbone, so both weaken and oval takes the lead.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 font-bold text-studio-link">3.</span>
            <span>
              <strong className="text-studio-ink">Jaw and chin third.</strong> The jaw reads as a soft, continuous
              curve into a rounded chin — the diamond tell (a narrow jaw tapering into a pointed chin) is missing,
              and that settles it.
            </span>
          </li>
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
          <strong className="text-studio-ink">Answer: Oval.</strong> Length clearly beats width (≈1.37×), the
          cheekbones lead only slightly, and the jaw and chin stay soft. Run your own four numbers the same way,
          then let the detector at the top of this page confirm the call from a photo.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-studio-rule bg-studio-mist p-6 sm:p-8">
        <h3 className="text-xl font-bold text-studio-ink sm:text-2xl">Self-test tendency vs. detector result</h3>
        <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
          Treat the quiz tendency as a first hypothesis, not a diagnosis. The detector at the{" "}
          <a href="#hero" className="text-studio-link underline hover:text-studio-link">top of this page</a>{" "}
          measures the same four features from your photo — 478 landmarks, with correction for image proportions —
          so it is the more consistent judge. When your self-test tendency and the detector result agree, act on it;
          when they differ, re-measure the one number that separates the two candidate shapes (usually face length
          or the widest band) and re-shoot the photo before deciding anything.
        </p>
      </div>

      <p className="mt-8 text-sm leading-relaxed text-studio-muted sm:text-base">
        Before you trust any of these numbers, skim the{" "}
        <a href="#misjudgments" className="text-studio-link underline hover:text-studio-link">
          common misjudgments below
        </a>{" "}
        — hair volume, camera angle, and shooting distance quietly skew all four measurements.
      </p>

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
          Ready for a measured result? Scroll back to the{" "}
          <a href="#hero" className="text-studio-link underline hover:text-studio-link">
            detector at the top of the page
          </a>{" "}
          — it runs entirely in your browser and never uploads your photo.
        </p>
      </div>
    </section>
  )
}
