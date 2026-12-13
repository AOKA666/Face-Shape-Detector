import { Camera, Sun, Scissors, Smile, Ruler, Glasses } from "lucide-react"

export function PhotoTips() {
  const tips = [
    {
      icon: <Camera className="h-6 w-6 text-studio-link" />,
      title: "Face the camera straight on",
      description:
        "Look directly into the lens with your head level. Tilting or turning your head changes the width ratios the detector measures and can shift the result.",
    },
    {
      icon: <Sun className="h-6 w-6 text-studio-link" />,
      title: "Use even, front lighting",
      description:
        "Stand facing a window or soft light. Strong side light casts shadows along the jaw and cheeks that make edges harder to trace accurately.",
    },
    {
      icon: <Scissors className="h-6 w-6 text-studio-link" />,
      title: "Keep hair off your forehead",
      description:
        "Fringe and long strands cover the forehead line, which is one of the four key measurement points. Tuck hair back so the hairline is visible.",
    },
    {
      icon: <Smile className="h-6 w-6 text-studio-link" />,
      title: "Keep a neutral expression",
      description:
        "A relaxed face with the mouth closed shows your natural jawline. Smiling or tensing the jaw widens the lower face and skews the reading.",
    },
    {
      icon: <Ruler className="h-6 w-6 text-studio-link" />,
      title: "Shoot from arm's length",
      description:
        "Hold the phone at eye level, about an arm's length away. Shooting too close exaggerates the nose area; too far blurs the outline the scanner needs.",
    },
    {
      icon: <Glasses className="h-6 w-6 text-studio-link" />,
      title: "Remove glasses and hats",
      description:
        "Frames and brims hide the brow and temple landmarks. Take them off for the photo so the detector can see your actual face contour.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">How to Take a Photo That Measures Accurately</h2>
          <p className="mt-4 text-lg text-studio-muted">
            The scanner is only as good as the photo you give it. This face shape detector online measures four things from your picture — face length, forehead width, cheekbone width, and jaw width — plus how angular the jaw and chin are. Each habit below protects one of those measurements, so follow all six before you upload.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                {tip.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-studio-ink">{tip.title}</h3>
              <p className="text-studio-muted">{tip.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-lg text-studio-muted">
          If your first result surprises you, retake the photo following the tips above before assuming the detector is wrong — a tilted head or a fringe covering the forehead is the most common reason a reading does not match the mirror.
        </p>
      </div>
    </section>
  )
}
