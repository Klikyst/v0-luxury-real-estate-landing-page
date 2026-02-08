'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'

const footerLinks = [
  {
    title: 'Navigation',
    links: [
      { label: 'Properties', href: '/#properties' },
      { label: 'Guarantee', href: '/#guarantee' },
      { label: 'Results', href: '/#results' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Contact',
    links: [
      {
        label: 'Phone',
        href: 'tel:+6491234567',
        icon: Phone,
      },
      {
        label: 'Email',
        href: 'mailto:elena@elanavance.co.nz',
        icon: Mail,
      },
      {
        label: 'Office',
        href: '#',
        icon: MapPin,
      },
    ],
  },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Disclaimer', href: '#' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-forest text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-12 md:py-16">
        <AnimatedSection>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="font-serif text-xl font-bold transition-colors hover:text-accent"
              >
                Elena Vance
              </Link>
              <p className="font-sans text-sm leading-relaxed text-primary-foreground/80">
                Premier real estate agent specializing in luxury Auckland properties with guaranteed results.
              </p>
            </div>

            {/* Navigation columns */}
            {footerLinks.map((section) => (
              <div key={section.title} className="flex flex-col gap-4">
                <h3 className="font-serif text-sm font-semibold uppercase tracking-wide">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link) => {
                    const Icon = link.icon
                    return (
                      <li key={link.label}>
                        {Icon ? (
                          <a
                            href={link.href}
                            className="inline-flex items-center gap-2 font-sans text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                          >
                            <Icon className="h-4 w-4" />
                            <span>{link.label}</span>
                          </a>
                        ) : (
                          <a
                            href={link.href}
                            className="font-sans text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Divider */}
        <div className="my-8 border-t border-primary-foreground/10" />

        {/* Bottom section */}
        <AnimatedSection delay={0.2}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            {/* Copyright */}
            <p
              suppressHydrationWarning
              className="font-sans text-xs text-primary-foreground/70 sm:text-sm"
            >
              &copy; {currentYear} Elena Vance Real Estate. All rights reserved.
            </p>

            {/* Legal links */}
            <div className="flex flex-wrap gap-4 sm:gap-6">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-xs text-primary-foreground/70 transition-colors hover:text-accent sm:text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  )
}
