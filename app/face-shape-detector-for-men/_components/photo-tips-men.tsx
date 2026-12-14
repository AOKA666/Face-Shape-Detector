import { Camera, Sun, Smile, Ban } from "lucide-react"

export function PhotoTipsMen() {
  const tips = [
    {
      icon: <Camera className="h-6 w-6 text-studio-link" />,
      title: "Face the camera straight on",
      description: "Level, front-facing photos let the face types men detector measure length and width ratios correctly. Tilted or profile shots skew the jaw and cheekbone readings.",
    },
    {
      icon: <Sun className="h-6 w-6 text-studio-link" />,
      title: "Use even, front lighting",
      description: "Harsh side light casts shadows that exaggerate cheek hollows and jaw edges. Soft, even light keeps the outline the detector reads close to reality.",
    },
    {
      icon: <Smile className="h-6 w-6 text-studio-link" />,
      title: "Neutral expression, forehead visible",
      description: "Raise your fringe, keep a relaxed expression, and leave your forehead, cheekbones, and jawline unobstructed so proportions are measured from your actual features.",
    },
    {
      icon: <Ban className="h-6 w-6 text-studio-link" />,
      title: "Skip filters and heavy angles",
      description: "Beauty filters, wide-angle selfies held too close, and heavy glasses or beards all distort geometry. A plain photo gives the cleanest face shape result.",
    },
  ]

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">如何拍出准确照片 · How to Take an Accurate Photo</h2>
          <p className="mt-4 text-lg text-studio-muted">
            The face types men detector reads proportions from your photo, so photo quality decides accuracy. Four quick habits make every result more reliable.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="rounded-2xl border border-studio-rule bg-studio-wash p-8"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-studio-mint">
                  {tip.icon}
                </div>
                <h3 className="text-2xl font-bold text-studio-ink">{tip.title}</h3>
              </div>
              <p className="text-studio-muted">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
