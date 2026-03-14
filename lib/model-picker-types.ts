// Numeric 1-10 scoring system for all model capabilities

export interface LLMModel {
  id: string
  name: string
  provider: string
  region: 'US' | 'EU' | 'China'
  openSource: boolean
  thinkingModel: boolean
  primaryStrength: string
  
  // Numeric scores (1-10)
  math: number
  coding: number
  reasoning: number
  contextScore: number
  latencyScore: number
  costScore: number
  
  // Hosting
  selfHostable: boolean
  minVRAM?: number
  recommendedVRAM?: number
  
  notes: string
}

// Full model catalog with numeric 1-10 scores (authoritative source)
export const MODEL_CATALOG: LLMModel[] = [
  // OpenAI GPT-5 series
  { id: 'gpt-5.2', name: 'GPT-5.2', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Flagship-general', math: 10, coding: 10, reasoning: 10, contextScore: 9, latencyScore: 6, costScore: 5, selfHostable: false, notes: '400k context, up to 128k output tokens' },
  { id: 'gpt-5-mini', name: 'GPT-5 mini', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Cheap+Fast', math: 7, coding: 9, reasoning: 7, contextScore: 6, latencyScore: 9, costScore: 7, selfHostable: false, notes: 'Smaller GPT-5 tier' },
  { id: 'gpt-5-nano', name: 'GPT-5 nano', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Ultra-cheap', math: 5, coding: 7, reasoning: 5, contextScore: 5, latencyScore: 10, costScore: 9, selfHostable: false, notes: 'Smallest GPT-5 tier' },
  
  // OpenAI GPT-4.1 series
  { id: 'gpt-4.1', name: 'GPT-4.1', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'General+Coding', math: 9, coding: 9, reasoning: 9, contextScore: 10, latencyScore: 6, costScore: 5, selfHostable: false, notes: 'Strong up to 1M tokens' },
  { id: 'gpt-4.1-mini', name: 'GPT-4.1-mini', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Cost-effective', math: 7, coding: 9, reasoning: 7, contextScore: 10, latencyScore: 8, costScore: 7, selfHostable: false, notes: 'Best $/quality OpenAI family' },
  { id: 'gpt-4.1-nano', name: 'GPT-4.1-nano', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Ultra-fast cheap', math: 5, coding: 7, reasoning: 5, contextScore: 10, latencyScore: 10, costScore: 9, selfHostable: false, notes: 'Smallest GPT-4.1 tier' },
  
  // OpenAI o-series (reasoning)
  { id: 'o1', name: 'o1', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Deep reasoning', math: 9, coding: 9, reasoning: 10, contextScore: 7, latencyScore: 4, costScore: 1, selfHostable: false, notes: 'Reasoning model; 200k context' },
  { id: 'o3', name: 'o3', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Best reasoning', math: 10, coding: 10, reasoning: 10, contextScore: 7, latencyScore: 6, costScore: 1, selfHostable: false, notes: 'Reasoning model; large context + reasoning' },
  { id: 'o3-pro', name: 'o3-pro', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Hardest problems', math: 10, coding: 10, reasoning: 10, contextScore: 7, latencyScore: 4, costScore: 1, selfHostable: false, notes: '200k context; slow responses' },
  { id: 'o4-mini', name: 'o4-mini', provider: 'OpenAI', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Fast reasoning+vision', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 9, costScore: 7, selfHostable: false, notes: 'Small o-series; math/coding; image reasoning' },
  
  // Anthropic Claude
  { id: 'claude-sonnet-4.5', name: 'Claude Sonnet 4.5', provider: 'Anthropic', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Balanced dev+reasoning', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 3, selfHostable: false, notes: 'Extended Thinking; 1M beta' },
  { id: 'claude-sonnet-4', name: 'Claude Sonnet 4', provider: 'Anthropic', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Balanced dev', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 3, selfHostable: false, notes: 'Strong coding + reasoning' },
  { id: 'claude-opus-4.5', name: 'Claude Opus 4.5', provider: 'Anthropic', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Max reasoning', math: 10, coding: 10, reasoning: 10, contextScore: 7, latencyScore: 4, costScore: 1, selfHostable: false, notes: 'Top tier Claude; Extended Thinking' },
  { id: 'claude-opus-4', name: 'Claude Opus 4', provider: 'Anthropic', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Deep reasoning', math: 9, coding: 9, reasoning: 10, contextScore: 7, latencyScore: 4, costScore: 1, selfHostable: false, notes: 'Top reasoning tier' },
  { id: 'claude-haiku-4.5', name: 'Claude Haiku 4.5', provider: 'Anthropic', region: 'US', openSource: false, thinkingModel: true, primaryStrength: 'Speed+cost', math: 7, coding: 7, reasoning: 7, contextScore: 7, latencyScore: 10, costScore: 7, selfHostable: false, notes: 'Fast Claude; Extended Thinking (light)' },
  
  // Google Gemini
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro Preview', provider: 'Google', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'LongContext+multimodal', math: 9, coding: 9, reasoning: 9, contextScore: 10, latencyScore: 6, costScore: 7, selfHostable: false, notes: '~1M input / 65k output' },
  { id: 'gemini-3-flash', name: 'Gemini 3 Flash Preview', provider: 'Google', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Fast+LongContext', math: 7, coding: 9, reasoning: 7, contextScore: 10, latencyScore: 9, costScore: 9, selfHostable: false, notes: '~1M input / 65k output' },
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', provider: 'Google', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Speed+cost', math: 7, coding: 7, reasoning: 7, contextScore: 6, latencyScore: 9, costScore: 9, selfHostable: false, notes: 'Check Gemini page for limits' },
  
  // xAI Grok
  { id: 'grok-4', name: 'Grok-4', provider: 'xAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Frontier chat+tools', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 3, selfHostable: false, notes: 'Context 256k' },
  { id: 'grok-4.1-fast', name: 'Grok-4.1 Fast', provider: 'xAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'UltraLongContext fast', math: 9, coding: 9, reasoning: 9, contextScore: 10, latencyScore: 9, costScore: 3, selfHostable: false, notes: 'Context 2M' },
  { id: 'grok-3', name: 'Grok-3', provider: 'xAI', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'VeryLongContext', math: 9, coding: 9, reasoning: 9, contextScore: 9, latencyScore: 6, costScore: 5, selfHostable: false, notes: 'Context 1M' },
  
  // Meta Llama
  { id: 'llama-4-scout', name: 'Llama-4-Scout', provider: 'Meta', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'UltraLongContext OSS', math: 9, coding: 9, reasoning: 9, contextScore: 10, latencyScore: 4, costScore: 10, selfHostable: true, notes: '10M context; VRAM varies' },
  { id: 'llama-4-maverick', name: 'Llama-4-Maverick', provider: 'Meta', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Balanced frontier OSS', math: 9, coding: 9, reasoning: 9, contextScore: 9, latencyScore: 6, costScore: 10, selfHostable: true, notes: '1M context; VRAM varies' },
  { id: 'llama-3.1-405b', name: 'Llama-3.1-405B', provider: 'Meta', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Max OSS quality', math: 10, coding: 10, reasoning: 10, contextScore: 7, latencyScore: 4, costScore: 10, selfHostable: true, notes: 'Open weights; multi-GPU' },
  { id: 'llama-3.1-70b', name: 'Llama-3.1-70B', provider: 'Meta', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Best OSS all-rounder', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 10, selfHostable: true, minVRAM: 40, recommendedVRAM: 80, notes: '4-bit quant; 128k context' },
  { id: 'llama-3.1-8b', name: 'Llama-3.1-8B', provider: 'Meta', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Cheap OSS', math: 7, coding: 9, reasoning: 7, contextScore: 7, latencyScore: 9, costScore: 10, selfHostable: true, minVRAM: 6, recommendedVRAM: 12, notes: 'Consumer GPUs; 128k context' },
  
  // Mistral
  { id: 'open-mistral-7b', name: 'open-mistral-7b', provider: 'Mistral', region: 'EU', openSource: true, thinkingModel: false, primaryStrength: 'Edge+general', math: 7, coding: 7, reasoning: 7, contextScore: 5, latencyScore: 9, costScore: 10, selfHostable: true, minVRAM: 5, recommendedVRAM: 20, notes: 'VRAM 5-20GB; 32k context' },
  { id: 'open-mixtral-8x7b', name: 'open-mixtral-8x7b', provider: 'Mistral', region: 'EU', openSource: true, thinkingModel: false, primaryStrength: 'MoE balanced', math: 7, coding: 9, reasoning: 7, contextScore: 5, latencyScore: 6, costScore: 10, selfHostable: true, minVRAM: 24, recommendedVRAM: 48, notes: 'MoE; 32k context' },
  { id: 'open-mixtral-8x22b', name: 'open-mixtral-8x22b', provider: 'Mistral', region: 'EU', openSource: true, thinkingModel: false, primaryStrength: 'High-end OSS', math: 9, coding: 9, reasoning: 9, contextScore: 6, latencyScore: 4, costScore: 10, selfHostable: true, minVRAM: 48, recommendedVRAM: 80, notes: '64k context; strong math/coding' },
  { id: 'mistral-nemo-12b', name: 'Mistral NeMo 12B', provider: 'Mistral', region: 'EU', openSource: true, thinkingModel: false, primaryStrength: 'Small+128k ctx', math: 7, coding: 9, reasoning: 7, contextScore: 7, latencyScore: 9, costScore: 10, selfHostable: true, minVRAM: 10, recommendedVRAM: 24, notes: '128k context' },
  { id: 'mistral-small-3.2-24b', name: 'Mistral Small 3.2 24B', provider: 'Mistral', region: 'EU', openSource: true, thinkingModel: false, primaryStrength: 'Best mid-size EU', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 10, selfHostable: true, minVRAM: 16, recommendedVRAM: 48, notes: '128k context; strong 20-30B class' },
  { id: 'mistral-large-2', name: 'Mistral Large 2 (API)', provider: 'Mistral', region: 'EU', openSource: false, thinkingModel: false, primaryStrength: 'Enterprise general', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 5, selfHostable: false, notes: '128k context' },
  
  // Alibaba Qwen
  { id: 'qwen2.5-72b', name: 'Qwen2.5-72B', provider: 'Alibaba', region: 'China', openSource: true, thinkingModel: false, primaryStrength: 'Multilingual+coding', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 10, selfHostable: true, minVRAM: 48, recommendedVRAM: 80, notes: '131k context' },
  { id: 'qwen2.5-32b', name: 'Qwen2.5-32B', provider: 'Alibaba', region: 'China', openSource: true, thinkingModel: false, primaryStrength: 'Balanced self-host', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 10, selfHostable: true, minVRAM: 24, recommendedVRAM: 48, notes: '~128k context' },
  { id: 'qwen-max', name: 'Qwen-Max', provider: 'Alibaba', region: 'China', openSource: false, thinkingModel: false, primaryStrength: 'Enterprise API', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 5, selfHostable: false, notes: 'Closed API' },
  { id: 'qwen-plus', name: 'Qwen-Plus', provider: 'Alibaba', region: 'China', openSource: false, thinkingModel: false, primaryStrength: 'Budget API', math: 7, coding: 7, reasoning: 7, contextScore: 6, latencyScore: 9, costScore: 9, selfHostable: false, notes: 'Closed API' },
  
  // DeepSeek
  { id: 'deepseek-v3.2', name: 'DeepSeek-V3.2 (chat)', provider: 'DeepSeek', region: 'China', openSource: true, thinkingModel: false, primaryStrength: 'General+coding', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 10, selfHostable: true, notes: '128k context' },
  { id: 'deepseek-r1', name: 'DeepSeek-R1', provider: 'DeepSeek', region: 'China', openSource: true, thinkingModel: true, primaryStrength: 'Reasoning+math', math: 9, coding: 9, reasoning: 10, contextScore: 7, latencyScore: 4, costScore: 10, selfHostable: true, notes: 'Reasoning-focused; 128k context' },
  
  // 01AI
  { id: 'yi-34b', name: 'Yi-34B', provider: '01AI', region: 'China', openSource: true, thinkingModel: false, primaryStrength: 'Balanced OSS', math: 7, coding: 7, reasoning: 7, contextScore: 6, latencyScore: 6, costScore: 10, selfHostable: true, notes: 'Verify context' },
  
  // Microsoft Phi
  { id: 'phi-3-mini-128k', name: 'Phi-3-mini-128k', provider: 'Microsoft', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Edge+long ctx', math: 7, coding: 7, reasoning: 7, contextScore: 7, latencyScore: 10, costScore: 10, selfHostable: true, minVRAM: 4, recommendedVRAM: 8, notes: '128k variant' },
  { id: 'phi-3-medium-128k', name: 'Phi-3-medium-128k', provider: 'Microsoft', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Compact power', math: 7, coding: 7, reasoning: 7, contextScore: 7, latencyScore: 9, costScore: 10, selfHostable: true, minVRAM: 10, recommendedVRAM: 20, notes: '128k variant' },
  { id: 'phi-4', name: 'Phi-4', provider: 'Microsoft', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Small reasoning', math: 7, coding: 7, reasoning: 7, contextScore: 5, latencyScore: 9, costScore: 10, selfHostable: true, minVRAM: 10, recommendedVRAM: 20, notes: '16k context' },
  
  // Google Gemma
  { id: 'gemma-2-27b', name: 'Gemma-2-27B', provider: 'Google', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Research OSS', math: 7, coding: 7, reasoning: 7, contextScore: 3, latencyScore: 9, costScore: 10, selfHostable: true, minVRAM: 16, recommendedVRAM: 32, notes: '8k context' },
  { id: 'gemma-3-27b', name: 'Gemma-3-27B', provider: 'Google', region: 'US', openSource: true, thinkingModel: false, primaryStrength: '128k OSS', math: 9, coding: 9, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 10, selfHostable: true, minVRAM: 24, recommendedVRAM: 48, notes: '128k context' },
  
  // Cohere
  { id: 'command-a', name: 'Command A', provider: 'Cohere', region: 'US', openSource: false, thinkingModel: false, primaryStrength: 'Enterprise agents+RAG', math: 9, coding: 9, reasoning: 9, contextScore: 8, latencyScore: 6, costScore: 5, selfHostable: false, notes: '256k context' },
  { id: 'command-r-plus', name: 'Command R+ (08-2024)', provider: 'Cohere', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Enterprise RAG', math: 7, coding: 7, reasoning: 9, contextScore: 7, latencyScore: 6, costScore: 10, selfHostable: true, notes: '128k context' },
  { id: 'command-r', name: 'Command R (08-2024)', provider: 'Cohere', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Cheaper RAG', math: 7, coding: 7, reasoning: 7, contextScore: 7, latencyScore: 9, costScore: 10, selfHostable: true, notes: '128k context' },
  { id: 'command-r7b', name: 'Command R7B', provider: 'Cohere', region: 'US', openSource: true, thinkingModel: false, primaryStrength: 'Fast small RAG', math: 5, coding: 7, reasoning: 7, contextScore: 7, latencyScore: 10, costScore: 10, selfHostable: true, minVRAM: 6, recommendedVRAM: 12, notes: '128k context' },
]

// Questions for the model picker
export interface Question {
  id: string
  text: string
  options: { value: string; label: string; description?: string }[]
}

export const QUESTIONS: Question[] = [
  {
    id: 'primaryGoal',
    text: 'What is your primary use case?',
    options: [
      { value: 'coding', label: 'Coding & Development', description: 'Writing, reviewing, or debugging code' },
      { value: 'reasoning', label: 'Complex Reasoning', description: 'Math, logic, scientific analysis' },
      { value: 'writing', label: 'Writing & Content', description: 'Articles, emails, creative writing' },
      { value: 'chat', label: 'General Chat', description: 'Conversational AI assistant' },
      { value: 'rag', label: 'RAG & Document Q&A', description: 'Answering questions from documents' },
    ],
  },
  {
    id: 'budget',
    text: 'What is your budget priority?',
    options: [
      { value: 'free', label: 'Free / Self-hosted', description: 'Open source models only' },
      { value: 'low', label: 'Budget-conscious', description: 'Prefer cheaper API options' },
      { value: 'balanced', label: 'Balanced', description: 'Willing to pay for quality' },
      { value: 'unlimited', label: 'Best quality', description: 'Cost is not a concern' },
    ],
  },
  {
    id: 'latency',
    text: 'How important is response speed?',
    options: [
      { value: 'critical', label: 'Critical', description: 'Need sub-second responses' },
      { value: 'important', label: 'Important', description: 'Fast responses preferred' },
      { value: 'moderate', label: 'Moderate', description: 'Can wait a few seconds' },
      { value: 'flexible', label: 'Flexible', description: 'Quality over speed' },
    ],
  },
  {
    id: 'context',
    text: 'How much context do you need?',
    options: [
      { value: 'small', label: 'Small (< 32k)', description: 'Short conversations or documents' },
      { value: 'medium', label: 'Medium (32k-128k)', description: 'Longer documents or code files' },
      { value: 'large', label: 'Large (128k-500k)', description: 'Multiple documents or large codebases' },
      { value: 'massive', label: 'Massive (500k+)', description: 'Entire repositories or book-length docs' },
    ],
  },
  {
    id: 'openSource',
    text: 'Do you require open source models?',
    options: [
      { value: 'required', label: 'Required', description: 'Must be open weights' },
      { value: 'preferred', label: 'Preferred', description: 'Open source if quality matches' },
      { value: 'indifferent', label: 'No preference', description: 'Best model regardless of license' },
    ],
  },
  {
    id: 'hosting',
    text: 'How will you deploy the model?',
    options: [
      { value: 'api', label: 'API only', description: 'Use provider APIs' },
      { value: 'self-host', label: 'Self-hosted', description: 'Run on own hardware' },
      { value: 'either', label: 'Either works', description: 'Flexible deployment' },
    ],
  },
  {
    id: 'vram',
    text: 'If self-hosting, how much VRAM do you have?',
    options: [
      { value: 'na', label: 'N/A (API only)', description: 'Not self-hosting' },
      { value: 'low', label: '8GB or less', description: 'Consumer GPU' },
      { value: 'medium', label: '12-24GB', description: 'Gaming/prosumer GPU' },
      { value: 'high', label: '48GB+', description: 'Professional/multi-GPU' },
      { value: 'unlimited', label: '80GB+', description: 'Enterprise hardware' },
    ],
  },
  {
    id: 'region',
    text: 'Do you have data residency requirements?',
    options: [
      { value: 'us', label: 'US only', description: 'Data must stay in US' },
      { value: 'eu', label: 'EU only', description: 'GDPR compliance required' },
      { value: 'no-china', label: 'No China', description: 'Avoid Chinese providers' },
      { value: 'any', label: 'No restrictions', description: 'Any region is fine' },
    ],
  },
  {
    id: 'reasoning',
    text: 'Do you need deep reasoning capabilities?',
    options: [
      { value: 'essential', label: 'Essential', description: 'Complex multi-step reasoning required' },
      { value: 'helpful', label: 'Helpful', description: 'Nice to have for some tasks' },
      { value: 'unnecessary', label: 'Not needed', description: 'Simple tasks only' },
    ],
  },
  {
    id: 'mathCoding',
    text: 'How important are math and coding abilities?',
    options: [
      { value: 'critical', label: 'Critical', description: 'Primary use case' },
      { value: 'important', label: 'Important', description: 'Frequent use' },
      { value: 'moderate', label: 'Moderate', description: 'Occasional use' },
      { value: 'minimal', label: 'Minimal', description: 'Rarely needed' },
    ],
  },
  {
    id: 'multimodal',
    text: 'Do you need multimodal capabilities?',
    options: [
      { value: 'vision', label: 'Vision required', description: 'Need image understanding' },
      { value: 'preferred', label: 'Preferred', description: 'Nice to have' },
      { value: 'unnecessary', label: 'Not needed', description: 'Text only' },
    ],
  },
  {
    id: 'language',
    text: 'What languages do you need support for?',
    options: [
      { value: 'english', label: 'English only', description: 'Primary language' },
      { value: 'european', label: 'European languages', description: 'EN, DE, FR, ES, etc.' },
      { value: 'asian', label: 'Asian languages', description: 'CN, JP, KR included' },
      { value: 'multilingual', label: 'Multilingual', description: 'Wide language support' },
    ],
  },
]

export interface ScoredModel extends LLMModel {
  score: number
  matchReasons: string[]
  tradeoffs: string[]
}

export interface Answers {
  primaryGoal?: string
  budget?: string
  latency?: string
  context?: string
  openSource?: string
  hosting?: string
  vram?: string
  region?: string
  reasoning?: string
  mathCoding?: string
  multimodal?: string
  language?: string
}
