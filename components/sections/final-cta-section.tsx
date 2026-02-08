"use client"

import { AnimatedSection } from "@/components/animated-section"
import { CtaButton } from "@/components/cta-button"

export function FinalCtaSection() {
  return (
    <section id="cta" className="bg-primary py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
        <AnimatedSection>
          <h2 className="font-serif text-3xl font-semibold text-primary-foreground md:text-4xl lg:text-5xl text-balance">
            Ready to Sell with Certainty?
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl font-sans text-base leading-relaxed text-primary-foreground/80 md:text-lg text-pretty">
            Join 200+ Auckland homeowners who sold with the Elena Vance
            Guarantee. Your estate, your price, your timeline.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="mt-10">
            <CtaButton className="px-8 py-6 text-base md:text-lg">
              Claim Your Guaranteed Valuation
            </CtaButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
