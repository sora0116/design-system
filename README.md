# Monochrome Design System

Framework-agnostic design system for personal slides and web pages.

## Structure

- `spec/` design principles, usage rules, and component taxonomy
- `tokens/` framework-neutral design tokens plus CSS variable projection
- `packages/react/` React reference implementation
- `slides/` Marp-oriented slide stylesheet
- `examples/` simple HTML examples showing token usage without React

## Core Principles

- Monochrome first: hierarchy must work without accent colors
- Accent as signal: color is reserved for emphasis, action, and semantic cues
- Same ideas, different surfaces: slides and web pages share tokens and composition rules
- Semantic APIs: components expose intent, not raw visual values

## Token Model

- Base surfaces and text use grayscale semantic tokens
- Accent tokens are role-based: `accent-brand`, `accent-warm`, `accent-cool`
- Components consume semantic tokens such as `surface-emphasis` and `text-subtle`

## Initial Component Set

- Typography: `Heading`, `Text`, `CodeText`, `Quote`
- Layout: `Stack`, `Inline`, `Cluster`, `Frame`
- Content blocks: `Card`, `Callout`, `FigureBlock`, `StatBlock`
- Action: `ButtonLink`

## Usage

Read the design rules in [spec/design-system.md](spec/design-system.md), then consume tokens from `tokens/` or the React reference components in `packages/react/`.

For reuse from another React project, build the package with `npm run build:react`. The distributable output is written to `packages/react/dist/` and includes JS, type declarations, CSS, and token assets.

For AI-assisted generation, use [spec/ai-design-brief.md](spec/ai-design-brief.md) and [spec/ai-prompt-template.md](spec/ai-prompt-template.md).

## Preview

- Static sample: open `examples/index.html` in a browser
- React sample:
  1. run `npm install`
  2. run `npm run build:react`
  3. run `npm run dev:react-preview`
  4. open the local Vite URL shown in the terminal
