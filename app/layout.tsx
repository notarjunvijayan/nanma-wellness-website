import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { ConditionalFooter } from "@/components/conditional-footer"
import "./globals.css"

const _cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "Nanma Ayurvedic Wellness | Authentic Ayurveda Resort in Kerala",
  description:
    "Experience authentic Ayurvedic healing at Nanma Ayurvedic Wellness Resort in Kozhinjampara, Palakkad. Traditional treatments, serene atmosphere, and holistic wellness programs.",
  keywords: "Ayurveda, wellness resort, Kerala, Palakkad, Ayurvedic treatment, holistic healing, spa, yoga",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${_inter.variable}`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <ConditionalFooter />
        <Analytics />
      </body>
    </html>
  )
}
