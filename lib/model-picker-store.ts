import { create } from 'zustand'
import { MODEL_CATALOG, QUESTIONS, type LLMModel, type ScoredModel, type Answers } from './model-picker-types'

interface ModelPickerStore {
  currentStep: number
  answers: Answers
  isComplete: boolean
  recommendations: ScoredModel[]

  setAnswer: (questionId: string, value: string) => void
  nextStep: () => void
  previousStep: () => void
  reset: () => void
  calculateRecommendations: () => void
  getLiveScores: () => ScoredModel[]
}

// STEP 1: Hard filters - eliminate models based on constraints
function applyHardFilters(models: LLMModel[], answers: Answers): LLMModel[] {
  let filtered = [...models]

  // Region filter
  if (answers.region === 'us') {
    filtered = filtered.filter(m => m.region === 'US')
  } else if (answers.region === 'eu') {
    filtered = filtered.filter(m => m.region === 'EU' || (m.openSource && m.region === 'US'))
  } else if (answers.region === 'no-china') {
    filtered = filtered.filter(m => m.region !== 'China')
  }

  // Open-source filter
  if (answers.openSource === 'required') {
    filtered = filtered.filter(m => m.openSource)
  }

  // Self-hosting filter
  if (answers.hosting === 'self-host') {
    filtered = filtered.filter(m => m.selfHostable)
  } else if (answers.hosting === 'api') {
    // API-only: prefer non-self-hostable, but don't exclude OSS models available via API
  }

  // VRAM filter (only for self-hosting)
  if (answers.hosting === 'self-host' && answers.vram && answers.vram !== 'na') {
    const vramLimit = answers.vram === 'low' ? 8 
      : answers.vram === 'medium' ? 24 
      : answers.vram === 'high' ? 48 
      : 999 // unlimited
    
    filtered = filtered.filter(m => !m.minVRAM || m.minVRAM <= vramLimit)
  }

  // If fewer than 3 models remain, relax filters gradually
  if (filtered.length < 3) {
    filtered = [...models]
    // Only apply region filter
    if (answers.region === 'us') {
      filtered = filtered.filter(m => m.region === 'US')
    } else if (answers.region === 'eu') {
      filtered = filtered.filter(m => m.region === 'EU' || m.openSource)
    } else if (answers.region === 'no-china') {
      filtered = filtered.filter(m => m.region !== 'China')
    }
  }

  return filtered
}

// STEP 2: Weighted scoring using numeric 1-10 values
function scoreModels(models: LLMModel[], answers: Answers): ScoredModel[] {
  return models.map((model) => {
    let score = 50 // Base score
    const reasons: string[] = []
    const tradeoffs: string[] = []

    // Primary goal scoring - uses numeric scores directly
    if (answers.primaryGoal === 'coding') {
      score += model.coding * 3 // Max +30
      if (model.coding >= 9) {
        reasons.push(`Excellent coding (${model.coding}/10)`)
      } else if (model.coding < 7) {
        tradeoffs.push(`Lower coding ability (${model.coding}/10)`)
      }
    } else if (answers.primaryGoal === 'reasoning') {
      score += model.reasoning * 2 // Max +20
      score += model.math * 1.5 // Max +15
      if (model.thinkingModel) {
        score += 20
        reasons.push('Dedicated thinking/reasoning model')
      }
      if (model.reasoning >= 9) {
        reasons.push(`Strong reasoning (${model.reasoning}/10)`)
      }
    } else if (answers.primaryGoal === 'rag') {
      score += model.contextScore * 2.5 // Max +25
      score += model.reasoning * 1 // Max +10
      if (model.contextScore >= 8) {
        reasons.push(`Large context window (${model.contextScore}/10)`)
      }
      if (model.primaryStrength.toLowerCase().includes('rag')) {
        score += 15
        reasons.push('Optimized for RAG workflows')
      }
    } else if (answers.primaryGoal === 'writing' || answers.primaryGoal === 'chat') {
      score += model.reasoning * 1.5
      score += model.latencyScore * 2
      if (model.latencyScore >= 8) {
        reasons.push('Fast response times')
      }
    }

    // Budget scoring - uses costScore (1-10, higher = cheaper/free)
    if (answers.budget === 'free') {
      if (model.costScore === 10) {
        score += 30
        reasons.push('Free / open source')
      } else if (model.costScore >= 6) {
        score += 15
      } else {
        score -= 10
        tradeoffs.push('Requires API costs')
      }
    } else if (answers.budget === 'low') {
      score += model.costScore * 2 // Max +20
      if (model.costScore <= 5) {
        tradeoffs.push('Higher cost tier')
      }
    } else if (answers.budget === 'unlimited') {
      // Boost quality metrics instead
      score += model.reasoning * 1.5
      score += model.coding * 1.5
    }

    // Latency scoring - uses latencyScore (1-10, higher = faster)
    if (answers.latency === 'critical') {
      score += model.latencyScore * 3 // Max +30
      if (model.latencyScore >= 9) {
        reasons.push(`Ultra-fast responses (${model.latencyScore}/10)`)
      } else if (model.latencyScore <= 4) {
        score -= 10
        tradeoffs.push('Slower response times')
      }
    } else if (answers.latency === 'important') {
      score += model.latencyScore * 2
      if (model.latencyScore >= 8) {
        reasons.push('Fast response times')
      }
    } else if (answers.latency === 'flexible') {
      // Quality over speed - boost thinking models
      if (model.thinkingModel) {
        score += 10
        reasons.push('Worth the wait for deep reasoning')
      }
    }

    // Context scoring - uses contextScore (1-10)
    if (answers.context === 'massive') {
      score += model.contextScore * 3 // Max +30
      if (model.contextScore >= 9) {
        reasons.push(`Massive context support (${model.contextScore}/10)`)
      } else if (model.contextScore < 7) {
        tradeoffs.push('Limited context window')
      }
    } else if (answers.context === 'large') {
      score += model.contextScore * 2
      if (model.contextScore >= 8) {
        reasons.push('Large context support')
      }
    } else if (answers.context === 'medium') {
      score += model.contextScore * 1
    }

    // Open source preference (soft scoring)
    if (answers.openSource === 'preferred' && model.openSource) {
      score += 10
      reasons.push('Open source / open weights')
    }

    // Deep reasoning requirement
    if (answers.reasoning === 'essential') {
      score += model.reasoning * 2 // Max +20
      if (model.thinkingModel) {
        score += 25
        reasons.push('Extended thinking capabilities')
      }
      if (model.reasoning < 8 && !model.thinkingModel) {
        tradeoffs.push('May struggle with complex reasoning')
      }
    } else if (answers.reasoning === 'helpful') {
      score += model.reasoning * 1
      if (model.thinkingModel) {
        score += 10
      }
    }

    // Math/coding importance - uses numeric scores
    if (answers.mathCoding === 'critical') {
      score += model.math * 2 // Max +20
      score += model.coding * 2 // Max +20
      if (model.math >= 9 && model.coding >= 9) {
        reasons.push(`Excellent math (${model.math}/10) & coding (${model.coding}/10)`)
      }
    } else if (answers.mathCoding === 'important') {
      score += model.math * 1
      score += model.coding * 1
    }

    // Self-hosting bonus
    if (answers.hosting === 'self-host' && model.selfHostable) {
      score += 5
      if (model.openSource) {
        reasons.push('Self-hostable open-source')
      }
    }

    // Add primary strength as context
    if (reasons.length < 3) {
      reasons.push(`Designed for: ${model.primaryStrength}`)
    }

    return {
      ...model,
      score: Math.round(score),
      matchReasons: [...new Set(reasons)].slice(0, 4),
      tradeoffs: [...new Set(tradeoffs)].slice(0, 3),
    }
  }).sort((a, b) => b.score - a.score)
}

