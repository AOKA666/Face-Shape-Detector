"use client"

import Link from "next/link"

export function HairstylesByFaceShapeMen() {
  const rows = [
    {
      shape: "Oval",
      cut: "Textured crop, side part or low quiff — controlled volume with balanced sides. Most cuts work, so refine by taste.",
    },
    {
      shape: "Round",
      cut: "Add height and tighten the sides: quiff, pompadour or a short fade with volume on top.",
    },
    {
      shape: "Square",
      cut: "Keep texture on top and avoid razor-blunt boxy lines — a textured crop or side part softens strong angles.",
    },
    {
      shape: "Rectangle (oblong)",
      cut: "Favor side volume and a modest top: crew cut, fringe, or medium length that widens the silhouette.",
    },
    {
      shape: "Triangle",
      cut: "Build volume up top with a quiff or brush-up while keeping the sides neat.",
    },
    {
      shape: "Inverted triangle",
      cut: "Softer, medium-length sides reduce a wide forehead; skip ultra-tight skin fades.",
    },
    {
      shape: "Diamond",
      cut: "A fringe or side-swept texture narrows prominent cheekbones.",
    },
    {
      shape: "Heart",
      cut: "Medium length with some side weight balances a pointed chin; avoid heavy top volume.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Haircuts That Fit Your Face Shape</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Once you know your shape, use these directions to shortlist cuts before you sit in the chair.
          </p>
        </div>
        <div className="mx-auto max-w-3xl divide-y divide-studio-rule rounded-2xl border border-studio-rule bg-studio-wash">
          {rows.map((row, i) => (
            <div key={i} className="px-6 py-5">
              <h3 className="mb-1 text-lg font-semibold text-studio-ink">{row.shape}</h3>
              <p className="text-studio-muted">{row.cut}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/mens-hairstyles-by-face-shape" className="inline-flex text-sm font-semibold text-studio-link hover:text-studio-link">
            Browse the full men&apos;s haircut guide by face shape →
          </Link>
        </div>
      </div>
    </section>
  )
}
