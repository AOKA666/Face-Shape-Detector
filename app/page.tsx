import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { WhyChooseUs } from "@/components/why-choose-us"
import { HowToUse } from "@/components/how-to-use"
import { LearnMore } from "@/components/learn-more"
import { FaceShapesExplained } from "@/components/face-shapes-explained"
import { StylingByUseCase } from "@/components/styling-by-use-case"
import { FAQSection } from "@/components/faq-section"
import { AppverseFooter } from "@/components/appverse-footer"
import { DetectButton } from "@/components/detect-button"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Detector for Men | Free AI Haircut & Beard Guide",
  description:
    "Use a free AI face shape detector for men for more accurate face shape analysis from a selfie. Identify oval, round, square, heart, diamond, or oblong face shape and get men's haircut, beard, and glasses guidance.",
  alternates: {
    canonical: "https://www.yourface.online/",
  },
  openGraph: {
    type: "website",
    url: "https://www.yourface.online/",
    title: "Face Shape Detector for Men | Free AI Haircut & Beard Guide",
    description:
      "Use a free AI face shape detector for men for more accurate face shape analysis from a selfie. Identify oval, round, square, heart, diamond, or oblong face shape and get men's haircut, beard, and glasses guidance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Face Shape Detector for Men | Free AI Haircut & Beard Guide",
    description:
      "Use a free AI face shape detector for men for more accurate face shape analysis from a selfie. Identify oval, round, square, heart, diamond, or oblong face shape and get men's haircut, beard, and glasses guidance.",
  },
}

export default function Page() {
  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.yourface.online/#website",
    url: "https://www.yourface.online/",
    name: "YourFace Online",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.yourface.online/blog?query={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  const webPageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.yourface.online/#webpage",
    url: "https://www.yourface.online/",
    name: "Face Shape Detector for Men | Free AI Haircut & Beard Guide",
    description:
      "Use our free male-first face shape detector online for more accurate face shape analysis from a clear photo, then choose better men's haircut, beard, and glasses direction in seconds.",
    isPartOf: {
      "@id": "https://www.yourface.online/#website",
    },
  }

  const appStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://www.yourface.online/",
    name: "AI Face Shape Detector for Men - Free Online Haircut and Beard Analyzer",
    description:
      "Upload your photo to instantly detect your face shape using AI and get more accurate style direction for men's haircuts, beards, and glasses based on your proportions.",
    url: "https://www.yourface.online/",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  }

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How accurate is an AI face shape detector for men's haircut decisions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is most useful when the photo is clear, front-facing, and well lit. The better the input, the easier it is to separate lookalike shapes such as oval vs oblong before choosing a haircut or beard style.",
        },
      },
      {
        "@type": "Question",
        name: "What haircut suits an oval face male best?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Usually a textured crop, side part, Ivy League, or low quiff. Oval faces handle variety well, but very high top volume and super-tight sides can still push the face out of balance.",
        },
      },
      {
        "@type": "Question",
        name: "Does the tool store my uploaded photo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Detection runs entirely in your browser with MediaPipe Face Landmarker. Your photo never leaves your device: it is not uploaded, stored, or sent to any server, and it disappears from memory when you close or refresh the page.",
        },
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <Hero />
        <HowToUse />
        <WhyChooseUs />
        <FaceShapesExplained />
        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-400/10 via-emerald-400/5 to-transparent p-8 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Start with the male-first face shape path</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-neutral-300 sm:text-base">
              If your goal is choosing better men&apos;s haircuts, beard styles, and glasses, go
              straight to the dedicated men&apos;s detector and styling hubs.
            </p>
            <DetectButton
              fallbackHref="/face-shape-detector-for-men"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
            >
              Open Face Shape Detector for Men
              <span aria-hidden="true">&rarr;</span>
            </DetectButton>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Not Sure What Your Face Shape Is?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base text-neutral-300">
            Work through the guided self-check first, then confirm the result with the AI detector above.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Link
              href="/what-is-my-face-shape"
              className="liquid-glass rounded-2xl border border-white/20 p-6 transition-all duration-300 hover:border-lime-300/50 hover:shadow-[0_0_20px_rgba(163,230,53,0.1)]"
            >
              <p className="text-xs uppercase tracking-wider text-lime-300">Step-by-step guide</p>
              <p className="mt-2 text-xl font-semibold text-white">What Is My Face Shape?</p>
              <p className="mt-2 text-sm leading-6 text-neutral-300">
                Compare face length, cheekbone width, forehead width, and jawline against six face shape profiles.
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-lime-300">Read the guide &rarr;</span>
            </Link>
            <Link
              href="/face-shape-guide"
              className="liquid-glass rounded-2xl border border-white/20 p-6 transition-all duration-300 hover:border-lime-300/50 hover:shadow-[0_0_20px_rgba(163,230,53,0.1)]"
            >
              <p className="text-xs uppercase tracking-wider text-lime-300">Face shape hub</p>
              <p className="mt-2 text-xl font-semibold text-white">Face Shape Guide</p>
              <p className="mt-2 text-sm leading-6 text-neutral-300">
                See the traits of every face shape plus men&apos;s and women&apos;s haircut and glasses direction.
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-lime-300">Browse face shapes &rarr;</span>
            </Link>
            <Link
              href="/how-to-determine-face-shape"
              className="liquid-glass rounded-2xl border border-white/20 p-6 transition-all duration-300 hover:border-lime-300/50 hover:shadow-[0_0_20px_rgba(163,230,53,0.1)]"
            >
              <p className="text-xs uppercase tracking-wider text-lime-300">Tape measure method</p>
              <p className="mt-2 text-xl font-semibold text-white">How to Determine Your Face Shape</p>
              <p className="mt-2 text-sm leading-6 text-neutral-300">
                Wondering how to determine face shape? Use a tape measure in four steps to compare length and widths against all six shapes, then confirm the result with the free online detector.
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-lime-300">Read the measurement guide &rarr;</span>
            </Link>
          </div>
        </section>
        <LearnMore />
        <StylingByUseCase />
        <FAQSection />
        <AppverseFooter hasDetector />
      </main>

      <script
        id="website-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData),
        }}
      />

      <script
        id="webpage-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageStructuredData),
        }}
      />

      <script
        id="app-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appStructuredData),
        }}
      />

      <script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
    </>
  )
}