// Quick scoring for live preview
function getQuickScores(answers: Answers): ScoredModel[] {
  const filtered = applyHardFilters(MODEL_CATALOG, answers)
  
  return filtered.map((model) => {
    let score = 50

    // Quick scoring based on answered questions
    if (answers.primaryGoal === 'coding') score += model.coding * 2
    if (answers.primaryGoal === 'reasoning') {
      score += model.reasoning * 2
      if (model.thinkingModel) score += 15
    }
    if (answers.primaryGoal === 'rag') score += model.contextScore * 2

    if (answers.budget === 'free' && model.costScore === 10) score += 20
    if (answers.budget === 'low') score += model.costScore * 1.5

    if (answers.latency === 'critical') score += model.latencyScore * 2
    if (answers.latency === 'important') score += model.latencyScore * 1

    if (answers.context === 'massive') score += model.contextScore * 2
    if (answers.context === 'large') score += model.contextScore * 1.5

    if (answers.reasoning === 'essential' && model.thinkingModel) score += 15
    if (answers.mathCoding === 'critical') {
      score += model.math * 1.5
      score += model.coding * 1.5
    }

    return {
      ...model,
      score: Math.round(Math.min(score, 150)),
      matchReasons: [],
      tradeoffs: [],
    }
  }).sort((a, b) => b.score - a.score)
}

export const useModelPickerStore = create<ModelPickerStore>((set, get) => ({
  currentStep: 0,
  answers: {},
  isComplete: false,
  recommendations: [],

  setAnswer: (questionId, value) => {
    set((state) => ({
      answers: {
        ...state.answers,
        [questionId]: value,
      },
    }))
  },

  nextStep: () => {
    const { currentStep, calculateRecommendations } = get()
    if (currentStep < QUESTIONS.length - 1) {
      set({ currentStep: currentStep + 1 })
    } else {
      calculateRecommendations()
      set({ isComplete: true })
    }
  },

  previousStep: () => {
    const { currentStep } = get()
    if (currentStep > 0) {
      set({ currentStep: currentStep - 1, isComplete: false })
    }
  },

  reset: () => {
    set({
      currentStep: 0,
      answers: {},
      isComplete: false,
      recommendations: [],
    })
  },

  calculateRecommendations: () => {
    const { answers } = get()
    const filtered = applyHardFilters(MODEL_CATALOG, answers)
    const recommendations = scoreModels(filtered, answers)
    set({ recommendations })
  },

  getLiveScores: () => {
    const { answers } = get()
    return getQuickScores(answers)
  },
}))
