"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { CtaButton } from "@/components/cta-button"
import { cn } from "@/lib/utils"
import Link from "next/link"

const navLinks = [
  { label: "Properties", href: "#properties" },
  { label: "Guarantee", href: "#guarantee" },
  { label: "Results", href: "#results" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "/contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "glass-navbar shadow-sm" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className={cn(
            "font-serif text-xl font-bold transition-colors",
            scrolled ? "text-primary" : "text-primary-foreground"
          )}
        >
          Elena Vance
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "font-sans text-sm font-medium transition-colors hover:text-accent",
                scrolled ? "text-foreground" : "text-primary-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <CtaButton size="default">Sell My House</CtaButton>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-md transition-colors lg:hidden",
            scrolled
              ? "text-foreground hover:bg-secondary"
              : "text-primary-foreground hover:bg-white/10"
          )}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 lg:hidden",
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="glass-navbar border-t border-border px-4 pb-6 pt-2">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-sans text-base font-medium text-foreground transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
            <CtaButton size="default" className="mt-2 w-full">
              Sell My House
            </CtaButton>
          </div>
        </div>
      </div>
    </header>
  )
}
