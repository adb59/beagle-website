import Link from "next/link"
import { Mail, Calendar, Linkedin, Twitter } from "lucide-react"

const footerLinks = {
  solutions: [
    { href: "/#services", label: "AI Agents" },
    { href: "/#services", label: "Voice AI" },
    { href: "/#services", label: "Workflow Automation" },
    { href: "/#services", label: "Custom AI Products" },
  ],
  company: [
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/#results", label: "Results" },
    { href: "/faq", label: "FAQ" },
    { href: "/blog", label: "Blog" },
    { href: "/workflows", label: "Open Workflows" },
    { href: "/#assessment", label: "AI Assessment" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <img 
                src="/logo.svg" 
                alt="Beagle AI Solutions" 
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-neutral-400 text-sm max-w-sm mb-6 leading-relaxed">
              We build AI agents, voice assistants, and workflow automation 
              that transform how businesses operate.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="mailto:info@beaglecorp.com"
                className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@beaglecorp.com
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-neutral-500">
              Solutions
            </h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-neutral-500">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            © 2025 Beagle AI Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link 
              href="#" 
              className="text-neutral-500 hover:text-white transition-colors text-sm"
            >
              Privacy Policy
            </Link>
            <Link 
              href="#" 
              className="text-neutral-500 hover:text-white transition-colors text-sm"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
