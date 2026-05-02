'use client'

import { useState } from 'react'
import { PromptInput } from './prompt-input'
import { EditorPreview } from './editor-preview'
import { CodeDisplay } from './code-display'
import { ComponentLibrary } from './component-library'
import { DesignUploader } from './design-uploader'

export interface GeneratedComponent {
  id: string
  prompt: string
  code: string
  description: string
  createdAt: Date
}

export function V0Editor() {
  const [activeTab, setActiveTab] = useState<'editor' | 'library' | 'design'>('editor')
  const [generatedCode, setGeneratedCode] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [previewKey, setPreviewKey] = useState(0)
  const [componentHistory, setComponentHistory] = useState<GeneratedComponent[]>([])

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true)
    try {
      // Call the generation API
      const response = await fetch('/api/v0/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })

      if (!response.ok) throw new Error('Generation failed')

      const data = await response.json()
      setGeneratedCode(data.code)
      setPreviewKey((k) => k + 1)

      // Add to history
      const newComponent: GeneratedComponent = {
        id: Date.now().toString(),
        prompt,
        code: data.code,
        description: data.description || '',
        createdAt: new Date(),
      }
      setComponentHistory((prev) => [newComponent, ...prev])
    } catch (error) {
      console.error('Generation error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectFromLibrary = (code: string) => {
    setGeneratedCode(code)
    setPreviewKey((k) => k + 1)
    setActiveTab('editor')
  }

  return (
    <div className="h-screen w-full overflow-hidden bg-background">
      {/* Top header */}
      <header className="border-b border-border h-14 px-4 flex items-center justify-between bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
            <span className="text-white text-sm font-bold">v0</span>
          </div>
          <h1 className="font-semibold text-sm">UI Generator</h1>
        </div>
        <div className="text-xs text-muted-foreground">
          {componentHistory.length} generated
        </div>
      </header>

      {/* Tab navigation */}
      <div className="border-b border-border bg-background/50 px-4 flex gap-4 h-10">
        <button
          onClick={() => setActiveTab('editor')}
          className={`text-sm px-2 py-1 border-b-2 transition-colors ${
            activeTab === 'editor'
              ? 'border-blue-500 text-foreground'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Text-to-Code
        </button>
        <button
          onClick={() => setActiveTab('library')}
          className={`text-sm px-2 py-1 border-b-2 transition-colors ${
            activeTab === 'library'
              ? 'border-blue-500 text-foreground'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Component Library
        </button>
        <button
          onClick={() => setActiveTab('design')}
          className={`text-sm px-2 py-1 border-b-2 transition-colors ${
            activeTab === 'design'
              ? 'border-blue-500 text-foreground'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Design to Code
        </button>
      </div>

      {/* Main content */}
      {activeTab === 'editor' ? (
        <div className="flex h-[calc(100vh-120px)] gap-0 overflow-hidden">
          {/* Left panel - Input */}
          <div className="w-2/5 border-r border-border flex flex-col bg-background">
            <PromptInput
              onSubmit={handleGenerate}
              isLoading={isLoading}
              history={componentHistory}
            />
          </div>

          {/* Right panel - Preview and Code */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Preview section */}
            <div className="flex-1 border-b border-border overflow-auto bg-slate-950">
              <EditorPreview
                code={generatedCode}
                key={previewKey}
                isLoading={isLoading}
              />
            </div>

            {/* Code section */}
            <div className="flex-1 overflow-auto bg-background">
              <CodeDisplay code={generatedCode} />
            </div>
          </div>
        </div>
      ) : activeTab === 'library' ? (
        <div className="h-[calc(100vh-120px)] overflow-auto">
          <ComponentLibrary onSelect={handleSelectFromLibrary} />
        </div>
      ) : (
        <div className="flex h-[calc(100vh-120px)] gap-0 overflow-hidden">
          {/* Left panel - Design Upload */}
          <div className="w-2/5 border-r border-border flex flex-col bg-background overflow-auto">
            <DesignUploader
              onUpload={(code) => {
                setGeneratedCode(code)
                setPreviewKey((k) => k + 1)
                setActiveTab('editor')
              }}
              isLoading={isLoading}
            />
          </div>

          {/* Right panel - Preview and Code */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Preview section */}
            <div className="flex-1 border-b border-border overflow-auto bg-slate-950">
              <EditorPreview
                code={generatedCode}
                key={previewKey}
                isLoading={isLoading}
              />
            </div>

            {/* Code section */}
            <div className="flex-1 overflow-auto bg-background">
              <CodeDisplay code={generatedCode} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
