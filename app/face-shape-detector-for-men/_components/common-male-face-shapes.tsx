"use client"

import { Circle, Diamond, Heart, Square } from "lucide-react"

function IconSvg({ className, children }: { className?: string; children: React.ReactNode }) {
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
      {children}
    </svg>
  )
}

function OvalIcon({ className }: { className?: string }) {
  return <IconSvg className={className}><ellipse cx="12" cy="12" rx="8" ry="11" /></IconSvg>
}

function RectangleIcon({ className }: { className?: string }) {
  return <IconSvg className={className}><rect width="13" height="20" x="5.5" y="2" rx="4" /></IconSvg>
}

function TriangleDownIcon({ className }: { className?: string }) {
  return <IconSvg className={className}><polygon points="3 5 21 5 12 20" /></IconSvg>
}

function TriangleUpIcon({ className }: { className?: string }) {
  return <IconSvg className={className}><polygon points="3 19 21 19 12 4" /></IconSvg>
}

export function CommonMaleFaceShapes() {
  const shapes = [
    {
      icon: <OvalIcon className="h-6 w-6 text-studio-link" />,
      name: "Oval",
      traits: "Face length slightly greater than width, with a gently rounded jaw and no sharp corners.",
      style: "Most cuts sit well: textured crop, side part, low quiff.",
    },
    {
      icon: <Circle className="h-6 w-6 text-studio-link" />,
      name: "Round",
      traits: "Soft jawline, full cheeks, and a face about as wide as it is long.",
      style: "Add height on top and keep sides tighter: quiff, pompadour, short fade.",
    },
    {
      icon: <Square className="h-6 w-6 text-studio-link" />,
      name: "Square",
      traits: "Strong, angular jaw with the forehead and jaw roughly the same width.",
      style: "Texture on top, avoid blunt boxy lines: textured crop, side part.",
    },
    {
      icon: <RectangleIcon className="h-6 w-6 text-studio-link" />,
      name: "Rectangle (oblong)",
      traits: "Noticeably longer than wide, with a high forehead and straight sides.",
      style: "Width at the sides and a modest top: crew cut, fringe, side volume.",
    },
    {
      icon: <TriangleUpIcon className="h-6 w-6 text-studio-link" />,
      name: "Triangle",
      traits: "Jaw wider than the forehead, so the lower face dominates.",
      style: "Build volume up top and keep sides neat: quiff, brush-up.",
    },
    {
      icon: <TriangleDownIcon className="h-6 w-6 text-studio-link" />,
      name: "Inverted triangle",
      traits: "Wide forehead tapering down to a narrow chin.",
      style: "Soften the sides with medium length and add light beard fullness at the chin.",
    },
    {
      icon: <Diamond className="h-6 w-6 text-studio-link" />,
      name: "Diamond",
      traits: "Prominent cheekbones set between a narrower forehead and chin.",
      style: "A fringe or side-swept texture narrows the cheek line.",
    },
    {
      icon: <Heart className="h-6 w-6 text-studio-link" />,
      name: "Heart",
      traits: "Wide forehead and pointed chin, tracing a heart outline.",
      style: "Medium length with some side weight; light stubble balances the chin.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Eight Male Face Shapes at a Glance</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Skim the quick reference below, then confirm yours with the face types men detector at the top of this page.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {shapes.map((shape, index) => (
            <div key={index} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-studio-mint">
                {shape.icon}
              </div>
              <h3 className="mb-1 text-lg font-semibold text-studio-ink">{shape.name}</h3>
              <p className="mb-3 text-sm text-studio-muted">{shape.traits}</p>
              <p className="text-sm text-studio-ink">
                <span className="font-semibold text-studio-link">Quick style cue: </span>
                {shape.style}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
