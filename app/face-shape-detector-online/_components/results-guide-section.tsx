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
            The online face reader shows a top shape plus probability scores across all six shapes. Here is what each label means.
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
          If two shapes score close together, your proportions sit on the border between them — compare the traits above against your top two scores and use the measurement table in the result panel as a tiebreaker.
        </p>
      </div>
    </section>
  )
}
