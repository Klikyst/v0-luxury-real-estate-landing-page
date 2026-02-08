"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AnimatedSection } from "@/components/animated-section"

const faqs = [
  {
    question: "How is the 30-day price determined?",
    answer:
      "We use a triple-verified appraisal based on recent local sales and current market heat. This ensures your price is both competitive and achievable within the guarantee window.",
  },
  {
    question: "What if I decide not to sell?",
    answer:
      "You are in control. The guarantee triggers once the property is live on the market. Before that point, you can withdraw at any time with no obligations.",
  },
  {
    question: "Does the $0 commission include marketing costs?",
    answer:
      "I cover the premium photography and digital staging; standard listing fees apply so we ensure maximum reach. You'll know every cost upfront before signing.",
  },
  {
    question: "Why only Suburban Estates?",
    answer:
      "To guarantee results, I only take on properties where I have a proven buyer network and 10+ years of local data. This focus is what allows me to back every listing with a legally-binding guarantee.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="bg-muted/50 py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <AnimatedSection>
          <h2 className="text-center font-serif text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl text-balance">
            Certainty, Clarified.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
            Everything you need to know about the 30-day guaranteed sale.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Accordion
            type="single"
            collapsible
            className="mt-12"
          >
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-sans text-base font-medium text-foreground hover:text-primary hover:no-underline md:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>
      </div>

      {/* FAQ Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </section>
  )
}
