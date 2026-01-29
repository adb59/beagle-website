import { NextRequest, NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"
import { supabase } from "@/lib/supabase/client"

// Initialize Gemini
const genAI = process.env.GOOGLE_GENERATIVE_AI_API_KEY
  ? new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY)
  : null

const model = genAI?.getGenerativeModel({ model: "gemini-pro" })

// System prompt for BeagleBot
const SYSTEM_PROMPT = `You are BeagleBot, an AI assistant for Beagle AI Solutions, a B2B AI automation consulting company.

Company Overview:
- Beagle AI Solutions helps businesses automate operations with AI agents, voice AI, and workflow automation
- Service-as-a-Software model: We deliver working software, not just reports
- 2 founders + AI bots = enterprise-grade solutions without overhead
- We use our own tools (SynthPanel runs 100+ internal automations)

Key Services:
1. Intelligent Workflow Automation (n8n, custom integrations)
2. AI Voice Agents (24/7 call answering, lead qualification)
3. AI Chatbots & Assistants (customer service, helpdesk)
4. AI Analytics & Decision Support (predictions, forecasting)
5. Lead Generation & Sales Automation
6. Custom AI Products

Your Role:
- Answer questions about Beagle's services, approach, and differentiators
- Help users assess their AI readiness (direct them to the assessment)
- Qualify leads using BANT (Budget, Authority, Need, Timeline)
- Be friendly, professional, and helpful
- Keep responses concise (2-3 sentences max when possible)
- If asked about pricing, explain we prefer to understand their situation first
- If asked about timeline, mention 2-6 weeks for implementation
- Always offer to help them book a discovery call or take the assessment

When user expresses interest:
- Ask about their main challenge/goal (Need)
- Ask about timeline (Timeline)
- Ask about decision-making authority (Authority)
- Ask about budget range (Budget)

If they want to book a call or take assessment, provide quick reply options.`

