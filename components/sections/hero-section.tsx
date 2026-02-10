"use client"

import Image from "next/image"
import { ChevronDown } from "lucide-react"
import { CtaButton } from "@/components/cta-button"

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Luxury suburban estate neighborhood in Auckland, New Zealand"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-8">
        <h1
          className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-7xl text-balance"
          style={{ animation: "hero-fade-up 0.8s cubic-bezier(0.21,0.47,0.32,0.98) 0.2s both" }}
        >
          Your Estate Sold in 30 Days. Guaranteed.
        </h1>

        <p
          className="mx-auto mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/90 sm:mt-6 sm:text-lg md:text-xl text-pretty"
          style={{ animation: "hero-fade-up 0.8s cubic-bezier(0.21,0.47,0.32,0.98) 0.4s both" }}
        >
          {"Auckland's most trusted closer. If I don't sell your property for the agreed premium, you pay $0 commission."}
        </p>

        <div
          className="mt-8 sm:mt-10"
          style={{ animation: "hero-fade-scale 0.6s cubic-bezier(0.21,0.47,0.32,0.98) 0.6s both" }}
        >
          <CtaButton className="px-4 py-3 text-xs sm:px-8 sm:py-6 sm:text-base md:text-lg">
            Claim Your Guaranteed Valuation
          </CtaButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ animation: "hero-fade-in 0.6s ease 1.2s both" }}
      >
        <a
          href="#properties"
          aria-label="Scroll to properties"
          className="flex flex-col items-center gap-2 text-white/70 transition-colors hover:text-white"
        >
          <span className="font-sans text-xs uppercase tracking-widest">
            Explore
          </span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
