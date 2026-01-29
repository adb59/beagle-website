"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface QuestionCardProps {
  question: {
    id: string
    text: string
    options: {
      label: string
      value: string
      score: number
      tags?: string[]
    }[]
  }
  value: string
  onChange: (value: string) => void
}

export function QuestionCard({ question, value, onChange }: QuestionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{question.text}</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup value={value} onValueChange={onChange}>
          {question.options.map((option) => (
            <div key={option.value} className="flex items-center space-x-2 py-2">
              <RadioGroupItem value={option.value} id={option.value} />
              <Label
                htmlFor={option.value}
                className="font-normal cursor-pointer flex-1"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  )
}
