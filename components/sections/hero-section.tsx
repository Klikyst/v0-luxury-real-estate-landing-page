"use client"

import Image from "next/image"
import { ChevronDown } from "lucide-react"
import { motion } from "framer-motion"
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
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-7xl text-balance"
        >
          Your Estate Sold in 30 Days. Guaranteed.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/90 sm:mt-6 sm:text-lg md:text-xl text-pretty"
        >
          {"Auckland's most trusted closer. If I don't sell your property for the agreed premium, you pay $0 commission."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-8 sm:mt-10"
        >
          <CtaButton className="px-4 py-3 text-xs sm:px-8 sm:py-6 sm:text-base md:text-lg">
            Claim Your Guaranteed Valuation
          </CtaButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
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
      </motion.div>
    </section>
  )
}
