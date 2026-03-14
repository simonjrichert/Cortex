'use client'

import { Button } from '@/components/ui/button'
import { useModelPickerStore } from '@/lib/model-picker-store'
import { QUESTIONS } from '@/lib/model-picker-types'
import { useTypingAnimation } from '@/hooks/use-typing-animation'
import { cn } from '@/lib/utils'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function QuestionPanel() {
  const {
    currentStep,
    answers,
    setAnswer,
    nextStep,
    previousStep,
  } = useModelPickerStore()

  const currentQuestion = QUESTIONS[currentStep]
  const currentAnswer = answers[currentQuestion.id as keyof typeof answers]

  const { displayedText, isTyping } = useTypingAnimation(currentQuestion.text, 25)

  const handleSelect = (value: string) => {
    setAnswer(currentQuestion.id, value)
  }

  const canProceed = currentAnswer !== null

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-medium text-accent-foreground">
            {currentStep + 1}
          </div>
          <span className="text-sm text-muted-foreground">
            of {QUESTIONS.length}
          </span>
        </div>
        <div className="flex gap-1">
          {QUESTIONS.map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-1.5 w-6 rounded-full transition-colors',
                i < currentStep
                  ? 'bg-accent'
                  : i === currentStep
                    ? 'bg-accent/60'
                    : 'bg-muted'
              )}
            />
          ))}
        </div>
      </div>

      {/* Question Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-6">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground min-h-[56px]">
            {displayedText}
            {isTyping && (
              <span className="inline-block w-0.5 h-5 bg-accent ml-0.5 animate-pulse" />
            )}
          </h2>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className={cn(
                'w-full rounded-lg border p-4 text-left transition-all',
                currentAnswer === option.value
                  ? 'border-accent bg-accent/10'
                  : 'border-border bg-card hover:border-muted-foreground/30 hover:bg-muted/30'
              )}
            >
              <div className="font-medium text-foreground">{option.label}</div>
              {option.description && (
                <div className="mt-1 text-sm text-muted-foreground">
                  {option.description}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-border p-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={previousStep}
          disabled={currentStep === 0}
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
        <Button
          onClick={nextStep}
          disabled={!canProceed}
          className="gap-1 bg-accent text-accent-foreground hover:bg-accent/90"
        >
          {currentStep === QUESTIONS.length - 1 ? 'See Results' : 'Next'}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
