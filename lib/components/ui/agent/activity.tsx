import type { ReactNode } from 'react'
import {
  RiDatabase2Line,
  RiMailLine,
  RiLightbulbLine,
  RiCheckboxCircleFill,
  RiCloseCircleFill,
  RiCheckboxBlankCircleLine,
  RiArrowDownSLine,
} from '@remixicon/react'
import { cn } from '@/lib/utils'
import { AgentOrb } from './orb'
import { CodeEditor } from '../code-editor'
import { Badge } from '../badge'
import { Button } from '../button'
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '../collapsible'
import { SkeletonText } from '../skeleton'
import { Step, Thinking } from './thinking'
import { Disclosure, agentWidth, type DisclosureProps } from './shared'

export const Reasoning = Thinking

type StepState = 'pending' | 'active' | 'complete' | 'error'
function StatusIcon({ state }: { state: StepState }) {
  if (state === 'active') return <AgentOrb />
  const Icon = {
    pending: RiCheckboxBlankCircleLine,
    complete: RiCheckboxCircleFill,
    error: RiCloseCircleFill,
  }[state]
  return (
    <Icon
      aria-hidden
      className={cn(
        'size-4 shrink-0',
        state === 'complete'
          ? 'text-highcontrast-text-green'
          : state === 'error'
            ? 'text-highcontrast-text-red'
            : 'text-text-secondary'
      )}
    />
  )
}
const stepLabel = {
  pending: 'Menunggu',
  active: 'Berjalan',
  complete: 'Selesai',
  error: 'Gagal',
}
export function ChainOfThoughtStep({
  status = 'pending',
  title,
  description,
  children,
  showConnector,
}: {
  showConnector?: boolean
  status?: StepState
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <li
      data-slot="chain-of-thought-step"
      className="group flex min-h-12 gap-2.5"
    >
      <div className="flex shrink-0 flex-col items-center gap-1">
        <StatusIcon state={status} />
        <span
          aria-hidden
          className={cn(
            'bg-border w-px grow',
            showConnector === undefined
              ? 'group-last:invisible'
              : !showConnector && 'invisible'
          )}
        />
      </div>
      <div className="min-w-0 space-y-1 pb-3">
        <span className="sr-only">{stepLabel[status]}. </span>
        <div
          className={cn(
            'text-label-13-medium',
            status === 'pending' && 'text-text-tertiary'
          )}
        >
          {title}
        </div>
        {description && (
          <div className="text-body-12 text-text-tertiary">{description}</div>
        )}
        {children && <div className="flex flex-wrap gap-1">{children}</div>}
      </div>
    </li>
  )
}
export function ChainOfThought({
  children,
  label = 'Rantai pemikiran',
  ...props
}: DisclosureProps & { label?: string }) {
  return (
    <Disclosure
      defaultOpen
      {...props}
      slot="chain-of-thought"
      icon={<RiLightbulbLine />}
      label={label}
    >
      <ol className="px-4 pt-1">{children}</ol>
    </Disclosure>
  )
}
const toolStatus = {
  pending: ['Menunggu', 'neutral'],
  running: ['Berjalan', 'blue'],
  success: ['Selesai', 'green'],
  error: ['Gagal', 'red'],
} as const
function CodeBlock({ children, label }: { children: string; label: string }) {
  return (
    <CodeEditor
      value={children}
      filename={label}
      language="text"
      actions="none"
      height="auto"
      showHeader={false}
      showLineNumbers={false}
    />
  )
}
export function ToolCall({
  name,
  state = 'pending',
  parameters,
  result,
  subtitle,
  toolId,
  icon,
  className,
  ...props
}: Omit<DisclosureProps, 'children'> & {
  name: string
  state?: keyof typeof toolStatus
  parameters: string
  result?: string
  subtitle?: string
  toolId?: string
  icon?: ReactNode
}) {
  const [label, color] = toolStatus[state]
  return (
    <Collapsible
      {...props}
      data-slot="tool-call"
      className={cn(
        agentWidth,
        'bg-card rounded-2xl border shadow-[0_2px_8px_rgb(0_0_0/0.04)]',
        className
      )}
    >
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          type="button"
          className="group h-auto min-h-[59px] w-full gap-3 rounded-2xl px-3 py-2 text-left whitespace-normal"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-xl border shadow-[0_2px_4px_rgb(0_0_0/0.04)]">
            {icon ?? <RiDatabase2Line className="size-4" />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="text-label-14 block font-medium">{name}</span>
            <span className="text-body-12 text-text-tertiary block">
              {subtitle ??
                {
                  pending: 'Menunggu persetujuan',
                  running: 'Sedang berjalan…',
                  success: 'Selesai',
                  error: 'Gagal',
                }[state]}
            </span>
          </span>
          <Badge
            size="sm"
            color={state === 'running' ? 'neutral' : color}
            showDot={state !== 'running'}
          >
            {state === 'running' && <AgentOrb />}
            {label}
          </Badge>
          <RiArrowDownSLine
            aria-hidden
            className="group-data-[state=open]:rotate-180"
          />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="bg-muted text-body-12 mx-3 mb-3 grid gap-2 rounded-xl p-3">
          <div className="text-text-secondary flex justify-between">
            Input <code>{toolId}</code>
          </div>
          <pre className="text-code-12 overflow-x-auto whitespace-pre-wrap">
            {parameters}
          </pre>
          <span className="text-text-secondary">Output</span>
          {state === 'running' && !result ? (
            <SkeletonText
              lines={2}
              size="sm"
              role="status"
              aria-label="Menunggu hasil"
            />
          ) : (
            <pre
              className={cn(
                'text-code-12 overflow-x-auto whitespace-pre-wrap',
                state === 'error' && 'text-field-error'
              )}
            >
              {result ?? (state === 'pending' ? 'Belum dijalankan.' : label)}
            </pre>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
export function Approval({
  title = 'Izinkan agent menjalankan perintah ini?',
  description,
  command,
  detail,
  detailLabel,
  expiry,
  icon,
  state = 'request',
  onDecision,
  statusText,
  className,
}: {
  title?: string
  description?: ReactNode
  detail?: ReactNode
  detailLabel?: string
  expiry?: string
  icon?: ReactNode
  command?: string
  state?: 'request' | 'approved' | 'rejected'
  onDecision?: (decision: 'approved' | 'rejected') => void
  statusText?: string
  className?: string
}) {
  return (
    <section
      data-slot="approval"
      aria-label={title}
      className={cn(
        agentWidth,
        'bg-card grid gap-3 rounded-2xl border p-4 shadow-[0_2px_8px_rgb(0_0_0/0.04)]',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <span className="bg-background text-highcontrast-text-orange grid size-8 shrink-0 place-items-center rounded-xl border shadow-[0_2px_4px_rgb(0_0_0/0.04)]">
          {icon ?? <RiMailLine className="size-4" />}
        </span>
        <div className="grid gap-1">
          <h3 className="text-label-14">{title}</h3>
          {description && (
            <p className="text-body-14 text-text-secondary">{description}</p>
          )}
        </div>
      </div>
      {detail && (
        <div className="bg-muted grid gap-1 rounded-xl p-3">
          <span className="text-body-12 text-text-secondary">
            {detailLabel}
          </span>
          <div className="text-body-14">{detail}</div>
        </div>
      )}
      {command && <CodeBlock label="Perintah">{command}</CodeBlock>}
      {state === 'request' ? (
        <div className="flex flex-wrap items-center justify-end gap-2">
          {expiry && (
            <span className="text-body-12 text-text-tertiary mr-auto">
              {expiry}
            </span>
          )}
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={!onDecision}
            onClick={() => onDecision?.('rejected')}
          >
            Tolak
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={!onDecision}
            onClick={() => onDecision?.('approved')}
          >
            Izinkan
          </Button>
        </div>
      ) : (
        <div role="status" className="text-body-12 flex items-center gap-2">
          <StatusIcon state={state === 'approved' ? 'complete' : 'pending'} />
          {statusText ?? (state === 'approved' ? 'Disetujui' : 'Ditolak')}
        </div>
      )}
    </section>
  )
}
export const Confirmation = Approval

export interface AgentTask {
  id: string
  title: string
  status: 'pending' | 'inProgress' | 'done' | 'failed'
  detail?: string
  icon?: ReactNode
}
export function TaskItem({ title, status, detail }: Omit<AgentTask, 'id'>) {
  return (
    <Step
      className="text-body-12"
      label={title}
      meta={detail}
      status={
        status === 'inProgress'
          ? 'active'
          : status === 'failed'
            ? 'error'
            : status
      }
    />
  )
}
