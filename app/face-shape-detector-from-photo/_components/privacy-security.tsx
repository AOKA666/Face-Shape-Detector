"use client"

import { Shield, Lock } from "lucide-react"

export function PrivacySecurity() {
  const features = [
    {
      icon: <Shield className="h-6 w-6 text-studio-link" />,
      title: "Your Photo Never Leaves Your Browser",
      description: "MediaPipe Face Landmarker analyzes your selected photo locally in browser memory. The detector does not upload your photo or save it to server storage; your original file stays on your device.",
      benefits: [
        "No upload to any server",
        "No database or cloud storage",
        "Photo disappears from memory when you close or refresh the page",
      ],
    },
    {
      icon: <Lock className="h-6 w-6 text-studio-link" />,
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
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Privacy & Security</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Your privacy is our top priority - your photo is processed locally and never uploaded
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8 "
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-studio-ink">{feature.title}</h3>
              </div>
              <p className="mb-6 text-studio-muted">{feature.description}</p>
              <div className="space-y-2">
                {feature.benefits.map((benefit, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted"
                  >
                    <span className="mt-0.5 h-2 w-2 rounded-full bg-studio-forest flex-shrink-0" />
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
