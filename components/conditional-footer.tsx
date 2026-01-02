"use client"

import { usePathname } from "next/navigation"
import { Footer } from "./footer"

export function ConditionalFooter() {
  const pathname = usePathname()
  const isHome = pathname === "/"

  if (isHome) {
    return null
  }

  return <Footer />
}
