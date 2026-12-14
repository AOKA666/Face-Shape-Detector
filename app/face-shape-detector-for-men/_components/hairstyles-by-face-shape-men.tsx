"use client"

import { GuidePhoto } from "@/components/guide-photo"
import Link from "next/link"
import { Scissors, User } from "lucide-react"

type Mode = "hair" | "beard"

const hairCategory = {
  icon: <Scissors className="h-6 w-6 text-studio-link" />,
  title: "Haircuts by Face Shape",
  items: [
    "Oval face: controlled volume, textured crops, side parts, and low quiffs usually work best.",
    "Round face: choose cuts that add definition without widening the cheeks.",
    "Square face: keep structure sharp but avoid overly blocky styling.",
    "Oblong face: reduce extra height and keep more width through the sides.",
    "Heart and diamond face shapes: use texture to balance the forehead, cheekbones, and jaw.",
  ],
  href: "/mens-hairstyles-by-face-shape",
  cta: "Open the men&apos;s haircut hub",
}

const beardCategory = {
  icon: <User className="h-6 w-6 text-studio-link" />,
  title: "Beard & Grooming by Face Shape",
  items: [
    "Beards change perceived jaw width, chin length, and lower-face balance.",
    "Round faces often benefit from more structure and length at the chin.",
    "Oblong faces usually need controlled beard length to avoid extra elongation.",
    "Oval faces can handle more beard styles, but proportion still matters.",
    "Use beard shape to support the haircut instead of fighting it.",
  ],
  href: "/beard-styles-by-face-shape",
  cta: "See beard style recommendations",
}

export function HairstylesByFaceShapeMen({ mode = "hair" }: { mode?: Mode }) {
  const isHair = mode === "hair"
  const category = isHair ? hairCategory : beardCategory
  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">
            {isHair
              ? "你的脸型适合的发型 · Haircuts That Fit Your Face Shape"
              : "你的脸型适合的胡型 · Beard Styles That Fit Your Face Shape"}
          </h2>
          <p className="mt-4 text-lg text-studio-muted">
            {isHair
              ? "Run the face types men detector first, then match your haircut to the face shape it reports."
              : "Beards reshape perceived jaw width, chin length, and lower-face balance — pick the beard direction that matches your detected face shape."}
          </p>
        </div>
        <GuidePhoto kind="grooming" caption />
        <div className="max-w-3xl mx-auto rounded-2xl border border-studio-rule bg-studio-wash p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
              {category.icon}
            </div>
            <h3 className="text-2xl font-bold text-studio-ink">{category.title}</h3>
          </div>
          <ul className="space-y-3">
            {category.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-studio-muted">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-studio-forest flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <Link href={category.href} className="mt-6 inline-flex text-sm font-semibold text-studio-link hover:text-studio-link">
            {category.cta}
          </Link>
        </div>
      </div>
    </section>
  )
}
