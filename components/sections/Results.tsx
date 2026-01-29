"use client"

import { motion } from "framer-motion"
import { proofPoints } from "@/lib/constants"
import { Card, CardContent } from "@/components/ui/card"
import { Server } from "lucide-react"

export function Results() {
  return (
    <section id="results" className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Proof, Not Promises
          </h2>
        </motion.div>

        {/* Proof points grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {proofPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-brand-blue mb-2">
                    {point.stat}
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">
                    {point.label}
                  </div>
                  <div className="text-sm text-gray-500">{point.subtext}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* SynthPanel showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <Card className="bg-neutral-950 text-white border-neutral-800">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-3">
                <Server className="h-6 w-6 text-brand-blue" />
                We Run What We Preach
              </h3>
              <p className="text-neutral-400 mb-4 leading-relaxed">
                SynthPanel is our internal AI operations platform — the same
                technology foundation we build for clients. It orchestrates
                100+ automations across our business in real-time.
              </p>
              <p className="text-brand-blue font-semibold">
                When you work with Beagle, you're getting technology
                battle-tested on ourselves first.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
