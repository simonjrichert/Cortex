'use client'

import { Button } from '@/components/ui/button'
import { useModelPickerStore } from '@/lib/model-picker-store'
import { Sparkles, RotateCcw } from 'lucide-react'

export function PickerHeader() {
  const { reset, currentStep, isComplete } = useModelPickerStore()

  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
          <Sparkles className="h-4 w-4 text-accent-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-foreground">Cortex</h1>
          <p className="text-xs text-muted-foreground">
            Find the best LLM for your use case
          </p>
        </div>
      </div>

      {(currentStep > 0 || isComplete) && (
        <Button
          variant="ghost"
          size="sm"
          onClick={reset}
          className="gap-2 text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
          Start Over
        </Button>
      )}
    </header>
  )
}
