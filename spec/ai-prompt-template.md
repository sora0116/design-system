# AI Prompt Template

Copy and adapt this when asking an AI to design or generate code.

## General Template

```text
Use the provided monochrome-first design system.

Requirements:
- Surface: [web page / slide / component / section]
- Audience: [who it is for]
- Goal: [what the design needs to communicate]

Design rules:
- Monochrome first
- No gradients
- No large color fills
- Accent color only for CTA, emphasis, annotation, or compact cues
- Use Noto Sans / Noto Sans JP
- Use spacing, contrast, scale, and weight before color
- Keep the layout calm, editorial, and portable across frameworks

If generating components:
- Prefer semantic primitives such as Heading, Text, Stack, Cluster, Frame, Card, Callout, and ButtonLink
- Use semantic props like tone, emphasis, as, and align
- Do not expose raw hex color props in the public API

Output expectations:
- Explain the visual hierarchy briefly
- Keep accent usage minimal
- Avoid decorative background effects
- Make the result suitable for both web-style reading and slide-like clarity where possible
```

## React-Focused Template

```text
Create a React UI using this design system.

Constraints:
- Monochrome-first
- No gradients
- Noto Sans / Noto Sans JP
- Semantic components and semantic props only
- Accent color only for small emphasis points and actions
- Keep spacing and typography as the primary source of hierarchy

Preferred primitives:
- ThemeRoot
- Frame
- Stack
- Inline
- Cluster
- Heading
- Text
- Quote
- Card
- Callout
- StatBlock
- ButtonLink

Avoid:
- raw color props
- large decorative effects
- multi-color sections
- background gradients
```

## Slide-Focused Template

```text
Create a slide or slide section using this design system.

Constraints:
- One dominant idea per slide
- Monochrome-first hierarchy
- No gradients
- Accent only for one clear signal area
- Noto Sans / Noto Sans JP
- Strong heading contrast
- Tight content density control

Prioritize:
- large readable headings
- compact supporting text
- simple grouping
- strong whitespace rhythm
```
