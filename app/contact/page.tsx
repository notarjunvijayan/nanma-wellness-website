import { ContactSection } from "@/components/contact-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | Nanma Ayurvedic Wellness",
  description:
    "Get in touch with Nanma Ayurvedic Wellness to plan your healing retreat in Kozhinjampara, Palakkad, Kerala.",
}

export default function ContactPage() {
  return <ContactSection />
}
