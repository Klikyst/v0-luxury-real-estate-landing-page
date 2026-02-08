"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

interface PropertyCardProps {
  image: string
  title: string
  location: string
  description: string
  className?: string
}

export function PropertyCard({
  image,
  title,
  location,
  description,
  className,
}: PropertyCardProps) {
  return (
    <div
      className={cn(
        "glass group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={`${title} - ${location}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Gold ribbon */}
        <div className="absolute right-0 top-5 bg-accent px-4 py-1.5 shadow-md">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            Guaranteed Sale
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 p-5">
        <h3 className="font-serif text-xl font-semibold text-foreground md:text-2xl">
          {title}
        </h3>
        <p className="font-sans text-sm font-medium text-accent">
          {location}
        </p>
        <p className="font-sans text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  )
}
