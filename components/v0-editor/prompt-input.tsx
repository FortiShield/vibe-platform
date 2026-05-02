'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { SendIcon, Loader2 } from 'lucide-react'
import type { GeneratedComponent } from './v0-editor'

const EXAMPLE_PROMPTS = [
  'Create a modern login form with email and password fields',
  'Build a product card component with image and price',
  'Design a navigation bar with logo and menu items',
  'Create a hero section with CTA button',
  'Build a testimonial carousel',
]

interface Props {
  onSubmit: (prompt: string) => void
  isLoading: boolean
  history: GeneratedComponent[]
}

export function PromptInput({ onSubmit, isLoading, history }: Props) {
  const [prompt, setPrompt] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (prompt.trim()) {
      onSubmit(prompt)
      setPrompt('')
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Input area */}
      <div className="flex-1 flex flex-col p-4 overflow-hidden">
        {prompt === '' && history.length === 0 ? (
          <div className="flex flex-col justify-center items-start h-full gap-4">
            <div>
              <h2 className="text-sm font-semibold mb-3 text-foreground">
                Examples
              </h2>
              <ul className="space-y-2">
                {EXAMPLE_PROMPTS.map((example, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => onSubmit(example)}
                      disabled={isLoading}
                      className="text-left text-xs px-3 py-2 rounded border border-dashed border-border hover:bg-secondary/50 hover:border-border/80 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 w-full"
                    >
                      {example}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-auto mb-4">
            <div className="space-y-3">
              {history.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded border border-border bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors text-xs"
                  onClick={() => onSubmit(item.prompt)}
                >
                  <p className="text-muted-foreground">{item.prompt}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-border">
        <div className="flex flex-col gap-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the component you want to create..."
            className="text-sm p-3 rounded border border-border bg-background resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-24"
            disabled={isLoading}
          />
          <Button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <SendIcon className="w-4 h-4" />
                Generate
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
