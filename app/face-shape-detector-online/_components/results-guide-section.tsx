import Link from "next/link"

export function ResultsGuide() {
  const shapes = [
    {
      name: "Oval",
      traits:
        "Face length is roughly one and a half times the width, the jaw is slightly narrower than the cheekbones, and contours are softly rounded. This balanced proportion suits most haircuts and frames.",
    },
    {
      name: "Round",
      traits:
        "Face length is close to cheekbone width, with full cheeks and a gently curved jaw. The usual styling goal is to add visual length and sharper angles.",
    },
    {
      name: "Square",
      traits:
        "Forehead, cheekbones, and jaw share similar widths, and the jawline reads strongly angular. Softening the corners with texture or a beard shape is the common aim.",
    },
    {
      name: "Heart",
      traits:
        "A wide forehead and cheekbones taper down to a narrow chin. Balance usually means adding a little weight around the jaw, such as with a fuller beard.",
    },
    {
      name: "Diamond",
      traits:
        "Cheekbones are the widest point, with a narrower forehead and chin. Fringe or forward styling helps widen the top of the face visually.",
    },
    {
      name: "Oblong",
      traits:
        "Face length is clearly longer than the width, with a fairly straight jawline. Side volume and styles that shorten the face visually work best here.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">How to Read Your Results: Traits of Each Face Shape</h2>
          <p className="mt-4 text-lg text-studio-muted">
            After the face shape detector online finishes analyzing your photo, it does not just print one label. You see a top shape plus probability scores across all six shapes, and a measurement table with your length-to-width ratio and the relative widths of your forehead, cheekbones, and jaw. Read the table first: a length-to-width ratio near 1.5 points to oval or oblong, near 1.0 to round or square, and a strongly tapered chin points to heart or diamond. Then use the trait descriptions below to sanity-check the top score against what you see in the mirror.
          </p>
        </div>
        <div className="space-y-6">
          {shapes.map((shape) => (
            <div
              key={shape.name}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8"
            >
              <h3 className="mb-2 text-xl font-semibold text-studio-ink">{shape.name}</h3>
              <p className="text-studio-muted">{shape.traits}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-lg text-studio-muted">
          If two shapes score close together, your proportions sit on the border between them — compare the traits above against your top two scores and use the measurement table in the result panel as a tiebreaker. For a second opinion, measure the same four widths and your face length with a tape measure and follow the step-by-step method on <Link href="/what-is-my-face-shape" className="text-studio-link underline underline-offset-4">what is my face shape</Link>; when the manual check agrees with the detector, you can treat the result as settled.
        </p>
      </div>
    </section>
  )
}
