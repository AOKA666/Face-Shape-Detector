"use client"

import Link from "next/link"
import { ArrowRight, Scan, Sparkles, Scissors, BookOpen } from "lucide-react"

export function InternalLinks() {
  const links = [
    {
      title: "Face Shape Quiz — Free Face Shape Test",
      description: "Take a free online face shape test or follow our step-by-step measuring method for men and women.",
      icon: <Scan className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/guides/face-shape-quiz/",
    },
    {
      title: "What Is My Face Shape? Guided Self-Test",
      description: "Follow a step-by-step self-test — mirror observation, photo tracing, and a four-feature comparison — to figure out your face shape yourself.",
      icon: <Scan className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/what-is-my-face-shape",
    },
    {
      title: "Face Shape Detector for Men",
      description: "If you're choosing a haircut, beard, or glasses, start with the male-first detector page.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-detector-for-men",
    },
    {
      title: "Face Shape Guide: All Types at a Glance",
      description: "Work through every face shape, the styling that suits it, and what face shape AI can tell you before you decide.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-guide",
    },
    {
      title: "Face Shape Types Explained",
      description: "Review all six face shape categories and key differences in one place.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/face-shape-types-explained",
    },
    {
      title: "How to Tell Your Face Shape From a Selfie",
      description: "Quick selfie-based method to validate your first face shape guess.",
      icon: <Scan className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/how-to-tell-your-face-shape-from-a-selfie",
    },
    {
      title: "How Accurate Are AI Face Shape Detectors?",
      description: "Understand confidence, input quality, and common misclassification scenarios.",
      icon: <Sparkles className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/how-accurate-are-ai-face-shape-detectors",
    },
    {
      title: "Best Hairstyles for Oval Face Shape",
      description: "Style ideas once your proportions are confirmed.",
      icon: <Scissors className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-hairstyles-for-oval-face-shape",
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
