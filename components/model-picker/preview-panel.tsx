'use client'

import { useModelPickerStore } from '@/lib/model-picker-store'
import { cn } from '@/lib/utils'
import { Zap, DollarSign, Clock, FileText, Brain } from 'lucide-react'

// Convert numeric costScore (1-10, higher = cheaper) to visual indicator
// Tier 0 (Free/OSS) = 10, Tier 1 (Ultra-cheap) = 9, Tier 2 (Cheap) = 7,
// Tier 3 (Mid) = 5, Tier 4 (High) = 3, Tier 5 (Most expensive) = 1
function CostIndicator({ costScore }: { costScore: number }) {
  if (costScore === 10) {
    return <span className="text-xs text-green-500">Free</span>
  }
  if (costScore >= 9) {
    return <span className="text-xs text-green-400">Ultra-cheap</span>
  }
  
  // Invert for visual (more $ = more expensive)
  const expensiveness = costScore <= 2 ? 4 : costScore <= 4 ? 3 : costScore <= 6 ? 2 : 1
  
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4].map((i) => (
        <DollarSign
          key={i}
          className={cn(
            'h-3 w-3',
            i <= expensiveness ? 'text-foreground' : 'text-muted-foreground/30'
          )}
        />
      ))}
    </div>
  )
}

// Convert numeric latencyScore (1-10, higher = faster) to label
function getLatencyLabel(score: number): string {
  if (score >= 9) return 'Very Fast'
  if (score >= 7) return 'Fast'
  if (score >= 5) return 'Medium'
  return 'Slow'
}

// Convert numeric contextScore (1-10) to readable label
function getContextLabel(score: number): string {
  if (score >= 9) return '500k+'
  if (score >= 7) return '128k+'
  if (score >= 5) return '32k+'
  return '<32k'
}

export function PreviewPanel() {
  const { isComplete, getLiveScores } = useModelPickerStore()
  const previewScores = getLiveScores().slice(0, 8)

  if (isComplete) {
    return (
      <div className="flex h-full items-center justify-center bg-card p-6">
        <div className="text-center text-muted-foreground">
          <Zap className="mx-auto mb-3 h-8 w-8" />
          <p>Scroll down to see your recommendations</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-card">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Zap className="h-4 w-4 text-accent" />
        <h2 className="text-sm font-medium text-foreground">Model Fit Preview</h2>
      </div>

      {/* Live Preview */}
      <div className="flex-1 overflow-y-auto p-4">
        <p className="mb-4 text-xs text-muted-foreground">
          Live scoring based on your answers ({previewScores.length} models match)
        </p>
        <div className="space-y-3">
          {previewScores.map((scoredModel, index) => {
            // Normalize score to percentage (rough max ~150)
            const displayScore = Math.min(Math.round((scoredModel.score / 150) * 100), 100)
            
            return (
              <div
                key={scoredModel.id}
                className={cn(
                  'rounded-lg border p-3 transition-all',
                  index === 0
                    ? 'border-accent/50 bg-accent/5'
                    : 'border-border bg-muted/20'
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground text-sm">
                        {scoredModel.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {scoredModel.provider}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-accent">{displayScore}%</div>
                  </div>
                </div>

                {/* Score bar */}
                <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-300"
                    style={{ width: `${displayScore}%` }}
                  />
                </div>

                {/* Quick stats using numeric scores */}
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <CostIndicator costScore={scoredModel.costScore} />
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {getLatencyLabel(scoredModel.latencyScore)}
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {getContextLabel(scoredModel.contextScore)}
                  </div>
                  {scoredModel.thinkingModel && (
                    <span className="flex items-center gap-1 rounded bg-accent/20 px-1.5 py-0.5 text-accent">
                      <Brain className="h-3 w-3" />
                      Reasoning
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
