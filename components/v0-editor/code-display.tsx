'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Copy, Download, Check } from 'lucide-react'
import { SyntaxHighlighter } from '@/components/syntax-highlighter'

interface Props {
  code: string
}

export function CodeDisplay({ code }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (code) {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownload = () => {
    if (code) {
      const element = document.createElement('a')
      element.setAttribute(
        'href',
        'data:text/plain;charset=utf-8,' + encodeURIComponent(code)
      )
      element.setAttribute('download', 'component.tsx')
      element.style.display = 'none'
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
    }
  }

  if (!code) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-sm text-muted-foreground">
          Generated code will appear here
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="border-b border-border px-4 py-2 flex gap-2 bg-background/50">
        <Button
          size="sm"
          variant="outline"
          onClick={handleCopy}
          className="gap-2"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy
            </>
          )}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={handleDownload}
          className="gap-2"
        >
          <Download className="w-4 h-4" />
          Download
        </Button>
      </div>

      {/* Code display */}
      <div className="flex-1 overflow-auto">
        <SyntaxHighlighter
          language="typescript"
          code={code}
          className="p-4 text-sm"
        />
      </div>
    </div>
  )
}
