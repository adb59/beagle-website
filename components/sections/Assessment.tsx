"use client"

import { motion } from "framer-motion"
import { CheckCircle, Clock, FileText, TrendingUp, Target, Sparkles } from "lucide-react"
import { AssessmentFlow } from "@/components/Assessment/AssessmentFlow"
import { type AssessmentResult } from "@/components/Assessment/scoring"

const benefits = [
  { icon: Target, text: "AI Maturity Score (0-100)" },
  { icon: TrendingUp, text: "Breakdown across 6 domains" },
  { icon: Sparkles, text: "Personalized recommendations" },
  { icon: FileText, text: "Custom implementation roadmap" },
]

export function Assessment() {
  const handleComplete = async (
    result: AssessmentResult,
    contactInfo: Record<string, string>
  ) => {
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...contactInfo,
          scores: result,
          totalScore: result.totalScore,
          maturityLevel: result.maturityLevel,
          leadTier: result.leadTier,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to submit assessment")
      }

      console.log("Assessment submitted successfully")
      
      setTimeout(() => {
        const resultsElement = document.querySelector('[data-results]')
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)
    } catch (error) {
      console.error("Error submitting assessment:", error)
    }
  }

  return (
    <section id="assessment" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f0f1a] to-[#0a0a0f]" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#4552FF]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#4552FF]/5 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4552FF]/10 border border-[#4552FF]/20 text-[#4552FF] text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Free Assessment
          </span>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            How AI-Ready Is Your Business?
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto mb-8">
            Take our quick diagnostic and discover your AI automation potential.
          </p>

          {/* Benefits grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-2 text-neutral-300 text-sm"
              >
                <benefit.icon className="w-4 h-4 text-[#4552FF]" />
                <span>{benefit.text}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 text-neutral-500 text-sm">
            <Clock className="w-4 h-4" />
            <span>Takes 3 minutes • Results delivered instantly</span>
          </div>
        </motion.div>

        <AssessmentFlow onComplete={handleComplete} />
      </div>
    </section>
  )
}
