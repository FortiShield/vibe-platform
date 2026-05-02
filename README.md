# Vibe Coding Platform

An end-to-end coding platform where users enter text prompts and an AI agent generates full-stack applications in a sandboxed environment with live preview, file explorer, and command logs.

**Now with v0.dev clone feature!** Generate individual React components with text-to-code, design-to-code, and component library browsing.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?demo-description=A+full-stack+coding+platform+built+with+Vercel%27s+AI+Cloud%2C+AI+SDK%2C+and+Next.js.&demo-image=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Fv1754588832%2FOSSvibecodingplatform%2Fscreenshot.png&demo-title=Vibe+Coding+Platform&demo-url=https%3A%2F%2Fvercel.fyi%2Fvibes&project-name=Vibe+Coding+Platform&repository-name=vibe-coding-platform&repository-url=https%3A%2F%2Fgithub.com%2Fvercel%2Fexamples%2Ftree%2Fmain%2Fapps%2Fvibe-coding-platform&from=vibe-coding-platform-app)

## Features

### Core Platform
- Multi-model support via AI Gateway (Claude, GPT, Grok)
- Secure code execution with Vercel Sandbox
- Real-time live preview of generated apps
- File explorer for browsing project files
- Command logs and error monitoring
- One-click deploy to Vercel

### v0 Clone Features
- **Text-to-Code**: Generate React components from natural language prompts
- **Live Preview**: Real-time component preview with desktop/mobile views
- **Component Library**: Browse and use 10+ pre-built component templates
- **Design-to-Code**: Upload design images and generate code automatically
- **Code Export**: Copy or download generated components as `.tsx` files
- **Modern UI**: Dark theme with smooth interactions and responsive design

## Tech Stack

- [Next.js](https://nextjs.org) with Turbopack
- [AI SDK](https://ai-sdk.dev) v6
- [Vercel AI Gateway](https://vercel.com/docs/ai-gateway)
- [Vercel Sandbox](https://vercel.com/docs/vercel-sandbox)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

## Getting Started

### Run Locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for the main platform.

Visit [http://localhost:3000/v0-editor](http://localhost:3000/v0-editor) for the v0.dev clone.

### Usage

#### v0 Clone (Component Generator)
1. Navigate to `/v0-editor`
2. Choose a tab:
   - **Text-to-Code**: Describe the component you want
   - **Component Library**: Browse and select pre-built components
   - **Design to Code**: Upload design images for automatic conversion
3. View live preview and export code

#### Main Platform
1. Navigate to `/`
2. Enter a prompt to generate full-stack applications
3. Use file explorer to navigate generated files
4. View live preview in the right panel

## Supported Models

- Claude Opus 4.6
- Claude Sonnet 4.6
- GPT-5.3 Codex
- Grok 4.1 Reasoning

## Documentation

- **[v0 Clone Features](./V0_CLONE_FEATURES.md)** - Detailed guide to the component generator
- Main platform docs in the original README

## Deploy

Click the deploy button above or run:

```bash
vc deploy
```
