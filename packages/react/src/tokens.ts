export const themeTokens = {
  surface: {
    base: "var(--ds-color-surface-base)",
    raised: "var(--ds-color-surface-raised)",
    emphasis: "var(--ds-color-surface-emphasis)",
    inverse: "var(--ds-color-surface-inverse)"
  },
  text: {
    strong: "var(--ds-color-text-strong)",
    default: "var(--ds-color-text-default)",
    subtle: "var(--ds-color-text-subtle)",
    inverse: "var(--ds-color-text-inverse)"
  },
  accent: {
    brand: "var(--ds-color-accent-brand)",
    warm: "var(--ds-color-accent-warm)",
    cool: "var(--ds-color-accent-cool)"
  },
  space: {
    sm: "var(--ds-space-3)",
    md: "var(--ds-space-4)",
    lg: "var(--ds-space-5)",
    xl: "var(--ds-space-7)"
  }
} as const;
