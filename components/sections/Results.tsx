"use client"

import { motion } from "framer-motion"
import { proofPoints } from "@/lib/constants"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowUpRight, BookOpen, GitBranch, Package } from "lucide-react"

export function Results() {
  const resources = [
    {
      title: "PromptPerfect",
      description: "Our open-source prompt optimization tool.",
      href: "https://github.com/Beagle-AI-automation/promptperfect",
      icon: Package,
    },
    {
      title: "Engineering Blog",
      description: "Build notes, experiments, and implementation guides.",
      href: "/blog",
      icon: BookOpen,
    },
    {
      title: "Open n8n Workflows",
      description: "Reusable workflows from our automation stack.",
      href: "/workflows",
      icon: GitBranch,
    },
  ]

  return (
    <section
      id="results"
      className="py-20 bg-gradient-to-b from-neutral-100/50 via-white to-neutral-100/50"
    >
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

        {/* Products and open resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((resource) => {
              const Icon = resource.icon
              return (
                <Link
                  key={resource.title}
                  href={resource.href}
                  target={resource.href.startsWith("http") ? "_blank" : undefined}
                  rel={resource.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <Card className="h-full border-neutral-200 hover:border-brand-blue/30 hover:shadow-lg transition-all duration-300 bg-white">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Icon className="h-6 w-6 text-brand-blue" />
                        <ArrowUpRight className="h-4 w-4 text-neutral-500" />
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {resource.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
