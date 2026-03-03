"use client"

import { motion } from "framer-motion"
import { processSteps } from "@/lib/constants"
import { ArrowRight } from "lucide-react"

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-gradient-to-b from-neutral-100/50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#4552FF]/10 text-[#4552FF] text-sm font-medium mb-4">
            Our Process
          </span>
          <h2 className="section-title">
            How It Works
          </h2>
          <p className="section-subtitle mx-auto">
            A simple, transparent process designed to deliver value quickly.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative"
              >
                {/* Connector line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full z-0">
                    <div className="h-0.5 bg-gradient-to-r from-[#4552FF]/30 to-transparent" />
                  </div>
                )}

                <div className="relative bg-neutral-50 rounded-2xl p-6 border border-neutral-100 hover:border-[#4552FF]/30 hover:shadow-lg transition-all duration-300 h-full">
                  {/* Step number */}
                  <div className="w-12 h-12 rounded-xl bg-[#4552FF] text-white font-bold text-lg flex items-center justify-center mb-4">
                    {step.number}
                  </div>

                  <h3 className="text-lg font-bold text-neutral-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4552FF] font-medium mb-3">
                    {step.duration}
                  </p>
                  <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="pt-4 border-t border-neutral-200">
                    <p className="text-sm font-semibold text-neutral-900 flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-[#4552FF]" />
                      {step.outcome}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
