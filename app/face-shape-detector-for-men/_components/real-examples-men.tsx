export function RealExamplesMen() {
  const steps = [
    {
      step: "1",
      title: "Upload the photo",
      description:
        "A front-facing photo with even light and the forehead visible goes into the site&apos;s own face types men detector at the top of this page. Everything runs in the browser — the photo never leaves the device.",
    },
    {
      step: "2",
      title: "The detector measures proportions",
      description:
        "The AI compares face length, forehead and jaw widths, jaw angularity, lower-face taper, and chin shape against calibrated profiles — for example a longer-than-wide face with parallel sides reads as oblong rather than square.",
    },
    {
      step: "3",
      title: "Result becomes a style decision",
      description:
        "With the face shape named, the styling choice is mechanical: an oblong result points to side volume and less height on top; a round result points to height and tighter sides; an oval result opens up textured crops and side parts.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">真实示例：从照片到结果 · From Photo to Result</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Here is what a typical run through the face types men detector looks like, start to finish.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-studio-mint text-lg font-bold text-studio-ink">
                {item.step}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-studio-ink">{item.title}</h3>
              <p className="text-studio-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
