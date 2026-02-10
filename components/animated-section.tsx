"use client"

import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface AnimatedSectionProps {
  children: React.ReactNode
  delay?: number
  direction?: "up" | "left" | "right" | "none"
  className?: string
  once?: boolean
}

const directionClass: Record<string, string> = {
  up: "animate-reveal",
  left: "animate-reveal-left",
  right: "animate-reveal-right",
  none: "animate-reveal",
}

export function AnimatedSection({
  children,
  delay = 0,
  direction = "up",
  className,
  once = true,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.unobserve(el)
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin: "-80px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once])

  return (
    <div
      ref={ref}
      className={cn(directionClass[direction], inView && "in-view", className)}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}
