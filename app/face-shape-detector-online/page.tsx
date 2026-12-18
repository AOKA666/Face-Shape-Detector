import { SiteHeader } from "@/components/site-header"
import { HeroOnline } from "./_components/hero-online"
import { WhyOnlineMatters } from "./_components/why-online-matters"
import { ComparisonSection } from "./_components/comparison-section"
import { UseCases } from "./_components/use-cases"
import { InternalLinks } from "./_components/internal-links"
import { FAQOnline } from "./_components/faq-online"
import { DetectorTopSection } from "./_components/detector-top-section"
import { WhatIsMyFaceShapeSections } from "./_components/mirror-self-test-sections"
import { PhotoTips } from "./_components/photo-tips-section"
import { ResultsGuide } from "./_components/results-guide-section"
import { NextSteps } from "./_components/next-steps-section"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import Script from "next/script"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Detector Online – Free, No Upload, Instant Results",
  description:
    "Try our free face shape detector online: it analyzes your selfie right in your browser with instant results — no upload, no app required. Discover your face shape and get clearer styling direction in seconds.",
  alternates: {
    canonical: "https://www.yourface.online/face-shape-detector-online",
  },
}

export default function OnlinePage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://www.yourface.online/face-shape-detector-online",
    name: "Face Shape Detector Online - No App Required",
    description:
      "Use our free online face shape detector directly in your browser. No download needed, works on any device. Instant AI-powered face analysis.",
    url: "https://www.yourface.online/face-shape-detector-online",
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
        name: "Do I need to install anything?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, our online face shape detector works entirely in your web browser. There's no need to download or install any software - simply visit the page and start using it immediately.",
        },
      },
      {
        "@type": "Question",
        name: "Does it work on iPhone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, our online detector works on iPhone, Android, tablets, and desktop computers. As long as you have a modern web browser and internet connection, you can use it on any device.",
        },
      },
      {
        "@type": "Question",
        name: "Is my photo stored?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, your photos are processed securely and are not stored on our servers. The analysis happens in real-time, and your images are discarded immediately after processing.",
        },
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-studio-ink">
        <SiteHeader />
        <HeroOnline />
        <WhatIsMyFaceShapeSections />
        <DetectorTopSection />
        <WhyOnlineMatters />
        <ComparisonSection />
        <UseCases />
        <PhotoTips />
        <ResultsGuide />
        <NextSteps />
        <section className="mx-auto max-w-6xl px-4">
          <FaceDetectorCTA
            title="Prepare a Photo for Free Face Shape Analysis"
            description="See how to prepare a selfie, interpret six shape scores, and understand local processing and its limits when checking your results."
            ctaText="Read the Photo Analysis Guide"
            href="/face-shape-detector-from-photo"
          />
        </section>
        <InternalLinks />
        <FAQOnline />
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
