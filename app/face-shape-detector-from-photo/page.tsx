import { SiteHeader } from "@/components/site-header"
import { HeroFromPhoto } from "./_components/hero-from-photo"
import { PhotoRequirements } from "./_components/photo-requirements"
import { ResultGuide } from "./_components/result-guide"
import { MisjudgmentsFromPhoto } from "./_components/misjudgments-from-photo"
import { FAQFromPhoto } from "./_components/faq-from-photo"
import { PHOTO_FAQS } from "./_components/photo-faqs"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import Script from "next/script"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Detector From Photo | Free AI Analysis",
  description:
    "Analyze a photo free in your browser. Prepare a selfie, compare face shape results, and understand scores, privacy, and limits before choosing a style.",
  alternates: {
    canonical: "https://www.yourface.online/face-shape-detector-from-photo",
  },
}

export default function FromPhotoPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://www.yourface.online/face-shape-detector-from-photo",
    name: "Face Shape Detector from Photo - Free Browser Analysis",
    description:
      "Free local photo face shape analysis with shape categories, relative measurements, and styling suggestions. Learn photo preparation, result interpretation, privacy, and limitations.",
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
        {/* First screen: the upload-and-detect tool itself */}
        <HeroFromPhoto />
        <PhotoRequirements />
        <ResultGuide />
        <MisjudgmentsFromPhoto />
        <FAQFromPhoto />
        <section className="mx-auto max-w-6xl px-4 pb-20">
          <FaceDetectorCTA
            title="Detect another photo"
            description="Took a better shot or want a second opinion? Scroll back up, choose another clear, front-facing photo, and compare the scores."
            ctaText="Run the detector again"
            href="/face-shape-detector-from-photo"
          />
        </section>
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
