"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Mail, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CalendlyModal } from "@/components/CalendlyModal"

export function FinalCTA() {
  const [calendlyOpen, setCalendlyOpen] = useState(false)

  const scrollToAssessment = () => {
    const element = document.getElementById("assessment")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4552FF] via-[#3442DD] to-[#2a35b8]" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Automate Your Operations?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Get a free AI assessment to discover automation opportunities, 
            or book a call to discuss your specific needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              onClick={scrollToAssessment}
              size="lg"
              className="bg-white text-[#4552FF] hover:bg-neutral-100 font-semibold px-8 py-6 text-base rounded-xl shadow-lg"
            >
              Get Free Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              onClick={() => setCalendlyOpen(true)}
              className="bg-white/10 text-white hover:bg-white/20 border border-white/20 font-semibold px-8 py-6 text-base rounded-xl backdrop-blur-sm"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book Discovery Call
            </Button>
          </div>

          {/* Contact options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/70">
            <a 
              href="mailto:info@beaglecorp.com" 
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
              info@beaglecorp.com
            </a>
          </div>
        </motion.div>
      </div>

      <CalendlyModal
        isOpen={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />
    </section>
  )
}
