"use client"

import { DetectButton } from "@/components/detect-button"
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
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-studio-ink sm:text-4xl">What Face Shape Do I Have?</h1>
          <p className="mt-4 text-lg text-studio-muted">
            Understanding your face shape is the first step to choosing better haircuts, beard styles, glasses, and overall styling direction.
          </p>
        </div>
        <div className="flex justify-center mb-8">
          <DetectButton
            className="flex w-fit items-center gap-2 rounded-full border border-studio-rule bg-studio-forest text-white px-6 py-2 text-sm font-semibold transition hover:bg-studio-forest hover:border-studio-rule hover:scale-105"
          >
            Check My Face Shape
          </DetectButton>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {points.map((point, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8 "
            >
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-studio-wash">
                <Image
                  src={`/images/my-face-shape/${point.image.src}`}
                  alt={point.image.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="mb-4 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                  <Info className="h-6 w-6 text-studio-link" />
                </div>
                <h3 className="text-2xl font-bold text-studio-ink">{point.title}</h3>
              </div>
              <p className="text-studio-muted">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
