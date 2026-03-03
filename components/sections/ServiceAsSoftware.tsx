"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, X } from "lucide-react"
import { cn } from "@/lib/utils"

const comparisonData = [
  {
    title: "Typical Consulting",
    items: [
      { text: "Delivers reports", negative: true },
      { text: "No working code", negative: true },
      { text: "They leave after project", negative: true },
      { text: "High overhead costs", negative: true },
    ],
  },
  {
    title: "Off-the-Shelf Software",
    items: [
      { text: "DIY setup required", negative: true },
      { text: "No strategy included", negative: true },
      { text: "Support is extra", negative: true },
      { text: "One-size-fits-all", negative: true },
    ],
  },
  {
    title: "Evolvable AI Architecture",
    highlighted: true,
    items: [
      { text: "Working systems delivered", positive: true },
      { text: "Strategy + implementation", positive: true },
      { text: "Ongoing support included", positive: true },
      { text: "Custom to your needs", positive: true },
    ],
  },
]

export function ServiceAsSoftware() {
  return (
    <section className="py-20 bg-gradient-to-b from-neutral-950 to-neutral-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Not Consultants. Not Just Software.
            <br />
            <span className="text-brand-blue">Service-as-a-Software.</span>
          </h2>
          <p className="text-xl text-gray-400 text-center max-w-2xl mx-auto">
            Traditional consultants give you a report and leave. Traditional
            software requires you to figure it out. We do both, and neither.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {comparisonData.map((column, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card
                className={cn(
                  "h-full",
                  column.highlighted &&
                    "border-brand-blue border-2 bg-neutral-900 shadow-[0_0_30px_rgba(69,82,255,0.15)]"
                )}
              >
                <CardHeader>
                  <CardTitle
                    className={cn(
                      "text-center",
                      column.highlighted && "text-white"
                    )}
                  >
                    {column.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {column.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-2 text-sm"
                      >
                        {"negative" in item ? (
                          <X className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        )}
                        <span className={"negative" in item ? "text-gray-400" : ""}>
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-xl max-w-3xl mx-auto"
        >
          <span className="text-brand-blue font-semibold">
            "You get the strategic thinking of consultants with the tangible
            output of a product team, at a fraction of the cost."
          </span>
        </motion.p>
      </div>
    </section>
  )
}
