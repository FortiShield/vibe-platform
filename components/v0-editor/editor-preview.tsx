'use client'

import { Loader2, RotateCw, Smartphone, Monitor } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'
import { Button } from '@/components/ui/button'

interface Props {
  code: string
  isLoading?: boolean
}

export function EditorPreview({ code, isLoading }: Props) {
  const [error, setError] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop')
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    setError(null)
  }, [code])

  useEffect(() => {
    if (!code || !iframeRef.current) return

    try {
      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <script crossorigin src="https://unpkg.com/react@19/umd/react.production.min.js"></script>
            <script crossorigin src="https://unpkg.com/react-dom@19/umd/react-dom.production.min.js"></script>
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              body { margin: 0; padding: 16px; background: #0f0f0f; }
              .preview-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; }
            </style>
          </head>
          <body>
            <div id="root" class="preview-container"></div>
            <script>
              try {
                const Component = (function() {
                  ${code}
                  return window.exports?.default || Component
                })()
                
                const root = ReactDOM.createRoot(document.getElementById('root'))
                if (Component && typeof Component === 'function') {
                  root.render(React.createElement(Component))
                } else {
                  document.getElementById('root').innerHTML = '<p style="color: red;">Invalid component</p>'
                }
              } catch (e) {
                document.getElementById('root').innerHTML = '<p style="color: red;">Error: ' + e.message + '</p>'
              }
            </script>
          </body>
        </html>
      `
      const blob = new Blob([html], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      iframeRef.current.src = url
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error')
    }
  }, [code])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
          <p className="text-sm text-muted-foreground">Generating component...</p>
        </div>
      </div>
    )
  }

  if (!code) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Generate a component from the prompt to see preview
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center max-w-md">
          <p className="text-sm text-red-400 mb-2">Preview Error</p>
          <p className="text-xs text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col bg-slate-950">
      {/* Preview toolbar */}
      <div className="border-b border-border px-4 py-2 flex gap-2 items-center bg-background/80 backdrop-blur-sm">
        <Button
          size="sm"
          variant={viewMode === 'desktop' ? 'default' : 'outline'}
          onClick={() => setViewMode('desktop')}
          className="gap-2"
        >
          <Monitor className="w-4 h-4" />
          Desktop
        </Button>
        <Button
          size="sm"
          variant={viewMode === 'mobile' ? 'default' : 'outline'}
          onClick={() => setViewMode('mobile')}
          className="gap-2"
        >
          <Smartphone className="w-4 h-4" />
          Mobile
        </Button>
        <div className="ml-auto">
          <Button
            size="sm"
            variant="outline"
            onClick={() => iframeRef.current?.contentWindow?.location.reload()}
            className="gap-2"
          >
            <RotateCw className="w-4 h-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Preview area */}
      <div className="flex-1 overflow-auto flex items-center justify-center">
        <div
          className={`bg-slate-900 ${
            viewMode === 'mobile' ? 'w-96 h-full' : 'w-full'
          } relative`}
        >
          <iframe
            ref={iframeRef}
            className="w-full h-full border-none"
            title="Component Preview"
            sandbox="allow-scripts"
          />
        </div>
      </div>
    </div>
  )
}