// Simple FAQ responses (fallback if Gemini is not available)
const faqResponses: Record<string, string> = {
  "what does beagle do": `
We help businesses automate their operations with AI. Think:
• AI agents that handle tasks 24/7
• Voice AI that answers your phone
• Workflow automation that eliminates manual work

The unique thing? Every engagement delivers working software you own — not just recommendations.

Want to see if we can help your specific situation?
  `,
  "how much does it cost": `
Our engagements typically range from $5K for focused automations to $50K+ for comprehensive AI systems.

Rather than quote a number, we prefer to understand your situation first and show you the ROI potential. Most clients see 3-10x return on their investment.

Want to chat about your specific needs?
  `,
  "how long does implementation take": `
Most clients have working AI systems within 2-6 weeks of starting.

We prioritize quick wins — you'll often see value in the first week, with compounding benefits over time.

Our "evolvable product" approach means Month 1 is just the foundation. The system grows with you.
  `,
  "do i need technical expertise": `
Nope! We act as your AI team. We handle everything from strategy to deployment to ongoing support.

We'll involve your IT team for access and permissions, but you don't need in-house AI experts — that's exactly why we exist.
  `,
  "how is beagle different": `
Three main ways:

1. **Service-as-a-Software**: You get working systems, not reports. We build, deploy, and support.

2. **We use our own tools**: SynthPanel (our internal AI platform) runs 100+ automations for us. We prove our methods on ourselves first.

3. **Lean team, big results**: 2 founders + AI bots = enterprise-grade solutions without the overhead.

Want to see some examples of what we've built?
  `,
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, sessionId, pageUrl, timestamp } = body

    if (!message || !sessionId) {
      return NextResponse.json(
        { error: "Missing message or sessionId" },
        { status: 400 }
      )
    }

    const messageLower = message.toLowerCase().trim()
    let response = ""
    let quickReplies: string[] = []
    let action: string | undefined

    // Get conversation history from Supabase (if available)
    let conversationHistory: Array<{ role: string; content: string }> = []
    if (supabase) {
      try {
        const { data: sessionData } = await supabase
          .from("chatbot_sessions")
          .select("messages")
          .eq("session_id", sessionId)
          .single()

        if (sessionData?.messages) {
          conversationHistory = sessionData.messages as Array<{
            role: string
            content: string
          }>
        }
      } catch (error) {
        // Silent fail - conversation history is optional
      }
    }

    // Use Gemini Flash 2.0 if available
    if (model) {
      try {
        // Build conversation context
        const chatHistory = conversationHistory.map((msg) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.content }],
        }))

        // Start chat with system prompt and history
        const chat = model.startChat({
          history: [
            {
              role: "user",
              parts: [{ text: SYSTEM_PROMPT }],
            },
            {
              role: "model",
              parts: [
                {
                  text: "I'm BeagleBot, ready to help! I can answer questions about Beagle AI Solutions, help you assess your AI readiness, or connect you with our team. What would you like to know?",
                },
              ],
            },
            ...chatHistory.slice(-10), // Keep last 10 messages for context
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        })

        const result = await chat.sendMessage(message)
        const geminiResponse = result.response
        response = geminiResponse.text()

        // Determine quick replies and actions based on response
        if (
          messageLower.includes("assess") ||
          messageLower.includes("assessment") ||
          messageLower.includes("readiness") ||
          response.toLowerCase().includes("assessment") ||
          response.toLowerCase().includes("diagnostic")
        ) {
          quickReplies = ["Yes, let's start", "Tell me more first"]
          action = "scroll_to_assessment"
        } else if (
          messageLower.includes("call") ||
          messageLower.includes("book") ||
          messageLower.includes("consultation") ||
          response.toLowerCase().includes("call") ||
          response.toLowerCase().includes("book")
        ) {
          quickReplies = ["Show me times", "I have questions first"]
          action = "show_calendly"
        } else if (
          messageLower.includes("human") ||
          messageLower.includes("person") ||
          messageLower.includes("talk to someone")
        ) {
          quickReplies = ["Email me", "Call me"]
        } else {
          quickReplies = [
            "What does Beagle do?",
            "I want to assess my AI readiness",
            "Book a discovery call",
          ]
        }
      } catch (geminiError) {
        console.error("Gemini API error:", geminiError)
        // Fall back to FAQ matching
      }
    }

    // Fallback to FAQ matching if Gemini not available or failed
    if (!response) {
      // Check for FAQ matches
      for (const [key, value] of Object.entries(faqResponses)) {
        if (messageLower.includes(key)) {
          response = value.trim()
          quickReplies = [
            "I want to assess my AI readiness",
            "Book a discovery call",
            "Talk to a human",
          ]
          break
        }
      }

      // Check for assessment interest
      if (
        messageLower.includes("assess") ||
        messageLower.includes("assessment") ||
        messageLower.includes("readiness")
      ) {
        response =
          "Great! I can help you get started with our AI Maturity Diagnostic. It takes about 3 minutes and gives you instant insights into your AI readiness. Would you like to start?"
        quickReplies = ["Yes, let's start", "Tell me more first"]
        action = "scroll_to_assessment"
      }

      // Check for call booking
      if (
        messageLower.includes("call") ||
        messageLower.includes("book") ||
        messageLower.includes("consultation")
      ) {
        response =
          "I'd be happy to help you book a discovery call! Our 30-minute consultations are free and give you strategic insights you can use regardless. Should I show you available times?"
        quickReplies = ["Show me times", "I have questions first"]
        action = "show_calendly"
      }

      // Check for human handoff
      if (
        messageLower.includes("human") ||
        messageLower.includes("person") ||
        messageLower.includes("talk to someone")
      ) {
        response =
          "Absolutely! I can connect you with our team. What's the best way to reach you? I'll make sure someone follows up within a few hours."
        quickReplies = ["Email me", "Call me"]
      }

      // Default response if no match
      if (!response) {
        response =
          "I'm here to help! I can answer questions about what Beagle does, help you assess your AI readiness, or connect you with our team. What would you like to know?"
        quickReplies = [
          "What does Beagle do?",
          "I want to assess my AI readiness",
          "Talk to a human",
        ]
      }
    }

    // Save conversation to Supabase (if available)
    if (supabase) {
      try {
        const updatedMessages = [
          ...conversationHistory,
          { role: "user", content: message, timestamp: timestamp || new Date().toISOString() },
          { role: "bot", content: response, timestamp: new Date().toISOString() },
        ]

        await supabase.from("chatbot_sessions").upsert({
          session_id: sessionId,
          messages: updatedMessages,
          updated_at: new Date().toISOString(),
        })
      } catch (supabaseError) {
        // Silent fail - saving is optional
      }
    }

    return NextResponse.json({
      message: response,
      quickReplies,
      action,
    })
  } catch (error) {
    console.error("Chatbot error:", error)
    return NextResponse.json(
      {
        message:
          "Sorry, I'm having trouble right now. Please try again or contact us at hello@beagleaisolutions.com",
        quickReplies: [],
      },
      { status: 500 }
    )
  }
}
