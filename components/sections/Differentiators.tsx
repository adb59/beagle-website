"use client"

import { motion } from "framer-motion"
import { differentiators } from "@/lib/constants"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, Rocket, Server, BrainCircuit, Lightbulb } from "lucide-react"

const iconMap = {
  "AI-Powered, Lean Team": Bot,
  "Service-as-a-Software Approach": Rocket,
  "Own Tech Stack (No Black Boxes)": Server,
  "Continuous Innovation (Builder Program)": BrainCircuit,
  "ROI & Transparency Focus": Lightbulb,
}

export function Differentiators() {
  return (
    <section className="py-20 bg-gradient-to-b from-neutral-100/50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-neutral-900">
            Why Beagle?
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            We're not just another agency. We're building the future of work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {differentiators.map((item, index) => {
            const Icon = iconMap[item.title as keyof typeof iconMap] || Bot
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Card className="h-full border-neutral-200 hover:border-brand-blue/30 transition-colors">
                  <CardHeader>
                    <div className="text-4xl mb-4 text-brand-blue">
                      <Icon className="h-10 w-10" />
                    </div>
                    <CardTitle className="text-xl font-bold text-neutral-900">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-600 mb-4 text-sm leading-relaxed">
                      {item.description}
                    </p>
                    <div className="pt-4 border-t border-neutral-100">
                      <p className="text-xs font-medium text-brand-blue">
                        Proof: {item.proof}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
