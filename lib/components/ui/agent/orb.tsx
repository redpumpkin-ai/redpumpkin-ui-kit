import { ThinkingOrb, type OrbState } from 'thinking-orbs'
import { useAgentTheme } from './use-agent-theme'

const orbState = 'solving'

export function AgentOrb() {
  const { ref, theme } = useAgentTheme<HTMLSpanElement>()
  return (
    <span ref={ref} className="inline-flex shrink-0">
      <ThinkingOrb
        state={orbState}
        size={20}
        theme={theme}
        dotSize={theme === 'light' ? 1.55 : 1}
        aria-hidden="true"
        data-slot="agent-orb"
        data-orb-state={orbState}
      />
    </span>
  )
}

// Keep the existing DotLoader prop signature for package consumers.
export const DotLoader: (props: {
  state?: OrbState
}) => ReturnType<typeof AgentOrb> = AgentOrb
