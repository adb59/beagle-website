"use client"

import Link from "next/link"

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#results", label: "Results" },
  { href: "/faq", label: "FAQ" },
]

interface NavigationProps {
  mobile?: boolean
  scrolled?: boolean
}

export function Navigation({ mobile, scrolled }: NavigationProps) {
  if (mobile) {
    return (
      <nav className="flex flex-col space-y-1 px-4">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-neutral-700 hover:text-[#4552FF] py-3 text-base font-medium transition-colors border-b border-neutral-100 last:border-0"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    )
  }

  return (
    <nav className="flex items-center space-x-8">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`text-sm font-medium transition-colors hover:text-[#4552FF] ${
            scrolled ? "text-neutral-700" : "text-white/90 hover:text-white"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
