"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, Scissors, Glasses, ShieldCheck } from "lucide-react"

export function InternalLinksMen() {
  const links = [
    {
      title: "Face Shape Detector Online",
      description: "Run the free face shape detector online in your browser — instant results, no upload or app required.",
      icon: <Glasses className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-detector-online",
    },
    {
      title: "Men's Hairstyles by Face Shape",
      description: "Start with the main male haircut hub before picking a crop, fade, quiff, or side part.",
      icon: <Scissors className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/mens-hairstyles-by-face-shape",
    },
    {
      title: "Best Beard Styles by Face Shape",
      description: "Use beard shape to add width, reduce length, or strengthen the jawline.",
      icon: <ShieldCheck className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/beard-styles-by-face-shape",
    },
    {
      title: "Worst Haircuts for Oval Faces Male",
      description: "See which popular cuts over-elongate an oval face and what to choose instead.",
      icon: <Scissors className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/worst-haircuts-for-oval-faces-male",
    },
    {
      title: "What Is My Face Shape? Guide",
      description: "Follow the mirror check, photo outline, and four-feature comparison to name your face shape yourself.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/what-is-my-face-shape",
    },
    {
      title: "Face Shape Guide for Men",
      description: "See every face shape, the haircut and glasses direction that fits it, and how face shape AI compares with a manual check.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-guide",
    },
    {
      title: "Face Shape Types Explained",
      description: "Use category traits to avoid mixing square, oval, and oblong patterns.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/face-shape-types-explained",
    },
    {
      title: "Best Beard Styles for Your Face Shape",
      description: "Match beard shape and length to your face proportions.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-beard-styles-for-your-face-shape",
    },
    {
      title: "Best Glasses for Your Face Shape",
      description: "Choose frames that complement your jawline and forehead proportions.",
      icon: <Glasses className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-glasses-for-your-face-shape",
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
