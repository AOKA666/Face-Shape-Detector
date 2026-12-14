"use client"

import { GuidePhoto } from "@/components/guide-photo"
import { CheckCircle } from "lucide-react"

const tips = [
  {
    title: "Front-facing and level",
    text: "Look straight at an eye-level camera with your head level; avoid steep angles.",
  },
  {
    title: "Face fully visible",
    text: "No glasses, hands, or heavy fringe; pull hair back so the forehead and jaw show.",
  },
  {
    title: "Even light, neutral expression",
    text: "Use soft front light without harsh shadows and keep your face relaxed.",
  },
  {
    title: "One person, arm's length away",
    text: "Skip group photos and extreme close-ups so widths and length stay proportional.",
  },
]

export function PhotoRequirements() {
  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">How to take an accurate photo</h2>
          <p className="mt-4 text-lg text-studio-muted">
            A reliable face shape from photo result starts with one clear picture. Selfies and portraits both work — follow these four basics before you upload.
          </p>
        </div>
        <GuidePhoto kind="portrait" caption />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {tips.map((tip) => (
            <div
              key={tip.title}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-studio-mint">
                  <CheckCircle className="h-5 w-5 text-studio-link" />
                </div>
                <h3 className="text-xl font-bold text-studio-ink">{tip.title}</h3>
              </div>
              <p className="text-studio-muted">{tip.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
