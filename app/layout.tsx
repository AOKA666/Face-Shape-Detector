import type React from "react"
import "./globals.css"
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

        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-PQH3TFZL');`}
        </Script>
        {/* End Google Tag Manager */}

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zo7lmplr5o");
          `}
        </Script>
        {/* End Microsoft Clarity */}

        {/* Ahrefs Analytics */}
        <Script src="https://analytics.ahrefs.com/analytics.js" data-key="cQRMVPCUPVxrqZP+upBo4w" strategy="lazyOnload" />

        {/* Google Analytics (deferred) */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="lazyOnload" />
            <Script id="gtag-init" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', { anonymize_ip: true });
              `}
            </Script>
          </>
        )}
      </head>
      <body>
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
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PQH3TFZL"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Suspense fallback={null}>
          <div className="fixed inset-0 z-0 bg-black overflow-hidden">
            <div className="absolute inset-0 opacity-70 blur-3xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#4c1d95_0,#0b0b0f_35%),radial-gradient(circle_at_80%_0%,#312e81_0,#0b0b0f_30%),radial-gradient(circle_at_50%_80%,#0f172a_0,#0b0b0f_28%)]" />
            </div>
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
