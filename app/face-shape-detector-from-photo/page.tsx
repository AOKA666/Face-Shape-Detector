import { SiteHeader } from "@/components/site-header"
import { HeroFromPhoto } from "./_components/hero-from-photo"
import { PhotoRequirements } from "./_components/photo-requirements"
import { PrivacySecurity } from "./_components/privacy-security"
import { SupportedPhotos } from "./_components/supported-photos"
import { InternalLinksFromPhoto } from "./_components/internal-links-from-photo"
import { FAQFromPhoto } from "./_components/faq-from-photo"
import { PHOTO_FAQS } from "./_components/photo-faqs"
import { ResultGuide } from "./_components/result-guide"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import Script from "next/script"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Detector From Photo | Free AI Analysis",
  description:
    "Analyze a photo free in your browser. Prepare a selfie, compare six face shape results, and understand scores, privacy, and limits before choosing a style.",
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
      "Free local photo face shape analysis with six shape categories, relative measurements, and styling suggestions. Learn photo preparation, result interpretation, privacy, and limitations.",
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
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <HeroFromPhoto />
        <PhotoRequirements />
        <ResultGuide />
        <PrivacySecurity />
        <SupportedPhotos />
        <section className="mx-auto max-w-6xl px-4">
          <FaceDetectorCTA
            title="Find Your Face Shape Online"
            description="Run online face shape analysis in seconds and compare your result with hairstyle and glasses guides."
            ctaText="Try the Face Shape Detector"
            href="/face-shape-detector-online"
          />
          <FaceDetectorCTA
            title="Using this for men's grooming decisions?"
            description="Jump straight to the male-first detector page if you want haircut, beard, and glasses guidance built around men's styling intent."
            ctaText="Open the Face Shape Detector for Men"
            href="/face-shape-detector-for-men"
          />
        </section>
        <InternalLinksFromPhoto />
        <FAQFromPhoto />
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
