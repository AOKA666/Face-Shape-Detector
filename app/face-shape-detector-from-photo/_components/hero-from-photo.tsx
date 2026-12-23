import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DetectButton } from "@/components/detect-button"
import { Image as ImageIcon } from "lucide-react"

export function HeroFromPhoto() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-950 to-black">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-lime-300">Face Shape Detector from Photo</p>
          <h1 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Free Face Shape Analysis From a Photo
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base text-white/70 sm:text-lg">
            Get a closest match across six face shapes, relative measurements, and styling suggestions. Choose a photo in the existing free browser tool: analysis runs locally, with no account or payment required. This is a proportion check, not a personality or fortune reading.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <DetectButton
              className="inline-flex items-center justify-center bg-lime-400 text-black text-sm font-medium rounded-lg px-8 py-3
                         hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                         transition-all"
            >
              Analyze a Photo Free
            </DetectButton>
            <Button asChild variant="outline" className="border-white/20 bg-black/20 text-white hover:bg-white/10 hover:text-lime-300">
              <Link href="/what-is-my-face-shape">Compare Shapes Manually</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
