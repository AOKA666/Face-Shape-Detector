"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, Scissors, Glasses } from "lucide-react"

export function InternalLinks() {
  const links = [
    {
      title: "Face Shape Detector for Men",
      description: "Use your result to choose better men's haircuts, beard styles, and glasses faster.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-detector-for-men",
    },
    {
      title: "What Face Shape Do I Have?",
      description: "Step-by-step method to identify your face shape before styling decisions.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/what-face-shape-do-i-have-a-simple-step-by-step-guide",
    },
    {
      title: "What Is My Face Shape?",
      description: "Use the what is my face shape guide to measure forehead, cheekbones, jaw, and face length step by step.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/what-is-my-face-shape",
    },
    {
      title: "Face Shape Guide: Types, Haircuts, and Glasses",
      description: "Compare all face shapes in one place, see what face shape AI can and cannot do, and get haircut and glasses guidance for each type.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-guide",
    },
    {
      title: "Face Shape Types Explained",
      description: "Quick-reference breakdown of oval, round, square, heart, diamond, and oblong traits.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-guide",
    },
    {
      title: "Best Hairstyles for Round Face Shape",
      description: "Haircut ideas that add structure when your face shape looks soft or full.",
      icon: <Scissors className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-hairstyles-for-round-face-shape",
    },
    {
      title: "Best Glasses for Your Face Shape",
      description: "Choose frame styles that balance your face shape proportions.",
      icon: <Glasses className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-glasses-for-your-face-shape",
    },
    {
      title: "Best Sunglasses for Your Face Shape",
      description: "Pick sunglasses that flatter your face shape and match its proportions.",
      icon: <Glasses className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-sunglasses-for-your-face-shape",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Related Guides</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Explore more about face shapes and analysis
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {links.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="group rounded-2xl border border-studio-rule bg-studio-wash p-8 
                         hover:border-studio-rule hover:bg-studio-mint transition-all"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-wash group-hover:bg-studio-mint transition-colors">
                {link.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-studio-ink group-hover:text-studio-link transition-colors">
                {link.title}
              </h3>
              <p className="mb-4 text-studio-muted">{link.description}</p>
              <div className="flex items-center gap-2 text-studio-link text-sm font-medium">
                Learn more
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
