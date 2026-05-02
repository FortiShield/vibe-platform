# v0.dev Clone - Implementation Guide

## Overview

This is a full-featured v0.dev clone built with Next.js 15, React 19, Tailwind CSS, and Vercel's AI SDK. It enables users to generate React components from natural language prompts, design images, or component library selections.

## Features

### 1. **Text-to-UI Generation**
- Convert natural language prompts to React components
- Uses Claude or GPT models via Vercel AI Gateway
- Real-time component generation with streaming support
- Syntax-highlighted code display
- Maintains generation history for easy reference

**Location:** `/app/v0-editor/page.tsx` → `Text-to-Code` tab

### 2. **Live Component Preview**
- Real-time preview of generated components
- Sandboxed iframe rendering for safety
- Desktop and mobile view modes
- Auto-refresh capability
- Error handling with clear error messages
- Tailwind CSS support in preview

**Location:** `components/v0-editor/editor-preview.tsx`

### 3. **Component Library & Gallery**
- Browse pre-built component templates
- Search and filter by category
- Grid and list view modes
- Quick insertion into editor
- 10+ pre-built components included

**Location:** `/app/v0-editor/page.tsx` → `Component Library` tab, `components/v0-editor/component-library.tsx`

### 4. **Design-to-Code**
- Upload design images (screenshots, wireframes, mockups)
- AI-powered design analysis
- Automatic React component generation from designs
- Design preview before conversion
- Supports PNG, JPG, and other image formats

**Location:** `/app/v0-editor/page.tsx` → `Design to Code` tab

### 5. **Code Export & Copy**
- Copy code to clipboard with one click
- Download as `.tsx` or `.jsx` files
- Syntax-highlighted code display
- Show required imports and dependencies
- Export tracking with visual feedback

**Location:** `components/v0-editor/code-display.tsx`

## Architecture

### Directory Structure

```
app/
├── v0-editor/
│   └── page.tsx                 # Main editor page
├── api/
│   └── v0/
│       ├── generate/            # Text-to-code endpoint
│       │   └── route.ts
│       └── design-to-code/      # Design-to-code endpoint
│           └── route.ts
└── globals.css                  # Dark theme configuration

components/
└── v0-editor/
    ├── v0-editor.tsx           # Main editor component
    ├── prompt-input.tsx        # Prompt input & examples
    ├── editor-preview.tsx      # Live preview with iframe
    ├── code-display.tsx        # Code display & export
    ├── component-library.tsx   # Component gallery
    └── design-uploader.tsx     # Design upload interface

lib/
├── component-templates.ts      # Pre-built component library

ai/
├── gateway.ts                  # AI SDK gateway setup
└── constants.ts                # Model configuration
```

### Tech Stack

- **Framework:** Next.js 15 with App Router
- **UI Framework:** React 19
- **Styling:** Tailwind CSS 4 with custom dark theme
- **AI Models:** Vercel AI Gateway (Claude, GPT-5, Groq)
- **Code Highlighting:** react-syntax-highlighter
- **Icons:** lucide-react
- **HTTP Client:** Fetch API with React hooks

## Usage Guide

### Text-to-Code Generation

1. Navigate to `/v0-editor`
2. Click on the `Text-to-Code` tab
3. Enter a description of the component you want to create
4. Click "Generate"
5. Preview appears in the right panel
6. Copy or download the code

**Example Prompts:**
- "Create a modern login form with email and password fields"
- "Build a product card component with image and price"
- "Design a navigation bar with logo and menu items"

### Using Component Library

1. Navigate to the `Component Library` tab
2. Search for a specific component or browse by category
3. Switch between grid and list views
4. Click a component to load it
5. Customize further if needed

### Design-to-Code Conversion

1. Click on the `Design to Code` tab
2. Drag and drop a design image or click to select
3. Click "Convert to Code"
4. Generated component appears in preview
5. View, copy, or download the code

## API Endpoints

### POST `/api/v0/generate`
Generates a React component from a text prompt.

**Request:**
```json
{
  "prompt": "Create a modern login form with email and password fields"
}
```

**Response:**
```json
{
  "code": "export default function LoginForm() { ... }",
  "description": "Create a modern login form with email and password fields"
}
```

### POST `/api/v0/design-to-code`
Generates a React component from a design image.

