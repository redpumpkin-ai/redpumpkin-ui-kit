import type { ReactNode } from 'react'
import {
  RiArrowDownSLine,
  RiCheckboxBlankCircleLine,
  RiCheckboxCircleLine,
  RiCloseCircleLine,
} from '@remixicon/react'
import { cn } from '@/lib/utils'
import { Button } from '../button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../collapsible'
import { agentWidth, type DisclosureProps } from './shared'

import { AgentOrb } from './orb'

export { DotLoader } from './orb'

export function InlineTrigger({ children }: { children: ReactNode }) {
  return (
    <CollapsibleTrigger asChild>
      <Button
        type="button"
        variant="ghost"
        className="group text-body-14 h-auto min-h-6 w-fit max-w-full justify-start gap-1.5 rounded-md px-1 py-0.5 text-left whitespace-normal hover:bg-transparent [&>svg]:mx-0"
      >
        {children}
        <RiArrowDownSLine
          aria-hidden
          className="text-text-tertiary size-3 group-data-[state=open]:rotate-180"
        />
      </Button>
    </CollapsibleTrigger>
  )
}

const statuses = {
  pending: 'Menunggu',
  active: 'Berjalan',
  done: 'Selesai',
  error: 'Gagal',
}
export function Step({
  status = 'pending',
  label,
  meta,
  className,
}: {
  status?: keyof typeof statuses
  label: ReactNode
  meta?: ReactNode
  className?: string
}) {
  const Icon =
    status === 'done'
      ? RiCheckboxCircleLine
      : status === 'error'
        ? RiCloseCircleLine
        : RiCheckboxBlankCircleLine
  return (
    <li
      data-slot="agent-step"
      data-status={status}
      className={cn('text-body-14 flex min-h-6 items-start gap-2.5', className)}
    >
      <span className="mt-1 flex shrink-0">
        {status === 'active' ? (
          <AgentOrb />
        ) : (
          <Icon
            aria-hidden
            className={cn(
              'size-4',
              status === 'done'
                ? 'text-highcontrast-text-green'
                : status === 'error'
                  ? 'text-highcontrast-text-red'
                  : 'text-text-tertiary'
            )}
          />
        )}
      </span>
      <span
        className={cn(
          'min-w-0 self-center break-words',
          status === 'pending' && 'text-text-secondary'
        )}
      >
        <span className="sr-only">{statuses[status]}. </span>
        {label}
        {meta && (
          <span className="text-body-12 text-text-tertiary ml-2">{meta}</span>
        )}
      </span>
    </li>
  )
}
export function Thinking({
  state = 'thinking',
  duration,
  label,
  children,
  steps,
  className,
  ...props
}: DisclosureProps & {
  state?: 'thinking' | 'done'
  duration?: string
  label?: string
  steps?: ReactNode
}) {
  const active = state === 'thinking'
  return (
    <Collapsible
      key={state}
      data-slot="agent-thinking"
      className={cn(agentWidth, className)}
      {...props}
    >
      <InlineTrigger>
        {active ? (
          <AgentOrb />
        ) : (
          <RiCheckboxCircleLine
            aria-hidden
            className="text-highcontrast-text-green"
          />
        )}
        <span className="text-text-secondary">
          {label ??
            (active
              ? 'Sedang berpikir…'
              : duration
                ? 'Berpikir selama ' + duration
                : 'Selesai berpikir')}
        </span>
        {active && duration && (
          <span className="text-body-12 text-text-tertiary">{duration}</span>
        )}
      </InlineTrigger>
      <CollapsibleContent>
        <div className="text-body-14 text-text-secondary mt-1 ml-[11px] grid gap-2.5 border-l py-1 pl-4">
          {children}
          {steps && <ol className="text-foreground grid gap-0.5">{steps}</ol>}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
