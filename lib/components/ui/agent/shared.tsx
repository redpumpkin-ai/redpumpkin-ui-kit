import type { ComponentProps, ReactNode } from 'react'
import { RiArrowDownSLine } from '@remixicon/react'
import { cn } from '@/lib/utils'
import { Button } from '../button'
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '../collapsible'

export const agentWidth = 'w-full max-w-[640px] min-w-0'
export function IconAction({
  label,
  children,
  ...props
}: ComponentProps<typeof Button> & { label: string }) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      title={label}
      {...props}
    >
      {children}
    </Button>
  )
}
export type DisclosureProps = Pick<
  ComponentProps<typeof Collapsible>,
  'open' | 'defaultOpen' | 'onOpenChange' | 'className' | 'children'
>
export function Disclosure({
  label,
  icon,
  badge,
  slot,
  className,
  children,
  ...props
}: DisclosureProps & {
  label: string
  icon: ReactNode
  badge?: ReactNode
  slot: string
}) {
  return (
    <Collapsible
      {...props}
      data-slot={slot}
      className={cn(agentWidth, className)}
    >
      <CollapsibleTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className="group text-body-14 h-auto min-h-11 w-full justify-start gap-4 px-4 py-2 text-left whitespace-normal [&>svg]:mx-0"
        >
          {icon}
          <span className="min-w-0 flex-1 break-words">{label}</span>
          {badge}
          <RiArrowDownSLine
            aria-hidden
            className="text-text-secondary group-data-[state=open]:rotate-180"
          />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>{children}</CollapsibleContent>
    </Collapsible>
  )
}
