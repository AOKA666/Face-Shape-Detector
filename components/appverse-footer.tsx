import Link from "next/link"
import { Hero } from "./hero"

export function AppverseFooter({ hasDetector = false }: { hasDetector?: boolean; showLatestArticles?: boolean }) {
  return <div className="studio inset-studio">
    {!hasDetector && <Hero compact />}
    <footer>
      <Link href="/">FaceDetector</Link>
      <Link href="/face-shape-detector-online">Online detector</Link>
      <Link href="/blog">Guides</Link>
      <Link href="/faq">FAQ</Link>
      <Link href="/about">About</Link>
      <Link href="/t&c">Terms</Link>
    </footer>
  </div>
}
