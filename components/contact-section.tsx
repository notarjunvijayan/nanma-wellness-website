"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    details: ["Kozhinjampara, Palakkad", "Kerala, India - 678555"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 94475 28081"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@nanmaayurwellness.com"],
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["6:00 AM - 9:00 PM"],
  },
]

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <section className="bg-background">
      {/* Hero Image */}
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img src="/aerial-view-palakkad-kerala-green-landscape-mounta.jpg" alt="Palakkad Landscape" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-8 md:bottom-12 left-6 lg:left-12">
          <p className="text-white/80 text-xs tracking-[0.3em] uppercase mb-2 md:mb-3">Contact Us</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight">
            Begin Your <span className="italic">Journey</span>
          </h1>
        </div>
      </div>

      {/* Contact Form and Info */}
      <div className="container mx-auto px-6 lg:px-12 py-12 md:py-20">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Contact Form */}
          <div className="h-full flex flex-col">
            <h3 className="text-xl md:text-2xl font-light text-foreground mb-6 md:mb-8">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6 flex flex-col flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                <div>
                  <label className="block text-xs tracking-wider uppercase text-muted-foreground mb-2">
                    First Name
                  </label>
                  <Input
                    type="text"
                    placeholder="John"
                    className="border-border bg-background rounded-none h-11 md:h-12 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-wider uppercase text-muted-foreground mb-2">Last Name</label>
                  <Input
                    type="text"
                    placeholder="Doe"
                    className="border-border bg-background rounded-none h-11 md:h-12 focus:border-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs tracking-wider uppercase text-muted-foreground mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  className="border-border bg-background rounded-none h-11 md:h-12 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs tracking-wider uppercase text-muted-foreground mb-2">Phone</label>
                <Input
                  type="tel"
                  placeholder="+91 00000 00000"
                  className="border-border bg-background rounded-none h-11 md:h-12 focus:border-primary"
                />
              </div>
              <div className="flex flex-col flex-1">
                <label className="block text-xs tracking-wider uppercase text-muted-foreground mb-2">Message</label>
                <Textarea
                  placeholder="Tell us about your wellness goals..."
                  className="border-border bg-background rounded-none focus:border-primary resize-none flex-1 h-full min-h-[120px]"
                />
              </div>
              <Button
                type="submit"
                className="w-full h-11 md:h-12 bg-primary text-primary-foreground rounded-none text-xs tracking-[0.15em] uppercase font-medium hover:bg-primary/90"
              >
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col h-full">
            <h3 className="text-xl md:text-2xl font-light text-foreground mb-6 md:mb-8">Contact Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-12">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-muted flex items-center justify-center">
                    <item.icon className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-medium mb-1">{item.title}</h4>
                    {item.details.map((detail) => (
                      <p key={detail} className="text-muted-foreground text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map */}
            <div className="relative w-full flex-1 overflow-hidden shadow-sm min-h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.5!2d76.7!3d10.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ1JzAwLjAiTiA3NsKwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nanma Ayurvedic Wellness Location"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
