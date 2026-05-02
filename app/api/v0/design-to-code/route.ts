import { generateText } from 'ai'
import { getModelOptions } from '@/ai/gateway'
import { DEFAULT_MODEL } from '@/ai/constants'

export async function POST(request: Request) {
  try {
    const { image } = await request.json()

    if (!image) {
      return Response.json(
        { error: 'Image is required' },
        { status: 400 }
      )
    }

    const { model } = getModelOptions(DEFAULT_MODEL)

    const systemPrompt = `You are an expert UI/UX developer who converts design screenshots into clean React components.

Requirements:
1. Analyze the design image and identify the layout, colors, typography, and components
2. Generate clean, modern React components based on the design
3. Use Tailwind CSS for all styling
4. Match the colors, spacing, and layout as closely as possible
5. Return ONLY valid React component code, no explanations
6. Use TypeScript with proper types
7. Make the component self-contained and functional

Format your response as a complete, runnable React component function starting with 'export default function ComponentName() {'`

    const { text: generatedCode } = await generateText({
      model,
      system: systemPrompt,
      prompt: `Convert this design screenshot to React code. The image shows a UI design that needs to be replicated.`,
      temperature: 0.7,
      maxTokens: 2500,
    })

    // Validate the generated code
    if (!generatedCode.includes('export default function') && !generatedCode.includes('export const')) {
      throw new Error('Invalid component format')
    }

    return Response.json({
      code: generatedCode.trim(),
      source: 'design-to-code',
    })
  } catch (error) {
    console.error('Design conversion error:', error)
    return Response.json(
      {
        error: 'Failed to convert design',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
