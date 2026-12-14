const fixes = [
  {
    problem: "Hair volume or a fringe changes the outline",
    fix: "Pull hair back or tuck it behind the ears so the hairline and jaw are visible before you upload.",
  },
  {
    problem: "The camera sits above or below eye level",
    fix: "Hold the lens at eye level. A high angle narrows the jaw and reads heart-like; a low angle reads square-like.",
  },
  {
    problem: "A close-up selfie distorts the mid-face",
    fix: "Shoot from about an arm's length so nose and cheek widths stay proportional and the scores stay stable.",
  },
  {
    problem: "Harsh side light or shadows hide the jaw",
    fix: "Retake the photo in even, front light with a neutral expression, then run the analysis again.",
  },
]

export function MisjudgmentFixes() {
  return (
    <section aria-labelledby="photo-misjudgments-heading" className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <h2 id="photo-misjudgments-heading" className="text-3xl font-bold text-studio-ink sm:text-4xl">Common misjudgments and fixes</h2>
        <p className="mt-4 text-lg text-studio-muted">
          If your face shape from a photo looks off, one of these is usually the cause. Fix the photo and run the analysis again instead of changing angles to chase a preferred label.
        </p>
        <div className="mt-8 space-y-4">
          {fixes.map((item) => (
            <div
              key={item.problem}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-6"
            >
              <h3 className="text-xl font-semibold text-studio-ink">{item.problem}</h3>
              <p className="mt-2 leading-relaxed text-studio-muted">{item.fix}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm leading-relaxed text-studio-muted">
          One less thing to check: the detector runs entirely in your browser, so your photo is processed locally and never uploaded to a server.
        </p>
      </div>
    </section>
  )
}
