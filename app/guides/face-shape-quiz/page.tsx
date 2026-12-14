import { DetectButton } from "@/components/detect-button"
import Link from "next/link"
import Script from "next/script"
import type { Metadata } from "next"

import { AppverseFooter } from "@/components/appverse-footer"
import { FaceDetectorCTA } from "@/components/face-detector-cta"
import { SiteHeader } from "@/components/site-header"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export const dynamic = "force-static"

const PAGE_URL = "https://www.yourface.online/guides/face-shape-quiz/"

export const metadata: Metadata = {
  title: "Face Shape Quiz — Free Face Shape Test for Men and Women",
  description:
    "Take this free face shape quiz and face shape test for men and women. Run the face shape test online in your browser, or follow a measurement guide comparing seven face shapes.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "Face Shape Quiz — Free Face Shape Test for Men and Women",
    description:
      "A free face shape quiz and face shape test online with instant browser-local detection and a practical four-step self-test for oval, round, square, oblong, heart, diamond, and triangle faces.",
  },
}

const faqs = [
  {
    question: "Can my face shape change?",
    answer:
      "Your underlying bone structure stays broadly the same, but weight, aging, hair, and facial hair can change how your face shape looks. Measure your hair-back, clean-shaven baseline for the most consistent result.",
  },
  {
    question: "Is the face shape quiz free?",
    answer:
      "Yes. This guide and the face shape detection tools linked here are free to use, with no account required and no paywall on this page.",
  },
  {
    question: "Do I need to upload a photo to take this face shape test?",
    answer:
      "No. You can complete the four-step manual face shape test without uploading anything. If you prefer an instant result, use the detector with a clear, front-facing photo.",
  },
  {
    question: "Will my photo be uploaded to the server?",
    answer:
      "No. The detector analyzes your photo locally in your browser using MediaPipe. The image is not uploaded or stored, and it is cleared from page memory when you refresh, close the page, or reset the tool.",
  },
]

const shapeRows = [
  ["Oval", "Slightly wider than jaw", "Soft, gently curved", "Near-widest or widest"],
  ["Round", "Similar to cheeks and jaw", "Soft, rounded, few angles", "Full cheeks; often visually widest"],
  ["Square", "Similar to cheekbones and jaw", "Strong, angular, broad", "Broad and level"],
  ["Oblong", "Similar to cheekbones and jaw", "Soft to moderately defined", "Even from forehead through jaw"],
  ["Heart", "Clearly widest feature", "Narrow, tapering", "High and prominent"],
  ["Diamond", "Narrower than cheekbones", "Narrow, tapering", "Clearly the widest point"],
]

const sevenShapeRows = [
  ["Oval", "Length slightly greater than width", "Cheekbones, mildly", "Soft, gently curved jaw"],
  ["Round", "Length roughly equal to width", "Full cheeks", "Soft, rounded jaw and chin"],
  ["Square", "Length roughly equal to width", "All three widths even", "Strong corners, broad level jaw"],
  ["Oblong", "Length clearly greater than width", "Even and narrow", "Soft jaw, long straight sides"],
  ["Heart", "Length greater than width", "Forehead", "Narrow jaw tapering to a pointed chin"],
  ["Diamond", "Length greater than width", "Cheekbones, clearly", "Narrow forehead and jaw taper"],
  ["Triangle", "Length equal or slightly greater", "Jaw", "Jaw wider than forehead, square chin"],
]

const relatedLinks = [
  [
    "What Is My Face Shape?",
    "Use a visual self-check to narrow down your shape — mirror observation, photo tracing, and a four-feature comparison.",
    "/what-is-my-face-shape",
  ],
  [
    "Complete Face Shape Guide",
    "See all six shapes with hairstyle, beard, and glasses guidance.",
    "/face-shape-guide",
  ],
  [
    "Face Shape Detector for Men",
    "Continue to male-first haircut, beard, and glasses recommendations.",
    "/face-shape-detector-for-men",
  ],
  [
    "How to Measure Your Face Shape",
    "Read the detailed measuring walkthrough and comparison patterns.",
    "/blog/how-to-measure-your-face-shape",
  ],
  [
    "How to Tell Your Face Shape From a Selfie",
    "Learn how angle, lighting, and hairstyle affect a selfie result.",
    "/blog/how-to-tell-your-face-shape-from-a-selfie",
  ],
]

