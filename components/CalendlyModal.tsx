"use client"

import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: {
        url: string
        parentElement: HTMLElement
      }) => void
    }
  }
}

interface CalendlyModalProps {
  isOpen: boolean
  onClose: () => void
  calendlyUrl?: string
}

export function CalendlyModal({
  isOpen,
  onClose,
  calendlyUrl,
}: CalendlyModalProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const url =
    calendlyUrl ||
    process.env.NEXT_PUBLIC_CALENDLY_URL ||
    "https://calendly.com/beagleai/discovery"

  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return

    const initWidget = () => {
      if (window.Calendly && containerRef.current) {
        containerRef.current.innerHTML = ""
        window.Calendly.initInlineWidget({
          url,
          parentElement: containerRef.current,
        })
      }
    }

    const existingScript = document.querySelector(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]'
    )

    if (existingScript && window.Calendly) {
      initWidget()
    } else if (!existingScript) {
      const script = document.createElement("script")
      script.src = "https://assets.calendly.com/assets/external/widget.js"
      script.async = true
      script.onload = initWidget
      document.head.appendChild(script)

      const link = document.createElement("link")
      link.href = "https://assets.calendly.com/assets/external/widget.css"
      link.rel = "stylesheet"
      document.head.appendChild(link)
    }
  }, [isOpen, url])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full h-[85vh] p-0 bg-white dark:bg-neutral-950 overflow-hidden">
        <DialogHeader className="p-4 border-b shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle>Book Your Discovery Call</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-6 w-6"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        <div
          ref={containerRef}
          className="flex-1 min-h-0"
          style={{ minWidth: "320px", height: "calc(85vh - 65px)" }}
        />
      </DialogContent>
    </Dialog>
  )
}
