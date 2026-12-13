"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, Scan, Sparkles } from "lucide-react"

export function InternalLinksFromPhoto() {
  const links = [
    {
      title: "Find My Face Shape: The 4-Step At-Home Self-Test",
      description: "Skip the tool for a moment and find your face shape at home: photo setup, outline tracing, reading your results, and answers to common questions.",
      icon: <Scan className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/",
    },
    {
      title: "What Is My Face Shape?",
      description: "Cross-check a close photo result using face length, the widest area, and jaw shape.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/what-is-my-face-shape",
    },
    {
      title: "Face Shape Detector for Men",
      description: "Use photo-based analysis to choose better men's haircuts, beard styles, and glasses.",
      icon: <Scan className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-detector-for-men",
    },
    {
      title: "Men's Hairstyles by Face Shape",
      description: "Go from photo result to haircut direction without guessing.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/mens-hairstyles-by-face-shape",
    },
    {
      title: "How to Tell Your Face Shape From a Selfie",
      description: "Learn the best photo setup before running AI face shape analysis.",
      icon: <Scan className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/how-to-tell-your-face-shape-from-a-selfie",
    },
    {
      title: "Face Shape Types Explained",
      description: "See the six major face shape categories before interpreting AI output.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/face-shape-types-explained",
    },
    {
      title: "How Accurate Are AI Face Shape Detectors?",
      description: "See what impacts model accuracy and how to improve your result quality.",
      icon: <Sparkles className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/how-accurate-are-ai-face-shape-detectors",
    },
    {
      title: "What Face Shape Do I Have?",
      description: "Use a structured checklist if your result sits between two face shape types.",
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
            Explore more about face shape analysis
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
