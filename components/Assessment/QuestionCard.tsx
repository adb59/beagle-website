"use client"

import { motion } from "framer-motion"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface QuestionCardProps {
  question: {
    id: string
    text: string
    options: {
      label: string
      value: string
      [key: string]: unknown
    }[]
  }
  value: string
  onChange: (value: string) => void
}

export function QuestionCard({ question, value, onChange }: QuestionCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 pt-0 pb-6">
          <CardTitle className="text-2xl md:text-3xl font-bold text-white leading-tight">
            {question.text}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <RadioGroup value={value} onValueChange={onChange} className="grid grid-cols-1 gap-3">
            {question.options.map((option, index) => (
              <motion.div
                key={option.value}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Label
                  htmlFor={option.value}
                  className={cn(
                    "flex items-center p-4 md:p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 group relative overflow-hidden",
                    value === option.value
                      ? "border-brand-blue bg-brand-blue/10"
                      : "border-white/10 bg-white/5 hover:border-brand-blue/50 hover:bg-white/10"
                  )}
                >
                  <RadioGroupItem
                    value={option.value}
                    id={option.value}
                    className="sr-only"
                  />
                  <div className="flex-1 z-10">
                    <span className={cn(
                      "text-base md:text-lg font-medium transition-colors",
                      value === option.value ? "text-white" : "text-gray-300 group-hover:text-white"
                    )}>
                      {option.label}
                    </span>
                  </div>
                  {value === option.value && (
                    <motion.div
                      layoutId="selected-indicator"
                      className="absolute inset-0 bg-brand-blue/5 z-0"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  <div className={cn(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center ml-4 transition-colors z-10",
                    value === option.value ? "border-brand-blue bg-brand-blue" : "border-gray-500 group-hover:border-gray-400"
                  )}>
                    {value === option.value && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                </Label>
              </motion.div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>
    </motion.div>
  )
}
