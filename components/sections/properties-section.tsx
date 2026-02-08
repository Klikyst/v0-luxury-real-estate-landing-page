"use client"

import { AnimatedSection } from "@/components/animated-section"
import { PropertyCard } from "@/components/property-card"

const properties = [
  {
    image: "/images/property-1.jpg",
    title: "Meadowridge Estate",
    location: "Remuera, Auckland",
    description:
      "A stately five-bedroom residence with panoramic garden views, designer kitchen, and resort-style outdoor living. Set on a quarter-acre of manicured grounds.",
  },
  {
    image: "/images/property-2.jpg",
    title: "Kingswood Manor",
    location: "Epsom, Auckland",
    description:
      "Elegant two-storey home featuring native timber floors, a grand entrance foyer, and a self-contained guest suite surrounded by established native planting.",
  },
  {
    image: "/images/property-3.jpg",
    title: "Harbour Crest Villa",
    location: "Devonport, Auckland",
    description:
      "Contemporary waterfront villa with infinity pool, harbour bridge views, and seamless indoor-outdoor flow. Architecturally designed for luxury coastal living.",
  },
]

export function PropertiesSection() {
  return (
    <section id="properties" className="py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <AnimatedSection>
          <h2 className="text-center font-serif text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl text-balance">
            Exclusive Suburban Estates
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
            Each property benefits from the Elena Vance Guarantee -- a promise of
            premium results within 30 days.
          </p>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, index) => (
            <AnimatedSection key={property.title} delay={index * 0.15}>
              <PropertyCard {...property} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
