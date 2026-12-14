import { SiteHeader } from "@/components/site-header"
import { HeroMen } from "./_components/hero-men"
import { CommonMaleFaceShapes } from "./_components/common-male-face-shapes"
import { HowToTakeAccuratePhotoMen } from "./_components/how-to-take-accurate-photo-men"
import { HairstylesByFaceShapeMen } from "./_components/hairstyles-by-face-shape-men"
import { BeardsByFaceShapeMen } from "./_components/beards-by-face-shape-men"
import { RealExamplePhotoToResultMen } from "./_components/real-example-photo-to-result-men"
import { MisjudgmentsAndFixesMen } from "./_components/misjudgments-and-fixes-men"
import { FAQMen } from "./_components/faq-men"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Detector for Men | Photo & Style Guide",
  description:
    "Explore face shape detection for men from a photo, plus haircut, beard and glasses ideas based on your face shape.",
  alternates: {
    canonical: "https://www.yourface.online/face-shape-detector-for-men",
  },
}

export default function MenPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://www.yourface.online/face-shape-detector-for-men",
    name: "Face Shape Detector for Men | Find the Best Cut & Style",
    description:
      "Use the face types men detector flow on this page: identify your face shape from a photo, then pick haircuts, beards, and glasses that fit your proportions.",
    url: "https://www.yourface.online/face-shape-detector-for-men",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
  }

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is this accurate for men with beards?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Facial hair can change the visual outline of your jaw, but our tool can still help you identify the underlying face shape. For the cleanest read, upload a photo with lighter beard growth first, then use beard style guides as a second step.",
        },
      },
      {
        "@type": "Question",
        name: "What haircut suits an oval face male best?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oval faces usually do best with controlled volume, natural texture, and balanced sides. Textured crops, side parts, Ivy League cuts, and low quiffs are usually safer than extra-tall pompadours or ultra-tight fades.",
        },
      },
      {
        "@type": "Question",
        name: "Does a beard make your face look longer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It can. Pointed or chin-heavy beard shapes usually add vertical length, while wider and more controlled beard shapes can add balance. That matters a lot for oblong, round, and oval faces.",
        },
      },
      {
        "@type": "Question",
        name: "Does hair affect the result?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Long fringes, big curls, or heavy volume can make face shape harder to read. Use a clear front-facing photo with your forehead, cheekbones, and jawline visible.",
        },
      },
      {
        "@type": "Question",
        name: "How do I choose glasses for my face shape?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Start with proportion. Square faces often suit rounder frames, round faces usually need more structure, and oval faces can handle most frame shapes. Use face shape first, then refine by style preference.",
        },
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-studio-ink">
        <SiteHeader />
        <HeroMen />
        <CommonMaleFaceShapes />
        <HowToTakeAccuratePhotoMen />
        <HairstylesByFaceShapeMen />
        <BeardsByFaceShapeMen />
        <RealExamplePhotoToResultMen />
        <MisjudgmentsAndFixesMen />
        <FAQMen />
        <AppverseFooter hasDetector />
      </main>

      {/* JSON-LD structured data */}
      <Script
        id="page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />

      <Script
        id="faq-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
    </>
  )
}
