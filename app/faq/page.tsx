import type { ReactNode } from "react"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"

export const metadata: Metadata = {
  title: "Frequently Asked Questions About Face Shape Detection",
  description:
    "Learn how to detect your face shape from a photo, which photos work best, and how YourFace handles your images.",
  alternates: {
    canonical: "https://www.yourface.online/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions About Face Shape Detection | YourFace Online",
    description:
      "Learn how to detect your face shape from a photo, which photos work best, and how YourFace handles your images.",
    url: "https://www.yourface.online/faq",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "YourFace Online" }],
  },
}

function FaqLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-lime-300 underline">
      {children}
    </a>
  )
}

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "How do I detect my face shape?",
    answer: (
      <>
        Choose a clear photo with the detector on the <FaqLink href="/">YourFace homepage</FaqLink>. The tool analyzes
        your facial proportions and identifies your face shape. You can use it in your browser without installing an
        app or creating an account.
      </>
    ),
  },
  {
    question: "What kind of photo works best?",
    answer: (
      <>
        Use a clear, well-lit, front-facing photo or selfie with a neutral expression. Keep your forehead, cheekbones,
        and jawline visible. Angled photos or hair covering parts of your face can make similar face shapes harder to
        tell apart. See <FaqLink href="/blog/how-to-tell-your-face-shape-from-a-selfie">how to tell your face shape from a selfie</FaqLink>.
      </>
    ),
  },
  {
    question: "Is my photo uploaded or stored?",
    answer: (
      <>
        The face shape analysis runs entirely in your browser. Your photo stays on your device and is not uploaded or
        stored on our servers. Read more in our <FaqLink href="/privacy">privacy policy</FaqLink>.
      </>
    ),
  },
  {
    question: "Which face shapes does YourFace cover?",
    answer: (
      <>
        Common face shapes include oval, round, heart, diamond, square, and oblong. Compare their proportions in our{" "}
        <FaqLink href="/blog/face-shape-types-explained">guide to face shape types</FaqLink>.
      </>
    ),
  },
  {
    question: "What should I do if my result seems wrong?",
    answer: (
      <>
        Try another front-facing photo with better lighting. Some faces fall between two shapes, such as oval and
        oblong. Use the result as a starting point for choosing hairstyles, beard styles, or glasses, and compare it
        with the <FaqLink href="/what-is-my-face-shape">step-by-step face shape guide</FaqLink>.
      </>
    ),
  },
  {
    question: "How can I use my face shape to choose a hairstyle or glasses?",
    answer: (
      <>
        Compare styles that balance your facial proportions. For example, see our guides to{" "}
        <FaqLink href="/mens-hairstyles-by-face-shape">men&apos;s haircuts by face shape</FaqLink>,{" "}
        <FaqLink href="/beard-styles-by-face-shape">beard styles</FaqLink>, and{" "}
        <FaqLink href="/blog/best-glasses-for-your-face-shape">glasses for your face shape</FaqLink>.
      </>
    ),
  },
]

export default function FAQPage() {
  return (
    <>
      <SiteHeader />
      <section className="bg-[#0a0a0a] text-white py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl liquid-glass p-6 sm:p-10 shadow-xl">
              <div className="relative space-y-12">
                <header className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tight text-lime-300">Frequently Asked Questions</h1>
                  <p className="text-neutral-400 text-lg">Answers to common questions about detecting your face shape.</p>
                </header>
                {faqs.map((faq, index) => (
                  <section key={faq.question} className="space-y-3">
                    <h2 className="text-2xl font-semibold text-white">
                      {index + 1}. {faq.question}
                    </h2>
                    <p className="text-neutral-300">{faq.answer}</p>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <AppverseFooter />
    </>
  )
}
