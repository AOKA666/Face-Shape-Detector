"use client"

import { Camera, User } from "lucide-react"

export function SupportedPhotos() {
  const types = [
    {
      icon: <Camera className="h-6 w-6 text-studio-link" />,
      title: "Selfies",
      description: "Selfies work perfectly for face shape analysis. Just ensure good lighting and your face is clearly visible in the frame.",
      features: ["Quick and convenient", "Works with front camera", "Natural expression"],
    },
    {
      icon: <User className="h-6 w-6 text-studio-link" />,
      title: "Portraits",
      description: "Professional or casual portraits provide excellent results. Clear, high-quality images give the most accurate analysis.",
      features: ["High-quality results", "Professional lighting", "Detailed analysis"],
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Supported Photos</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Various photo types work well for face shape analysis
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {types.map((type, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8 "
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                  {type.icon}
                </div>
                <h3 className="text-2xl font-bold text-studio-ink">{type.title}</h3>
              </div>
              <p className="mb-6 text-studio-muted">{type.description}</p>
              <div className="space-y-2">
                {type.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted"
                  >
                    <span className="mt-0.5 h-2 w-2 rounded-full bg-studio-forest flex-shrink-0" />
                    {feature}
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
