import Image from "next/image"

const photos = {
  portrait: ["Front-facing portrait with hair pulled back", "Face the camera at eye level and keep your jawline visible."],
  grooming: ["Short textured hair with a tapered beard", "Short sides and a defined beard bring attention to the jawline."],
  frames: ["Short natural curls with oval tortoiseshell glasses", "Thin oval frames follow the curve of the brows."],
}

export function GuidePhoto({ kind, caption }: { kind: keyof typeof photos; caption?: boolean }) {
  const [alt, note] = photos[kind]
  const image = <Image className="guide-photo" src={`/images/studio/${kind}.webp`} alt={alt} width={1536} height={1024} sizes={caption ? "(max-width: 560px) 92vw, 520px" : "350px"} />
  return caption ? <figure className="guide-example">{image}<figcaption>{note}</figcaption></figure> : image
}
