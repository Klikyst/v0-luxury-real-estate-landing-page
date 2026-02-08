"use client"

import Image from "next/image"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface TestimonialCardProps {
  quote: string
  author: string
  location: string
  thumbnail: string
  className?: string
}

export function TestimonialCard({
  quote,
  author,
  location,
  thumbnail,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "glass flex flex-col gap-4 rounded-lg p-6 shadow-md transition-all duration-300 hover:shadow-lg",
        className
      )}
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-accent text-accent"
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="flex-1 font-sans text-base leading-relaxed text-foreground">
        {`"${quote}"`}
      </blockquote>

      {/* Author info */}
      <div className="flex items-center gap-3 pt-2">
        <div className="relative h-10 w-10 overflow-hidden rounded-full">
          <Image
            src={thumbnail || "/placeholder.svg"}
            alt={`Property sold for ${author}`}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-sans text-sm font-semibold text-foreground">
            {author}
          </span>
          <span className="font-sans text-xs text-muted-foreground">
            {location}
          </span>
        </div>
      </div>
    </div>
  )
}
