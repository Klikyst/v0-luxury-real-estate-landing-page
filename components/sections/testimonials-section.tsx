"use client"

import { AnimatedSection } from "@/components/animated-section"
import { TestimonialCard } from "@/components/testimonial-card"
import { CtaButton } from "@/components/cta-button"

const testimonials = [
  {
    quote:
      "Elena sold our home in just 12 days, above asking price. Incredible.",
    author: "Sarah & Tom",
    location: "Remuera",
    thumbnail: "/images/testimonial-1.jpg",
  },
  {
    quote:
      "Professional, strategic, and genuinely caring. The best agent in Auckland.",
    author: "Michael R.",
    location: "Epsom",
    thumbnail: "/images/testimonial-2.jpg",
  },
  {
    quote:
      "We were nervous about the guarantee, but Elena delivered on every promise.",
    author: "The Patels",
    location: "Devonport",
    thumbnail: "/images/testimonial-3.jpg",
  },
  {
    quote:
      "From staging to settlement, every detail was handled with precision.",
    author: "James W.",
    location: "Parnell",
    thumbnail: "/images/testimonial-4.jpg",
  },
  {
    quote:
      "Our home sold for 108% of the listed price. We couldn't be happier.",
    author: "Linda & Mark",
    location: "Mt Eden",
    thumbnail: "/images/testimonial-5.jpg",
  },
  {
    quote:
      "Elena's market knowledge is unmatched. She found buyers we didn't know existed.",
    author: "David C.",
    location: "Ponsonby",
    thumbnail: "/images/testimonial-6.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section id="results" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <AnimatedSection>
          <h2 className="text-center font-serif text-3xl font-semibold text-foreground md:text-4xl text-balance">
            What Our Clients Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
            Real results from real Auckland homeowners who trusted the Elena
            Vance Guarantee.
          </p>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.author} delay={index * 0.1}>
              <TestimonialCard {...testimonial} />
            </AnimatedSection>
          ))}
        </div>

        {/* REA link */}
        <AnimatedSection delay={0.3}>
          <p className="mt-10 text-center">
            <a
              href="#"
              className="font-sans text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              View more verified sales on REA
            </a>
          </p>
        </AnimatedSection>

        {/* CTA #2 */}
        <AnimatedSection delay={0.4}>
          <div className="mt-10 flex justify-center">
            <CtaButton>Guarantee My Sale Now</CtaButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
