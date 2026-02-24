"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AssessmentResult, maturityLevels } from "./scoring"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts"
import { CalendlyModal } from "@/components/CalendlyModal"
import { trackPDFDownloaded, trackDiscoveryCallBooked } from "@/lib/analytics"
import { Download, CheckCircle2, ArrowRight, Lock } from "lucide-react"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface ResultsDisplayProps {
  result: AssessmentResult
  onDownloadPDF: () => void
  onBookCall: () => void
  onComplete?: (contactInfo: Record<string, string>) => void | Promise<void>
}

export function ResultsDisplay({
  result,
  onDownloadPDF,
  onBookCall,
  onComplete
}: ResultsDisplayProps) {
  const [calendlyOpen, setCalendlyOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [guideSent, setGuideSent] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const levelInfo = maturityLevels[result.maturityLevel]

  const isValidEmail = (value: string) => EMAIL_REGEX.test(value.trim())

  const handleGetGuide = async (e: React.FormEvent) => {
    e.preventDefault()
    setEmailError(null)
    setSubmitError(null)

    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      setEmailError("Please enter your work email.")
      return
    }
    if (!isValidEmail(trimmedEmail)) {
      setEmailError("Please enter a valid email address.")
      return
    }

    setIsSubmitting(true)

    try {
      if (onComplete) {
        await onComplete({ email: trimmedEmail, firstName: name.trim() })
      }
      setGuideSent(true)
      trackPDFDownloaded()
    } catch {
      setSubmitError("Something went wrong. Please try again or use the button below to book a call.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBookCall = () => {
    trackDiscoveryCallBooked("assessment")
    setCalendlyOpen(true)
    if (onBookCall) onBookCall()
  }

  const chartData = result.domainScores.map((domain) => ({
    name: domain.domainName,
    score: domain.score,
    max: domain.maxScore,
    percentage: domain.percentage,
  }))

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto space-y-12" 
      data-results
    >
      {/* Hero Score Section */}
      <div className="text-center space-y-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="inline-block"
        >
          <div className="text-7xl md:text-8xl font-bold tracking-tighter" style={{ color: levelInfo.color }}>
            {result.totalScore}
            <span className="text-4xl text-gray-600 font-normal">/100</span>
          </div>
        </motion.div>
        
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-white">{levelInfo.name} Maturity</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">{levelInfo.headline}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Domain Breakdown Chart */}
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Performance Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 30 }}>
                  <XAxis type="number" hide domain={[0, 20]} />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={120} 
                    tick={{ fill: "#9CA3AF", fontSize: 12 }} 
                    interval={0}
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={20}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.score > 10 ? "#4F7CFF" : "#374151"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* ROI Estimate */}
        <Card className="bg-brand-blue/10 border-brand-blue/20">
          <CardHeader>
            <CardTitle className="text-brand-blue flex items-center gap-2">
              <div className="p-2 bg-brand-blue/20 rounded-lg">
                <Download className="w-5 h-5" />
              </div>
              ROI Potential
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-brand-blue/5 rounded-xl border border-brand-blue/10">
                <div className="text-3xl font-bold text-white mb-1">
                  {result.estimatedROI.hoursRecapturedWeekly}
                </div>
                <div className="text-xs text-brand-blue/80 uppercase tracking-wider font-semibold">Hours Saved / Week</div>
              </div>
              <div className="p-4 bg-brand-blue/5 rounded-xl border border-brand-blue/10">
                <div className="text-3xl font-bold text-white mb-1">
                  ${(result.estimatedROI.annualValue / 1000).toFixed(1)}k
                </div>
                <div className="text-xs text-brand-blue/80 uppercase tracking-wider font-semibold">Annual Savings</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Based on your inputs, automating your manual workflows could save the equivalent of <span className="text-white font-semibold">{result.estimatedROI.fteEquivalent} full-time employees</span>.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <CardTitle className="text-white">Strategic Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-4">
            {result.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <span className="text-gray-300">{rec}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Premium Guide CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-blue/20 to-purple-500/10 border border-brand-blue/20 p-8 md:p-12"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-[100px] rounded-full -mr-32 -mt-32" />
        
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/20 text-brand-blue text-xs font-semibold uppercase tracking-wider border border-brand-blue/20">
              Free Resource
            </div>
            <h3 className="text-3xl font-bold text-white">Get your detailed AI Implementation Guide</h3>
            <p className="text-gray-300 text-lg">
              Unlock a comprehensive roadmap tailored to your maturity level. Includes tool recommendations, quick-win templates, and a step-by-step action plan.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <CheckCircle2 className="w-4 h-4 text-brand-blue" />
                <span>Customized for {levelInfo.name} maturity</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <CheckCircle2 className="w-4 h-4 text-brand-blue" />
                <span>Includes 3 immediate "Quick Wins"</span>
              </li>
            </ul>
          </div>

          <div className="bg-black/40 backdrop-blur-xl p-6 rounded-xl border border-white/10">
            {!guideSent ? (
              <form onSubmit={handleGetGuide} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-300">Name</Label>
                  <Input 
                    id="name" 
                    placeholder="Your name" 
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus:border-brand-blue/50"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-300">Work Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    pattern={EMAIL_REGEX.source}
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus:border-brand-blue/50"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (emailError) setEmailError(null)
                    }}
                    aria-invalid={!!emailError}
                    aria-describedby={emailError ? "email-error" : undefined}
                  />
                  {emailError && (
                    <p id="email-error" className="text-sm text-red-400" role="alert">
                      {emailError}
                    </p>
                  )}
                </div>
                {submitError && (
                  <p className="text-sm text-red-400 text-center" role="alert">
                    {submitError}
                  </p>
                )}
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white py-6 text-lg font-medium transition-all hover:scale-[1.02]"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Me the Guide <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>
                <p className="text-xs text-center text-gray-500">
                  <Lock className="w-3 h-3 inline mr-1" />
                  We respect your inbox. Unsubscribe anytime.
                </p>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white">Guide Sent!</h4>
                <p className="text-gray-400">
                  Check your inbox for your personalized implementation roadmap.
                </p>
                <Button 
                  onClick={handleBookCall}
                  variant="outline"
                  className="mt-4 border-brand-blue/30 text-brand-blue hover:bg-brand-blue/10"
                >
                  Book a Strategy Call Instead
                </Button>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <CalendlyModal
        isOpen={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />
    </motion.div>
  )
}
