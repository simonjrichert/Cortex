'use client'

import { Button } from '@/components/ui/button'
import { useModelPickerStore } from '@/lib/model-picker-store'
import { useTypingAnimation } from '@/hooks/use-typing-animation'
import { cn } from '@/lib/utils'
import {
  Trophy,
  Medal,
  Award,
  RotateCcw,
  Check,
  AlertTriangle,
  Sparkles,
  DollarSign,
  Clock,
  FileText,
  Server,
  Globe,
  Brain,
  Code,
  Calculator,
} from 'lucide-react'
import type { ScoredModel } from '@/lib/model-picker-types'

// Convert numeric costScore (1-10, higher = cheaper) to label
// Tier 0 = 10, Tier 1 = 9, Tier 2 = 7, Tier 3 = 5, Tier 4 = 3, Tier 5 = 1
function getCostLabel(score: number): string {
  if (score === 10) return 'Free (OSS)'
  if (score >= 9) return 'Ultra-cheap'
  if (score >= 7) return 'Budget-friendly'
  if (score >= 5) return 'Mid-cost'
  if (score >= 3) return 'Expensive'
  return 'Very expensive'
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
  if (score >= 10) return '1M+ tokens'
  if (score >= 9) return '500k+ tokens'
  if (score >= 7) return '128k+ tokens'
  if (score >= 5) return '32k+ tokens'
  return '<32k tokens'
}

function ModelCard({
  entry,
  rank,
}: {
  entry: ScoredModel
  rank: 1 | 2 | 3
}) {
  const { matchReasons, tradeoffs } = entry

  const rankConfig = {
    1: {
      icon: Trophy,
      label: 'Best Match',
      bgClass: 'bg-accent/10 border-accent',
      iconClass: 'text-accent',
    },
    2: {
      icon: Medal,
      label: 'Runner Up',
      bgClass: 'bg-muted/30 border-border',
      iconClass: 'text-muted-foreground',
    },
    3: {
      icon: Award,
      label: 'Alternative',
      bgClass: 'bg-muted/20 border-border',
      iconClass: 'text-muted-foreground',
    },
  }

  const config = rankConfig[rank]
  const RankIcon = config.icon

  const explanation = rank === 1 && matchReasons.length > 0
    ? `${entry.name} is your best match because ${matchReasons.slice(0, 2).join(' and ').toLowerCase()}. ${entry.notes}`
    : ''

  const { displayedText, isTyping } = useTypingAnimation(explanation, 15)

  return (
    <div
      className={cn(
        'rounded-xl border p-5 transition-all',
        config.bgClass
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-lg',
              rank === 1 ? 'bg-accent' : 'bg-muted'
            )}
          >
            <RankIcon
              className={cn(
                'h-5 w-5',
                rank === 1 ? 'text-accent-foreground' : config.iconClass
              )}
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-foreground">
                {entry.name}
              </span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                {entry.provider}
              </span>
              {entry.thinkingModel && (
                <span className="flex items-center gap-1 rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">
                  <Brain className="h-3 w-3" />
                  Reasoning
                </span>
              )}
            </div>
            <span className="text-xs text-muted-foreground">{config.label}</span>
          </div>
        </div>
      </div>

      {/* Typing explanation for #1 */}
      {rank === 1 && explanation && (
        <div className="mt-4 rounded-lg bg-muted/50 p-3">
          <div className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <p className="text-sm text-foreground min-h-[40px]">
              {displayedText}
              {isTyping && (
                <span className="inline-block w-0.5 h-4 bg-accent ml-0.5 animate-pulse" />
              )}
            </p>
          </div>
        </div>
      )}

      {/* Model stats with numeric scores */}
      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
          <DollarSign className="h-3 w-3" />
          {getCostLabel(entry.costScore)}
        </div>
        <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
          <Clock className="h-3 w-3" />
          {getLatencyLabel(entry.latencyScore)}
        </div>
        <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
          <FileText className="h-3 w-3" />
          {getContextLabel(entry.contextScore)}
        </div>
        <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
          <Globe className="h-3 w-3" />
          {entry.region}
        </div>
        <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
          <Code className="h-3 w-3" />
          Coding: {entry.coding}/10
        </div>
        <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
          <Calculator className="h-3 w-3" />
          Math: {entry.math}/10
        </div>
        {entry.selfHostable && (
          <div className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
            <Server className="h-3 w-3" />
            Self-hostable
            {entry.minVRAM && ` (${entry.minVRAM}GB+ VRAM)`}
          </div>
        )}
      </div>

      {/* Reasons */}
      {matchReasons.length > 0 && (
        <div className="mt-4 space-y-1.5">
          {matchReasons.slice(0, 4).map((reason, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-foreground">
              <Check className="h-4 w-4 shrink-0 text-green-500" />
              {reason}
            </div>
          ))}
        </div>
      )}

      {/* Tradeoffs */}
      {tradeoffs.length > 0 && (
        <div className="mt-3 space-y-1.5">
          {tradeoffs.slice(0, 3).map((tradeoff, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <AlertTriangle className="h-4 w-4 shrink-0 text-yellow-500/70" />
              {tradeoff}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function ResultsPanel() {
  const { recommendations, reset } = useModelPickerStore()

  const top3 = recommendations.slice(0, 3)

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Your Model Recommendations
          </h2>
          <p className="mt-1 text-muted-foreground">
            Based on your answers, here are the best models for you
          </p>
        </div>
        <Button variant="outline" onClick={reset} className="gap-2 bg-transparent">
          <RotateCcw className="h-4 w-4" />
          Start Over
        </Button>
      </div>

      {/* Model Cards */}
      <div className="space-y-4">
        {top3.map((entry, index) => (
          <ModelCard
            key={entry.id}
            entry={entry}
            rank={(index + 1) as 1 | 2 | 3}
          />
        ))}
      </div>

      {/* All filtered models count */}
      <p className="text-center text-sm text-muted-foreground">
        {recommendations.length} models matched your criteria
      </p>
    </div>
  )
}
