"use client"

import { useState } from "react"
import { AssessmentResult, maturityLevels } from "./scoring"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { CalendlyModal } from "@/components/CalendlyModal"
import { trackPDFDownloaded, trackDiscoveryCallBooked } from "@/lib/analytics"

interface ResultsDisplayProps {
  result: AssessmentResult
  onDownloadPDF: () => void
  onBookCall: () => void
}

export function ResultsDisplay({
  result,
  onDownloadPDF,
  onBookCall,
}: ResultsDisplayProps) {
  const [calendlyOpen, setCalendlyOpen] = useState(false)
  const levelInfo = maturityLevels[result.maturityLevel]

  const handleDownloadPDF = async () => {
    trackPDFDownloaded()
    try {
      const response = await fetch("/api/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scores: result,
          totalScore: result.totalScore,
          maturityLevel: result.maturityLevel,
        }),
      })
      const data = await response.json()
      if (data.pdfUrl) {
        window.open(data.pdfUrl, "_blank")
      } else {
        alert(
          "Your PDF is being generated and will be emailed to you shortly."
        )
      }
    } catch (error) {
      console.error("PDF download error:", error)
      alert("PDF generation is in progress. You'll receive it via email.")
    }
    if (onDownloadPDF) onDownloadPDF()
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
    <div className="max-w-2xl mx-auto space-y-8" data-results>
      {/* Score Header */}
      <div className="text-center">
        <div
          className="text-6xl font-bold mb-2"
          style={{ color: levelInfo.color }}
        >
          {result.totalScore}
        </div>
        <div className="text-2xl font-semibold mb-2">{levelInfo.name}</div>
        <p className="text-gray-400 text-lg">{levelInfo.headline}</p>
        <p className="text-gray-500 mt-2">{levelInfo.description}</p>
      </div>

      {/* Domain Breakdown */}
      <Card className="bg-gray-900 text-white">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">Your Breakdown</h3>
          <div className="space-y-4 mb-6">
            {result.domainScores.map((domain) => (
              <div key={domain.domainId}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{domain.domainName}</span>
                  <span>
                    {domain.score}/{domain.maxScore}
                  </span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div
                    className="h-full bg-brand-blue rounded-full transition-all"
                    style={{ width: `${domain.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={100}
                tick={{ fill: "#fff", fontSize: 12 }}
              />
              <YAxis tick={{ fill: "#fff" }} />
              <Bar dataKey="score" fill="#4F7CFF" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ROI Estimate */}
      <Card className="bg-brand-blue/10 border border-brand-blue/30">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-brand-blue">
            📊 Your Estimated ROI Potential
          </h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-3xl font-bold">
                {result.estimatedROI.hoursRecapturedWeekly}
              </div>
              <div className="text-sm text-gray-400">hours saved per week</div>
            </div>
            <div>
              <div className="text-3xl font-bold">
                ${result.estimatedROI.annualValue.toLocaleString()}
              </div>
              <div className="text-sm text-gray-400">
                potential annual savings
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500">
            That's equivalent to {result.estimatedROI.fteEquivalent} full-time
            employees.
          </p>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">🎯 Our Recommendations</h3>
          <ul className="space-y-2">
            {result.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-brand-blue">→</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={handleDownloadPDF}
          variant="default"
          size="lg"
          className="flex-1 bg-brand-blue hover:bg-brand-blue-dark"
        >
          📄 Download Full Report (PDF)
        </Button>
        <Button
          onClick={handleBookCall}
          variant="outline"
          size="lg"
          className="flex-1"
        >
          📞 Book Free Strategy Call
        </Button>
      </div>

      <p className="text-center text-sm text-gray-500">
        We'll review your results together and identify quick wins specific to
        your situation.
      </p>

      <CalendlyModal
        isOpen={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />
    </div>
  )
}
