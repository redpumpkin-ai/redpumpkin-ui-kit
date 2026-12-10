import { useAgentTheme } from './use-agent-theme'
import { BorderBeam } from 'border-beam'

// The library's light preset starts with a 12% stroke opacity.
const lightStrokeCss = `
[data-beam="{id}"][data-active] {
  --beam-stroke-opacity: 6;
}
[data-beam="{id}"][data-active]::after {
  padding: 2px;
}`

const reducedMotionCss = `
@media (prefers-reduced-motion: reduce) {
  [data-beam="{id}"][data-active] {
    --beam-opacity-{id}: 1;
    animation: none;
  }
  [data-beam="{id}"][data-active]::before,
  [data-beam="{id}"][data-active]::after,
  [data-beam="{id}"][data-active] [data-beam-bloom] {
    animation: none;
  }
}`

export function ComposerBeam() {
  const { ref, theme } = useAgentTheme<HTMLDivElement>()
  const light = theme === 'light'

  return (
    <BorderBeam
      ref={ref}
      aria-hidden="true"
      data-slot="composer-beam"
      theme={theme}
      size="md"
      colorVariant="colorful"
      strength={light ? 1 : 0.7}
      brightness={light ? 0.78 : undefined}
      css={light ? lightStrokeCss + reducedMotionCss : reducedMotionCss}
      borderRadius={20}
      style={{ position: 'absolute', inset: -1, pointerEvents: 'none' }}
    >
      {null}
    </BorderBeam>
  )
}
