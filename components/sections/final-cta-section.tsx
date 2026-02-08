"use client"

import { AnimatedSection } from "@/components/animated-section"
import { CtaButton } from "@/components/cta-button"

export function FinalCtaSection() {
  return (
    <section id="cta" className="bg-primary py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
        <AnimatedSection>
          <h2 className="font-serif text-2xl font-semibold text-primary-foreground sm:text-3xl md:text-4xl lg:text-5xl text-balance">
            Ready to Sell with Certainty?
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-primary-foreground/80 sm:mt-6 sm:text-base md:text-lg text-pretty">
            Join 200+ Auckland homeowners who sold with the Elena Vance
            Guarantee. Your estate, your price, your timeline.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="mt-8 sm:mt-10">
            <CtaButton className="px-4 py-3 text-xs sm:px-8 sm:py-6 sm:text-base md:text-lg">
              Claim Your Guaranteed Valuation
            </CtaButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
