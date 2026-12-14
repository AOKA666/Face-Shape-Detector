import { SiteHeader } from "@/components/site-header"
import { HeroFromPhoto } from "./_components/hero-from-photo"
import { PhotoRequirements } from "./_components/photo-requirements"
import { ResultGuide } from "./_components/result-guide"
import { MisjudgmentFixes } from "./_components/misjudgment-fixes"
import { InternalLinksFromPhoto } from "./_components/internal-links-from-photo"
import { FAQFromPhoto } from "./_components/faq-from-photo"
import { PHOTO_FAQS } from "./_components/photo-faqs"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import Script from "next/script"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape from Photo – Free Detector & Photo Guide | YourFace",
  description:
    "Upload a photo and get your face shape from a photo in seconds — local browser analysis, quick photo tips, and a clear guide to your result.",
  alternates: {
    canonical: "https://www.yourface.online/face-shape-detector-from-photo",
  },
}

export default function FromPhotoPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://www.yourface.online/face-shape-detector-from-photo",
    name: "Face Shape from Photo - Free Browser Analysis",
    description:
      "Free local face shape from photo analysis with six shape categories, relative measurements, and styling suggestions. Brief photo guidance, result interpretation, and answers to common questions.",
    url: "https://www.yourface.online/face-shape-detector-from-photo",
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
    mainEntity: PHOTO_FAQS.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  }

  return (
    <>
      <main className="min-h-[100dvh] text-studio-ink">
        <SiteHeader />
        {/* 1. Tool first screen: upload a photo, get your face shape */}
        <HeroFromPhoto />
        {/* 2. How to take an accurate photo */}
        <PhotoRequirements />
        {/* 3. Reading your result: face shapes compared */}
        <ResultGuide />
        {/* 4. Common misjudgments and fixes */}
        <MisjudgmentFixes />
        {/* 5. FAQ */}
        <FAQFromPhoto />
        {/* 6. Test another photo */}
        <section className="mx-auto max-w-6xl px-4">
          <FaceDetectorCTA
            title="Test another photo"
            description="Got a better shot? Choose a new photo and run the analysis again — the detector scores every upload fresh, in your browser."
            ctaText="Choose another photo"
            href="/face-shape-detector-from-photo"
          />
        </section>
        <InternalLinksFromPhoto />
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
