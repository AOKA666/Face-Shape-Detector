"use client"

import Link from "next/link"
import { Camera, ScanFace, Scissors } from "lucide-react"

export function RealExamplePhotoToResultMen() {
  const steps = [
    {
      icon: <Camera className="h-6 w-6 text-studio-link" />,
      title: "The photo",
      text: "A straight-on, evenly lit shot with the forehead visible: hair combed down, light stubble, plain background. The first attempt had a heavy fringe and a tilted angle, so it was retaken following the photo rules above.",
    },
    {
      icon: <ScanFace className="h-6 w-6 text-studio-link" />,
      title: "The analysis",
      text: "The detector measures face length against width (around 1.5× here), a low cheek-width ratio, and a long, straight jaw taper — the numbers lean long and narrow rather than balanced.",
    },
    {
      icon: <Scissors className="h-6 w-6 text-studio-link" />,
      title: "The result and the styles",
      text: "The shape reads as oblong. That points to side volume and a modest top — a crew cut or fringe — plus a beard kept fuller at the cheeks and shorter at the chin, so it adds width instead of length.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Real Example: From Photo to Result</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Here is how one run looks end to end, from the picture to the style direction.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-studio-mint">
                {step.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-studio-ink">{step.title}</h3>
              <p className="text-sm text-studio-muted">{step.text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-studio-muted">
          Every face reads a little differently —{" "}
          <Link href="/face-shape-detector-online" className="font-semibold text-studio-link hover:text-studio-link">
            upload your own photo to the detector
          </Link>{" "}
          and compare your measurements with the example above.
        </p>
      </div>
    </section>
  )
}
