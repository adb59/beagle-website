"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navigation } from "./Navigation"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-100" 
          : "bg-black/40 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo-full.svg"
              alt="Beagle AI Solutions"
              width={150}
              height={40}
              className={`h-8 w-auto transition-all duration-300 ${scrolled ? "" : "brightness-0 invert"}`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Navigation scrolled={scrolled} />
            <Button
              asChild
              className="bg-brand-blue hover:bg-brand-blue/90 text-white font-medium px-6 rounded-full"
            >
              <Link href="#contact">Book a Call</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? "hover:bg-neutral-100" : "hover:bg-white/10"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className={`h-6 w-6 ${scrolled ? "text-neutral-900" : "text-white"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${scrolled ? "text-neutral-900" : "text-white"}`} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-neutral-100 bg-white rounded-b-2xl shadow-lg">
            <Navigation mobile />
            <div className="px-4 pt-4">
              <Button
                asChild
                className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full"
              >
                <Link href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  Book a Call
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
