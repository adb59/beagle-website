"use client"

import { useState, useEffect, useRef } from "react"
import { MessageCircle, X, Send, Bot, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChatMessage } from "./ChatMessage"
import { trackChatbotOpened } from "@/lib/analytics"

interface Message {
  id: string
  role: "user" | "bot"
  content: string
  quickReplies?: string[]
}

export function BeagleBotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [sessionId] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("beaglebot_session_id")
      if (stored) return stored
      const newId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem("beaglebot_session_id", newId)
      return newId
    }
    return ""
  })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Proactive trigger after 45 seconds
    const timer = setTimeout(() => {
      if (messages.length === 0 && !isOpen) {
        setIsOpen(true)
        trackChatbotOpened()
        addBotMessage(
          "👋 Hi! I'm BeagleBot, your AI assistant. How can I help you today?",
          [
            "What services do you offer?",
            "I want to automate my operations",
            "Book a call",
          ]
        )
      }
    }, 45000)

    return () => clearTimeout(timer)
  }, [])

  const handleOpen = () => {
    if (!isOpen) {
      if (messages.length === 0) {
        trackChatbotOpened()
        addBotMessage(
          "👋 Hi! I'm BeagleBot, your AI assistant. I can answer questions about our services or help you get started. What would you like to know?",
          [
            "What services do you offer?",
            "How does it work?",
            "Book a discovery call",
          ]
        )
      }
    }
    setIsOpen(true)
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  const addBotMessage = (content: string, quickReplies?: string[]) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `bot_${Date.now()}`,
        role: "bot",
        content,
        quickReplies,
      },
    ])
  }

  const addUserMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user_${Date.now()}`,
        role: "user",
        content,
      },
    ])
  }

  const handleSend = async (text: string) => {
    if (!text.trim()) return

    addUserMessage(text)
    setInputValue("")
    setIsTyping(true)

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId,
          message: text,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
          timestamp: new Date().toISOString(),
        }),
      })

      const data = await response.json()
      setIsTyping(false)

      if (data.message) {
        addBotMessage(data.message, data.quickReplies)

        // Handle special actions
        if (data.action === "show_calendly") {
          const calendlyElement = document.getElementById("contact")
          if (calendlyElement) {
            calendlyElement.scrollIntoView({ behavior: "smooth" })
          }
        }
        if (data.action === "scroll_to_assessment") {
          const assessmentElement = document.getElementById("assessment")
          if (assessmentElement) {
            assessmentElement.scrollIntoView({ behavior: "smooth" })
          }
        }
      }
    } catch (error) {
      console.error("Chatbot error:", error)
      setIsTyping(false)
      addBotMessage(
        "Sorry, I'm having trouble connecting. Please try again or email us at hello@beagleaisolutions.com"
      )
    }
  }

  const handleQuickReply = (reply: string) => {
    handleSend(reply)
  }

  return (
    <>
      {/* Chat bubble */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 w-14 h-14 bg-[#4552FF] rounded-full shadow-lg shadow-[#4552FF]/30 flex items-center justify-center text-white hover:bg-[#3442DD] transition-all hover:scale-105 z-50 group"
          aria-label="Open chat"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[380px] h-[520px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-neutral-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#4552FF] to-[#3442DD] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">BeagleBot</h3>
                <p className="text-xs text-white/70">AI Assistant • Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
              aria-label="Close chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-50">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                onQuickReply={handleQuickReply}
              />
            ))}
            {isTyping && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#4552FF]/10 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-[#4552FF]" />
                </div>
                <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-neutral-100">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-[#4552FF]/40 rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-[#4552FF]/40 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 bg-[#4552FF]/40 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-100 bg-white">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleSend(inputValue)
                  }
                }}
                placeholder="Type your message..."
                className="flex-1 rounded-xl border-neutral-200 focus:border-[#4552FF] focus:ring-[#4552FF]/20"
              />
              <Button
                onClick={() => handleSend(inputValue)}
                size="icon"
                className="bg-[#4552FF] hover:bg-[#3442DD] rounded-xl h-10 w-10"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-neutral-400 text-center mt-2">
              Powered by Gemini AI
            </p>
          </div>
        </div>
      )}
    </>
  )
}
