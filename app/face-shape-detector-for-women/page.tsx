import { SiteHeader } from "@/components/site-header"
import { HeroWomen } from "./_components/hero-women"
import { CommonFemaleFaceShapes } from "./_components/common-female-face-shapes"
import { StyleTipsByFaceShapeWomen } from "./_components/style-tips-by-face-shape-women"
import { WhyFaceShapeMattersWomen } from "./_components/why-face-shape-matters-women"
import { InternalLinksWomen } from "./_components/internal-links-women"
import { FAQWomen } from "./_components/faq-women"
import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import Script from "next/script"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Face Shape Detector for Women | Hairstyles & Beauty Tips",
  description:
    "Find your face shape with our AI tool for women. Get face shape analysis plus hairstyle, makeup, and styling recommendations tailored to your features.",
  alternates: {
    canonical: "https://www.yourface.online/face-shape-detector-for-women",
  },
}

export default function WomenPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://www.yourface.online/face-shape-detector-for-women",
    name: "Face Shape Detector for Women | Hairstyles & Beauty Tips",
    description:
      "Find your face shape with our AI tool for women. Get face shape analysis plus hairstyle, makeup, and styling recommendations tailored to your features.",
    url: "https://www.yourface.online/face-shape-detector-for-women",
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
        name: "Can I use selfies?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, selfies work great! Just ensure good lighting and your face is clearly visible. Front-facing photos provide the most accurate results for face shape analysis.",
        },
      },
      {
        "@type": "Question",
        name: "Does makeup affect accuracy?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Light to moderate makeup won't affect accuracy significantly. However, heavy contouring or dramatic makeup may alter how your facial structure appears. For the most natural analysis, use photos with minimal makeup.",
        },
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <HeroWomen />
        <CommonFemaleFaceShapes />
        <StyleTipsByFaceShapeWomen />
        <WhyFaceShapeMattersWomen />
        <section className="mx-auto max-w-6xl px-4">
          <FaceDetectorCTA
            title="Find Your Face Shape Online"
            description="Detect your face shape online, then apply hairstyle, makeup, and accessory recommendations with confidence."
            ctaText="Try the Face Shape Detector"
            href="/face-shape-detector-online"
          />
          <FaceDetectorCTA
            title="Looking for men's haircut or beard guidance instead?"
            description="Use the male-first detector and grooming hubs if your goal is men's hairstyles, beard styles, and glasses choices."
            ctaText="Go to the Face Shape Detector for Men"
            href="/face-shape-detector-for-men"
          />
        </section>
        <InternalLinksWomen />
        <FAQWomen />
        <AppverseFooter audience="women" />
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
