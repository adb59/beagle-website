"use client"

import { Bot, User } from "lucide-react"

interface Message {
  id: string
  role: "user" | "bot"
  content: string
  quickReplies?: string[]
}

interface ChatMessageProps {
  message: Message
  onQuickReply?: (reply: string) => void
}

export function ChatMessage({ message, onQuickReply }: ChatMessageProps) {
  const isBot = message.role === "bot"

  return (
    <div className={`flex gap-3 ${isBot ? "" : "flex-row-reverse"}`}>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isBot 
            ? "bg-[#4552FF]/10" 
            : "bg-neutral-900"
        }`}
      >
        {isBot ? (
          <Bot className="h-4 w-4 text-[#4552FF]" />
        ) : (
          <User className="h-4 w-4 text-white" />
        )}
      </div>

      {/* Message */}
      <div className={`max-w-[75%] ${isBot ? "" : "text-right"}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isBot
              ? "bg-white rounded-bl-md shadow-sm border border-neutral-100 text-neutral-800"
              : "bg-[#4552FF] rounded-br-md text-white"
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>

        {/* Quick replies */}
        {isBot && message.quickReplies && message.quickReplies.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {message.quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => onQuickReply?.(reply)}
                className="text-xs px-3 py-1.5 rounded-full bg-[#4552FF]/10 text-[#4552FF] hover:bg-[#4552FF]/20 transition-colors font-medium"
              >
                {reply}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
