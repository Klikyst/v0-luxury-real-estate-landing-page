"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CtaModal } from "@/components/cta-modal"
import { cn } from "@/lib/utils"

interface CtaButtonProps {
  children: React.ReactNode
  className?: string
  size?: "default" | "sm" | "lg"
}

export function CtaButton({
  children,
  className,
  size = "lg",
}: CtaButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        size={size}
        className={cn(
          "bg-accent text-accent-foreground font-sans font-semibold tracking-wide uppercase hover:bg-gold-hover transition-colors max-w-full whitespace-normal text-center leading-snug",
          className
        )}
      >
        {children}
      </Button>
      <CtaModal open={open} onOpenChange={setOpen} />
    </>
  )
}
