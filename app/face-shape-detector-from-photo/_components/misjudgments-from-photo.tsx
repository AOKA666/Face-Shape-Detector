const cases = [
  {
    problem: "Filtered or beautified photos",
    detail: "Smoothing and reshaping modes redraw the jaw and cheek lines, so the landmarks read an outline that is not yours.",
    fix: "Turn off filters and beauty mode and use the plain camera app for the photo you analyze.",
  },
  {
    problem: "Extreme close-ups",
    detail: "Wide-angle lenses at close range enlarge the nose and mid-face and shrink the forehead, shifting every ratio.",
    fix: "Shoot from about an arm's length or more instead of stretching your arm to the limit.",
  },
  {
    problem: "Tilted or side angles",
    detail: "A camera above eye level stretches the forehead and shrinks the jaw (heart-like); below eye level does the reverse (square-like). Side views hide the width pattern entirely.",
    fix: "Hold the lens at eye level and look straight into it, with both sides of the face symmetric in frame.",
  },
  {
    problem: "Hair covering the outline",
    detail: "A fringe hides the hairline that face length depends on, and side volume adds apparent width toward square or round.",
    fix: "Pull hair back so the forehead, cheeks, and jaw are all fully visible.",
  },
  {
    problem: "Group photos or partially covered faces",
    detail: "The detector needs one complete face in frame; a second face, sunglasses, or a hand across the cheek make the outline unreliable.",
    fix: "Use a solo portrait with the full forehead and chin visible and no obstructions.",
  },
  {
    problem: "Screenshots and heavy compression",
    detail: "Re-compressed or resized images blur the fine outline points the landmark model depends on.",
    fix: "Analyze the original JPG, PNG, or WebP file rather than a forwarded or re-saved copy.",
  },
  {
    problem: "Chasing a preferred score",
    detail: "Re-angling or re-shooting until a favorite label wins produces numbers that describe the pose, not your face.",
    fix: "Take one neutral photo, compare the top two scores, and settle lookalike pairs with the widest band and face length.",
  },
]

export function MisjudgmentsFromPhoto() {
  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Common misjudgments and fixes</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Why two photos of the same face can return different shapes — and how to correct each case
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((item) => (
            <div key={item.problem} className="rounded-2xl border border-studio-rule bg-studio-wash p-8">
              <h3 className="text-2xl font-bold text-studio-ink">{item.problem}</h3>
              <p className="mt-3 text-studio-muted">{item.detail}</p>
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-studio-rule bg-studio-wash px-4 py-3 text-sm text-studio-muted">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-studio-forest flex-shrink-0" />
                <span>
                  <strong className="text-studio-ink">Fix:</strong> {item.fix}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
