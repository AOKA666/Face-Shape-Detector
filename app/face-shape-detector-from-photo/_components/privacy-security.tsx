"use client"

import { Shield, Lock } from "lucide-react"

export function PrivacySecurity() {
  const features = [
    {
      icon: <Shield className="h-6 w-6 text-lime-300" />,
      title: "Your Photo Never Leaves Your Browser",
      description: "MediaPipe Face Landmarker analyzes your selected photo locally in browser memory. The detector does not upload your photo or save it to server storage; your original file stays on your device.",
      benefits: [
        "No upload to any server",
        "No database or cloud storage",
        "Photo disappears from memory when you close or refresh the page",
      ],
    },
    {
      icon: <Lock className="h-6 w-6 text-lime-300" />,
      title: "Fully Local Processing",
      description: "Local analysis still needs runtime and model files. The browser normally downloads them from jsDelivr and Google Storage, with a self-hosted fallback. These asset requests do not contain your photo, but external hosts receive ordinary connection information such as your IP address. Initial loading needs a working connection; local processing is not a promise of a network-free website.",
      benefits: [
        "On-device WASM / WebGL inference",
        "No paid API calls",
        "No GPU server required",
      ],
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-neutral-900">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Privacy & Security</h2>
          <p className="mt-4 text-lg text-white/60">
            Your privacy is our top priority - your photo is processed locally and never uploaded
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-neutral-900/50 p-8 backdrop-blur-sm"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-lime-400/20">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
              </div>
              <p className="mb-6 text-white/60">{feature.description}</p>
              <div className="space-y-2">
                {feature.benefits.map((benefit, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-white/80"
                  >
                    <span className="mt-0.5 h-2 w-2 rounded-full bg-lime-400 flex-shrink-0" />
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
