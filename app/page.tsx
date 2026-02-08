"use client"

import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero-section"
import { PropertiesSection } from "@/components/sections/properties-section"
import { GuaranteeSection } from "@/components/sections/guarantee-section"
import { StatisticsSection } from "@/components/sections/statistics-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { FaqSection } from "@/components/sections/faq-section"
import { FinalCtaSection } from "@/components/sections/final-cta-section"
import { BackToTop } from "@/components/back-to-top"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PropertiesSection />
        <GuaranteeSection />
        <StatisticsSection />
        <TestimonialsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
