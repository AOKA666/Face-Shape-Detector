import { DetectButton } from "@/components/detect-button"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Scan } from "lucide-react"

export function ToolCTA() {
  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-mist from-neutral-900 via-neutral-950 to-black">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-studio-mint">
            <Scan className="h-8 w-8 text-studio-link" />
          </div>
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Try Our Face Shape Detector</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-studio-muted sm:text-lg">
            Get instant, accurate face shape analysis with our AI-powered tool. If you are making men&apos;s haircut or beard decisions, use the male-first path after you get your result.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              asChild
              className="bg-studio-forest text-white font-medium rounded-lg px-8 py-3
                         hover:bg-studio-forest hover:shadow-md hover:scale-[1.02]
                         transition-all"
            >
              <DetectButton>Detect Face Shape Now</DetectButton>
            </Button>
            <Button asChild variant="outline" className="border-studio-rule bg-studio-wash text-studio-ink hover:bg-studio-wash hover:text-studio-link">
              <Link href="/face-shape-detector-for-men">Use the Men&apos;s Version</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
