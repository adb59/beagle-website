export interface Lead {
  id: string
  firstName: string
  lastName: string
  email: string
  company: string
  role: string
  phone?: string
  scores: Record<string, any>
  totalScore: number
  maturityLevel: string
  leadTier: "hot" | "warm" | "nurture"
  personalizationTags?: string[]
  created_at: string
  updated_at: string
}

export interface ChatbotSession {
  id: string
  session_id: string
  messages: Array<{
    role: "user" | "bot"
    content: string
    timestamp: string
  }>
  bant_state?: Record<string, any>
  created_at: string
  updated_at: string
}
