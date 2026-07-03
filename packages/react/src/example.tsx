import {
  ButtonLink,
  Callout,
  Card,
  Cluster,
  Frame,
  Heading,
  Inline,
  Quote,
  Stack,
  StatBlock,
  Surface,
  Text,
  ThemeRoot
} from "./index";

export function ExamplePage() {
  return (
    <ThemeRoot className="ds-sample-page">
      <Frame className="ds-sample-shell">
        <Inline className="ds-sample-topbar" align="center" justify="space-between">
          <Inline className="ds-sample-brand" align="center">
            <span className="ds-sample-brand-mark" aria-hidden="true"></span>
            <Text as="span" className="ds-sample-brand-text">
              Personal Design System
            </Text>
          </Inline>
          <Cluster className="ds-sample-nav" justify="flex-end">
            <a href="#principles">Principles</a>
            <a href="#editorial">Editorial Sample</a>
            <a href="#tokens">Tokens</a>
          </Cluster>
        </Inline>

        <section className="ds-sample-hero">
          <Stack gap="var(--ds-space-5)">
            <Inline className="ds-sample-eyebrow" align="center">
              <span className="ds-sample-accent-line" aria-hidden="true"></span>
              <Text as="span" className="ds-sample-eyebrow-text">
                Monochrome First
              </Text>
            </Inline>
            <Heading level={1} className="ds-sample-hero-title">
              Quiet pages. Sharp decisions.
            </Heading>
            <Text size="large" tone="subtle" className="ds-sample-hero-copy">
              スライドにもWebにもそのまま持ち込める、静かなモノクロ基調の
              デザインシステム。階層は余白とタイポグラフィで作り、色は本当に必要な場所だけに残します。
            </Text>
            <Cluster className="ds-sample-actions">
              <ButtonLink href="#editorial">Sample Layout</ButtonLink>
              <ButtonLink
                href="../spec/design-system.md"
                emphasis="neutral"
                className="ds-button-link-secondary"
              >
                Read Spec
              </ButtonLink>
            </Cluster>
          </Stack>

          <Surface className="ds-sample-panel">
            <Stack gap="var(--ds-space-5)">
              <div>
                <Text as="p" tone="subtle" className="ds-sample-meta-label">
                  Intended for
                </Text>
                <Text className="ds-sample-strong-copy">
                  Portfolio pages, essays, proposal pages, and presentation decks.
                </Text>
              </div>
              <Stack gap="var(--ds-space-4)">
                <div>
                  <Text as="p" tone="subtle" className="ds-sample-meta-label">
                    Base rule
                  </Text>
                  <Text>ページ全体の意味構造はグレースケールだけで成立させる。</Text>
                </div>
                <div>
                  <Text as="p" tone="subtle" className="ds-sample-meta-label">
                    Accent rule
                  </Text>
                  <Text>アクセントは行動導線、注記、強調点のみに使う。</Text>
                </div>
                <div>
                  <Text as="p" tone="subtle" className="ds-sample-meta-label">
                    Slide carryover
                  </Text>
                  <Text>Marp系スライドへ移したときも、情報の強弱が変わらない。</Text>
                </div>
              </Stack>
            </Stack>
          </Surface>
        </section>

        <Stack gap="var(--ds-space-5)" className="ds-sample-section" id="principles">
          <div className="ds-sample-section-heading">
            <Heading level={2} className="ds-sample-section-title">
              Principles
            </Heading>
            <Text tone="subtle" className="ds-sample-section-copy">
              このサンプルは、装飾ではなく構造で強さを出すための基準面です。3つの原則だけで見た目の判断をほぼ固定できます。
            </Text>
          </div>
          <div className="ds-sample-principles">
            <Card>
              <Heading level={3}>Type Before Color</Heading>
              <Text tone="subtle">
                見出しの重み、行間、文字サイズ差で情報階層を作る。カラーは階層形成の代用品にしない。
              </Text>
            </Card>
            <Card>
              <Heading level={3}>Space Creates Rhythm</Heading>
              <Text tone="subtle">
                余白がセクションの温度差を作る。境界線は補助であり、区切りの主役ではない。
              </Text>
            </Card>
            <Card>
              <Heading level={3}>Accent Is a Signal</Heading>
              <Text tone="subtle">
                ページ内の視線誘導ポイントだけに色を使う。色面を増やしてページ全体を騒がしくしない。
              </Text>
            </Card>
          </div>
        </Stack>

        <Stack gap="var(--ds-space-5)" className="ds-sample-section" id="editorial">
          <div className="ds-sample-section-heading">
            <Heading level={2} className="ds-sample-section-title">
              Editorial Sample
            </Heading>
            <Text tone="subtle" className="ds-sample-section-copy">
              長文と補助情報が並ぶときの基準レイアウトです。本文は落ち着かせ、補助カラムは統計や要点の保持に使います。
            </Text>
          </div>
          <div className="ds-sample-editorial-grid">
            <Card className="ds-sample-essay-card">
              <Text as="p" tone="subtle" className="ds-sample-meta-label">
                Sample Essay
              </Text>
              <Heading level={3} className="ds-sample-essay-title">
                Design that survives migration
              </Heading>
              <Text size="large" className="ds-sample-essay-lead">
                実装が変わっても壊れないのは、コンポーネントではなく意味です。トークン、構図、強調ルールが安定していれば、Reactでも静的HTMLでも、スライドでも同じ顔つきが残ります。
              </Text>
              <Stack gap="var(--ds-space-4)">
                <Text>
                  このページでは、本文のトーンを一定に保ちつつ、必要な判断点だけにアクセントを置いています。見出しの迫力は黒の強さと字間で作り、説明文は少し温度を落として視線を滑らせます。
                </Text>
                <Text>
                  もしここで多色を前面に出すと、読者は構造ではなく装飾を読むことになります。それではスライドへ持ち込んだ瞬間に破綻しやすい。だからまず、モノクロだけでページが立つことを確認する必要があります。
                </Text>
                <Quote className="ds-sample-quote">
                  色は“飾る”ためではなく、“読む順番を決める”ために使う。
                </Quote>
                <Text>
                  アクセントは、行動ボタン、引用の切れ目、もしくはラベルのような狭い面積で使うのが適切です。面積が広くなるほど、意味の濃度は下がります。
                </Text>
              </Stack>
            </Card>

            <Stack className="ds-sample-aside-column" gap="var(--ds-space-4)">
              <StatBlock
                className="ds-sample-stat-card"
                label="グレースケールを主役にして、アクセントは残りの小さい割合だけに使う。"
                value="80 / 20"
              />
              <Card className="ds-sample-timeline-card">
                <Text as="p" tone="subtle" className="ds-sample-meta-label">
                  Reading order
                </Text>
                <Heading level={3}>How the page guides the eye</Heading>
                <Stack gap="var(--ds-space-4)" className="ds-sample-timeline">
                  <div className="ds-sample-timeline-item">
                    <Text className="ds-sample-timeline-title">1. Headline</Text>
                    <Text tone="subtle">最初に主張を掴ませる。ここでは色を使わなくても十分強い。</Text>
                  </div>
                  <div className="ds-sample-timeline-item">
                    <Text className="ds-sample-timeline-title">2. Support text</Text>
                    <Text tone="subtle">説明は温度を一段落とし、主張を補強する役割に留める。</Text>
                  </div>
                  <div className="ds-sample-timeline-item">
                    <Text className="ds-sample-timeline-title">3. Accent moment</Text>
                    <Text tone="subtle">CTAや短い引用でだけアクセントを使い、視線を確定させる。</Text>
                  </div>
                </Stack>
              </Card>
            </Stack>
          </div>
        </Stack>

        <Callout className="ds-sample-token-panel" id="tokens" emphasis="cool">
          <Stack gap="var(--ds-space-5)">
            <div className="ds-sample-section-heading">
              <Text as="p" tone="subtle" className="ds-sample-meta-label">
                Token preview
              </Text>
              <Heading level={2} className="ds-sample-section-title">
                Small palette, strict meaning.
              </Heading>
              <Text tone="subtle" className="ds-sample-section-copy">
                カラーは複数あっても、役割は増やしません。ブランド、暖色系の注意、寒色系の構造シグナルだけを持ち、背景全面には使わないのが前提です。
              </Text>
            </div>
            <Cluster className="ds-sample-token-row">
              <span className="ds-sample-token-chip">
                <span
                  className="ds-sample-token-dot"
                  style={{ background: "var(--ds-color-accent-brand)" }}
                ></span>
                accent-brand
              </span>
              <span className="ds-sample-token-chip">
                <span
                  className="ds-sample-token-dot"
                  style={{ background: "var(--ds-color-accent-warm)" }}
                ></span>
                accent-warm
              </span>
              <span className="ds-sample-token-chip">
                <span
                  className="ds-sample-token-dot"
                  style={{ background: "var(--ds-color-accent-cool)" }}
                ></span>
                accent-cool
              </span>
            </Cluster>
            <Cluster className="ds-sample-actions">
              <ButtonLink href="../slides/example.md">Open Slide Sample</ButtonLink>
              <ButtonLink
                href="../spec/design-system.md"
                emphasis="neutral"
                className="ds-button-link-secondary"
              >
                Open Spec
              </ButtonLink>
            </Cluster>
          </Stack>
        </Callout>

        <Inline className="ds-sample-footer" justify="space-between">
          <Text as="span" tone="subtle">
            Monochrome Design System React sample page
          </Text>
          <Text as="span" tone="subtle">
            Portable across static HTML, React, and Marp-style slides
          </Text>
        </Inline>
      </Frame>
    </ThemeRoot>
  );
}
