"use client"

import Link from "next/link"

export function HowToTakeAccuratePhotoMen() {
  const tips = [
    "Face the camera straight on — level, not tilted up or down.",
    "Use even front light; strong side light hides one jawline.",
    "Keep a neutral expression: relaxed jaw, no exaggerated smile.",
    "Pin hair back or comb it down so forehead, cheekbones and jaw are visible.",
    "Remove glasses and hats; they cast shadows and cover reference points.",
    "Skip filters and beauty mode — they reshape jaw and skin edges.",
    "Hold the phone at eye level, roughly arm's length away.",
    "Use a plain background so the outline of your head is easy to read.",
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">How to Take an Accurate Photo</h2>
          <p className="mt-4 text-lg text-studio-muted">
            A few photo habits decide most of the accuracy. Set up once, then run the detector.
          </p>
        </div>
        <ul className="mx-auto max-w-3xl space-y-3">
          {tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-3 text-studio-muted">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-studio-forest flex-shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link href="/face-shape-detector-online" className="inline-flex text-sm font-semibold text-studio-link hover:text-studio-link">
            Open the photo detector →
          </Link>
        </div>
      </div>
    </section>
  )
}
