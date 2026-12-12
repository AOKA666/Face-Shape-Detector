"use client"

import { GuidePhoto } from "@/components/guide-photo"
import { Scissors, Sparkles } from "lucide-react"

export function StyleTipsByFaceShapeWomen() {
  const categories = [
    {
      icon: <Scissors className="h-6 w-6 text-studio-link" />,
      title: "Hairstyles",
      items: [
        "Long waves - Perfect for oval and heart faces",
        "Pixie cut - Great for oval and heart shapes",
        "Bob with layers - Ideal for round faces",
        "Side-swept bangs - Flatters most face shapes",
        "Messy updo - Works beautifully for oval faces",
      ],
    },
    {
      icon: <Sparkles className="h-6 w-6 text-studio-link" />,
      title: "Bangs & Layers",
      items: [
        "Curtain bangs - Soften heart face foreheads",
        "Wispy bangs - Complement round face shapes",
        "Side bangs - Create asymmetry for oval faces",
        "Long layers - Add movement to any style",
        "Face-framing layers - Highlight best features",
      ],
    },
    {
      icon: <Sparkles className="h-6 w-6 text-studio-link" />,
      title: "Accessories",
      items: [
        "Statement earrings - Draw attention up for heart faces",
        "Delicate necklaces - Elongate round face shapes",
        "Bold headbands - Add height for oval faces",
        "Hair clips - Add visual interest and dimension",
        "Scarves - Create soft, romantic looks",
      ],
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Style Tips by Face Shape</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Discover the best hairstyles, bangs, and accessories for your unique face shape
          </p>
        </div>
        <GuidePhoto kind="frames" caption />
        <div className="grid gap-8 md:grid-cols-3">
          {categories.map((category, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8 "
            >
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
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
