"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { assessmentConfig, qualifyingQuestions } from "@/lib/constants"
import { QuestionCard } from "./QuestionCard"
import { ResultsDisplay } from "./ResultsDisplay"
import { calculateResults, type AssessmentResult } from "./scoring"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { trackAssessmentStarted, trackAssessmentCompleted } from "@/lib/analytics"
import { Loader2 } from "lucide-react"

interface AssessmentFlowProps {
  onComplete: (result: AssessmentResult, contactInfo: Record<string, string>) => void
}

export function AssessmentFlow({ onComplete }: AssessmentFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [hasTrackedStart, setHasTrackedStart] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  // Combine all questions
  const allQuestions = [
    ...assessmentConfig.flatMap((domain) => domain.questions),
    ...qualifyingQuestions,
  ]

  // Total steps = Questions only now
  const totalSteps = allQuestions.length
  
  // Progress calculation
  const progress = ((currentStep) / totalSteps) * 100

  const handleAnswer = (questionId: string, value: string) => {
    if (!hasTrackedStart) {
      trackAssessmentStarted()
      setHasTrackedStart(true)
    }

    setAnswers((prev) => ({ ...prev, [questionId]: value }))
    
    // Auto-advance logic
    setTimeout(() => {
      handleNext(value)
    }, 400) // Slightly longer delay for user to see selection
  }

  const handleNext = (currentValue?: string) => {
    // Ensure we have an answer for the current step before proceeding
    const currentQuestionId = allQuestions[currentStep].id
    const answer = currentValue || answers[currentQuestionId]
    
    if (!answer) return

    if (currentStep < allQuestions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Finished last question
      finishAssessment({ ...answers, [currentQuestionId]: answer })
    }
  }

  const finishAssessment = async (finalAnswers: Record<string, string>) => {
    setIsAnalyzing(true)
    
    // Calculate results
    const calculatedResult = calculateResults(finalAnswers)
    setResult(calculatedResult)
    
    // Simulate analysis time for effect
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    trackAssessmentCompleted(
      calculatedResult.totalScore,
      calculatedResult.maturityLevel,
      calculatedResult.leadTier
    )
    
    // We don't call onComplete immediately because we want to show results here first
    // onComplete will be called when they submit the email for the guide
    setIsAnalyzing(false)
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  // If we have a result and not analyzing, show results
  if (result && !isAnalyzing) {
    return (
      <ResultsDisplay
        result={result}
        onDownloadPDF={() => {
          // This will be handled inside ResultsDisplay with the email form
        }}
        onBookCall={() => {
          // Optional: Track booking
        }}
        onComplete={async (contactInfo) => {
          await onComplete(result, contactInfo)
        }}
      />
    )
  }

  return (
    <div className="max-w-2xl mx-auto min-h-[400px]">
      <AnimatePresence mode="wait">
        {isAnalyzing ? (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center space-y-6"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-brand-blue/20 blur-xl rounded-full" />
              <Loader2 className="w-16 h-16 text-brand-blue animate-spin relative z-10" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Analyzing Your Profile...</h3>
              <p className="text-gray-400">Comparing against industry benchmarks</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="questions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-400 mb-3">
                <span>
                  Question {currentStep + 1} of {allQuestions.length}
                </span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-1.5 bg-white/10" />
            </div>

            {/* Question Card */}
            <QuestionCard
              question={allQuestions[currentStep]}
              value={answers[allQuestions[currentStep].id] || ""}
              onChange={(value) => handleAnswer(allQuestions[currentStep].id, value)}
            />

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="text-gray-500 hover:text-gray-300 hover:bg-white/5"
              >
                Back
              </Button>
              
              {/* Hidden Next button for accessibility/fallback, mostly auto-advance */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
