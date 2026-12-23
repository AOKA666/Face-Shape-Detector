import Link from "next/link"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { DetectButton } from "@/components/detect-button"

// Force static generation for low TTFB (static export compatible)
export const dynamic = "force-static"

const PAGE_URL = "https://www.yourface.online/whats-my-face-shape"

export const metadata: Metadata = {
  title: "What's My Face Shape? The Answer in Four Mirror Steps",
  description:
    "What's my face shape? Get a direct answer: one-line checks for oval, round, square, heart, diamond, and oblong, a four-step mirror self-test with measurements, and a free in-browser detector to confirm it.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "What's My Face Shape? The Answer in Four Mirror Steps",
    description:
      "What's my face shape? Get a direct answer: one-line checks for oval, round, square, heart, diamond, and oblong, a four-step mirror self-test with measurements, and a free in-browser detector to confirm it.",
  },
}

const quickAnswers = [
  {
    name: "Oval",
    answer:
      "Your face is clearly longer than it is wide, the forehead is slightly wider than the jaw, and the jawline curves softly — that is an oval face shape.",
  },
  {
    name: "Round",
    answer:
      "Your face length and width are roughly equal, the cheeks look fullest, and every line stays soft and curved with no sharp corners — that is a round face shape.",
  },
  {
    name: "Square",
    answer:
      "Your forehead, cheekbones, and jaw are all close in width, the jaw corners are sharp and angular, and the face is roughly as long as it is wide — that is a square face shape.",
  },
  {
    name: "Heart",
    answer:
      "Your forehead is the widest band, the jaw narrows below the cheekbones, and the chin comes to a point — that is a heart face shape.",
  },
  {
    name: "Diamond",
    answer:
      "Your cheekbones are clearly the widest point while both forehead and jaw are narrower, with a long look and often a pointed chin — that is a diamond face shape.",
  },
  {
    name: "Oblong",
    answer:
      "Your face is visibly longer than it is wide while forehead, cheeks, and jaw keep almost the same width with a soft jawline — that is an oblong face shape.",
  },
]

const steps = [
  {
    label: "Step 1",
    title: "Face a Mirror Straight On, Hair Pulled Back",
    text: "Stand squarely in front of a mirror in even front lighting, tie or pin all hair away so the hairline and jaw outline are fully visible, remove glasses, and keep your head level with a neutral expression.",
    image: "step1.png",
    alt: "Hair pulled back to fully expose hairline in front of a mirror",
  },
  {
    label: "Step 2",
    title: "Measure Face Length and the Three Widths",
    text: "Measure four distances on your face: forehead width across the widest points above the brow bones, cheekbone width across the most prominent points, jaw width between the mandibular angles below both ears, and face length from mid-hairline to the chin tip.",
    image: "step2.png",
    alt: "Measuring forehead width at its widest points",
  },
  {
    label: "Step 3",
    title: "Observe Your Jaw and Chin Angularity",
    text: "Look at the lower outline: are the jaw corners sharp and angular, or a soft continuous curve? Is the chin squared off, rounded, or pointed? Write down what you see before comparing numbers.",
    image: "step4.png",
    alt: "Measuring jawline width between the mandibular angles",
  },
  {
    label: "Step 4",
    title: "Compare Length, Width, and Angularity to Name the Shape",
    text: "Now match your three readings: length versus width first (clearly longer → oval, oblong, heart, diamond; roughly equal → round, square), then the widest band (forehead → heart, cheekbones → diamond or oval, even sides → square or oblong), then jaw angularity to break ties (sharp corners → square or diamond, soft curves → oval, round, or oblong, pointed chin with a narrow jaw → heart or diamond).",
    image: "step6.png",
    alt: "Comparing facial width-to-length ratios with jaw contour",
  },
]

