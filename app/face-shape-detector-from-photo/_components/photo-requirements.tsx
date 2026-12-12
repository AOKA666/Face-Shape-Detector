"use client"

import { GuidePhoto } from "@/components/guide-photo"
import { CheckCircle } from "lucide-react"

export function PhotoRequirements() {
  const requirements = [
    {
      title: "Clear Face",
      description: "Your face should be clearly visible without obstructions like hands, hair, or accessories covering key features.",
      tips: [
        { text: "Remove glasses if possible" },
        { text: "Pull hair back from face" },
        { text: "No hands covering face" },
      ],
    },
    {
      title: "Front-Facing",
      description: "For the most accurate analysis, use a photo taken from the front with your head level and looking directly at the camera.",
      tips: [
        { text: "Look straight at camera" },
        { text: "Keep head level" },
        { text: "Avoid extreme angles" },
      ],
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Photo Requirements</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Use even light, an eye-level camera, and a neutral expression. Step back from the lens to reduce close-up distortion; avoid beauty filters and keep one complete face in frame.
          </p>
        </div>
        <GuidePhoto kind="portrait" caption />
        <div className="grid gap-8 md:grid-cols-2">
          {requirements.map((req, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8 "
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                  <CheckCircle className="h-6 w-6 text-studio-link" />
                </div>
                <h3 className="text-2xl font-bold text-studio-ink">{req.title}</h3>
              </div>
              <p className="mb-6 text-studio-muted">{req.description}</p>
              <div className="space-y-2">
                {req.tips.map((tip, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted"
                  >
                    <div className="flex-1 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-studio-forest flex-shrink-0" />
                      <span>{tip.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
