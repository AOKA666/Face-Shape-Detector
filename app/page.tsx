import { GuidePhoto } from "@/components/guide-photo"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import Link from "next/link"
import { Hero } from "@/components/hero"
import { HomeSelfTest } from "@/app/_components/home-self-test"
import { FaceShapesExplained } from "@/components/face-shapes-explained"
import type { Metadata } from "next"

// Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: { absolute: "Find My Face Shape – Face Shape Detector for Men" },
  description:
    "Upload a photo to find your face shape in seconds – oval, round, square, oblong and more, with haircut and glasses tips for men.",
  alternates: {
    canonical: "https://www.yourface.online/",
  },
  openGraph: {
    type: "website",
    url: "https://www.yourface.online/",
    title: "Find My Face Shape – Face Shape Detector for Men",
    description:
      "Upload a photo to find your face shape in seconds – oval, round, square, oblong and more, with haircut and glasses tips for men.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Find My Face Shape – Face Shape Detector for Men",
    description:
      "Upload a photo to find your face shape in seconds – oval, round, square, oblong and more, with haircut and glasses tips for men.",
  },
}

const decisionRatios = [
  {
    shape: "Oval",
    ratio: "Face length is about 1.5× cheekbone width; forehead is slightly wider than the jaw; the jawline reads rounded, not sharp.",
  },
  {
    shape: "Round",
    ratio: "Face length is close to cheekbone width (ratio near 1); cheeks are the fullest band; the jawline is soft and curved.",
  },
  {
    shape: "Square",
    ratio: "Face length is close to width; forehead, cheekbones, and jaw are nearly equal; the jaw corners are sharp and squared off.",
  },
  {
    shape: "Oblong",
    ratio: "Face length is clearly more than 1.5× width; forehead, cheekbones, and jaw are similar; the side lines look straight.",
  },
  {
    shape: "Heart",
    ratio: "The forehead is the widest band; cheekbones are high; the jaw tapers into a narrow or pointed chin.",
  },
  {
    shape: "Diamond",
    ratio: "The cheekbones are clearly the widest point; forehead and jaw are both narrower than the cheekbones; the chin is often pointed.",
  },
]

const homeFaqs = [
  {
    question: "What is the fastest way to find my face shape?",
    answer:
      "Upload one clear, front-facing photo to the face shape finder at the top of this page. It measures face length, forehead, cheekbone, and jaw width from the photo in seconds and reports your shape together with the numbers behind the call.",
  },
  {
    question: "How to find my face shape without uploading a photo?",
    answer:
      "If you want to know what's my face shape without any tool, take the four measurements above in front of a mirror or from a printed straight-on photo, compare them against the decision ratios, and follow the at-home self-test further up this page, which walks the same four features step by step.",
  },
  {
    question: "Can hair and beards change my face shape result?",
    answer:
      "They change the visible outline, not the bone structure. Volume on top stretches a face toward oblong, heavy cheek beards push a face toward round, and a fringe hides the hairline that face length depends on. Measure with hair pulled back and judge beards separately.",
  },
  {
    question: "My result sits between two shapes — which one is mine?",
    answer:
      "Use the measurement that separates them: face length separates oval from round and oblong from square, while the widest band separates heart and diamond from the rest. The face shape guide linked below profiles all six shapes in detail.",
  },
]

