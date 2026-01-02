"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "Panchakarma",
    description:
      "The ultimate detoxification therapy that cleanses and rejuvenates your entire system through five classical treatments.",
    image: "/ayurvedic-panchakarma-detox-treatment-traditional-.jpg",
    duration: "14-21 days",
  },
  {
    title: "Abhyanga",
    description:
      "Traditional full-body massage using warm medicated oils tailored to your body type, promoting deep relaxation.",
    image: "/relaxing-ayurvedic-oil-massage-abhyanga-treatment-.jpg",
    duration: "60-90 mins",
  },
  {
    title: "Shirodhara",
    description:
      "A deeply calming treatment where warm herbal oil flows steadily onto the forehead, relieving stress and anxiety.",
    image: "/shirodhara-ayurvedic-treatment-warm-oil-forehead-r.jpg",
    duration: "45-60 mins",
  },
  {
    title: "Yoga & Meditation",
    description:
      "Daily sessions guided by experienced instructors, complementing your Ayurvedic treatments for holistic wellness.",
    image: "/morning-yoga-meditation-session-serene-natural-ker.jpg",
    duration: "Daily sessions",
  },
  {
    title: "Rejuvenation Therapy",
    description:
      "Rasayana treatments designed to restore vitality, improve immunity, and slow the aging process naturally.",
    image: "/ayurvedic-herbal-rejuvenation-therapy-natural-ingr.jpg",
    duration: "7-14 days",
  },
  {
    title: "Stress Management",
    description:
      "Comprehensive programs combining treatments, diet, and lifestyle modifications for lasting mental peace.",
    image: "/peaceful-spa-relaxation-stress-relief-natural-envi.jpg",
    duration: "7-21 days",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="bg-background">
      {/* Hero */}
      <div className="relative h-[40vh] md:h-[60vh] overflow-hidden">
        <img src="/traditional-ayurvedic-spa-treatment-room-warm-ambi.jpg" alt="Ayurvedic Treatment" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-8 md:bottom-12 left-6 lg:left-12">
          <p className="text-white/80 text-xs tracking-[0.3em] uppercase mb-2 md:mb-3">Our Services</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight">
            Treatments & <span className="italic">Therapies</span>
          </h1>
        </div>
      </div>

      {/* Intro Text */}
      <div className="container mx-auto px-6 lg:px-12 py-16 md:py-28 text-center">
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
          Each treatment is thoughtfully designed by our expert physicians to address your unique constitution and
          health goals. Experience the healing power of Ayurveda through our comprehensive range of therapies.
        </p>
      </div>

      <div className="space-y-1">
        {services.map((service, index) => (
          <div
            key={service.title}
            className={`grid grid-cols-1 lg:grid-cols-2 ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
          >
            <div className={`relative aspect-[4/3] overflow-hidden ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
              <img
                src={service.image || "/placeholder.svg"}
                alt={service.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div
              className={`flex flex-col justify-center p-6 md:p-10 lg:p-16 bg-muted/30 ${index % 2 === 1 ? "lg:col-start-1" : ""}`}
            >
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs tracking-wider uppercase w-fit mb-4 md:mb-6">
                {service.duration}
              </span>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-light text-foreground mb-3 md:mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                {service.description}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-foreground text-xs tracking-[0.15em] uppercase font-medium hover:gap-3 transition-all duration-300"
              >
                Book This Treatment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img src="/peaceful-wellness-retreat-nature-kerala-sunset-gol.jpg" alt="Wellness Retreat" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center px-6">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-white mb-4 md:mb-6">
              Begin Your Healing Journey
            </h2>
            <Link
              href="/contact"
              className="inline-block px-6 md:px-8 py-3 bg-white text-foreground text-xs tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
