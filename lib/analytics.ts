// Google Analytics 4 event tracking

declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, any>
    ) => void
    dataLayer?: any[]
  }
}

export function trackEvent(
  eventName: string,
  eventParams?: Record<string, any>
) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, {
      event_category: "User Engagement",
      ...eventParams,
    })
  }
}

export function trackAssessmentStarted() {
  trackEvent("assessment_started", {
    event_category: "Lead Generation",
    event_label: "AI Maturity Diagnostic",
  })
}

export function trackAssessmentCompleted(
  score: number,
  maturityLevel: string,
  leadTier: string
) {
  trackEvent("assessment_completed", {
    event_category: "Lead Generation",
    event_label: "AI Maturity Diagnostic",
    score,
    maturity_level: maturityLevel,
    lead_tier: leadTier,
  })
}

export function trackChatbotOpened() {
  trackEvent("chatbot_opened", {
    event_category: "Engagement",
  })
}

export function trackChatbotLeadQualified(bantScore: number) {
  trackEvent("chatbot_lead_qualified", {
    event_category: "Lead Generation",
    bant_score: bantScore,
  })
}

export function trackDiscoveryCallBooked(source: string) {
  trackEvent("discovery_call_booked", {
    event_category: "Conversion",
    source, // 'landing_page', 'chatbot', 'assessment'
  })
}

export function trackPDFDownloaded() {
  trackEvent("pdf_downloaded", {
    event_category: "Engagement",
  })
}

// Initialize GA4 script
export function initGA(gaId: string) {
  if (typeof window === "undefined" || !gaId) return

  // Load gtag script
  const script1 = document.createElement("script")
  script1.async = true
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.appendChild(script1)

  // Initialize gtag
  window.dataLayer = window.dataLayer || []
  function gtag(...args: any[]) {
    window.dataLayer!.push(args)
  }
  window.gtag = gtag as any

  gtag("js", new Date())
  gtag("config", gaId)
}
