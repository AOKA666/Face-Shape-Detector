"use client"

import Link from "next/link"

export function BeardsByFaceShapeMen() {
  const rows = [
    {
      shape: "Oval",
      beard: "Most beard styles work — a short boxed beard or light stubble keeps the natural balance.",
    },
    {
      shape: "Round",
      beard: "Grow length at the chin (van dyke, extended goatee) and keep the cheeks shorter to stretch the face vertically.",
    },
    {
      shape: "Square",
      beard: "Keep the beard neat with slightly rounded corners; heavy width at the jaw over-emphasizes the angles.",
    },
    {
      shape: "Rectangle (oblong)",
      beard: "Go fuller on the cheeks and jaw sides, shorter at the chin, to add width instead of length.",
    },
    {
      shape: "Triangle",
      beard: "Keep the beard tight and short so it doesn't widen an already-dominant jaw.",
    },
    {
      shape: "Inverted triangle",
      beard: "Add fullness at the chin to balance a wide forehead.",
    },
    {
      shape: "Diamond",
      beard: "Light stubble with a touch of fullness at the chin softens sharp cheekbones.",
    },
    {
      shape: "Heart",
      beard: "A beard with real weight at the chin lengthens the lower face and balances the forehead.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Beard Styles That Fit Your Face Shape</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Your beard is a proportion tool: use it to add length, width, or softness where your shape needs it.
          </p>
        </div>
        <div className="mx-auto max-w-3xl divide-y divide-studio-rule rounded-2xl border border-studio-rule bg-studio-wash">
          {rows.map((row, i) => (
            <div key={i} className="px-6 py-5">
              <h3 className="mb-1 text-lg font-semibold text-studio-ink">{row.shape}</h3>
              <p className="text-studio-muted">{row.beard}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/beard-styles-by-face-shape" className="inline-flex text-sm font-semibold text-studio-link hover:text-studio-link">
            See beard style recommendations by face shape →
          </Link>
        </div>
      </div>
    </section>
  )
}
