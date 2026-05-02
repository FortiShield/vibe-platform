# v0 Clone - API Usage Examples

## Generate Component from Text Prompt

### Request
```bash
curl -X POST http://localhost:3000/api/v0/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Create a beautiful hero section with a title, subtitle, and two call-to-action buttons"
  }'
```

### JavaScript/TypeScript
```typescript
async function generateComponent(prompt: string) {
  const response = await fetch('/api/v0/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  })
  
  const data = await response.json()
  return data.code
}

// Usage
const code = await generateComponent('Create a login form')
console.log(code)
```

### React Hook Usage (From v0 Editor)
```typescript
import { useState } from 'react'

function ComponentGenerator() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGenerate = async (prompt: string) => {
    setLoading(true)
    try {
      const response = await fetch('/api/v0/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })
      const data = await response.json()
      setCode(data.code)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button onClick={() => handleGenerate('Create a button')}>
        Generate
      </button>
      {code && <pre>{code}</pre>}
    </div>
  )
}
```

## Response Format

### Success Response (200)
```json
{
  "code": "export default function HeroSection() {\n  return (\n    <div className=\"bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4\">\n      <div className=\"max-w-4xl mx-auto text-center\">\n        <h1 className=\"text-5xl font-bold mb-4\">Welcome to Our Platform</h1>\n        <p className=\"text-xl mb-8 text-blue-100\">Build amazing web experiences with our tools</p>\n        <div className=\"flex gap-4 justify-center\">\n          <button className=\"px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100\">\n            Get Started\n          </button>\n          <button className=\"px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10\">\n            Learn More\n          </button>\n        </div>\n      </div>\n    </div>\n  )\n}",
  "description": "Create a beautiful hero section with a title, subtitle, and two call-to-action buttons"
}
```

### Error Response (400/500)
```json
{
  "error": "Failed to generate component",
  "details": "Invalid model configuration"
}
```

## Design-to-Code API

### Request
```bash
curl -X POST http://localhost:3000/api/v0/design-to-code \
  -H "Content-Type: application/json" \
  -d '{
    "image": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
  }'
```

### JavaScript/TypeScript
```typescript
async function convertDesignToCode(imageBase64: string) {
  const response = await fetch('/api/v0/design-to-code', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ image: imageBase64 }),
  })
  
  if (!response.ok) {
    throw new Error('Conversion failed')
  }
  
  const data = await response.json()
  return data.code
}

// Convert file to Base64 first
function handleImageUpload(file: File) {
  const reader = new FileReader()
  reader.onload = async (e) => {
    const base64 = e.target?.result as string
    const code = await convertDesignToCode(base64)
    console.log(code)
  }
  reader.readAsDataURL(file)
}
```

### React Component Upload Handler
```typescript
function DesignUploadHandler() {
  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    const files = e.dataTransfer.files
    
    if (files && files[0]) {
      const file = files[0]
      const reader = new FileReader()
      
      reader.onload = async (event) => {
        const imageBase64 = event.target?.result as string
        
        try {
          const response = await fetch('/api/v0/design-to-code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: imageBase64 }),
          })
          
          const data = await response.json()
          console.log('Generated code:', data.code)
        } catch (error) {
          console.error('Conversion error:', error)
        }
      }
      
      reader.readAsDataURL(file)
    }
  }

  return (
    <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()}>
      Drop your design here
    </div>
  )
}
```

## Example Prompts That Work Well

### Simple Components
- "Create a submit button with a loading state"
- "Build a badge component"
- "Design a simple text input field"

### Cards
- "Create a product card with image, title, price, and buy button"
- "Build a testimonial card with avatar and stars"
- "Design a feature card with icon and description"

### Sections
- "Create a footer with links and copyright"
- "Build a pricing section with 3 plan cards"
- "Design a team member grid"
- "Create a feature list with icons"

### Forms
- "Create a newsletter signup form"
- "Build a contact form with name, email, message"
- "Design a multi-step form"

### Navigation
- "Create a navigation bar with logo and menu"
- "Build a breadcrumb component"
- "Design a sidebar navigation"

### Complex Components
- "Create a data table with sorting and pagination"
- "Build a chart component showing revenue"
- "Design an accordion with multiple sections"
- "Create a modal dialog with form"

## Using the Generated Code

### Option 1: Copy-Paste Into Your Project
```typescript
// Copy from the editor and paste into your component
import ComponentName from './components/ComponentName'

export default function Page() {
  return <ComponentName />
}
```

