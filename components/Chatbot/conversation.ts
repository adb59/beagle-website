// Conversation state management and utilities

export interface Message {
  id: string
  role: "user" | "bot"
  content: string
  quickReplies?: string[]
  timestamp: string
}

export interface ConversationState {
  messages: Message[]
  bantState?: {
    need?: string
    timeline?: string
    authority?: string
    budget?: string
    score?: number
  }
  intent?: "faq" | "bant" | "general" | "handoff"
}

export function detectIntent(message: string): "faq" | "bant" | "general" {
  const messageLower = message.toLowerCase()

  // FAQ intent keywords
  const faqKeywords = [
    "what",
    "how",
    "why",
    "when",
    "where",
    "who",
    "does",
    "do",
    "can",
    "cost",
    "price",
    "different",
  ]

  // BANT intent keywords
  const bantKeywords = [
    "interested",
    "help",
    "consultation",
    "call",
    "meeting",
    "budget",
    "timeline",
    "decision",
    "implement",
    "solution",
  ]

  const hasFaqKeywords = faqKeywords.some((keyword) =>
    messageLower.includes(keyword)
  )
  const hasBantKeywords = bantKeywords.some((keyword) =>
    messageLower.includes(keyword)
  )

  if (hasBantKeywords && !hasFaqKeywords) {
    return "bant"
  }

  if (hasFaqKeywords) {
    return "faq"
  }

  return "general"
}

export function calculateBANTScore(
  answers: Record<string, string>,
  bantFlow: any
): number {
  let score = 0

  bantFlow.questions.forEach((question: any) => {
    const answer = answers[question.id]
    if (answer && question.scoring) {
      const answerData = question.scoring[answer]
      if (answerData) {
        score += answerData.score || 0
      }
    }
  })

  return score
}

export function determineLeadTier(bantScore: number): "hot" | "warm" | "nurture" {
  if (bantScore >= 80) return "hot"
  if (bantScore >= 50) return "warm"
  return "nurture"
}

export function saveConversationToStorage(
  sessionId: string,
  state: ConversationState
) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(
        `beaglebot_${sessionId}`,
        JSON.stringify(state)
      )
    } catch (error) {
      console.error("Failed to save conversation to localStorage:", error)
    }
  }
}

export function loadConversationFromStorage(
  sessionId: string
): ConversationState | null {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem(`beaglebot_${sessionId}`)
      if (stored) {
        return JSON.parse(stored)
      }
    } catch (error) {
      console.error("Failed to load conversation from localStorage:", error)
    }
  }
  return null
}
