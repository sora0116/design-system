# React Package

Small React package for consuming the monochrome design system from other projects.

## Install

```bash
npm install @personal-ds/react react react-dom
```

## Usage

Import the packaged CSS once near your app entry, then consume components from the package.

```tsx
import "@personal-ds/react/styles.css";
import { Card, Heading, Text, ThemeRoot } from "@personal-ds/react";

export function App() {
  return (
    <ThemeRoot>
      <Card>
        <Heading level={2}>Quiet pages. Sharp decisions.</Heading>
        <Text tone="subtle">
          Semantic components with bundled tokens and styles.
        </Text>
      </Card>
    </ThemeRoot>
  );
}
```

## Exports

- `@personal-ds/react`
- `@personal-ds/react/example`
- `@personal-ds/react/tokens`
- `@personal-ds/react/styles.css`
- `@personal-ds/react/theme.css`
- `@personal-ds/react/variables.css`
- `@personal-ds/react/tokens.json`

## Principles

- Components expose intent-oriented props
- Styling is semantic and token-driven
- Raw color props are not part of the public API
