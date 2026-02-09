"use client"

// Custom modal implementation - does not use @radix-ui/react-dialog
import { useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface CtaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CtaModal({ open, onOpenChange }: CtaModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false)
    }
    document.addEventListener("keydown", handleEscape)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
    }
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={(e) => {
        if (e.target === overlayRef.current) onOpenChange(false)
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cta-modal-title"
    >
      <div className="relative w-full max-w-md rounded-lg border border-border bg-popover p-6 shadow-lg animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-col gap-1.5 text-center sm:text-left">
          <h2
            id="cta-modal-title"
            className="font-serif text-2xl font-semibold leading-none tracking-tight text-foreground"
          >
            Claim Your Guaranteed Valuation
          </h2>
          <p className="text-sm text-muted-foreground">
            Enter your details and Elena will personally reach out within 24
            hours.
          </p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4 pt-4"
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="cta-fullName">Full Name</Label>
            <Input
              id="cta-fullName"
              type="text"
              placeholder="e.g. Sarah Mitchell"
              suppressHydrationWarning
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="cta-email">Email Address</Label>
            <Input
              id="cta-email"
              type="email"
              placeholder="sarah@example.com"
              suppressHydrationWarning
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="cta-phone">Phone Number</Label>
            <Input
              id="cta-phone"
              type="tel"
              placeholder="+64 21 123 4567"
              suppressHydrationWarning
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="cta-address">Property Address</Label>
            <Input
              id="cta-address"
              type="text"
              placeholder="123 Estate Lane, Remuera"
              suppressHydrationWarning
            />
          </div>
          <Button
            type="submit"
            className="mt-2 w-full bg-accent text-accent-foreground font-sans font-semibold tracking-wide uppercase hover:bg-gold-hover transition-colors"
          >
            Request My Valuation
          </Button>
        </form>
      </div>
    </div>
  )
}
