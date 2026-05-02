import { generateText } from 'ai'
import { getModelOptions } from '@/ai/gateway'
import { DEFAULT_MODEL } from '@/ai/constants'

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json()

    if (!prompt || prompt.trim().length === 0) {
      return Response.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const { model } = getModelOptions(DEFAULT_MODEL)

    const systemPrompt = `You are an expert React component developer. Generate clean, modern, and functional React components based on user descriptions.

Requirements:
1. Return ONLY valid React component code, no explanations
2. Use Tailwind CSS for styling (already imported)
3. Make components visually appealing and modern
4. Use TypeScript with proper types
5. Components should be self-contained and work standalone
6. Include proper spacing, colors, and responsive design
7. Use only standard HTML elements and Tailwind classes

Format your response as a complete, runnable React component function starting with 'export default function ComponentName() {'`

    const { text: generatedCode } = await generateText({
      model,
      system: systemPrompt,
      prompt: `Create a React component for: ${prompt}`,
      temperature: 0.7,
      maxTokens: 2000,
    })

    // Validate the generated code
    if (!generatedCode.includes('export default function') && !generatedCode.includes('export const')) {
      throw new Error('Invalid component format')
    }

    return Response.json({
      code: generatedCode.trim(),
      description: prompt,
    })
  } catch (error) {
    console.error('Generation error:', error)
    return Response.json(
      {
        error: 'Failed to generate component',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
