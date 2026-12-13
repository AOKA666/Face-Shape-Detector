import { DetectButton } from "@/components/detect-button"

export function DetectorTopSection() {
  return (
    <section id="detector-top" className="relative isolate overflow-hidden py-16 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">The Detector Is at the Top: Upload and Test</h2>
        <p className="mt-4 text-lg text-studio-muted">
          There is nothing to install and nowhere else to go: this face shape detector online is fully working at the very top of the page. The face shape analyzer online above accepts a photo right now — choose one, and the face shape scanner online analyzes it locally in your browser and reports your face shape within seconds. The sections below simply help you take a better photo, read the result correctly, and decide what to do next.
        </p>
        <div className="mt-8 flex justify-center">
          <DetectButton className="studio-action">Choose a photo ↑ and test now</DetectButton>
        </div>
      </div>
    </section>
  )
}
