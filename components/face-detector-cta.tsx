import Link from "next/link"
import { DetectButton } from "./detect-button"

type Props = { title: string; description: string; ctaText: string; href: string }

export function FaceDetectorCTA({ title, description, ctaText, href }: Props) {
  const guide = href === "/mens-hairstyles-by-face-shape" || href === "/beard-styles-by-face-shape" || (href === "/face-shape-detector-from-photo" && ctaText.startsWith("Read"))
  return <section className="guide-action">
    <h2>{title}</h2>
    <p>{description}</p>
    {guide ? <Link href={href} className="studio-action">{ctaText}</Link>
      : <DetectButton className="studio-action">Choose a photo ↑</DetectButton>}
  </section>
}
