"use client"

import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  title?: string
  subtitle?: string
  ctaText?: string
  onCtaClick?: () => void
}

export default function HeroSection({
  title = "Premium Climbing Gear",
  subtitle = "Everything you need for your next adventure",
  ctaText = "Shop Now",
  onCtaClick = () => {},
}: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">{title}</h2>
        <p className="text-xl mb-8">{subtitle}</p>
        <Button size="lg" variant={"shimmer"} onClick={onCtaClick}>
          {ctaText}
        </Button>
      </div>
    </section>
  )
}
