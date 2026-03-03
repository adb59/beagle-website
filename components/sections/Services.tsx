"use client"

import { motion } from "framer-motion"
import {
  Workflow,
  Phone,
  Bot,
  TrendingUp,
  Mail,
  Layers,
  ArrowUpRight,
} from "lucide-react"
import { services } from "@/lib/constants"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Workflow,
  Phone,
  Bot,
  TrendingUp,
  Mail,
  Layers,
}

export function Services() {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-neutral-100/50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#4552FF]/10 text-[#4552FF] text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="section-title">
            What We Build
          </h2>
          <p className="section-subtitle mx-auto">
            Production-ready AI systems that handle real work,
            many running our own business right now.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Workflow
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative bg-neutral-50 rounded-2xl p-6 border border-neutral-100 hover:border-[#4552FF]/30 hover:shadow-xl hover:shadow-[#4552FF]/5 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#4552FF]/10 flex items-center justify-center group-hover:bg-[#4552FF] transition-colors duration-300">
                    <Icon className="h-6 w-6 text-[#4552FF] group-hover:text-white transition-colors duration-300" />
                  </div>
                  {service.badge && (
                    <span className="px-3 py-1 rounded-full bg-[#4552FF] text-white text-xs font-medium">
                      {service.badge}
                    </span>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-neutral-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                
                <div className="pt-4 border-t border-neutral-200">
                  <p className="text-sm font-semibold text-neutral-900 mb-1">
                    {service.outcome}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {service.example}
                  </p>
                </div>

                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-5 h-5 text-[#4552FF]" />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Service Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              itemListElement: services.map((service, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "Service",
                  name: service.title,
                  description: service.description,
                  provider: {
                    "@type": "Organization",
                    name: "Beagle AI Solutions",
                  },
                  serviceType: "AI Consulting",
                },
              })),
            }),
          }}
        />
      </div>
    </section>
  )
}
