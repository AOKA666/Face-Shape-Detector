import { SiteHeader } from "@/components/site-header"
import { HeroOnline } from "./_components/hero-online"
import { WhyOnlineMatters } from "./_components/why-online-matters"
import { ComparisonSection } from "./_components/comparison-section"
import { UseCases } from "./_components/use-cases"
import { InternalLinks } from "./_components/internal-links"
import { FAQOnline } from "./_components/faq-online"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import Script from "next/script"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Detector Online | Free AI Tool From Photo",
  description:
    "Use our free online face shape detector to analyze your selfie in seconds with more accurate AI-based face shape insights. Discover your face shape and choose better styling direction.",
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
          text: "No. Detection runs entirely in your browser with MediaPipe Face Landmarker. Your photo never leaves your device: it is not uploaded, stored, or sent to any server, and it disappears from memory when you close or refresh the page.",
        },
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <HeroOnline />
        <WhyOnlineMatters />
        <ComparisonSection />
        <UseCases />
        <section className="mx-auto max-w-6xl px-4">
          <FaceDetectorCTA
            title="Prepare a Photo for Free Face Shape Analysis"
            description="See how to prepare a selfie, interpret six shape scores, and understand local processing and its limits before opening the free detector."
            ctaText="Read the Photo Analysis Guide"
            href="/face-shape-detector-from-photo"
          />
          <FaceDetectorCTA
            title="Looking for men's haircut recommendations?"
            description="If your goal is choosing better men's haircuts, beard styles, and glasses, go to the male-first detector page and styling hubs next."
            ctaText="Open Face Shape Detector for Men"
            href="/face-shape-detector-for-men"
          />
        </section>
        <InternalLinks />
        <FAQOnline />
        <AppverseFooter />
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
