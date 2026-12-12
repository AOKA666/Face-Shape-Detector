"use client"

import { Scissors, Glasses } from "lucide-react"

export function WhyFaceShapeMattersMen() {
  const reasons = [
    {
      icon: <Scissors className="h-6 w-6 text-studio-link" />,
      title: "Haircuts",
      description: "The right haircut can balance your facial proportions, enhance your best features, and complement your style.",
      benefits: [
        "Creates visual balance",
        "Enhances facial structure",
        "Boosts confidence",
        "Professional appearance",
      ],
    },
    {
      icon: <Glasses className="h-6 w-6 text-studio-link" />,
      title: "Glasses",
      description: "Choosing frames that match your face shape ensures they complement rather than overpower your features.",
      benefits: [
        "Proportional frame selection",
        "Enhances natural features",
        "Comfortable fit",
        "Expresses personal style",
      ],
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Why Face Shape Matters for Men</h2>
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
