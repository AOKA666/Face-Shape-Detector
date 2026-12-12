"use client"

import { CheckCircle2, Smartphone, Monitor, Zap } from "lucide-react"

export function WhyOnlineMatters() {
  const features = [
    {
      icon: <CheckCircle2 className="h-6 w-6 text-studio-link" />,
      title: "No download required",
      description: "Access directly through your web browser without installing any software",
    },
    {
      icon: <Smartphone className="h-6 w-6 text-studio-link" />,
      title: "Works on mobile & desktop",
      description: "Seamlessly use on any device with an internet connection",
    },
    {
      icon: <Zap className="h-6 w-6 text-studio-link" />,
      title: "Instant, local results",
      description: "Face shape analysis runs locally in your browser - results appear in seconds and your photo never leaves your device",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Why Online Matters</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Discover the advantages of using our online face shape detector
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8 "
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-studio-ink">{feature.title}</h3>
              <p className="text-studio-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
