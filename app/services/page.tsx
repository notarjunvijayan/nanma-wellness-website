import { ServicesSection } from "@/components/services-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Services | Nanma Ayurvedic Wellness",
  description:
    "Explore our authentic Ayurvedic treatments and therapies including Panchakarma, Abhyanga, Shirodhara, and more.",
}

export default function ServicesPage() {
  return <ServicesSection />
}
