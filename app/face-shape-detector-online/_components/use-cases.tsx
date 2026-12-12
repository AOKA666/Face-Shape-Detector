"use client"

import { Clock, Briefcase, GraduationCap } from "lucide-react"

export function UseCases() {
  const useCases = [
    {
      icon: <Clock className="h-6 w-6 text-studio-link" />,
      title: "Quick checks",
      description: "Get instant face shape analysis whenever you need it, without waiting for downloads or installations",
    },
    {
      icon: <Briefcase className="h-6 w-6 text-studio-link" />,
      title: "Office / school computers",
      description: "Use on any computer without admin privileges or installing software - perfect for shared devices",
    },
    {
      icon: <GraduationCap className="h-6 w-6 text-studio-link" />,
      title: "Learning & education",
      description: "Great for students and educators to understand face shapes without technical barriers",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Use Cases</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Perfect for various scenarios where convenience matters most
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="flex"
            >
              <div className="w-full rounded-2xl border border-studio-rule bg-studio-wash p-8 flex flex-col justify-center">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-wash">
                  {useCase.icon}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-studio-ink">{useCase.title}</h3>
                <p className="text-studio-muted text-base leading-relaxed">{useCase.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
