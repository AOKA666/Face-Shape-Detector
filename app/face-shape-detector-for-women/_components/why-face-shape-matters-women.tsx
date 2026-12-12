"use client"

import { Scissors, Sparkles } from "lucide-react"

export function WhyFaceShapeMattersWomen() {
  const reasons = [
    {
      icon: <Scissors className="h-6 w-6 text-studio-link" />,
      title: "Hairstyles",
      description: "The right hairstyle can frame your face beautifully, enhance your best features, and express your personal style.",
      benefits: [
        "Creates visual harmony",
        "Enhances natural beauty",
        "Boosts confidence",
        "Complements your lifestyle",
      ],
    },
    {
      icon: <Sparkles className="h-6 w-6 text-studio-link" />,
      title: "Makeup & Accessories",
      description: "Knowing your face shape helps you choose makeup techniques and accessories that highlight your unique features.",
      benefits: [
        "Flattering makeup looks",
        "Perfect accessory choices",
        "Balanced facial proportions",
        "Effortless elegance",
      ],
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Why Face Shape Matters for Women</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Your face shape influences every styling decision - from haircuts to accessories
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8 "
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                  {reason.icon}
                </div>
                <h3 className="text-2xl font-bold text-studio-ink">{reason.title}</h3>
              </div>
              <p className="mb-6 text-studio-muted">{reason.description}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {reason.benefits.map((benefit, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted"
                  >
                    {benefit}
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
