import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How YourFace Online processes photos, face shape results and site analytics.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
}

export default function PolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-neutral-950 px-5 pb-20 pt-32 text-white">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="mt-3 text-sm text-neutral-400">Updated December 29, 2026</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">What happens to your photo</h2>
          <p className="leading-7 text-neutral-300">When you choose a photo, your browser opens a local preview. MediaPipe measures facial landmarks on your device. The detector does not upload the photo or landmark coordinates to our servers or use your photo for training. Close the tab to end the preview. The original file stays on your device.</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">What leaves your device</h2>
          <p className="leading-7 text-neutral-300">The detector can send analytics events when you start an analysis or view a result. These events can include a generated analysis ID, the face shape category, timing and the page you visited. If you prefer not to share a result category, you can read our guides without choosing a photo.</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">Downloads and site analytics</h2>
          <p className="leading-7 text-neutral-300">Your browser may request detection software from jsDelivr and a model from Google Cloud Storage. These services receive ordinary request information such as your IP address. If those downloads fail, the detector can load copies from this site.</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">Usage and performance</h2>
          <p className="leading-7 text-neutral-300">We use site events and tools including Google Analytics, Google Tag Manager, Microsoft Clarity, Cloudflare, Vercel, Ahrefs and Plausible to understand traffic, interactions and loading times. These services may process page URLs, device details and identifiers. Clarity may record interactions such as clicks and scrolling.</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">Your browser controls</h2>
          <p className="leading-7 text-neutral-300">You can block analytics scripts, restrict cookies or clear stored site data in your browser. Clearing browser data does not delete events already received by analytics services. Blocking scripts needed for detection may prevent the tool from working.</p>
          <Link className="mt-10 inline-block text-lime-300 underline" href="/t&c">Terms of Service</Link>
        </article>
      </main>
      <AppverseFooter />
    </>
  )
}
