export function DetectorTopSection() {
  return (
    <section className="relative isolate overflow-hidden py-16 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">The Detector Is at the Top: Upload and Test</h2>
        <p className="mt-4 text-lg text-studio-muted">
          There is nothing to install and nowhere else to go: the face shape detector online at the top of this page is fully working right now. Choose a photo, and this face shape scanner online analyzes it locally in your browser and reports your face shape within seconds. The sections below simply help you take a better photo, read the result correctly, and decide what to do next.
        </p>
        <div className="mx-auto mt-8 max-w-2xl text-left">
          <ul className="space-y-3 text-lg text-studio-muted">
            <li className="rounded-2xl border border-studio-rule bg-studio-wash p-4">
              <strong className="text-studio-ink">Step 1 — Add your photo.</strong> Pick a straight-on selfie from your camera roll or take one now. Nothing is uploaded: the whole analysis runs on your device.
            </li>
            <li className="rounded-2xl border border-studio-rule bg-studio-wash p-4">
              <strong className="text-studio-ink">Step 2 — Read the six scores.</strong> You get a top shape plus probability scores for oval, round, square, heart, diamond, and oblong, alongside the measured length and width ratios behind them.
            </li>
            <li className="rounded-2xl border border-studio-rule bg-studio-wash p-4">
              <strong className="text-studio-ink">Step 3 — Act on it.</strong> Follow the photo requirements, results interpretation, and next-step sections below to confirm the reading and turn your shape into a haircut or glasses decision.
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