export default function WhatsMyFaceShapePage() {
  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />

        <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                What&apos;s My Face Shape? The Answer in Four Mirror Steps
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
                You can answer "what&apos;s my face shape" yourself in about five minutes:
                compare your face length with its width, find which band is widest
                (forehead, cheekbones, or jaw), and check whether your jawline is angular or
                soft. The one-line rules below give you the direct answer, and the four-step
                mirror self-test confirms it with your own measurements.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {quickAnswers.map((item) => (
                <article key={item.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h2 className="text-xl font-bold text-lime-300">{item.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{item.answer}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-bold text-white">Tie-breaker in one sentence</h2>
              <p className="mt-3 text-sm text-white/70">
                If two shapes both seem to fit, trust the widest band you measured in step 2
                and the jaw corners you saw in step 3 — length alone cannot separate oval from
                oblong, and a pointed chin alone cannot separate heart from diamond.
              </p>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">The Four-Step Mirror Self-Test</h2>
              <p className="mt-4 text-lg text-white/60">
                Follow these steps in order to turn the one-line rules above into a verdict for your own face
              </p>
            </div>
            <div className="space-y-8">
              {steps.map((step) => (
                <div
                  key={step.label}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-neutral-900/50 p-8 backdrop-blur-sm md:flex-row md:items-center"
                >
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">{step.label}</p>
                    <h3 className="mt-3 text-2xl font-bold text-white">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{step.text}</p>
                  </div>
                  <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-lg bg-white/10 md:h-48 md:w-72">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/my-face-shape/${step.image}`}
                      alt={step.alt}
                      width={288}
                      height={192}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-950 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-8">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Skip the measuring — confirm your answer with the free detector
              </h2>
              <p className="mt-3 text-sm text-neutral-300 sm:text-base">
                Not sure your mirror read is right? Open the free face shape detector: it reads
                478 facial landmarks from one clear, front-facing photo, measures your forehead,
                cheekbones, jaw, and length-to-width ratio, and returns your shape among oval,
                round, square, heart, diamond, and oblong — with haircut, beard, and glasses
                suggestions. Everything runs in your browser and nothing is uploaded or stored.
              </p>
              <DetectButton className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300">
                Detect My Face Shape Now <span aria-hidden="true">&rarr;</span>
              </DetectButton>
              <p className="mt-3 text-xs text-neutral-400">
                Free, no account, no paywall — the photo is analyzed on your device and never uploaded.
              </p>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-neutral-900 py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Related Guides and Tools</h2>
              <p className="mt-4 text-lg text-white/60">
                Go deeper once you have your answer, or cross-check it another way
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Face Shape Detector Online",
                  description:
                    "Open the detector page and go straight to a photo-based reading of your proportions.",
                  href: "/face-shape-detector-online",
                },
                {
                  title: "What Is My Face Shape? Guided Self-Test",
                  description:
                    "Prefer the longer walkthrough? Follow the three-step guided self-test with photo tracing and a six-shape table.",
                  href: "/what-is-my-face-shape",
                },
                {
                  title: "Men's Hairstyles by Face Shape",
                  description:
                    "Once your shape is confirmed, pick a haircut that balances your exact proportions.",
                  href: "/mens-hairstyles-by-face-shape",
                },
                {
                  title: "Beard Styles by Face Shape",
                  description:
                    "Match your beard to your jawline: add length, width, or definition where your shape needs it.",
                  href: "/beard-styles-by-face-shape",
                },
                {
                  title: "Face Shape Types Explained",
                  description:
                    "Review all six face shape categories and their key differences in one plain-English guide.",
                  href: "/blog/face-shape-types-explained",
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group rounded-2xl border border-white/10 bg-neutral-900/50 p-8 transition-all hover:border-lime-400/50 hover:bg-lime-400/5"
                >
                  <h3 className="mb-2 text-xl font-semibold text-white transition-colors group-hover:text-lime-300">
                    {link.title}
                  </h3>
                  <p className="text-white/60">{link.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <AppverseFooter />
      </main>
    </>
  )
}
