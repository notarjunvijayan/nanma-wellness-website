"use client"

import { useEffect, useState } from "react"

const features = [
  {
    title: "Traditional Methods",
    description: "Authentic Ayurvedic practices passed down through generations of healers",
  },
  {
    title: "Expert Physicians",
    description: "Experienced Ayurvedic doctors personalize every treatment plan",
  },
  {
    title: "Natural Ingredients",
    description: "Pure herbal medicines prepared in our own pharmacy",
  },
  {
    title: "Serene Environment",
    description: "Peaceful surroundings designed to enhance your healing journey",
  },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="bg-background">
      {/* Hero */}
      <div className="relative h-[40vh] md:h-[60vh] overflow-hidden">
        <img src="/peaceful-kerala-backwaters-traditional-houseboat-s.jpg" alt="Kerala Backwaters" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-8 md:bottom-12 left-6 lg:left-12">
          <p className="text-white/80 text-xs tracking-[0.3em] uppercase mb-2 md:mb-3">About Us</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight">
            A Sanctuary for <span className="italic">Healing</span>
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 lg:px-12 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              Nanma Ayurvedic Wellness is a haven of traditional healing, where ancient wisdom meets modern comfort.
              Located in the picturesque village of Kozhinjampara, Palakkad, our resort offers an authentic Ayurvedic
              experience that rejuvenates body, mind, and soul.
            </p>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Our team of experienced Ayurvedic physicians and therapists are dedicated to providing personalized care,
              using time-tested treatments and the finest natural ingredients. Every aspect of your stay is designed to
              support your journey toward complete wellness.
            </p>
          </div>

          <div
            className={`relative aspect-[4/5] overflow-hidden transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <img src="/ayurvedic-treatment-room-warm-lighting-traditional.jpg" alt="Treatment Room" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
        <div className="aspect-square overflow-hidden">
          <img
            src="/ayurvedic-herbs-oils-wooden-table-traditional-medi.jpg"
            alt="Ayurvedic Herbs"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="aspect-square overflow-hidden">
          <img
            src="/peaceful-meditation-yoga-space-kerala-traditional-.jpg"
            alt="Meditation Space"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="aspect-square overflow-hidden">
          <img
            src="/lush-green-tropical-garden-coconut-palms-kerala-re.jpg"
            alt="Resort Gardens"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-6 lg:px-12 py-12 md:py-20">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="p-5 md:p-6 border-l border-border hover:border-primary/50 transition-colors duration-300"
            >
              <span className="text-primary/40 text-sm font-medium">0{index + 1}</span>
              <h3 className="text-base md:text-lg font-medium text-foreground mt-2 mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Image */}
      <div className="relative h-[30vh] md:h-[50vh] overflow-hidden">
        <img src="/serene-courtyard-kerala-traditional-home-plants-wa.jpg" alt="Resort Courtyard" className="w-full h-full object-cover" />
      </div>
    </section>
  )
}
