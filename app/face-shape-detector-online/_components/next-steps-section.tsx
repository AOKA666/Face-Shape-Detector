import Link from "next/link"
import { ArrowRight, Scissors, Glasses, BookOpen } from "lucide-react"

export function NextSteps() {
  const steps = [
    {
      title: "Face Shape Guide: Types, Haircuts, and Glasses",
      description:
        "Compare all six shapes in one place and get haircut and glasses direction for your result.",
      icon: <BookOpen className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/face-shape-guide",
    },
    {
      title: "Haircuts for Your Face Shape",
      description:
        "Match your detected shape to haircut styles that fit its proportions, including dedicated guides for oblong and round faces.",
      icon: <Scissors className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-haircuts-for-oblong-face-male",
    },
    {
      title: "Best Glasses for Your Face Shape",
      description:
        "Choose frame styles that balance your face shape proportions once you know your type.",
      icon: <Glasses className="h-6 w-6 text-studio-muted group-hover:text-studio-link transition-colors" />,
      href: "/blog/best-glasses-for-your-face-shape",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Next Steps: Haircut and Glasses Guides</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Once the scanner shows your shape, the fastest path is: read the measurement table, confirm your top score in the results section above, then open the guide that matches it. These pages turn your face shape detector online result into an actual haircut or glasses decision — no sign-up needed.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <Link
              key={index}
              href={step.href}
              className="group rounded-2xl border border-studio-rule bg-studio-wash p-8
                         hover:border-studio-rule hover:bg-studio-mint transition-all"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-wash group-hover:bg-studio-mint transition-colors">
                {step.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-studio-ink group-hover:text-studio-link transition-colors">
                {step.title}
              </h3>
              <p className="mb-4 text-studio-muted">{step.description}</p>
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
