'use client'

import { useState } from 'react'
import { Upload, Loader2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  onUpload: (code: string) => void
  isLoading?: boolean
}

export function DesignUploader({ onUpload, isLoading }: Props) {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [converting, setConverting] = useState(false)

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleConvert = async () => {
    if (!uploadedImage) return

    setConverting(true)
    try {
      const response = await fetch('/api/v0/design-to-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: uploadedImage }),
      })

      if (!response.ok) throw new Error('Conversion failed')

      const data = await response.json()
      onUpload(data.code)
      setUploadedImage(null)
    } catch (error) {
      console.error('Conversion error:', error)
    } finally {
      setConverting(false)
    }
  }

  if (uploadedImage) {
    return (
      <div className="flex flex-col h-full p-4">
        <h3 className="font-semibold mb-4">Design Preview</h3>
        <div className="flex-1 mb-4 overflow-auto">
          <img
            src={uploadedImage}
            alt="Uploaded design"
            className="w-full h-auto rounded border border-border"
          />
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handleConvert}
            disabled={converting || isLoading}
            className="flex-1 gap-2"
          >
            {converting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Converting...
              </>
            ) : (
              'Convert to Code'
            )}
          </Button>
          <Button
            variant="outline"
            onClick={() => setUploadedImage(null)}
            className="gap-2"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full p-4">
      <h3 className="font-semibold mb-4">Design to Code</h3>
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`flex-1 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors ${
          dragActive
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-border hover:border-border/80'
        }`}
      >
        <Upload className="w-8 h-8 text-muted-foreground mb-2" />
        <p className="text-sm font-medium mb-1">Drop your design here</p>
        <p className="text-xs text-muted-foreground text-center">
          or click to select a file (PNG, JPG, etc.)
        </p>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          className="hidden"
          id="design-upload"
        />
        <label htmlFor="design-upload" className="cursor-pointer mt-4">
          <Button size="sm" type="button">
            Select File
          </Button>
        </label>
      </div>
    </div>
  )
}
