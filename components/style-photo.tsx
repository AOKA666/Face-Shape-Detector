import Image from "next/image"

const examples: Record<string, [string, string]> = {
  oval: ["Classic side part", "Short boxed beard"],
  round: ["Textured quiff", "Chin-focused goatee"],
  square: ["Close crop", "Rounded full beard"],
  oblong: ["Textured fringe", "Heavy stubble"],
  heart: ["Medium waves", "Full beard"],
  diamond: ["Side-swept layers", "Trimmed boxed beard"],
}

export function StylePhoto({ name, focus }: { name: string; focus?: "hair" | "beard" }) {
  const key = name.toLowerCase()
  const [hair, beard] = examples[key]
  return <figure className="style-photo">
    <Image src={`/images/studio/${key}.webp`} width={800} height={800}
      sizes="(max-width: 640px) 90vw, 360px" alt={hair + " with " + beard.toLowerCase()} />
    {focus && <figcaption>{focus === "hair" ? hair : beard}</figcaption>}
  </figure>
}
