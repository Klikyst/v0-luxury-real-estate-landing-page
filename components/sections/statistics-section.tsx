"use client"

import { AnimatedSection } from "@/components/animated-section"

const stats = [
  { value: "18", label: "Days Avg. Sale Time" },
  { value: "104%", label: "List-to-Sale Price" },
  { value: "$185M+", label: "Total Sales" },
]

export function StatisticsSection() {
  return (
    <section className="bg-primary py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-center justify-around gap-10 md:flex-row md:gap-4">
          {stats.map((stat, index) => (
            <AnimatedSection key={stat.label} delay={index * 0.15}>
              <div className="flex flex-col items-center text-center">
                <span className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-2 font-sans text-sm uppercase tracking-wider text-primary-foreground/80 md:text-base">
                  {stat.label}
                </span>
              </div>
              {index < stats.length - 1 && (
                <div className="hidden h-16 w-px bg-primary-foreground/20 md:block" />
              )}
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
