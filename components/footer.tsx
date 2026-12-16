import Link from "next/link"

const siteLinks = [
  { href: "/face-shape-detector-online", label: "Face shape detector" },
  { href: "/face-shape-guide", label: "Face shape guide" },
  { href: "/what-is-my-face-shape", label: "What is my face shape" },
  { href: "/mens-hairstyles-by-face-shape", label: "Haircuts by face shape" },
  { href: "/beard-styles-by-face-shape", label: "Beard styles" },
  { href: "/face-shape-statistics", label: "Face shape statistics" },
]

export function Footer() {
  return (
    <footer className="border-t border-neutral-900 bg-[#0a0a0a]">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-neutral-400 md:flex-row">
        <p>&copy; {new Date().getFullYear()} Skitbit. All rights reserved.</p>
        <nav aria-label="Site pages" className="flex flex-wrap items-center justify-center gap-4">
          {siteLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-lime-300">
              {link.label}
            </Link>
          ))}
          <a href="#privacy" className="hover:text-lime-300">
            Privacy
          </a>
          <a href="#terms" className="hover:text-lime-300">
            Terms
          </a>
        </nav>
      </div>
    </footer>
  )
}
