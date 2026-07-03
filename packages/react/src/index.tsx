import type {
  AnchorHTMLAttributes,
  CSSProperties,
  ElementType,
  HTMLAttributes,
  ReactNode
} from "react";
import "./styles.css";

type Tone = "default" | "subtle";
type Accent = "neutral" | "brand" | "warm" | "cool";
type SurfaceTone = "default" | "muted" | "emphasis";

type CommonProps<T extends ElementType> = {
  as?: T;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

type PolymorphicProps<T extends ElementType, P = {}> = P &
  CommonProps<T> &
  Omit<HTMLAttributes<HTMLElement>, keyof P | keyof CommonProps<T>>;

function cx(...values: Array<string | undefined | false>) {
  return values.filter(Boolean).join(" ");
}

function withDefaultElement<T extends ElementType>(as: T | undefined, fallback: T) {
  return (as ?? fallback) as ElementType;
}

export function ThemeRoot({
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<"div">) {
  const Component = withDefaultElement(as, "div");
  return (
    <Component className={cx("ds-root", className)} {...rest}>
      {children}
    </Component>
  );
}

export function Heading<T extends ElementType = "h2">({
  as,
  className,
  children,
  level = 2,
  ...rest
}: PolymorphicProps<T, { level?: 1 | 2 | 3 }>) {
  const Component = withDefaultElement(as, (`h${level}` as unknown) as T);
  return (
    <Component className={cx("ds-heading", className)} data-level={String(level)} {...rest}>
      {children}
    </Component>
  );
}

export function Text<T extends ElementType = "p">({
  as,
  className,
  children,
  tone = "default",
  size = "body",
  ...rest
}: PolymorphicProps<T, { tone?: Tone; size?: "body" | "large" }>) {
  const Component = withDefaultElement(as, "p" as T);
  return (
    <Component
      className={cx("ds-text", className)}
      data-tone={tone}
      data-size={size}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function CodeText({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLElement>) {
  return (
    <code className={cx("ds-code-text", className)} {...rest}>
      {children}
    </code>
  );
}

export function Quote({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLElement>) {
  return (
    <blockquote className={cx("ds-quote", className)} {...rest}>
      {children}
    </blockquote>
  );
}

type SpacingProps = {
  gap?: string;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
};

export function Stack({
  className,
  children,
  gap = "var(--ds-space-4)",
  align,
  justify,
  style,
  ...rest
}: HTMLAttributes<HTMLDivElement> & SpacingProps) {
  return (
    <div
      className={cx("ds-stack", className)}
      style={{ gap, alignItems: align, justifyContent: justify, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Inline({
  className,
  children,
  gap = "var(--ds-space-3)",
  align,
  justify,
  style,
  ...rest
}: HTMLAttributes<HTMLDivElement> & SpacingProps) {
  return (
    <div
      className={cx("ds-inline", className)}
      style={{ gap, alignItems: align, justifyContent: justify, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Cluster({
  className,
  children,
  gap = "var(--ds-space-3)",
  align = "center",
  justify,
  style,
  ...rest
}: HTMLAttributes<HTMLDivElement> & SpacingProps) {
  return (
    <div
      className={cx("ds-cluster", className)}
      style={{ gap, alignItems: align, justifyContent: justify, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Frame({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cx("ds-frame", className)} {...rest}>
      {children}
    </div>
  );
}

export function Surface({
  className,
  children,
  tone = "default",
  ...rest
}: HTMLAttributes<HTMLDivElement> & { tone?: SurfaceTone }) {
  return (
    <div className={cx("ds-surface", className)} data-tone={tone} {...rest}>
      {children}
    </div>
  );
}

export function Card({
  className,
  children,
  tone = "default",
  ...rest
}: HTMLAttributes<HTMLDivElement> & { tone?: SurfaceTone }) {
  return (
    <Surface className={cx("ds-card", className)} tone={tone} {...rest}>
      {children}
    </Surface>
  );
}

export function Callout({
  className,
  children,
  tone = "muted",
  emphasis = "brand",
  ...rest
}: HTMLAttributes<HTMLDivElement> & { tone?: SurfaceTone; emphasis?: Exclude<Accent, "neutral"> }) {
  return (
    <Surface
      className={cx("ds-callout", className)}
      data-emphasis={emphasis}
      tone={tone}
      {...rest}
    >
      {children}
    </Surface>
  );
}

export function FigureBlock({
  className,
  children,
  tone = "default",
  ...rest
}: HTMLAttributes<HTMLElement> & { tone?: SurfaceTone }) {
  return (
    <figure className={cx("ds-surface", "ds-figure", className)} data-tone={tone} {...rest}>
      {children}
    </figure>
  );
}

export function StatBlock({
  className,
  label,
  value,
  tone = "default",
  ...rest
}: HTMLAttributes<HTMLDivElement> & { label: ReactNode; value: ReactNode; tone?: SurfaceTone }) {
  return (
    <Surface className={cx("ds-stat", className)} tone={tone} {...rest}>
      <span className="ds-stat-value">{value}</span>
      <Text as="span" tone="subtle">
        {label}
      </Text>
    </Surface>
  );
}

export function ButtonLink({
  className,
  children,
  emphasis = "neutral",
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { emphasis?: Accent; href: string }) {
  return (
    <a className={cx("ds-button-link", className)} data-emphasis={emphasis} {...rest}>
      {children}
    </a>
  );
}
