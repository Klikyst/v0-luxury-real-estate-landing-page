"use client"

import Link from "next/link"
import { ArrowLeft, Phone, Mail, MapPin, Clock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/animated-section"

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "+64 9 123 4567",
    href: "tel:+6491234567",
  },
  {
    icon: Mail,
    label: "Email",
    value: "elena@elanavance.co.nz",
    href: "mailto:elena@elanavance.co.nz",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "12 Remuera Road, Remuera, Auckland 1050",
    href: "#",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon - Sat, 8:00 AM - 6:00 PM",
    href: undefined,
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header bar */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-sans text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-16 lg:px-8 md:py-24">
        <AnimatedSection>
          <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
            Contact Elena Vance
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-lg leading-relaxed text-muted-foreground text-pretty">
            {"Whether you're ready to sell or simply exploring your options, I'd love to hear from you. Let's start a conversation about your property."}
          </p>
        </AnimatedSection>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact details */}
          <AnimatedSection delay={0.15}>
            <div className="flex flex-col gap-8">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Get in Touch
              </h2>

              <div className="flex flex-col gap-6">
                {contactDetails.map((detail) => (
                  <div key={detail.label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <detail.icon
                        className="h-5 w-5 text-accent"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-sans text-sm font-medium text-muted-foreground">
                        {detail.label}
                      </span>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="font-sans text-base text-foreground transition-colors hover:text-accent"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <span className="font-sans text-base text-foreground">
                          {detail.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-4 flex h-48 items-center justify-center rounded-lg border border-border bg-muted">
                <span className="font-sans text-sm text-muted-foreground">
                  Map -- Auckland, New Zealand
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact form */}
          <AnimatedSection delay={0.3}>
            <div className="rounded-xl border border-border bg-background p-6 shadow-sm md:p-8">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Send a Message
              </h2>
              <p className="mt-2 font-sans text-sm text-muted-foreground">
                Fill out the form below and Elena will respond within 24 hours.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-first">First Name</Label>
                    <Input id="contact-first" type="text" placeholder="Sarah" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-last">Last Name</Label>
                    <Input
                      id="contact-last"
                      type="text"
                      placeholder="Mitchell"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="sarah@example.com"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-phone">Phone</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="+64 21 123 4567"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell me about your property or what you're looking for..."
                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 font-sans text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  className="mt-2 w-full bg-accent text-accent-foreground font-sans font-semibold tracking-wide uppercase hover:bg-gold-hover transition-colors"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <p className="font-sans text-sm text-muted-foreground">
            {"Elena Vance Real Estate. All rights reserved."}
          </p>
        </div>
      </footer>
    </div>
  )
}
