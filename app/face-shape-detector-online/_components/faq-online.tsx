"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FAQOnline() {
  const faqs = [
    {
      question: "Do I need to install anything?",
      answer:
        "No, our online face shape detector works entirely in your web browser. There's no need to download or install any software - simply visit the page and start using it immediately.",
    },
    {
      question: "Does it work on iPhone?",
      answer:
        "Yes, our online detector works on iPhone, Android, tablets, and desktop computers. As long as you have a modern web browser and internet connection, you can use it on any device.",
    },
    {
      question: "Is my photo stored?",
      answer:
        "No. Detection runs entirely in your browser with MediaPipe Face Landmarker. Your photo never leaves your device: it is not uploaded, not stored, and not sent to any server. It only exists in page memory and disappears when you close or refresh the page.",
    },
    {
      question: "How accurate is online detector?",
      answer:
        "Our AI-powered online detector uses advanced machine learning algorithms trained on thousands of facial images, achieving over 95% accuracy in identifying face shapes.",
    },
    {
      question: "Is it free to use?",
      answer:
        "Yes, our online face shape detector is completely free to use with no hidden fees, subscriptions, or premium features locked behind a paywall.",
    },
    {
      question: "Can I double-check the result with a tape measure?",
      answer:
        "Yes. Measure your face length, forehead, cheekbones, and jaw width, then compare the ratios to the detector's reading. Our what is my face shape guide walks through the four measurements step by step, and when both methods agree the result is very reliable.",
    },
    {
      question: "Why did I get a different shape than on another site or app?",
      answer:
        "Different tools weigh proportions differently, and some classify from a single ratio. Compare the measurement table here against your top two scores instead of only the label, and retake the photo following the shooting tips above if the two results disagree.",
    },
    {
      question: "How many photos should I test?",
      answer:
        "One good photo is usually enough, but trying two or three shots taken on different days is a free way to confirm the result. If the top shape stays the same across photos, you can trust it when choosing haircuts or glasses.",
    },
  ]
  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Common questions about using our online face shape detector
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-studio-rule rounded-2xl px-6 mb-4 bg-studio-wash"
              >
                <AccordionTrigger className="text-left text-xl sm:text-2xl text-studio-ink hover:text-studio-link hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xl sm:text-2xl text-studio-muted pt-4 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