function FindMyFaceShapeContent() {
  return (
    <section id="find-my-face-shape" className="mx-auto w-full max-w-4xl px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">Find my face shape</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-studio-ink sm:text-4xl">
          Find Your Face Shape: Measure First, Then Verify
        </h2>
        <p className="mt-4 text-lg text-studio-muted">
          Searching how to find my face shape usually ends at a mirror and a guess. Whether you are
          asking what face shape am I, trying to check your face shape before a haircut, or figuring
          out which of the six shapes fits you, this guide works in the opposite order: take four
          numbers, match them against the decision ratios for each shape, then let the face shape
          finder at the top of this page cross-check the result from a photo.
        </p>
        <div className="mt-6 flex justify-center">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 rounded-full bg-studio-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-studio-forest"
          >
            Check my face shape with the detector
            <span aria-hidden="true">&darr;</span>
          </a>
        </div>
      </div>

      <div className="mt-12 space-y-12">
        <div>
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">
            Why judging your face shape in the mirror is unreliable
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
            Mirror judgements fail for predictable reasons. Bathroom mirrors bend the outline slightly,
            so your widths drift depending on where you stand. Overhead or one-sided lighting deepens
            shadows along the jaw, making a soft jaw read square or a square jaw read narrow. Hair is
            the biggest variable of all: volume on top visually stretches the face toward oblong, while
            a heavy fringe hides the hairline that face length depends on. Most people also judge their
            face while tilting or turning a little, which flatters one width and hides another. If you
            want to find your face shape reliably, replace the mirror glance with four measured numbers
            taken from a straight-on photo.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">
            The four measurements: forehead width, cheekbone width, jaw width, and face length
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
            Work from one standardized photo: straight-on, taken at eye level, even light, hair pulled
            back, glasses off, neutral expression. Then measure four numbers — with a soft tape, an
            on-screen ruler, or even the width of a bank card as a unit:
          </p>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-studio-muted sm:text-base">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">1.</span>
              <span><strong className="text-studio-ink">Forehead width</strong> — across the widest point of the forehead, usually just above the brows.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">2.</span>
              <span><strong className="text-studio-ink">Cheekbone width</strong> — across the most prominent points of the cheekbones, often the widest band of the face.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">3.</span>
              <span><strong className="text-studio-ink">Jaw width</strong> — across the corners of the jaw below both ears, where the jawline turns up toward the ears.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-studio-link">4.</span>
              <span><strong className="text-studio-ink">Face length</strong> — from the middle of the hairline straight down to the tip of the chin.</span>
            </li>
          </ol>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">
            Compare your measurements: decision ratios for each face shape
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
            Divide face length by cheekbone width, then compare the three widths against each other.
            The pattern lands in one of six shapes:
          </p>
          <ul className="mt-4 space-y-3">
            {decisionRatios.map((item) => (
              <li key={item.shape} className="rounded-xl border border-studio-rule bg-studio-wash px-5 py-4">
                <p className="text-sm text-studio-muted">
                  <strong className="text-studio-ink">{item.shape}</strong> — {item.ratio}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">
            Common misjudgments: how hair, angles, and shooting distance interfere
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
            Even with a ruler, three habits skew the four numbers. <strong className="text-studio-ink">Hair</strong>: top
            volume adds apparent length (round reads oblong), and side volume adds apparent width
            (oblong reads square) — flatten or pull back both before measuring.{' '}
            <strong className="text-studio-ink">Angle</strong>: a photo taken above eye level stretches the forehead and
            shrinks the jaw (heart-like), while one taken below eye level does the reverse (square-like);
            keep the lens at eye level. <strong className="text-studio-ink">Shooting distance</strong>: close-range
            wide-angle selfies enlarge the nose and mid-face and change your ratios, so shoot from about
            an arm&apos;s length or more and re-shoot — not re-measure — whenever a result looks off.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">
            Hand the photo to the detector for a cross-check
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
            Once your four numbers give you a shortlist, hand the photo to the detector at the{' '}
            <a href="#hero" className="text-studio-link underline hover:text-studio-link">top of this page</a> and
            compare. The face shape finder measures 478 landmarks, corrects for image proportions, and
            reports every shape as a relative score, so lookalike pairs such as oval vs oblong get
            settled with numbers instead of impressions. When your manual ratios and the detector&apos;s
            top shape agree, you can trust the result enough to act on it. When they disagree, re-check
            the measurement that separates the two candidate shapes — usually face length or the widest
            band — and re-shoot the photo under better conditions. The same photo check is available on the{' '}
            <Link href="/face-shape-detector-online" className="text-studio-link underline hover:text-studio-link">what is my face shape</Link>{' '}
            detector page, so you can confirm the call from its own URL.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">
            After measuring: where to go for haircuts and glasses
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted sm:text-base">
            A shape only matters once it changes what you ask your barber for and what you try on.
            Read the{' '}
            <Link href="/mens-hairstyles-by-face-shape" className="text-studio-link underline hover:text-studio-link">men&apos;s haircuts by face shape</Link>{' '}
            guide for cut direction, the{' '}
            <Link href="/beard-styles-by-face-shape" className="text-studio-link underline hover:text-studio-link">beard styles by face shape</Link>{' '}
            guide for jaw and chin support, and the{' '}
            <Link href="/blog#glasses" className="text-studio-link underline hover:text-studio-link">glasses guide</Link>{' '}
            for frame choices. Torn between two shapes? The complete{' '}
            <Link href="/face-shape-guide" className="text-studio-link underline hover:text-studio-link">face shape guide</Link>{' '}
            compares all six side by side with identification checks and styling direction for each.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-studio-ink sm:text-3xl">FAQ</h2>
          <div className="mt-6 space-y-3">
            {homeFaqs.map((faq) => (
              <details key={faq.question} className="rounded-xl border border-studio-rule bg-studio-wash px-5 py-4">
                <summary className="cursor-pointer text-base font-semibold text-studio-ink marker:text-studio-link hover:text-studio-link sm:text-lg">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-studio-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm text-studio-muted">
            Ready for the measured answer to what face shape do I have? Scroll back to the detector at
            the top of the page — it runs entirely in your browser and your photo never leaves your device.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function Page() {
  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.yourface.online/#website",
    url: "https://www.yourface.online/",
    name: "YourFace Online",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.yourface.online/blog?query={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  const webPageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.yourface.online/#webpage",
    url: "https://www.yourface.online/",
    name: "Face Shape Detector for Men | Free AI Haircut & Beard Guide",
    description:
      "Use our free male-first face shape detector online for more accurate face shape analysis from a clear photo, then choose better men's haircut, beard, and glasses direction in seconds.",
    isPartOf: {
      "@id": "https://www.yourface.online/#website",
    },
  }

  const appStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": "https://www.yourface.online/",
    name: "AI Face Shape Detector for Men - Free Online Haircut and Beard Analyzer",
    description:
      "Upload your photo to instantly detect your face shape using AI and get more accurate style direction for men's haircuts, beards, and glasses based on your proportions.",
    url: "https://www.yourface.online/",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  }

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How accurate is an AI face shape detector for men's haircut decisions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is most useful when the photo is clear, front-facing, and well lit. The better the input, the easier it is to separate lookalike shapes such as oval vs oblong before choosing a haircut or beard style.",
        },
      },
      {
        "@type": "Question",
        name: "What haircut suits an oval face male best?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Usually a textured crop, side part, Ivy League, or low quiff. Oval faces handle variety well, but very high top volume and super-tight sides can still push the face out of balance.",
        },
      },
      {
        "@type": "Question",
        name: "Does the tool store my uploaded photo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Detection runs entirely in your browser with MediaPipe Face Landmarker. Your photo never leaves your device: it is not uploaded, stored, or sent to any server, and it disappears from memory when you close or refresh the page.",
        },
      },
    ],
  }

  return (
    <>
      <main className="studio">
        <SiteHeader />
        <Hero />
        <FaceShapesExplained />
        <HomeSelfTest />
        <FindMyFaceShapeContent />
        <section className="resources">
          <h2>Style guides</h2>
          <div className="photo-links">
            <Link href="/what-is-my-face-shape"><GuidePhoto kind="portrait" />Measure your face ↗</Link>
            <Link href="/mens-hairstyles-by-face-shape"><GuidePhoto kind="grooming" />Haircuts ↗</Link>
            <Link href="/blog#glasses"><GuidePhoto kind="frames" />Glasses ↗</Link>
          </div>
          <div>
            <Link href="/face-shape-guide">Compare face shapes ↗</Link>
            <Link href="/face-shape-detector-for-men">Men’s style guide ↗</Link>
            <Link href="/beard-styles-by-face-shape">Beard styles ↗</Link>
          </div>
        </section>
        <section id="faq">
          <h2>Common questions</h2>
          {faqStructuredData.mainEntity.map(item => <details key={item.name}>
            <summary>{item.name}</summary><p>{item.acceptedAnswer.text}</p>
          </details>)}
        </section>
        <AppverseFooter hasDetector />
      </main>

      <script
        id="website-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData),
        }}
      />

      <script
        id="webpage-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageStructuredData),
        }}
      />

      <script
        id="app-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appStructuredData),
        }}
      />

      <script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
    </>
  )
}
