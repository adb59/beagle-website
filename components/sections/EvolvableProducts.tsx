"use client"

import { motion } from "framer-motion"
import { Blocks, Link as LinkIcon, Database, FileText } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const timelineSteps = [
  { label: "Month 1", title: "Foundation", description: "Core system deployed" },
  { label: "Month 3", title: "Expand", description: "Add features easily" },
  { label: "Month 6", title: "Scale", description: "Handle 10× volume" },
  { label: "Year 1+", title: "Mature", description: "Full AI operations" },
]

const features = [
  {
    icon: Blocks,
    title: "Modular Architecture",
    description: "Add capabilities without rebuilding",
  },
  {
    icon: LinkIcon,
    title: "API-First Design",
    description: "Connect anything, anytime",
  },
  {
    icon: Database,
    title: "Data Foundation",
    description: "Your AI gets smarter over time",
  },
  {
    icon: FileText,
    title: "Full Documentation",
    description: "Your team can extend it",
  },
]

export function EvolvableProducts() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-neutral-100/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Build Once. <span className="text-brand-blue">Evolve Forever.</span>
          </h2>
          <p className="text-xl text-center text-gray-600 max-w-2xl mx-auto">
            Most AI projects are built, delivered, and forgotten. Ours are
            designed to grow.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-12 max-w-4xl mx-auto">
          {timelineSteps.map((step, index) => {
            const Icon = features[0].icon
            return (
              <div key={index} className="flex items-center gap-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="bg-brand-blue text-white rounded-full w-16 h-16 flex items-center justify-center font-bold mb-2 mx-auto">
                    {index + 1}
                  </div>
                  <div className="text-xs font-medium text-gray-500 mb-1">
                    {step.label}
                  </div>
                  <div className="font-semibold text-gray-900">{step.title}</div>
                  <div className="text-sm text-gray-600">{step.description}</div>
                </motion.div>
                {index < timelineSteps.length - 1 && (
                  <div className="hidden md:block w-12 h-0.5 bg-gray-300" />
                )}
              </div>
            )
          })}
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
              >
                <Card className="h-full text-center">
                  <CardContent className="p-6">
                    <Icon className="h-8 w-8 text-brand-blue mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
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
