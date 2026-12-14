"use client"

import Link from "next/link"

export function MisjudgmentsAndFixesMen() {
  const fixes = [
    {
      misjudgment: "Round read as square",
      cause: "A short boxed beard draws jaw corners that aren't bone.",
      fix: "Retake with lighter stubble so the natural jaw edge shows.",
    },
    {
      misjudgment: "Oblong read as oval",
      cause: "A tall hairstyle adds height in the photo and stretches the length ratio.",
      fix: "Comb the top down and retake.",
    },
    {
      misjudgment: "Square read as oval",
      cause: "A tilted or profile shot hides the jaw corners that define the shape.",
      fix: "Face the camera straight on with the lens at eye level.",
    },
    {
      misjudgment: "Heart read as diamond",
      cause: "Glasses shadow or narrow the forehead line.",
      fix: "Remove glasses and retake in even front light.",
    },
    {
      misjudgment: "Everything looks rounder up close",
      cause: "Wide-angle selfies stretch the center of the face when the phone is too close.",
      fix: "Hold the phone at arm's length and retake.",
    },
    {
      misjudgment: "One strong feature decides the shape",
      cause: "A heavy jaw alone doesn't make a square face — length, forehead, cheekbones and jaw all count together.",
      fix: "Compare the measurements in the result panel; if one ratio looks off, retake and re-upload.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Common Misjudgments and How to Fix Them</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Most wrong results trace back to the photo, not the face. Match your case below, fix it, and run the detector again.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {fixes.map((fix, index) => (
            <div key={index} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
              <h3 className="mb-2 text-lg font-semibold text-studio-ink">{fix.misjudgment}</h3>
              <p className="mb-2 text-sm text-studio-muted">{fix.cause}</p>
              <p className="text-sm text-studio-ink">
                <span className="font-semibold text-studio-link">Fix: </span>
                {fix.fix}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/face-shape-detector-online" className="inline-flex text-sm font-semibold text-studio-link hover:text-studio-link">
            Re-upload your fixed photo to the detector →
          </Link>
        </div>
      </div>
    </section>
  )
}