export default function FaceShapeQuizPage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  return (
    <>
      <main className="min-h-[100dvh] text-studio-ink">
        <SiteHeader />

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">
              Free face shape quiz
            </p>
            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-studio-ink sm:text-5xl">
              Face Shape Quiz — Free Face Shape Test for Men and Women
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg text-studio-muted">
              This page is a free face shape quiz and face shape test: the detector is available at the
              bottom, no registration is needed, and the guide below explains how to identify your shape
              without a tool.
            </p>
            <DetectButton className="mt-6 studio-action">Start with a photo</DetectButton>
            <p className="mt-5 text-xs text-studio-muted">
              Free to use · no account · browser-local photo analysis
            </p>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">
                Manual method
              </p>
              <h2 className="mt-3 text-3xl font-bold text-studio-ink sm:text-4xl">
                How to Do the Face Shape Test Without a Tool
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-studio-muted">
                Use a soft measuring tape, a mirror, or the same measurements on a clear photo. Keep
                every measurement in the same units and repeat borderline measurements twice.
              </p>
            </div>
            <ol className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                {
                  title: "1. Prepare a straight-on photo",
                  body: "Pull hair away from your forehead and jaw, remove glasses, face the camera at eye level, use a neutral expression, and avoid filters, a tilted head, or a wide-angle close-up. The same photo should be used for every measurement.",
                },
                {
                  title: "2. Measure face length",
                  body: "Measure vertically from the center of your visible hairline to the bottom of your chin. Record this as L in centimeters or millimeters.",
                },
                {
                  title: "3. Measure face width",
                  body: "Measure horizontally across the widest visible band of your face. Usually this is across the cheekbones; note whether the forehead, cheekbones, or jaw is wider. Record the maximum width as W.",
                },
                {
                  title: "4. Calculate the length-to-width ratio",
                  body: "Divide L by W. A ratio below 1.35 suggests a round or square face; 1.35–1.55 suggests oval; above 1.55 suggests oblong. Use the three-feature table to distinguish round from square and oval from oblong.",
                },
              ].map((step) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-studio-rule bg-studio-wash p-6 text-sm leading-7 text-studio-muted"
                >
                  <h3 className="text-xl font-semibold text-studio-ink">{step.title}</h3>
                  <p className="mt-3">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-2xl border border-studio-rule bg-studio-mint p-6">
              <h3 className="text-xl font-bold text-studio-ink">Ratio thresholds</h3>
              <ul className="mt-4 grid gap-3 text-sm text-studio-muted md:grid-cols-3">
                <li><strong className="text-studio-link">L ÷ W &lt; 1.35:</strong> round or square shortlist.</li>
                <li><strong className="text-studio-link">L ÷ W = 1.35–1.55:</strong> oval shortlist.</li>
                <li><strong className="text-studio-link">L ÷ W &gt; 1.55:</strong> oblong shortlist.</li>
              </ul>
              <p className="mt-4 text-xs text-studio-muted">
                These are practical screening thresholds, not medical measurements. Hair, camera
                angle, and facial hair can move a result; use the feature comparison as a tie-breaker.
              </p>
            </div>
          </div>
        </section>

        <section id="quick-face-shape-test" className="relative isolate overflow-hidden bg-studio-mint py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">
                Quick face shape test online
              </p>
              <h2 className="mt-3 text-3xl font-bold text-studio-ink sm:text-4xl">
                快速脸型测试（内嵌工具）
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-studio-muted">
                This page embeds the site&apos;s own face shape test: upload a clear, front-facing photo and
                the browser-local detector returns an instant judgment, showing the criteria behind the
                result — face length and the forehead, cheekbone, and jaw widths — before you compare shapes.
              </p>
            </div>
            <div className="mt-8 flex flex-col items-center gap-4">
              <DetectButton className="studio-action">Upload a photo for the face shape test</DetectButton>
              <Link
                href="/face-shape-detector-online"
                className="text-sm font-medium text-studio-link underline hover:text-studio-link"
              >
                Or open the full face shape test online →
              </Link>
              <p className="text-xs text-studio-muted">
                Free to use · no account · analysis runs in your browser and the photo is never uploaded
              </p>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-link">
                How the test measures
              </p>
              <h2 className="mt-3 text-3xl font-bold text-studio-ink sm:text-4xl">
                测试怎么算：脸长与额头、颧骨、下颌三宽
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-studio-muted">
                Every face shape test — manual or photo-based — reduces to the same four numbers: one face
                length and three widths. Measure each on a straight-on photo with hair pulled back, then
                compare the length-to-width ratio and which band is widest.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                {
                  title: "脸长（Face length, L）",
                  body: "Measure vertically from the center of your visible hairline to the bottom of the chin. L versus width decides the first split of the face shape test: roughly equal means round or square, clearly longer means oval, oblong, heart, diamond, or triangle.",
                },
                {
                  title: "额头宽（Forehead width）",
                  body: "Measure horizontally across the widest band above your eyebrows. A clearly widest forehead leans heart; a forehead even with the other bands supports square, round, or oblong.",
                },
                {
                  title: "颧骨宽（Cheekbone width）",
                  body: "Measure across the most prominent points of the cheekbones. Cheekbones clearly widest with a narrower forehead and jaw lean diamond; only marginally widest with full sides lean round or oval.",
                },
                {
                  title: "下颌宽（Jaw width）",
                  body: "Measure across the jaw corners below both ears. A jaw as wide as the forehead reads square or triangle; a narrow jaw tapering into the chin reads heart or diamond.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-studio-rule bg-studio-wash p-6 text-sm leading-7 text-studio-muted"
                >
                  <h3 className="text-xl font-semibold text-studio-ink">{item.title}</h3>
                  <p className="mt-3">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">
                七种脸型一分钟对照表
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-studio-muted">
                Scan all seven face shapes in under a minute: check your length-to-width ratio first,
                then the widest band, then the jawline and chin.
              </p>
            </div>
            <div className="mt-10">
              <Table className="border-studio-rule text-studio-ink">
                <TableHeader>
                  <TableRow className="border-studio-rule hover:bg-studio-wash">
                    <TableHead className="text-studio-link">Face shape</TableHead>
                    <TableHead className="text-studio-link">Length vs. width</TableHead>
                    <TableHead className="text-studio-link">Widest band</TableHead>
                    <TableHead className="text-studio-link">Jawline and chin</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sevenShapeRows.map((row) => (
                    <TableRow key={row[0]} className="border-studio-rule hover:bg-studio-wash">
                      <TableCell className="whitespace-nowrap font-semibold text-studio-link">{row[0]}</TableCell>
                      <TableCell className="whitespace-normal text-studio-muted">{row[1]}</TableCell>
                      <TableCell className="whitespace-normal text-studio-muted">{row[2]}</TableCell>
                      <TableCell className="whitespace-normal text-studio-muted">{row[3]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <p className="mt-6 text-center text-sm text-studio-muted">
              Between two rows? The face shape quiz mistakes below explain why borderline results happen,
              and the detector above shows the exact criteria it used.
            </p>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">测不准的三个常见原因</h2>
            <p className="mt-4 max-w-2xl text-studio-muted">
              When a face shape test keeps giving different answers on different days, one of these three
              causes is usually responsible.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                [
                  "Camera angle and lens distortion",
                  "Photos taken above or below eye level, or close wide-angle selfies, stretch the forehead or jaw and shift the length-to-width ratio. Shoot at eye level from arm's length.",
                ],
                [
                  "Hair, glasses, and beard coverage",
                  "Bangs hide the hairline, frames widen the cheekband, and beards reshape the jawline. Measure the clean-shaven, hair-back baseline the test assumes.",
                ],
                [
                  "Values sitting on a threshold",
                  "Ratios near 1.35 or 1.55 and near-even widths sit between two shapes. Repeat each measurement twice and settle ties with the widest band or the detector's criteria panel.",
                ],
              ].map(([title, body], index) => (
                <div key={title} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                  <p className="text-sm font-bold text-studio-link">Reason {index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold text-studio-ink">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-studio-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-5xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">
                测出脸型后的下一步：发型怎么选
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-studio-muted">
                A face shape quiz result is only useful once it changes what you ask for at the barbershop.
                Use the shape you just measured to pick haircuts that keep your proportions balanced.
              </p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                [
                  "Men's Hairstyles by Face Shape",
                  "Haircut recommendations for oval, round, square, oblong, heart, diamond, and triangle faces, with styles to avoid.",
                  "/mens-hairstyles-by-face-shape",
                ],
                [
                  "Beard Styles by Face Shape",
                  "Match beard length and jaw coverage to your measured face shape.",
                  "/beard-styles-by-face-shape",
                ],
                [
                  "Complete Face Shape Guide",
                  "See every shape in detail with hairstyle, beard, and glasses guidance.",
                  "/face-shape-guide",
                ],
              ].map(([title, description, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-2xl border border-studio-rule bg-studio-wash p-6 transition hover:border-studio-rule hover:bg-studio-mint"
                >
                  <h3 className="text-xl font-semibold text-studio-ink">{title}</h3>
                  <p className="mt-2 text-sm text-studio-muted">{description}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-studio-link">Read more →</span>
                </Link>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-studio-muted">
              Not confident in your result yet? Re-run the face shape test online above, or cross-check
              the manual measurements with the{" "}
              <Link href="/face-shape-detector-online" className="text-studio-link underline hover:text-studio-link">
                online face shape detector
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20">
          <div className="grid gap-6 md:grid-cols-2">
            <FaceDetectorCTA title="Confirm your result" description="Compare your estimate with a photo taken in even light." ctaText="Choose a photo" href="/face-shape-detector-online" />
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">
                Six Face Shapes: Three Features to Compare
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-studio-muted">
                Use the ratio first, then compare forehead width, jawline angle, and cheekbone position
                to find the best match.
              </p>
            </div>
            <div className="mt-10">
              <Table className="border-studio-rule text-studio-ink">
                <TableHeader>
                  <TableRow className="border-studio-rule hover:bg-studio-wash">
                    <TableHead className="text-studio-link">Face shape</TableHead>
                    <TableHead className="text-studio-link">Forehead width</TableHead>
                    <TableHead className="text-studio-link">Jawline angle</TableHead>
                    <TableHead className="text-studio-link">Cheekbone position</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shapeRows.map((row) => (
                    <TableRow key={row[0]} className="border-studio-rule hover:bg-studio-wash">
                      <TableCell className="whitespace-nowrap font-semibold text-studio-link">{row[0]}</TableCell>
                      <TableCell className="whitespace-normal text-studio-muted">{row[1]}</TableCell>
                      <TableCell className="whitespace-normal text-studio-muted">{row[2]}</TableCell>
                      <TableCell className="whitespace-normal text-studio-muted">{row[3]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-8 rounded-2xl border border-studio-rule bg-studio-wash p-6 text-sm leading-7 text-studio-muted">
              <strong className="text-studio-ink">Tie-breaker:</strong> L ÷ W below 1.35 plus an angular jaw
              suggests square; below 1.35 plus a soft jaw suggests round. A ratio of 1.35–1.55 with
              balanced widths suggests oval, while a ratio above 1.55 with even widths suggests oblong.
              For heart, the forehead is widest and the jaw tapers; for diamond, the cheekbones are
              widest while both forehead and jaw are narrower. If your ratio and outline suggest
              different categories, use the{" "}
              <Link href="/what-is-my-face-shape" className="text-studio-link underline hover:text-studio-link">
                guided self-test and lookalike-shape comparisons
              </Link>{" "}
              to check the distinguishing features rather than relying on a ratio alone.
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Three Common Face Shape Quiz Mistakes</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                [
                  "Using only one flattering photo",
                  "A single angle or expression changes visible proportions. Take one straight-on photo and use it for all measurements.",
                ],
                [
                  "Ignoring hair and beard coverage",
                  "Bangs, volume, glasses, and facial hair hide the hairline or jawline. Pull hair back and use the clean-shaven jaw as your baseline.",
                ],
                [
                  "Judging the photo instead of bone structure",
                  "Your current outline includes styling and soft tissue. Identify the underlying forehead, jaw angles, cheekbones, and facial length.",
                ],
              ].map(([title, body], index) => (
                <div key={title} className="rounded-2xl border border-studio-rule bg-studio-wash p-6">
                  <p className="text-sm font-bold text-studio-link">Mistake {index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold text-studio-ink">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-studio-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Frequently Asked Questions</h2>
              <p className="mt-4 text-studio-muted">About this free face shape quiz and test</p>
            </div>
            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-2xl border border-studio-rule bg-studio-wash px-6 py-4"
                >
                  <summary className="cursor-pointer text-lg font-semibold text-studio-ink marker:text-studio-link hover:text-studio-link">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-studio-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-studio-wash py-20">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Related Face Shape Guides</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {relatedLinks.map(([title, description, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-2xl border border-studio-rule bg-studio-wash p-6 transition hover:border-studio-rule hover:bg-studio-mint"
                >
                  <h3 className="text-xl font-semibold text-studio-ink">{title}</h3>
                  <p className="mt-2 text-sm text-studio-muted">{description}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-studio-link">Read more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <AppverseFooter />
      </main>

      <script
        id="face-shape-quiz-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
    </>
  )
}
