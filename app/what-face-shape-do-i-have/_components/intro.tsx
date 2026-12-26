"use client"

import Image from "next/image"
import { Info } from "lucide-react"

export function Intro() {
  const points = [
    {
      title: "What's Face Shape?",
      description:
        "Face shape refers to the overall outline and proportions of your face. It's determined by your bone structure, including your jawline, forehead, cheekbones, and chin. Understanding your face shape helps you choose hairstyles, makeup, and accessories that flatter your features.",
      image: { src: "what-is-face-shape.png", alt: "Illustration explaining what face shape means" },
    },
    {
      title: "Why Many People Don't Know",
      description:
        "Most people struggle to identify their face shape because it requires looking at the face objectively, which can be challenging. Hair styling, makeup techniques, and even head tilting in mirrors can distort perception. Many people are unsure what they're looking for or how to measure facial proportions accurately.",
      image: { src: "why-do-not-know.png", alt: "Confused person wondering about their face shape" },
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-neutral-950">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">What Face Shape Do I Have?</h1>
          <p className="mt-4 text-lg text-white/60">
            Understanding your face shape is the first step to choosing better haircuts, beard styles, glasses, and overall styling direction.
          </p>
          <div className="mt-10 rounded-2xl border border-lime-300/20 bg-neutral-900/50 p-6 text-left sm:p-8">
            <h2 className="text-xl font-bold text-white sm:text-2xl">What Is My Face Shape? The Direct Answer</h2>
            <p className="mt-3 text-sm leading-7 text-white/70">
              You cannot tell your face shape from a glance — you measure it. Your shape comes from four comparisons: face length against face width, forehead width, cheekbone width, and jaw width. Compare the longest and widest values, then match the resulting outline to oval, round, square, heart, diamond, or oblong.
            </p>
            <h3 className="mt-6 text-lg font-bold text-white">Four-Step Face Shape Self-Test</h3>
            <ol className="mt-4 space-y-3">
              {[
                "Take a front-facing photo (or face a mirror) with your hair pulled back so the full outline — hairline, cheekbones, jaw — is visible.",
                "Measure four values: face length from mid-hairline to chin tip, plus the widths of your forehead, cheekbones, and jaw.",
                "Compare which value is longest and which band is widest, then match the proportions to oval, round, square, heart, diamond, or oblong.",
                "Verify your result by running a clear, front-facing photo through the free AI face shape detector on this site.",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-white/80">
                  <span className="mt-0.5 font-bold text-lime-300">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="flex justify-center mb-8">
          <a
            href="https://www.yourface.online/"
            className="flex w-fit items-center gap-2 rounded-full border border-white/20 bg-lime-400 text-black px-6 py-2 text-sm font-semibold transition hover:bg-lime-300 hover:border-white/40 hover:scale-105"
          >
            Check My Face Shape
          </a>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {points.map((point, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-neutral-900/50 p-8 backdrop-blur-sm"
            >
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-white/5">
                <Image
                  src={`/images/my-face-shape/${point.image.src}`}
                  alt={point.image.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="mb-4 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-lime-400/20">
                  <Info className="h-6 w-6 text-lime-300" />
                </div>
                <h3 className="text-2xl font-bold text-white">{point.title}</h3>
              </div>
              <p className="text-white/60">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
