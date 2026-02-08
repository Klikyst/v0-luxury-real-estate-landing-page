"use client"

import { ShieldCheck } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"

export function GuaranteeSection() {
  return (
    <section id="guarantee" className="py-20 md:py-28 bg-muted/50">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <AnimatedSection>
          <div className="rounded-xl border border-accent/30 bg-background p-8 text-center shadow-sm md:p-12">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
              <ShieldCheck className="h-8 w-8 text-accent" strokeWidth={1.5} />
            </div>

            <h2 className="font-serif text-3xl font-semibold text-foreground md:text-4xl text-balance">
              The Elena Vance Guarantee
            </h2>

            <p className="mx-auto mt-6 max-w-xl font-sans text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
              {"If your Suburban Estate doesn't sell within 30 days at our agreed premium price, you pay absolutely zero commission. No hidden fees, no fine print. Your home, your terms, your guarantee."}
            </p>

            <div className="mt-8 flex items-center justify-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="font-sans text-xs font-semibold uppercase tracking-widest text-accent">
                Legally Backed
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
