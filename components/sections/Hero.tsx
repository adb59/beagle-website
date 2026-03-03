"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bot, Mic, Workflow, Sparkles, ArrowRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CalendlyModal } from "@/components/CalendlyModal"

const features = [
  {
    icon: Bot,
    title: "AI Agents",
    desc: "Autonomous systems that work 24/7"
  },
  {
    icon: Mic,
    title: "Voice AI",
    desc: "Answer every call, qualify every lead"
  },
  {
    icon: Workflow,
    title: "Automation",
    desc: "Connect your tools, eliminate manual work"
  },
  {
    icon: Sparkles,
    title: "Custom AI",
    desc: "Solutions built for your business"
  },
]

export function Hero() {
  const [calendlyOpen, setCalendlyOpen] = useState(false)

  const scrollToAssessment = () => {
    const element = document.getElementById("assessment")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0f0f1a] to-[#0a0a0f] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-8"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/90 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
              AI Automation for Growing Businesses
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-center text-white leading-[1.1] tracking-tight mb-6"
          >
            Automate Operations.
            <br />
            <span className="bg-gradient-to-r from-brand-blue via-[#6B7AFF] to-brand-blue bg-clip-text text-transparent">
              Scale Faster.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-400 text-center max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            We build AI agents, voice assistants, and workflow automation
            that handle your operations, so you can focus on growth.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button
              size="lg"
              onClick={scrollToAssessment}
              className="bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold px-8 py-6 text-base rounded-full"
            >
              Get Free AI Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setCalendlyOpen(true)}
              className="bg-white hover:bg-neutral-100 text-[#0a0a0f] border-none font-semibold px-8 py-6 text-base rounded-full"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book a Discovery Call
            </Button>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300 hover:border-brand-blue/40"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center mb-3 group-hover:bg-brand-blue/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-brand-blue" />
                </div>
                <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                <p className="text-neutral-500 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Product proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-16 pt-8 border-t border-white/10"
          >
            <p className="text-center text-neutral-500 text-sm mb-4">
              Built and tested through our own products
            </p>
            <div className="flex justify-center items-center gap-8 opacity-50">
              <span className="text-white/60 font-semibold">PromptPerfect</span>
              <span className="text-white/60 font-semibold">Open n8n Workflows</span>
              <span className="text-white/60 font-semibold">100+ Automations</span>
            </div>
          </motion.div>
        </div>
      </div>

      <CalendlyModal
        isOpen={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />
    </section>
  )
}
