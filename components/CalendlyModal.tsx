"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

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
  const url =
    calendlyUrl ||
    process.env.NEXT_PUBLIC_CALENDLY_URL ||
    "https://calendly.com/beagleai/discovery"

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full h-[85vh] p-0 bg-white dark:bg-neutral-950 overflow-hidden">
        <DialogHeader className="p-4 border-b shrink-0">
          <DialogTitle>Book Your Discovery Call</DialogTitle>
        </DialogHeader>
        {isOpen && (
          <iframe
            src={url}
            title="Book a Discovery Call"
            className="w-full border-0"
            style={{ height: "calc(85vh - 65px)" }}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
