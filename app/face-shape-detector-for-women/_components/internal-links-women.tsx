"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, Scissors, Sparkles } from "lucide-react"

export function InternalLinksWomen() {
  const links = [
    {
      title: "Face Shape Detector Online",
      description: "Try the free face shape detector online — analyze your selfie instantly in the browser, no upload needed.",
      icon: <Sparkles className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-detector-online",
    },
    {
      title: "Face Shape Types Explained",
      description: "Check shape definitions before committing to a haircut or makeup direction.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/face-shape-types-explained",
    },
    {
      title: "Best Hairstyles for Round Face Shape",
      description: "Cuts that add structure and vertical balance for softer face outlines.",
      icon: <Scissors className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-hairstyles-for-round-face-shape",
    },
    {
      title: "Best Glasses for Your Face Shape",
      description: "Select frame shapes that flatter your forehead, cheekbones, and jawline.",
      icon: <Sparkles className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-glasses-for-your-face-shape",
    },
    {
      title: "What Face Shape Do I Have?",
      description: "Use this guide when you are still deciding between two face shape types.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/what-face-shape-do-i-have-a-simple-step-by-step-guide",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Related Guides</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Explore more about face shapes and styling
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
