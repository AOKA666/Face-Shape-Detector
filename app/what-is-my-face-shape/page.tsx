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
  title: "What Is My Face Shape? Measure It in 3 Steps at Home",
  description:
    "How to find out your face shape at home: measure face length, forehead, cheekbones and jaw in four steps, read the decision thresholds against the six shapes, then cross-check the manual measurement with the free in-browser detector.",
  keywords: [
    "how to find out your face shape",
    "how to determine face shape",
    "how can i find out my face shape",
    "how to know my face shape",
    "face shape manual measurement",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "What Is My Face Shape? Measure It in 3 Steps at Home",
    description:
      "Find out what face shape you have in three steps at home: measure forehead, cheekbones, jaw and face length, match them to the six shapes, then confirm with the free in-browser detector.",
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
  {
    question: "Is face shape genetic?",
    answer:
      "Yes, face shape is largely determined by genetics. Your bone structure, jawline, and facial proportions are inherited from your parents. While lifestyle factors can affect appearance, your basic face shape is primarily genetic.",
  },
  {
    question: "How accurate is face shape analysis?",
    answer:
      "AI-powered face shape analysis is highly accurate when provided with clear, front-facing photos. The technology analyzes multiple facial landmarks and proportions to determine your face shape, with results comparable to a trained stylist's read of the same photo.",
  },
  {
    question: "Can I have mixed face shape features?",
    answer:
      "Yes, many people have characteristics of multiple face shapes. It is common to have a primary face shape with secondary traits from another type. The detector identifies your dominant face shape while reporting near-ties as probabilities, and the styling advice still applies.",
  },
  {
    question: "At what age is face shape determined?",
    answer:
      "Your basic face shape is genetically determined and becomes more defined as you grow. By late childhood and early teens, your facial bone structure is mostly set. Subtle changes can continue into early adulthood.",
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

        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-studio-ink sm:text-4xl">What Is My Face Shape? Measure It in 3 Steps at Home</h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-studio-muted">
                To identify your face shape, compare face length with width, find the widest part
                of your face, then check your jawline. Shorter, curved outlines suggest round;
                shorter, angular outlines suggest square. Longer outlines may be oval or oblong;
                a wider forehead suggests heart, while distinctly wider cheekbones suggest diamond.
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-base text-studio-muted">
                You cannot determine your individual shape from a description alone. Use the
                three-step measurement guide below to compare your proportions without a tool,
                or choose a photo in the free browser-local detector for a six-shape result,
                relative scores, and facial measurements. Near-ties are normal.
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-studio-muted">
                Want the broader overview of all six face shapes with hairstyle and glasses
                suggestions? Read the{" "}
                <Link href="/face-shape-guide" className="text-studio-link underline hover:text-studio-link">
                  face shape guide
                </Link>
                .
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-studio-muted">
                Prefer answering questions instead of measuring?{" "}
                <Link href="/guides/face-shape-quiz" className="text-studio-link underline hover:text-studio-link">
                  Take the face shape quiz
                </Link>{" "}
                — it walks through the same comparisons as a short self-test.
              </p>
              <p className="mt-4 text-sm text-studio-muted">
                Want to skip straight to a measurement?{" "}
                <DetectButton className="text-studio-link underline hover:text-studio-link">
                  Run the free detector here
                </DetectButton>{" "}
                — it works in your browser and never uploads your photo.
              </p>
            </div>
          </div>
        </section>

        {/* Section 1 */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Why it is hard to judge your own face shape</h2>
            <p className="mt-4 text-studio-muted">
              Most people struggle to identify their face shape because it requires looking at the
              face objectively — which is difficult when the face is your own. Hair styling,
              glasses, head tilting, and camera distance all distort what you see.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                <h3 className="text-xl font-bold text-studio-ink">Why the mirror misleads you</h3>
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
                <h3 className="text-xl font-bold text-studio-ink">Common misjudgments and fixes</h3>
                <ul className="mt-4 space-y-3">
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
              </div>
            </div>
            <SectionCTA
              heading="Cross-check your shortlist"
              copy="Compare your manual read with a landmark-based result from one clear, front-facing photo. Pose, lighting, and covered features can still affect the analysis, so treat it as styling guidance rather than a definitive label."
            />
          </div>
        </section>

        {/* Section 2 */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Measure your face shape at home in 3 steps</h2>
            <p className="mt-4 text-studio-muted">
              You only need one clear photo, a measuring tape (or tracing paper), and the three
              steps below. Work from a hair-back, clean-shaven baseline so styling does not mask
              your real proportions.
            </p>
            <ol className="mt-6 space-y-3">
              {[
                { title: "Step 1 · Prep a straight-on photo", desc: "Pull all hair back so the hairline and jaw outline are fully visible, remove glasses, and shoot at eye level in even light with a neutral expression. Use the same photo for every measurement — tracing your outline first makes the widths much easier to read than a live mirror reflection." },
                { title: "Step 2 · Take the four measurements", desc: "Forehead width across the widest part above the brow bones; cheekbone width across the most prominent points (usually the widest band); jaw width across the mandibular angles below both ears, noting whether it reads soft/curved or sharp/angular; and face length from mid-hairline to chin tip, compared against the maximum width as a ratio." },
                { title: "Step 3 · Match the numbers to a shape", desc: "Compare length versus width, find which band is widest, and read the jawline using the decision questions and the six-shape table below — then confirm the shortlist with the detector." },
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
            <p className="mt-6 text-sm text-studio-muted">
              No measuring tape? Write down your first impression instead: does your face look
              longer than it is wide, and where does it look widest — forehead, cheekbones, or jaw?
              Compare that impression against the shape table below, then validate with the
              detector before acting on it.
            </p>
            <SectionCTA
              heading="Do not want to measure by hand?"
              copy="The free detector returns your forehead, cheekbone, and jaw ratios plus your length-to-width number in one pass — the same four numbers this guide walks you through."
            />
          </div>
        </section>

        {/* Manual measurement: four steps with a tape */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">手动测量四步：脸长、额头宽、颧骨宽、下颌宽</h2>
            <p className="mt-4 text-studio-muted">
              If you are searching for how to find out your face shape with nothing more than a
              soft tape and a mirror, these four steps give you every number the detector itself
              measures. Work from a hair-back, glasses-off baseline, keep the tape level, and
              write each number down before moving to the next.
            </p>
            <ol className="mt-6 space-y-3">
              {[
                { title: "Step 1 · 脸长 (face length)", desc: "Measure straight down the middle of the face from the midpoint of your hairline to the tip of your chin. If bangs hide the hairline, press a finger where the hairline begins and measure from there. Keep your head level — tilting the chin up adds phantom length." },
                { title: "Step 2 · 额头宽 (forehead width)", desc: "Measure across the widest part of your forehead, about a finger's width above the outer ends of your eyebrows. Keep the tape horizontal and glance in the mirror to confirm it is not sloping." },
                { title: "Step 3 · 颧骨宽 (cheekbone width)", desc: "Measure across the two most prominent points of your cheekbones, usually the widest band of the whole face. Feel for the bone with your fingertips first so you measure the bone's span rather than the soft tissue in front of it." },
                { title: "Step 4 · 下颌宽 (jaw width)", desc: "Measure across the two mandibular angles just below the ears where the jawline turns toward the chin. Note how the corners feel: a sharp, squared corner reads square or oblong, a soft continuous curve reads round or oval, and a narrow jaw tapering into a pointed chin reads heart or diamond." },
              ].map((item, i) => (
                <li key={item.title} className="flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted">
                  <span className="mt-0.5 font-bold text-studio-link">{i + 1}.</span>
                  <span><strong className="text-studio-ink">{item.title}:</strong> {item.desc}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-studio-muted">
              Anyone asking “how can I find out my face shape” without uploading a photo can stop
              here: those four numbers are the same features the detector extracts, so the manual
              route and the photo route answer the same question two ways.
            </p>
          </div>
        </section>

        {/* Judging the numbers: reference table and thresholds */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">量完怎么判断：对照表与判定阈值</h2>
            <p className="mt-4 text-studio-muted">
              How to determine face shape from four numbers: divide face length by the widest of
              your three widths to get the length ratio, then look at which band is widest and how
              the jaw tapers. Apply the thresholds in this order:
            </p>
            <ol className="mt-6 space-y-3">
              {[
                "Length ratio first. Face length ÷ widest width ≥ 1.20 puts you in the long family (oval, oblong, heart, diamond); ≤ 1.15 puts you in the short family (round, square); 1.15–1.20 is the borderline band, so let the jaw and chin break the tie.",
                "Widest band second. Forehead clearly widest → heart. Cheekbones clearly widest with a narrower forehead and jaw → diamond. Cheekbones only marginally widest with even sides → round or oval. All three widths within about 5% of each other → square or oblong.",
                "Jaw and chin third. Jaw width below roughly 80% of the widest band with a pointed chin → heart or diamond. Sharp corners with an even forehead-to-jaw line → square. A soft continuous curve → round or oval.",
              ].map((rule, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 font-bold text-studio-link">{i + 1}.</span>
                  <span className="text-studio-muted">{rule}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-studio-rule">
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Shape</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Typical length ÷ widest width</th>
                    <th className="whitespace-nowrap px-3 py-3 text-left font-semibold text-studio-link">Deciding feature</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Oval", "≈ 1.20–1.22", "Cheekbones widest or near-widest, jaw gently rounded"],
                    ["Round", "≈ 1.10–1.15", "Length and width nearly equal, soft curve through cheeks and jaw"],
                    ["Square", "≈ 1.16–1.20", "Even widths with sharp jaw corners and a squared chin"],
                    ["Heart", "≈ 1.22–1.25", "Forehead clearly widest, narrow jaw, pointed chin"],
                    ["Diamond", "≈ 1.20–1.24", "Cheekbones clearly widest with narrower forehead and jaw"],
                    ["Oblong", "≈ 1.22–1.28", "Visibly long with even forehead, cheekbone and jaw widths"],
                  ].map(([shape, ratio, feature]) => (
                    <tr key={shape} className="border-b border-studio-rule hover:bg-studio-wash">
                      <td className="whitespace-nowrap px-3 py-3 font-semibold text-studio-link">{shape}</td>
                      <td className="px-3 py-3 text-studio-muted">{ratio}</td>
                      <td className="px-3 py-3 text-studio-muted">{feature}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-studio-muted">
              The typical ranges above mirror the calibrated profiles behind the detector's
              classifier, so a manual read and a photo-based read land on the same scale.
            </p>
          </div>
        </section>

        {/* The two most common measurement mistakes */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">最常测错的两种情况</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {[
                { title: "Measuring from a tilted or close-up selfie", desc: "A camera held above eye level stretches the forehead and compresses the jaw, and a close lens exaggerates the center of the face. Both push the length ratio upward, so a round face reads as oblong. Always measure from an eye-level, straight-on photo or a level mirror reflection." },
                { title: "Letting hair cover the hairline", desc: "Bangs or swept side hair hide where the forehead really starts, so forehead width comes out too narrow and the face reads as diamond or heart. Pull all hair back — or pin it — before you take the forehead and length measurements." },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                  <h3 className="text-lg font-bold text-studio-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-studio-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skip the tape: photo-based detector cross-check */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">不想量尺：拍照用检测器直接测</h2>
            <p className="mt-4 text-studio-muted">
              If a tape is not handy and your real question is “how to know my face shape” without
              measuring anything, open the free detector: it locates your facial landmarks,
              measures face length, forehead width, cheekbone width and jaw width from one photo,
              and returns a six-shape result with relative scores. Because it reads the same four
              numbers as the manual steps above, the photo result is the fastest way to cross-check
              what you measured by hand — when both agree, you can trust the answer for haircut and
              glasses decisions.
            </p>
            <DetectButton className="mt-6 inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest">
              Open the Detector and Cross-Check My Measurements <span aria-hidden="true">&rarr;</span>
            </DetectButton>
            <p className="mt-3 text-xs text-studio-muted">
              Runs entirely in your browser — the photo is analyzed on your device and never uploaded.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-5xl px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">The 6 face shapes at a glance</h2>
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
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-studio-ink">6-Question Face Shape Self-Test</h3>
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
          </div>
        </section>

        {/* Section 4 */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Use the detector: get your shape from a photo</h2>
            <p className="mt-4 text-studio-muted">
              Manual checks are reliable when the lighting is good and you can see your full face
              straight on. For a faster, more consistent read, upload one clear, front-facing photo
              to the homepage face shape detector: it locates your facial landmarks, measures face
              length, forehead width, cheekbone width, and jaw width, and returns your six-shape
              result with relative scores on the same page.
            </p>
            <DetectButton className="mt-6 inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest">
              Open the Detector and Get My Result <span aria-hidden="true">&rarr;</span>
            </DetectButton>
            <ul className="mt-6 space-y-2 text-sm text-studio-muted">
              <li>• The photo is analyzed on your device and is never uploaded or stored.</li>
              <li>• Near-ties are reported as probabilities, not a single forced label.</li>
              <li>• If the tool and your self-check disagree, retry with a level, evenly lit photo before choosing styling advice.</li>
            </ul>
          </div>
        </section>

        {/* Section 5 */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Haircuts that fit each shape</h2>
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

        {/* Merged from the retired /what-face-shape-do-i-have guide */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">What face shape do I have? The quick answer</h2>
            <p className="mt-4 text-studio-muted">
              This section absorbs the retired what-face-shape-do-i-have guide, so everything it
              covered now lives on this page. The short version: look at a straight-on photo with
              your hair pulled back and ask three questions in order — is your face clearly longer
              than it is wide; which band is widest (forehead, cheekbones, or an even line all the
              way down); and is your jaw soft, sharp, or narrow into a pointed chin. Match the
              pattern to the six shapes above and you have your answer.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                { title: "Clearly longer than wide", desc: "Oval, oblong, heart, or diamond. Forehead widest → heart. Cheekbones clearly widest with narrower forehead and jaw → diamond. Even side widths with a soft jaw → oblong; a gentle taper → oval." },
                { title: "Length roughly equal to width", desc: "Round or square. A continuous soft curve through the cheeks and jaw → round; sharp corners with an even forehead-to-jaw line → square." },
                { title: "Narrow jaw with a pointed chin", desc: "Heart or diamond. Compare the upper face: the widest forehead reads heart, the widest cheekbones read diamond." },
                { title: "Still between two shapes", desc: "Keep both as a shortlist and break the tie with length, then validate with the detector — near-ties are common and reported as probabilities." },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                  <h3 className="text-lg font-bold text-studio-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-studio-muted">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-studio-muted">
              Prefer answering questions instead of measuring? The{" "}
              <Link href="/guides/face-shape-quiz" className="text-studio-link underline hover:text-studio-link">
                face shape quiz
              </Link>{" "}
              walks through the same comparisons as a short self-test — take it first, then confirm
              the result with the detector below.
            </p>
            <SectionCTA
              heading="Want a second opinion on your quick answer?"
              copy="Run one clear, front-facing photo through the free detector and compare its six-shape probabilities with the quick answer above."
            />
          </div>
        </section>

        {/* Section 6 */}
        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="mb-12 text-center"><h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">FAQ</h2><p className="mt-4 text-lg text-studio-muted">&ldquo;What shape is my face?&rdquo; and other questions about this self-test</p></div>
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
              <p className="mt-3 text-sm text-studio-muted sm:text-base">Open the free detector here: it identifies your face shape among oval, round, square, heart, diamond, and oblong, then suggests haircuts, beards, and glasses that fit your proportions. 100% in-browser — the photo is analyzed on your device and nothing is uploaded or stored.</p>
              <DetectButton className="mt-6 inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest">Detect My Face Shape Now <span aria-hidden="true">&rarr;</span></DetectButton>
              <p className="mt-3 text-xs text-studio-muted">No upload, no account, no paywall on this guide.</p>
            </div>
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-studio-ink">Related Guides</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {[
                  { title: "Find My Face Shape: The 4-Step At-Home Self-Test", description: "Want to find your face shape without a tool? The homepage's at-home self-test walks through taking the right photo, tracing your outline, reading your results, and an FAQ — then hands off to the detector.", href: "/" },
                  { title: "Face Shape Guide: All Six Shapes Explained", description: "Compare every face shape with men's and women's hairstyle and glasses suggestions, then come back here to confirm your own proportions.", href: "/face-shape-guide" },
                  { title: "Face Shape Quiz", description: "Prefer a question-based check? Take the free face shape quiz, then confirm the result with the detector.", href: "/guides/face-shape-quiz" },
                  { title: "Face Shape Detector Online", description: "Open the in-browser detector page and go straight to a photo-based reading.", href: "/face-shape-detector-online" },
                  { title: "Face Shape Detector for Men", description: "Male-first path for haircut, beard, and glasses decisions once your shape is confirmed.", href: "/face-shape-detector-for-men" },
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
