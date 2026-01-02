"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative h-screen supports-[height:100dvh]:h-[100dvh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Mobile Image (Portrait) */}
        <div className="block md:hidden w-full h-full relative">
          <Image
            src="/morning-yoga-meditation-session-in-serene-natural-.jpg"
            alt="Nanma Ayurvedic Wellness Resort - Serene Yoga"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>

        {/* Desktop Image (Landscape) */}
        <div className="hidden md:block w-full h-full relative">
          <Image
            src="/luxury-ayurvedic-wellness-resort-in-kerala-with-co.jpg"
            alt="Nanma Ayurvedic Wellness Resort"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
        
        <div className="absolute inset-0 bg-black/40 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-16">
        <div
          className={`mb-8 md:mb-10 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Image
            src="/images/final-20logo-20png.png"
            alt="Nanma Ayurvedic Wellness"
            width={200}
            height={100}
            className="h-28 md:h-40 w-auto mx-auto"
            priority
          />
        </div>

        <h1
          className={`text-2xl md:text-3xl lg:text-4xl text-white font-light leading-relaxed mb-4 md:mb-6 transition-all duration-1000 delay-100 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Ancient Wisdom for
          <span className="italic font-normal"> Modern Wellness</span>
        </h1>

        <p
          className={`text-base md:text-lg text-white/70 font-light max-w-md mx-auto mb-8 md:mb-10 leading-relaxed transition-all duration-1000 delay-200 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Discover the transformative power of traditional Ayurveda at our serene retreat
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 transition-all duration-1000 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Link
            href="/services"
            className="px-6 md:px-8 py-3 bg-white text-foreground text-xs tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-all duration-300"
          >
            Explore Treatments
          </Link>
          <Link
            href="/about"
            className="px-6 md:px-8 py-3 border border-white/50 text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-white/10 transition-all duration-300"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  )
}
