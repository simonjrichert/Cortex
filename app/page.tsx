'use client'

import { PickerHeader } from '@/components/model-picker/picker-header'
import { QuestionPanel } from '@/components/model-picker/question-panel'
import { PreviewPanel } from '@/components/model-picker/preview-panel'
import { ResultsPanel } from '@/components/model-picker/results-panel'
import { useModelPickerStore } from '@/lib/model-picker-store'

export default function CortexPage() {
  const { isComplete } = useModelPickerStore()

  return (
    <div className="flex h-screen flex-col bg-background">
      <PickerHeader />
      
      {isComplete ? (
        <ResultsPanel />
      ) : (
        <div className="flex flex-1 overflow-hidden">
          {/* Left Panel - Questions */}
          <div className="flex flex-1 flex-col border-r border-border bg-card">
            <QuestionPanel />
          </div>
          
          {/* Right Panel - Live Preview */}
          <div className="w-[400px] flex-shrink-0">
            <PreviewPanel />
          </div>
        </div>
      )}
    </div>
  )
}
