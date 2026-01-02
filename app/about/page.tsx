import { AboutSection } from "@/components/about-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | Nanma Ayurvedic Wellness",
  description: "Learn about Nanma Ayurvedic Wellness - a sanctuary for healing in Kozhinjampara, Palakkad, Kerala.",
}

export default function AboutPage() {
  return <AboutSection />
}
