import type React from "react"
import "./globals.css"
import "./studio-theme.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import { Suspense } from "react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/react"
import { BackToTopControl } from "@/components/back-to-top-control"
import { ScrollProgressIndicator } from "@/components/scroll-progress-indicator"
import AnalyticsTags from "@/components/analytics-tags"
import { PageViewTracker } from "@/components/page-view-tracker"

const inter = Inter({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yourface.online"),
  title: {
    default: "Face Shape Detector | Free AI Face Shape Analysis Online",
    template: "%s | YourFace Online",
  },
  description:
    "Upload your photo to instantly detect your face shape using AI. Get personalized hairstyle, makeup, and styling recommendations based on your unique face shape.",
  applicationName: "YourFace Online",
  keywords: [
    "face shape detector",
    "ai face shape detector",
    "face shape detector online",
    "face shape analysis",
    "detect face shape from photo",
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://www.yourface.online/",
    siteName: "YourFace Online",
    title: "Face Shape Detector | Free AI Face Shape Analysis Online",
    description:
      "Upload your photo to instantly detect your face shape using AI. Get personalized hairstyle, makeup, and styling recommendations based on your unique face shape.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "YourFace Online logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Face Shape Detector | Free AI Face Shape Analysis Online",
    description:
      "Upload your photo to instantly detect your face shape using AI. Get personalized hairstyle, makeup, and styling recommendations based on your unique face shape.",
    images: ["/logo.png"],
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />

        {/* Font Preload */}
        <link
          rel="preload"
          href="/fonts/Inter.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          fetchPriority="high"
        />

        <Script id="dynamic-favicon" strategy="beforeInteractive">
          {`
            function updateFavicon() {
              const faviconHref = '/favicon.ico';
              let link = document.querySelector("link[rel~='icon']");
              if (!link) {
                link = document.createElement('link');
                link.rel = 'icon';
                document.getElementsByTagName('head')[0].appendChild(link);
              }
              link.href = faviconHref;
            }
            updateFavicon();
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateFavicon);
          `}
        </Script>

        {/* Analytics configured in lib/measurement-settings.ts load once via AnalyticsTags. */}

        {/* Ahrefs Analytics */}
        <Script src="https://analytics.ahrefs.com/analytics.js" data-key="cQRMVPCUPVxrqZP+upBo4w" strategy="lazyOnload" />
      </head>
      <body className="studio-theme">
        <Script
          id="organization-structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.yourface.online/#organization",
              name: "YourFace Online",
              url: "https://www.yourface.online/",
              logo: "https://www.yourface.online/favicon.ico",
            }),
          }}
        />
        <Suspense fallback={null}>
          <div className="fixed inset-0 z-0 bg-[#fdfdfa] overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_15%_0%,rgba(226,239,231,0.85),transparent_70%),radial-gradient(ellipse_60%_45%_at_85%_5%,rgba(239,245,239,0.9),transparent_65%),radial-gradient(ellipse_80%_40%_at_50%_100%,rgba(243,246,242,0.8),transparent_70%)]" />
          </div>
          <div className="relative z-10">{children}</div>
          <ScrollProgressIndicator />
          <BackToTopControl />
        </Suspense>

        {/* Vercel Speed Insights and Analytics components */}
        <SpeedInsights />
        <Analytics />

        {/* Shipsite measurement: analytics tags + page_view, mounted once for all pages */}
        <AnalyticsTags />
        <PageViewTracker />
      </body>
    </html>
  )
}