### Option 2: Import from Generated File
```typescript
// Download the .tsx file and import
import HeroSection from '@/components/HeroSection'

export default function Page() {
  return <HeroSection />
}
```

### Option 3: Embed Directly
```typescript
// Use the code string directly (after sanitization)
const Component = eval(generatedCode)

export default function Page() {
  return <Component />
}
```

## Error Handling Examples

### Handle Generation Errors
```typescript
async function generateWithErrorHandling(prompt: string) {
  try {
    const response = await fetch('/api/v0/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('API Error:', error.details)
      throw new Error(error.error)
    }

    const data = await response.json()
    return data.code
  } catch (error) {
    console.error('Request failed:', error)
    // Show user-friendly error message
    return null
  }
}
```

### Handle Network Errors
```typescript
async function generateWithRetry(
  prompt: string,
  maxRetries: number = 3
) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await generateComponent(prompt)
    } catch (error) {
      if (i === maxRetries - 1) throw error
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)))
    }
  }
}
```

## Performance Tips

### 1. Debounce Requests
```typescript
import { useCallback, useRef } from 'react'

function useGenerateWithDebounce() {
  const timeoutRef = useRef<NodeJS.Timeout>()
  
  const generate = useCallback((prompt: string) => {
    clearTimeout(timeoutRef.current)
    
    timeoutRef.current = setTimeout(() => {
      generateComponent(prompt)
    }, 500) // Wait 500ms after last keystroke
  }, [])

  return generate
}
```

### 2. Cache Generated Components
```typescript
const componentCache = new Map<string, string>()

async function generateComponentWithCache(prompt: string) {
  const cacheKey = prompt.toLowerCase()
  
  if (componentCache.has(cacheKey)) {
    return componentCache.get(cacheKey)!
  }
  
  const code = await generateComponent(prompt)
  componentCache.set(cacheKey, code)
  return code
}
```

### 3. Show Loading States
```typescript
function ComponentGenerator() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  
  const handleGenerate = async (prompt: string) => {
    setStatus('loading')
    try {
      const code = await generateComponent(prompt)
      setStatus('success')
    } catch (error) {
      setStatus('error')
    }
  }

  return (
    <>
      <button 
        onClick={() => handleGenerate('...')}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Generating...' : 'Generate'}
      </button>
    </>
  )
}
```

## Advanced Usage

### Generate Component with Custom System Prompt
To modify the generation behavior, edit `/app/api/v0/generate/route.ts`:

```typescript
const systemPrompt = `Your custom system prompt here.
Requirements:
1. Use your custom styling approach
2. Add specific features
3. Follow your design guidelines`
```

### Batch Generate Multiple Components
```typescript
async function generateMultiple(prompts: string[]) {
  const results = await Promise.all(
    prompts.map(prompt => generateComponent(prompt))
  )
  return results
}

// Usage
const components = await generateMultiple([
  'Create a button',
  'Create a card',
  'Create a header'
])
```

### Stream Responses (Future Enhancement)
```typescript
async function* generateComponentStream(prompt: string) {
  const response = await fetch('/api/v0/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  })

  const reader = response.body?.getReader()
  if (!reader) return

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    yield new TextDecoder().decode(value)
  }
}
```

## Testing

### Test with cURL
```bash
# Generate component
curl -X POST http://localhost:3000/api/v0/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a button"}'

# Convert design
curl -X POST http://localhost:3000/api/v0/design-to-code \
  -H "Content-Type: application/json" \
  -d '{"image": "data:image/png;base64,..."}'
```

### Test in Browser Console
```javascript
// Generate component
fetch('/api/v0/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ prompt: 'Create a button' })
}).then(r => r.json()).then(d => console.log(d.code))
```

## Rate Limiting

Current implementation has no rate limiting. For production, add:

```typescript
// Add to route handler
const rateLimit = new Map<string, number[]>()

function checkRateLimit(ip: string, limit: number = 10): boolean {
  const now = Date.now()
  const timestamps = rateLimit.get(ip) || []
  const recentRequests = timestamps.filter(t => now - t < 60000)
  
  if (recentRequests.length >= limit) {
    return false
  }
  
  rateLimit.set(ip, [...recentRequests, now])
  return true
}
```

## API Monitoring

Log all requests for monitoring:

```typescript
// Add to route handlers
console.log({
  method: 'POST',
  path: '/api/v0/generate',
  timestamp: new Date().toISOString(),
  promptLength: prompt.length,
  status: 'success' | 'error'
})
```

---

For more information, see [V0_CLONE_FEATURES.md](./V0_CLONE_FEATURES.md)
