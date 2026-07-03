# Design System Spec

## Positioning

This system is for two primary surfaces:

- content-heavy web pages
- presentation slides, especially Marp-style markdown slides

The design language must transfer across frameworks without changing meaning.

## Visual Direction

### Monochrome Base

- Build all layouts to succeed in grayscale first
- Use contrast, weight, spacing, and scale before using color
- Large color fields are discouraged

### Accent Usage

Accent colors exist, but they are tightly constrained.

- `accent-brand`: default emphasis or call-to-action
- `accent-warm`: urgency, notable highlight, or annotation
- `accent-cool`: secondary emphasis, data cue, or structural signal

Accent color should be used only for:

- single-line emphasis
- actionable controls
- compact labels, rules, or markers
- chart or diagram cues

Accent color should not be used for:

- full-page backgrounds
- long text blocks
- multiple competing highlights in one region

## Typography Rules

- Headings are compact and high-contrast
- Body text stays calm and readable, with moderate line length
- Captions and metadata are quieter through scale and tone, not low contrast alone
- Code uses a mono face with contained emphasis

## Layout Rules

- Space defines rhythm more than borders do
- Content should assemble from primitives rather than bespoke wrappers
- Slides should prefer one dominant idea per screen
- Dense layouts must group information into clearly separated surfaces

## Surface Model

- `surface-base`: main canvas
- `surface-raised`: cards, inset areas, secondary grouping
- `surface-emphasis`: strong monochrome emphasis without requiring color
- `surface-inverse`: dark areas with light text

## Component Taxonomy

### Typography

- `Heading`
- `Text`
- `CodeText`
- `Quote`

### Layout

- `Stack`
- `Inline`
- `Cluster`
- `Frame`

### Blocks

- `Card`
- `Callout`
- `FigureBlock`
- `StatBlock`

### Action

- `ButtonLink`

## Slide Adaptation

For slides, keep the same token meanings and adjust only the presentation presets:

- larger heading sizes
- wider spacing steps
- stricter list density
- stronger default contrast

## Portability Rules

- Tokens remain the source of truth
- CSS variables are a projection layer, not the conceptual model
- Framework components must map to the same semantic names
- Component APIs should accept intent props such as `tone`, `emphasis`, or `as`
- Public APIs should not expose raw hex colors
