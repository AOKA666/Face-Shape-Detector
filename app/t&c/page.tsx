import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the YourFace Online face shape detector and styling guides.",
  alternates: { canonical: "/t&c" },
  robots: { index: false, follow: true },
}

export default function PolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-neutral-950 px-5 pb-20 pt-32 text-white">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold">Terms of Service</h1>
          <p className="mt-3 text-sm text-neutral-400">Updated December 29, 2026</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">Using the detector</h2>
          <p className="leading-7 text-neutral-300">These terms apply when you use YourFace Online. Choose a photo of yourself or one you have permission to use. If another person is pictured, get their permission before analyzing the photo.</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">Understanding your result</h2>
          <p className="leading-7 text-neutral-300">The tool estimates a face shape from a single image. Camera angle, lighting, hair and expression can change the estimate. Use our haircut, beard and glasses suggestions as starting points for your own style. The detector is not designed to identify people or provide medical advice.</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">Responsible use</h2>
          <p className="leading-7 text-neutral-300">Do not use the tool to profile people without consent, harass anyone or make decisions about employment, housing or access to services. Do not interfere with the site or disrupt access for others.</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">Your photos and our content</h2>
          <p className="leading-7 text-neutral-300">You retain your rights to your photos. You can use your results for personal styling and share them with a stylist. Please link to our guides when recommending them and obtain permission before republishing protected text or illustrations unless the law allows your use.</p>
          <h2 className="mb-3 mt-9 text-xl font-semibold">Availability and changes</h2>
          <p className="leading-7 text-neutral-300">Features and recommendations may change as we update the tool. Detection depends on your browser and the availability of required files. We publish revisions to these terms here with an updated date.</p>
          <Link className="mt-10 inline-block text-lime-300 underline" href="/privacy">Privacy Policy</Link>
        </article>
      </main>
      <AppverseFooter />
    </>
  )
}
