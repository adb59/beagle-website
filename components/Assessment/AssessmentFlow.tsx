"use client"

import { useState } from "react"
import { assessmentConfig, qualifyingQuestions, contactFields } from "@/lib/constants"
import { QuestionCard } from "./QuestionCard"
import { ResultsDisplay } from "./ResultsDisplay"
import { calculateResults, type AssessmentResult } from "./scoring"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { trackAssessmentStarted, trackAssessmentCompleted } from "@/lib/analytics"

interface AssessmentFlowProps {
  onComplete: (result: AssessmentResult, contactInfo: Record<string, string>) => void
}

export function AssessmentFlow({ onComplete }: AssessmentFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [contactInfo, setContactInfo] = useState<Record<string, string>>({})
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [hasTrackedStart, setHasTrackedStart] = useState(false)

  // Combine all questions
  const allQuestions = [
    ...assessmentConfig.flatMap((domain) => domain.questions),
    ...qualifyingQuestions,
  ]

  const totalSteps = allQuestions.length + 1 // +1 for contact form
  
  // Progress calculation: contact form is step 0
  const progress = ((currentStep + 1) / totalSteps) * 100

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
    // Auto-advance logic
    if (currentStep > 0 && currentStep <= allQuestions.length) {
      setTimeout(() => {
        handleNext()
      }, 300)
    }
  }

  const handleNext = () => {
    if (currentStep === 0) {
      // Validate contact info
      if (!canProceed()) return
      
      // Track start when moving from contact form to first question
      if (!hasTrackedStart) {
        trackAssessmentStarted()
        setHasTrackedStart(true)
      }
      setCurrentStep(currentStep + 1)
    } else if (currentStep <= allQuestions.length) {
      if (currentStep === allQuestions.length) {
        // Submit
        const calculatedResult = calculateResults(answers)
        setResult(calculatedResult)
        trackAssessmentCompleted(
          calculatedResult.totalScore,
          calculatedResult.maturityLevel,
          calculatedResult.leadTier
        )
        onComplete(calculatedResult, contactInfo)
      } else {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleContactChange = (field: string, value: string) => {
    setContactInfo((prev) => ({ ...prev, [field]: value }))
  }

  const canProceed = () => {
    if (currentStep === 0) {
      // Contact form validation
      return (
        contactInfo.firstName &&
        contactInfo.lastName &&
        contactInfo.email &&
        contactInfo.company &&
        contactInfo.role
      )
    } else {
      // Question validation (step 1 to N)
      // Array index is currentStep - 1 because step 0 is contact form
      const questionIndex = currentStep - 1
      if (questionIndex < allQuestions.length) {
        const currentQuestion = allQuestions[questionIndex]
        return answers[currentQuestion.id] !== undefined
      }
      return true
    }
  }

  if (result) {
    return (
      <ResultsDisplay
        result={result}
        onDownloadPDF={() => {
          // Will be handled by parent
          console.log("Download PDF")
        }}
        onBookCall={() => {
          // Will be handled by parent
          console.log("Book call")
        }}
      />
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>
            {currentStep === 0 ? "Your Details" : `Question ${currentStep} of ${allQuestions.length}`}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Contact Form (Step 0) or Question (Step 1+) */}
      {currentStep === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Tell us about yourself</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {contactFields.map((field) => (
              <div key={field.name}>
                <Label htmlFor={field.name}>
                  {field.label}
                  {field.required && <span className="text-red-500">*</span>}
                </Label>
                <Input
                  id={field.name}
                  type={field.type}
                  value={contactInfo[field.name] || ""}
                  onChange={(e) =>
                    handleContactChange(field.name, e.target.value)
                  }
                  required={field.required}
                  className="mt-1"
                />
              </div>
            ))}
          </CardContent>
        </Card>
      ) : (
        <QuestionCard
          question={allQuestions[currentStep - 1]}
          value={answers[allQuestions[currentStep - 1].id] || ""}
          onChange={(value) =>
            handleAnswer(allQuestions[currentStep - 1].id, value)
          }
        />
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0}
        >
          Back
        </Button>
        
        {/* Only show Next button on contact form or if not auto-advancing */}
        {(currentStep === 0 || currentStep === allQuestions.length) && (
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="bg-brand-blue hover:bg-brand-blue-dark"
          >
            {currentStep === allQuestions.length ? "Get My Results" : "Next"}
          </Button>
        )}
      </div>
    </div>
  )
}
