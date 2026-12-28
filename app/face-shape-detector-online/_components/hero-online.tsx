import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { DetectButton } from "@/components/detect-button"
import { Scan } from "lucide-react"

export function HeroOnline() {
  return (
    <section className="relative isolate overflow-hidden bg-black">
      <Image
        src="/images/online/hero.webp"
        alt="Online face shape detector preview in browser"
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(253,253,250,0.72)_0%,rgba(253,253,250,0.62)_55%,rgba(243,246,242,0.88)_100%)]" />
      <div className="container relative mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-lime-300">Face Shape Detector Online</p>
          <h1 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Face Shape Detector Online
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base text-white/80 sm:text-lg">
            Use directly in your browser with no downloads or setup. Upload a clear photo for more accurate face shape analysis, then move to our male-first haircut, beard, and glasses guides.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <DetectButton
              className="inline-flex items-center justify-center bg-lime-400 text-black text-sm font-medium rounded-lg px-8 py-3
                       hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                       transition-all"
            >
              Try Online Now
            </DetectButton>
            <Button asChild variant="outline" className="border-white/20 bg-black/20 text-white hover:bg-white/10 hover:text-lime-300">
              <Link href="/face-shape-detector-for-men">Go to Face Shape Detector for Men</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
