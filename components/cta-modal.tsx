"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

interface CtaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CtaModal({ open, onOpenChange }: CtaModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-popover">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-foreground">
            Claim Your Guaranteed Valuation
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter your details and Elena will personally reach out within 24
            hours.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4 pt-2"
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
      </DialogContent>
    </Dialog>
  )
}
