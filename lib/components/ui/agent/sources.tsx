import type { ReactNode } from 'react'
import {
  RiGlobalLine,
  RiFileTextLine,
  RiCodeBoxLine,
  RiWindowLine,
} from '@remixicon/react'
import { cn } from '@/lib/utils'
import { HoverCard, HoverCardTrigger, HoverCardContent } from '../hover-card'
import { Avatar, AvatarFallback } from '../avatar'
import { Badge } from '../badge'
import { Button } from '../button'
import { AgentOrb } from './orb'
import { agentWidth, type DisclosureProps } from './shared'
import { InlineTrigger } from './thinking'
import { Collapsible, CollapsibleContent } from '../collapsible'

export function Citation({
  children,
  href,
  icon,
  index,
  type = 'source',
  onClick,
  className,
  ...props
}: {
  children: ReactNode
  href?: string
  icon?: ReactNode
  index?: number | string
  type?: 'source' | 'more'
  onClick?: () => void
  className?: string
}) {
  const content = (
    <>
      {type === 'source' && (icon ?? <RiGlobalLine aria-hidden />)}
      {children}
    </>
  )
  return (
    <Badge
      asChild
      index={index}
      variant="outline"
      className={cn(
        'text-body-14 hover:bg-muted h-6 gap-1.5 rounded-full px-2 [&_svg]:size-4',
        className
      )}
    >
      {href ? (
        <a {...props} href={href} onClick={onClick}>
          {content}
        </a>
      ) : (
        <button {...props} type="button" onClick={onClick}>
          {content}
        </button>
      )}
    </Badge>
  )
}
export function InlineCitation({
  children,
  href,
  source,
  className,
}: {
  children: ReactNode
  href: string
  source?: Pick<
    React.ComponentProps<typeof Source>,
    'title' | 'domain' | 'description' | 'icon'
  >
  className?: string
}) {
  const link = (
    <Citation href={href} className={className} icon={source?.icon}>
      {children}
    </Citation>
  )
  if (!source) return link
  return (
    <HoverCard>
      <HoverCardTrigger asChild>{link}</HoverCardTrigger>
      <HoverCardContent className="rounded-xl p-0">
        <Source variant="detailed" {...source} className="border-0" />
      </HoverCardContent>
    </HoverCard>
  )
}
export function Source({
  title,
  domain,
  description,
  href,
  icon,
  variant = 'compact',
  className,
}: {
  title: string
  domain: string
  description?: string
  href?: string
  icon?: ReactNode
  variant?: 'compact' | 'detailed'
  className?: string
}) {
  const detailed = variant === 'detailed'
  const media = icon ?? <RiGlobalLine aria-hidden className="size-4" />
  const content = detailed ? (
    <>
      <div className="text-body-12 text-text-secondary flex items-center gap-2">
        <Avatar size="xs">
          <AvatarFallback>{media}</AvatarFallback>
        </Avatar>
        {domain}
      </div>
      <div className="text-label-14">{title}</div>
      {description && (
        <p className="text-body-12 text-text-secondary">{description}</p>
      )}
    </>
  ) : (
    <>
      {media}
      <div className="grid min-w-0 gap-0.5">
        <span className="text-label-13-medium text-foreground truncate">
          {title}
        </span>
        <span className="text-body-12 text-text-secondary truncate">
          {domain}
        </span>
      </div>
    </>
  )
  const classes = cn(
    'w-full rounded-xl text-left focus-visible:outline-ring',
    detailed
      ? 'grid max-w-80 gap-2 border bg-card p-4'
      : 'flex min-h-12 max-w-[400px] items-center gap-2 px-3 py-2',
    href && 'hover:bg-accent',
    className
  )
  return href ? (
    <a data-slot="source" className={classes} href={href}>
      {content}
    </a>
  ) : (
    <div data-slot="source" className={classes}>
      {content}
    </div>
  )
}
export function Sources({
  count,
  children,
  ...props
}: DisclosureProps & { count: number }) {
  return (
    <Collapsible
      {...props}
      data-slot="sources"
      className={cn(agentWidth, props.className)}
    >
      <InlineTrigger>
        <RiGlobalLine aria-hidden />
        {count} sumber
      </InlineTrigger>
      <CollapsibleContent>
        <div className="mt-1 ml-[11px] grid gap-2.5 border-l py-1 pl-4">
          {children}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
const artifacts = {
  document: [RiFileTextLine, 'Dokumen', 'text-highcontrast-text-blue'],
  code: [RiCodeBoxLine, 'Kode', 'text-highcontrast-text-purple'],
  website: [RiWindowLine, 'Website', 'text-highcontrast-text-green'],
} as const
export function Artifact({
  title,
  type = 'document',
  state = 'default',
  detail,
  onOpen,
  className,
}: {
  title: string
  type?: keyof typeof artifacts
  state?: 'default' | 'generating'
  detail?: string
  onOpen?: () => void
  className?: string
}) {
  const [Icon, label, color] = artifacts[type]
  return (
    <div
      data-slot="artifact"
      className={cn(
        'flex min-h-16 w-full max-w-[420px] items-center gap-3 rounded-xl border px-4 py-3',
        className
      )}
    >
      {state === 'generating' ? (
        <AgentOrb />
      ) : (
        <Icon aria-hidden className={cn('size-4 shrink-0', color)} />
      )}
      <div className="grid min-w-0 flex-1 gap-1">
        <span className="text-label-14 truncate">{title}</span>
        <span className="text-body-14 text-text-secondary">
          {state === 'generating'
            ? 'Sedang dibuat…'
            : [label, detail].filter(Boolean).join(' · ')}
        </span>
      </div>
      {state !== 'generating' && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!onOpen}
          onClick={onOpen}
        >
          Buka
        </Button>
      )}
    </div>
  )
}
