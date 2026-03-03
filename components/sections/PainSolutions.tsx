"use client"

import { motion } from "framer-motion"
import { painSolutions } from "@/lib/constants"
import { Card, CardContent } from "@/components/ui/card"
import { XCircle, CheckCircle } from "lucide-react"

export function PainSolutions() {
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
            Your Challenges. Our Solutions.
          </h2>
          <p className="text-gray-500 text-lg">
            Every pain point below is one we've solved, often for ourselves
            first.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {painSolutions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="text-red-600 font-semibold mb-2 flex items-center gap-2">
                      <XCircle className="h-5 w-5" />
                      {item.pain}
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      {item.painDetail}
                    </p>
                  </div>
                  <div className="border-t pt-4">
                    <div className="text-brand-blue font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" />
                      {item.solution}
                    </div>
                    <p className="text-sm text-gray-700 mb-3">
                      {item.solutionDetail}
                    </p>
                    <div className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full inline-block">
                      {item.metric}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