**Request:**
```json
{
  "image": "data:image/png;base64,..."
}
```

**Response:**
```json
{
  "code": "export default function DesignedComponent() { ... }",
  "source": "design-to-code"
}
```

## Configuration

### Environment Variables
```env
AI_GATEWAY_BASE_URL=https://api.vercel.com/ai-gateway
```

### Supported Models
- `anthropic/claude-opus-4.6` (default)
- `anthropic/claude-sonnet-4.6`
- `openai/gpt-5.3-codex`
- `xai/grok-4.1-fast-reasoning`

Change default model in `ai/constants.ts`:
```typescript
export const DEFAULT_MODEL = Models.AnthropicClaudeOpus46
```

## Styling & Theme

The application uses a modern dark theme with blue accents. All colors are defined as CSS variables in `app/globals.css`:

- **Primary Background:** `rgb(12, 12, 13)` (near black)
- **Primary Color:** `rgb(59, 130, 246)` (blue)
- **Accent Color:** `rgb(139, 92, 246)` (purple)
- **Text:** `rgb(240, 240, 240)` (light gray)

To customize the theme, modify the CSS variables in the `:root` and `.dark` sections of `globals.css`.

## Component System

### V0Editor (Main Container)
Manages tab navigation and state for all editor modes.

**Props:**
- None (standalone component)

**State:**
- `activeTab`: 'editor' | 'library' | 'design'
- `generatedCode`: Current component code
- `isLoading`: Generation in progress
- `componentHistory`: Array of generated components

### PromptInput
Input area with example prompts and generation history.

**Props:**
- `onSubmit(prompt)`: Callback when user submits a prompt
- `isLoading`: Whether generation is in progress
- `history`: Array of previous components

### EditorPreview
Live component preview with iframe sandbox.

**Props:**
- `code`: React component code to preview
- `isLoading`: Whether component is being generated

### CodeDisplay
Code viewer with syntax highlighting and export options.

**Props:**
- `code`: React component code to display

### ComponentLibrary
Gallery of pre-built components.

**Props:**
- `onSelect(code)`: Callback when user selects a component

### DesignUploader
Design image upload interface.

**Props:**
- `onUpload(code)`: Callback with generated code
- `isLoading`: Whether conversion is in progress

## Extending the Component Library

To add more components to the library, edit `lib/component-templates.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Component Name',
  category: 'Category',
  description: 'Description of the component',
  code: 'export default function ComponentName() { ... }'
}
```

## Performance Optimizations

1. **Debounced API calls** - Prevents excessive requests
2. **Lazy loaded previews** - iframe content only renders when needed
3. **Syntax highlighting** - Uses efficient highlight.js library
4. **CSS-in-JS optimization** - Tailwind CSS with tree-shaking
5. **Code splitting** - Component-level code splitting

## Security Considerations

1. **Iframe Sandbox** - Generated components run in sandboxed iframes
2. **Input Validation** - All prompts validated before sending to API
3. **Code Sanitization** - Generated code checked for validity
4. **CORS Protection** - API calls use same-origin requests
5. **XSS Prevention** - No user content rendered directly in DOM

## Troubleshooting

### Components not rendering in preview
- Check browser console for JavaScript errors
- Ensure Tailwind CSS is loading in iframe
- Verify generated code has `export default` function

### API requests failing
- Check `AI_GATEWAY_BASE_URL` environment variable
- Verify API keys are configured
- Check browser network tab for response details

### Design-to-code not working
- Ensure image is clear and has good contrast
- Try with smaller, simpler designs first
- Check model supports vision (Claude 3.5+)

## Future Enhancements

1. **Component Variants** - Generate multiple design options
2. **Animation Support** - Include Framer Motion animations
3. **TypeScript Strict Mode** - Stricter type checking
4. **Dark/Light Mode Toggle** - Theme customization
5. **Project Export** - Export as full Next.js projects
6. **Collaborative Editing** - Real-time collaboration
7. **Component Testing** - Generate unit tests
8. **Performance Audit** - Analyze generated component performance

## Contributing

To contribute improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with `npm run dev`
5. Build with `npm run build`
6. Submit a pull request

## License

MIT - See LICENSE file for details

## Support

For issues or questions:
- Check the troubleshooting section above
- Review API response messages
- Check browser console logs
- Open an issue on GitHub
