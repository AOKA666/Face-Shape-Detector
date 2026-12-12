"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { PHOTO_FAQS } from "./photo-faqs"

export function FAQFromPhoto() {
  const faqs = PHOTO_FAQS

  return (
    <section className="relative isolate overflow-hidden py-20 bg-studio-wash">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-studio-ink sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-studio-muted">
            Common questions about face shape detection from photos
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
