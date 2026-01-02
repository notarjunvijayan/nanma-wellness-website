"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Navbar is solid if:
  // 1. Menu is Open (needs to match white menu background)
  // 2. Not on Home page (standard behavior)
  // 3. Page is Scrolled (readability)
  const showSolidBg = isOpen || !isHome || isScrolled
  const isTransparent = !showSolidBg

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        showSolidBg
          ? "bg-white border-b border-border shadow-sm"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <nav className="container mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        <Link href="/" className="relative z-10">
          <Image
            src="/images/final-20logo-20png.png"
            alt="Nanma Ayurvedic Wellness"
            width={180}
            height={90}
            className="h-14 md:h-16 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={cn(
                  "text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300",
                  pathname === link.href
                    ? "text-primary"
                    : isTransparent
                      ? "text-white/90 hover:text-white"
                      : "text-foreground hover:text-primary",
                )}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Book Now Button */}
        <Link
          href="/contact"
          className="hidden md:inline-flex px-6 py-2.5 text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Book Now
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative z-50 p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu
              className={cn(
                "h-6 w-6 transition-colors duration-300",
                isTransparent ? "text-white" : "text-foreground",
              )}
            />
          )}
        </button>

        {/* Mobile Menu */}
        <div
          className={cn(
            "fixed inset-0 bg-white md:hidden transition-all duration-500 ease-in-out flex flex-col z-40",
            isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none",
          )}
        >
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
             <div className="flex items-center">
                 {/* Logo placeholder if needed in menu header, or just spacing for alignment */}
                 <Image
                  src="/images/final-20logo-20png.png"
                  alt="Nanma Ayurvedic Wellness"
                  width={160}
                  height={80}
                  className="h-14 w-auto"
                />
             </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-6">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-2xl tracking-[0.15em] uppercase font-light transition-all duration-300",
                  pathname === link.href ? "text-primary" : "text-foreground hover:text-primary",
                )}
                style={{
                  transitionDelay: isOpen ? `${index * 50}ms` : "0ms",
                  transform: isOpen ? "translateY(0)" : "translateY(20px)",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-6 px-8 py-3 bg-primary text-primary-foreground text-sm tracking-[0.15em] uppercase font-medium"
              style={{
                transitionDelay: isOpen ? "200ms" : "0ms",
                transform: isOpen ? "translateY(0)" : "translateY(20px)",
                opacity: isOpen ? 1 : 0,
              }}
            >
              Book Now
            </Link>
          </div>

          <div className="px-6 py-6 border-t border-border text-center">
            <p className="text-muted-foreground text-sm">info@nanmawellness.com</p>
            <p className="text-muted-foreground text-sm">+91 00000 00000</p>
          </div>
        </div>
      </nav>
    </header>
  )
}
