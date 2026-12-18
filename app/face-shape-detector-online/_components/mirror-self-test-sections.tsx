import Link from "next/link"

export function WhatIsMyFaceShapeSections() {
  const mirrorSteps = [
    {
      title: "Step 1 — Face length.",
      body: "Stand close to a mirror and measure straight down from the center of your hairline to the tip of your chin.",
    },
    {
      title: "Step 2 — Forehead width.",
      body: "Measure across the widest part of your forehead, usually about halfway between your brows and your hairline.",
    },
    {
      title: "Step 3 — Cheekbone width.",
      body: "Measure across the top of your cheekbones, just below the eyes, at the widest point of your face.",
    },
    {
      title: "Step 4 — Jaw width and chin.",
      body: "Measure across the jaw at its widest point just below the ears, and note whether the chin looks pointed, flat, or softly rounded.",
    },
  ]

  return (
    <>
      <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">The Answer Is Above: Upload a Photo to Read Your Face Shape Instantly</h2>
            <p className="mt-4 text-lg text-studio-muted">
              Most people arrive here asking what is my face shape — and you do not need another article or an app to find out. The face shape detector online at the top of this page is already running in your browser: pick a clear, straight-on photo and it answers what shape is my face on the spot, with a top match plus probability scores for all six shapes and the length-to-width ratio behind them. Nothing is uploaded — the whole analysis happens on your device.
            </p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">No Suitable Photo? How to Find Your Face Shape with a Four-Step Mirror Test</h2>
            <p className="mt-4 text-lg text-studio-muted">
              If you cannot take a clear selfie right now, here is how to find your face shape with a tape measure and a mirror — the same four measurements the detector reads from a photo, checked by hand in a few minutes.
            </p>
          </div>
          <div className="mx-auto max-w-2xl">
            <ul className="space-y-3 text-lg text-studio-muted">
              {mirrorSteps.map((step) => (
                <li key={step.title} className="rounded-2xl border border-studio-rule bg-studio-wash p-4">
                  <strong className="text-studio-ink">{step.title}</strong> {step.body}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-lg text-studio-muted">
              For the full walkthrough of these measurements, the <Link href="/what-is-my-face-shape" className="text-studio-link underline underline-offset-4">what is my face shape</Link> guide covers the same method step by step.
            </p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Match Your Measured Ratios: A Face Shape Test with Numbers</h2>
            <p className="mt-4 text-lg text-studio-muted">
              This measurement check is the manual version of the face shape test the detector runs automatically. Compare your numbers against these patterns: face length about one and a half times the cheekbone width with softly rounded contours points to oval; clearly longer with a straight jawline points to oblong; length close to width with a strong, angular jaw points to square; length close to width with full cheeks and soft curves points to round; cheekbones widest with a narrow forehead and chin points to diamond; a wide forehead tapering to a narrow chin points to heart.
            </p>
          </div>
          <p className="mx-auto max-w-2xl text-center text-lg text-studio-muted">
            Write your four widths and face length down before you scroll back to the detector — when you pick a photo there, the measurement table in the result panel uses the same numbers, so you can verify the machine reading against your own in seconds.
          </p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">What If the Mirror Test and the Detector Disagree?</h2>
            <p className="mt-4 text-lg text-studio-muted">
              A mismatch usually means the photo, not the method. Retake the picture following the photo tips further down this page — a tilted head or hair covering the forehead is the most common cause — then compare the detector&apos;s measurement table rather than the single top label. Test two or three photos taken on different days: if the top shape stays the same and your mirror numbers agree, treat the answer as settled. If they keep differing, your proportions most likely sit on the border between two shapes, and the two closest probability scores in the result panel show which side you lean toward.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
