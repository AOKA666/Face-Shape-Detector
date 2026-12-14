"use client"


import { ShapePortrait } from "@/components/face-shapes-explained"
import { Square, Circle, Heart, Diamond, Triangle } from "lucide-react"

// Custom rectangle icon since Rectangle doesn't exist in lucide-react
function RectangleIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export function CommonMaleFaceShapes() {
  const shapes = [
    {
      icon: <Square className="h-6 w-6 text-studio-link" />,
      name: "Square Face",
      image: "square-face.png",
      description: "Strong jawline with equal width and length. Works well with textured crops and side parts.",
      tips: ["Avoid boxy cuts", "Add texture and movement", "Side-swept styles work great"],
    },
    {
      icon: <Circle className="h-6 w-6 text-studio-link" />,
      name: "Oval Face",
      image: "oval-face.png",
      description: "Balanced proportions with slightly rounded jaw. The most versatile face shape for men.",
      tips: ["Almost any style works", "Pompadour is a great choice", "Classic side part looks sharp"],
    },
    {
      icon: <RectangleIcon className="h-6 w-6 text-studio-link" />,
      name: "Oblong Face",
      image: "rectangle-face.png",
      description: "Longer than wide with a strong forehead and jaw. Can handle volume and length.",
      tips: ["Add width with side volume", "Avoid extra height on top", "Crew cuts work well"],
    },
    {
      icon: <Circle className="h-6 w-6 text-studio-link" />,
      name: "Round Face",
      image: "round-face.png",
      description: "Full cheeks with a soft, curved jaw and similar width and length.",
      tips: ["Add height on top", "Keep the sides tighter", "Avoid widths at the cheeks"],
    },
    {
      icon: <Heart className="h-6 w-6 text-studio-link" />,
      name: "Heart Face",
      image: "heart-face.png",
      description: "Wide forehead tapering to a narrow chin. Medium length balances the taper.",
      tips: ["Try medium-length side-swept styles", "Light beard fullness widens the chin", "Avoid tight high fades"],
    },
    {
      icon: <Diamond className="h-6 w-6 text-studio-link" />,
      name: "Diamond Face",
      image: "diamond-face.png",
      description: "Prominent cheekbones with a narrower forehead and jaw.",
      tips: ["Add fringe to soften cheekbones", "Avoid extra width at the cheeks", "Texture on top works well"],
    },
    {
      icon: <Triangle className="h-6 w-6 text-studio-link" />,
      name: "Triangle Face",
      image: "triangle-face.png",
      description: "Jaw wider than the forehead. Volume on top lifts the upper face.",
      tips: ["Add volume on top", "Keep the sides short", "Avoid heavy jaw-area bulk"],
    },
    {
      icon: <Triangle className="h-6 w-6 rotate-180 text-studio-link" />,
      name: "Inverted Triangle Face",
      image: "inverted-triangle-face.png",
      description: "Forehead wider than the jaw with a pointed lower face.",
      tips: ["Keep the crown low", "Light beard fullness balances the chin", "Avoid tall pompadours"],
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">八种男性脸型快速对照 · The 8 Male Face Types at a Glance</h2>
          <p className="mt-4 text-lg text-studio-muted">
            The face types men detector compares your photo against these eight male face types. Skim the quick reference below, then upload a photo to see which one matches you.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {shapes.map((shape, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8 "
            >
              <div className="mb-6 overflow-hidden rounded-2xl bg-studio-wash">
                <div className="relative aspect-square w-full">
                  <ShapePortrait name={shape.name} />
                </div>
              </div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                {shape.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-studio-ink">{shape.name}</h3>
              <p className="mb-4 text-studio-muted">{shape.description}</p>
              <div className="border-t border-studio-rule pt-4 mt-4">
                <p className="text-sm font-semibold text-studio-link mb-2">Style tips:</p>
                <ul className="space-y-1">
                  {shape.tips.map((tip, i) => (
                    <li key={i} className="text-sm text-studio-muted">
                      • {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
