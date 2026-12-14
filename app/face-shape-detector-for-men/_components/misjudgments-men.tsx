export function MisjudgmentsMen() {
  const fixes = [
    {
      wrong: "A full beard reads the jaw as wider or longer than it is",
      fix: "Retake or mentally discount the result with lighter beard growth, then use beard styling to add the width or length your detected shape is missing.",
    },
    {
      wrong: "A long fringe hides the forehead",
      fix: "Pin or push the hair up so the forehead line is visible — forehead width is one of the four measurements the face types men detector relies on.",
    },
    {
      wrong: "A low camera angle makes the face look shorter and wider",
      fix: "Hold the camera at eye level and face straight into the lens before uploading again.",
    },
    {
      wrong: "Mixed scores between two neighbouring types",
      fix: "Borderline results are normal. Compare the two suggested types&apos; style advice — where the recommendations agree, that direction is safe for your proportions either way.",
    },
    {
      wrong: "Filters or glasses reshape the outline",
      fix: "Upload a plain, unfiltered photo without heavy frames to get a clean reading of the underlying bone structure.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">常见误判与修正 · Common Misreads and How to Fix Them</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Most wrong face shape results for men trace back to one of these five causes. Spot the cause, apply the fix, and re-run the detector for a trustworthy result.
          </p>
        </div>
        <div className="space-y-4">
          {fixes.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-6 sm:p-8"
            >
              <p className="font-semibold text-studio-ink">{item.wrong}</p>
              <p className="mt-2 text-studio-muted">Fix: {item.fix}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
