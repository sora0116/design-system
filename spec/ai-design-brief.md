# AI Design Brief

Use this brief when asking an AI to generate a web page, slide deck, UI mock, or component proposal using this design system.

## Purpose

This system is for:

- content-heavy web pages
- slide decks, especially HTML/CSS or Marp-oriented slides

The system must remain portable across frameworks. The design idea is more important than any one framework implementation.

## Non-Negotiable Rules

1. Build the hierarchy in grayscale first.
2. Do not use gradients.
3. Do not use large color fields.
4. Use accent color only for emphasis, action, annotation, or compact cues.
5. Prefer spacing, scale, weight, and contrast before adding color.
6. Keep the layout calm, editorial, and structured.
7. Use `Noto Sans` / `Noto Sans JP` as the primary sans-serif face.
8. Keep APIs semantic if generating components. Do not expose raw color values in public component props.

## Visual Character

- quiet
- monochrome-first
- sharp typography
- restrained accents
- high clarity
- suitable for slides and reading surfaces

Avoid:

- glossy UI
- colorful dashboards
- playful gradients
- oversized decorative effects
- noisy backgrounds
- multiple accent colors competing in one region

## Color Rules

### Base

Primary structure should come from:

- `surface.base`
- `surface.raised`
- `surface.emphasis`
- `text.strong`
- `text.default`
- `text.subtle`
- `border.soft`
- `border.default`

### Accent

Available accents:

- `accent.brand`
- `accent.warm`
- `accent.cool`

Use accent only for:

- CTA buttons or links
- short emphasis lines
- compact labels
- annotation markers
- chart cues

Do not use accent for:

- page backgrounds
- section-wide fills
- long paragraphs
- multiple simultaneous focal points

## Typography Rules

- Headings are compact, dense, and high-contrast
- Body text should be calm and readable
- Long-form text should stay near the defined reading measure
- Metadata and captions should be quieter by tone and scale
- Code should use the mono font only where needed

## Layout Rules

- Compose with primitives such as `Stack`, `Inline`, `Cluster`, and `Frame`
- Use whitespace as the main separator
- Borders are secondary, not primary structure
- A slide should present one dominant idea
- A web page can be denser, but must still feel ordered

## Component Mapping

If generating React or framework components, prefer these primitives:

- `Heading`
- `Text`
- `CodeText`
- `Quote`
- `Stack`
- `Inline`
- `Cluster`
- `Frame`
- `Card`
- `Callout`
- `FigureBlock`
- `StatBlock`
- `ButtonLink`

Component props should prefer meaning:

- `tone`
- `emphasis`
- `as`
- `align`

Avoid public props like:

- `textColor`
- `backgroundColor`
- `borderHex`

## Output Expectations For AI

When generating output, the AI should:

1. State the intended surface: web page, slide, or component set.
2. Use monochrome structure by default.
3. Use at most one clear accent focus per content region.
4. Avoid gradients and decorative background effects.
5. Keep the design explainable in semantic terms, not raw visual hacks.
6. Preserve portability across frameworks.

## Short Prompt Version

Design in a monochrome-first editorial system for web pages and slides. Use Noto Sans / Noto Sans JP. Do not use gradients. Do not rely on color for hierarchy. Use accent color only for compact emphasis, actions, or annotations. Prefer strong typography, calm spacing, semantic layout primitives, and framework-portable design decisions.
