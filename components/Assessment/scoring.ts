import {
  assessmentConfig,
  type AssessmentDomain,
  type Question,
} from "@/lib/constants"

export type MaturityLevel = "ad_hoc" | "developing" | "established" | "optimized"

export interface DomainScore {
  domainId: string
  domainName: string
  score: number
  maxScore: number
  percentage: number
}

export interface ROIEstimate {
  hoursRecapturedWeekly: number
  weeklyValue: number
  annualValue: number
  fteEquivalent: number
}

export interface AssessmentResult {
  totalScore: number
  maturityLevel: MaturityLevel
  domainScores: DomainScore[]
  recommendations: string[]
  estimatedROI: ROIEstimate
  leadTier: "hot" | "warm" | "nurture"
  personalizationTags: string[]
}

export const maturityLevels = {
  ad_hoc: {
    range: [0, 39],
    name: "Ad Hoc",
    headline: "AI usage is ad hoc or nonexistent",
    description:
      "Your organization has significant opportunity to gain competitive advantage through AI. The good news? Starting from here means you can leapfrog competitors who are stuck with legacy approaches.",
    color: "#EF4444",
    recommendations: [
      "Start with one high-impact, low-risk automation",
      "Document your most time-consuming processes",
      "Identify a pilot project with clear ROI metrics",
    ],
  },
  developing: {
    range: [40, 59],
    name: "Developing",
    headline: "Some AI systems in place, but plenty of gaps",
    description:
      "You've started the journey, but haven't yet realized the full value of AI. There's a huge opportunity to systematize and scale what's working.",
    color: "#F59E0B",
    recommendations: [
      "Audit existing automations for optimization opportunities",
      "Expand successful pilots to other departments",
      "Invest in proper documentation and training",
    ],
  },
  established: {
    range: [60, 79],
    name: "Established",
    headline: "Good foundations with room to optimize",
    description:
      "You have solid AI practices in place. Now it's about optimization, integration, and advanced capabilities like voice agents and predictive analytics.",
    color: "#22C55E",
    recommendations: [
      "Look for cross-system integration opportunities",
      "Consider advanced AI (voice agents, predictive models)",
      "Focus on measuring and improving ROI",
    ],
  },
  optimized: {
    range: [80, 100],
    name: "Optimized",
    headline: "AI is deeply integrated — you're ahead of 90% of companies",
    description:
      "Impressive. You're operating at a level most companies aspire to. The focus now is on continuous innovation, staying ahead of the curve, and maximizing returns.",
    color: "#4F7CFF",
    recommendations: [
      "Explore cutting-edge AI capabilities",
      "Consider productizing internal tools",
      "Share learnings across the organization",
    ],
  },
}

export function calculateResults(
  answers: Record<string, string>
): AssessmentResult {
  // Calculate domain scores
  const domainScores: DomainScore[] = assessmentConfig.map((domain) => {
    const question = domain.questions[0]
    const selectedOption = question.options.find(
      (o) => o.value === answers[question.id]
    )
    const score = selectedOption?.score || 0

    return {
      domainId: domain.id,
      domainName: domain.name,
      score,
      maxScore: domain.maxScore,
      percentage: Math.round((score / domain.maxScore) * 100),
    }
  })

  // Calculate total score
  const totalScore = domainScores.reduce((sum, d) => sum + d.score, 0)

  // Determine maturity level
  let maturityLevel: MaturityLevel
  if (totalScore >= 80) maturityLevel = "optimized"
  else if (totalScore >= 60) maturityLevel = "established"
  else if (totalScore >= 40) maturityLevel = "developing"
  else maturityLevel = "ad_hoc"

  // Calculate lead tier from qualifying questions
  const timeline = answers.timeline
  const budget = answers.budget
  const authority = answers.decision_maker

  let leadTier: "hot" | "warm" | "nurture"
  if (
    (timeline === "immediate" || timeline === "3_months") &&
    (budget === "15k_50k" || budget === "50k_plus") &&
    (authority === "yes" || authority === "team")
  ) {
    leadTier = "hot"
  } else if (timeline !== "exploring" && budget !== "under_5k") {
    leadTier = "warm"
  } else {
    leadTier = "nurture"
  }

  // Calculate estimated ROI
  const hoursWastedMap: Record<string, number> = {
    "50+": 60,
    "25-50": 37,
    "10-25": 17,
    "5-10": 7,
    "<5": 3,
  }
  const hoursWasted = hoursWastedMap[answers.automation_1] || 20

  const hourlyRate = 50 // Blended rate assumption
  const automationRate = 0.6 // 60% can be automated

  const weeklyValue = hoursWasted * hourlyRate * automationRate
  const annualValue = weeklyValue * 52

  // Collect personalization tags
  const personalizationTags: string[] = []
  domainScores.forEach((d) => {
    const question = assessmentConfig.find((ac) => ac.id === d.domainId)
      ?.questions[0]
    const selectedOption = question?.options.find(
      (o) => o.value === answers[question.id]
    )
    if (selectedOption?.tags) {
      personalizationTags.push(...selectedOption.tags)
    }
  })

  return {
    totalScore,
    maturityLevel,
    domainScores,
    recommendations: maturityLevels[maturityLevel].recommendations,
    estimatedROI: {
      hoursRecapturedWeekly: Math.round(hoursWasted * automationRate),
      weeklyValue: Math.round(weeklyValue),
      annualValue: Math.round(annualValue),
      fteEquivalent: parseFloat(
        ((hoursWasted * automationRate) / 40).toFixed(1)
      ),
    },
    leadTier,
    personalizationTags,
  }
}
