import type { ReactNode } from 'react'
import {
  RiArrowDownSLine,
  RiArrowRightUpLine,
  RiCheckLine,
  RiCloseLine,
  RiEditLine,
  RiFileTextLine,
  RiSparkling2Line,
  RiStopCircleLine,
} from '@remixicon/react'
import { cn } from '@/lib/utils'
import { Button } from '../button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../collapsible'
import { SkeletonRow } from '../skeleton'
import { AgentOrb } from './orb'
import type { AgentTask } from './activity'
import type { DisclosureProps } from './shared'

export function PlanStep({
  title,
  status,
  detail,
  icon,
  index,
  className,
}: Omit<AgentTask, 'id'> & { index: number; className?: string }) {
  const active = status === 'inProgress'
  return (
    <li
      data-slot="plan-step"
      data-status={status}
      className={cn(
        'text-body-14 flex min-h-[38px] items-center gap-2.5 rounded-lg px-2 py-2',
        active && 'bg-card border shadow-[0_2px_8px_rgb(0_0_0/0.04)]',
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          'text-body-12 grid size-[22px] shrink-0 place-items-center rounded-full',
          status === 'done'
            ? 'bg-bg-hc-green text-highcontrast-text-green'
            : status === 'failed'
              ? 'bg-bg-hc-red text-highcontrast-text-red'
              : !active && 'bg-secondary text-text-secondary'
        )}
      >
        {active ? (
          <AgentOrb />
        ) : status === 'done' ? (
          <RiCheckLine className="size-3" />
        ) : status === 'failed' ? (
          <RiCloseLine className="size-3" />
        ) : (
          index
        )}
      </span>
      <span aria-hidden className="flex size-4 shrink-0 [&>svg]:size-4">
        {icon ?? <RiFileTextLine />}
      </span>
      <span
        className={cn(
          'min-w-0 flex-1 break-words',
          status === 'done' && 'text-text-secondary'
        )}
      >
        <span className="sr-only">
          {
            {
              done: 'Selesai',
              inProgress: 'Berjalan',
              pending: 'Menunggu',
              failed: 'Gagal',
            }[status]
          }
          .{' '}
        </span>
        {title}
      </span>
      {detail && (
        <span className="text-body-12 text-text-tertiary max-w-[35%] text-right break-words">
          {detail}
        </span>
      )}
    </li>
  )
}

type PlanProps = Omit<DisclosureProps, 'children'> & {
  tasks: readonly AgentTask[]
  state?: 'drafting' | 'running' | 'done'
  label?: string
  description?: string
  duration?: string
  estimateNote?: string
  sourceCount?: number
  sources?: ReactNode
  onEdit?: () => void
  onStart?: () => void
  onStop?: () => void
  onViewResult?: () => void
}
export function Plan({
  tasks,
  state,
  label = 'Rencana kerja',
  description,
  duration,
  estimateNote,
  sourceCount,
  sources,
  onEdit,
  onStart,
  onStop,
  onViewResult,
  className,
  ...props
}: PlanProps) {
  const done = tasks.filter((t) => t.status === 'done').length
  const activeIndex = tasks.findIndex((t) => t.status === 'inProgress')
  const phase =
    state ??
    (tasks.length && done === tasks.length
      ? 'done'
      : activeIndex >= 0
        ? 'running'
        : 'drafting')
  const status =
    phase === 'done'
      ? done + ' langkah selesai'
      : phase === 'drafting'
        ? 'Menyusun rencana…'
        : activeIndex >= 0
          ? 'Langkah ' + (activeIndex + 1) + ' dari ' + tasks.length
          : done + ' dari ' + tasks.length + ' selesai'
  const title = (
    <>
      {phase === 'drafting' ? (
        <AgentOrb />
      ) : (
        <RiSparkling2Line
          aria-hidden
          className="text-highcontrast-text-purple size-4 shrink-0"
        />
      )}
      <span className="text-heading-16 min-w-0 font-medium break-words">
        {label}
      </span>
    </>
  )
  const foldable =
    props.open !== undefined ||
    props.defaultOpen !== undefined ||
    !!props.onOpenChange
  return (
    <Collapsible
      defaultOpen
      {...props}
      data-slot="agent-plan"
      data-phase={phase}
      className={cn(
        'bg-card grid w-full max-w-[456px] min-w-0 gap-2 rounded-2xl border p-2 shadow-[0_2px_8px_rgb(0_0_0/0.04)]',
        className
      )}
    >
      {foldable ? (
        <CollapsibleTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            className="h-auto justify-start gap-2.5 px-2 pt-1.5 pb-0.5 text-left whitespace-normal"
          >
            {title}
          </Button>
        </CollapsibleTrigger>
      ) : (
        <h3 className="flex min-h-7 items-center gap-2.5 px-2 pt-1.5 pb-0.5">
          {title}
        </h3>
      )}
      <CollapsibleContent className="grid gap-2">
        <div className="bg-muted rounded-xl px-1.5 pt-2.5 pb-1.5">
          <Collapsible>
            <div className="text-body-12 text-text-secondary mb-0.5 flex min-h-[21px] items-start justify-between gap-1.5 px-2">
              <span role="status">{status}</span>
              {sourceCount !== undefined &&
                (sources ? (
                  <CollapsibleTrigger asChild>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="group text-body-12 h-auto gap-1.5 p-0"
                    >
                      {sourceCount} sumber
                      <RiArrowDownSLine
                        aria-hidden
                        className="size-3 group-data-[state=open]:rotate-180"
                      />
                    </Button>
                  </CollapsibleTrigger>
                ) : (
                  <span>{sourceCount} sumber</span>
                ))}
            </div>
            {sources && (
              <CollapsibleContent className="mb-2 px-2">
                {sources}
              </CollapsibleContent>
            )}
          </Collapsible>
          {description && (
            <p className="text-body-12 text-text-secondary px-2 py-1">
              {description}
            </p>
          )}
          <ol className="grid gap-0.5">
            {tasks.map((task, i) => (
              <PlanStep
                key={task.id}
                {...task}
                index={i + 1}
                className={state === undefined ? 'text-body-12' : undefined}
              />
            ))}
          </ol>
          {phase === 'drafting' && (
            <SkeletonRow
              className="mt-0.5"
              size="sm"
              lines={2}
              aria-label="Menyusun langkah berikutnya"
            />
          )}
        </div>
        {(state || duration || estimateNote) && (
          <footer className="flex flex-wrap items-center justify-between gap-3 px-2 py-1">
            <div className="grid min-w-0 flex-1 gap-0.5">
              {duration && (
                <span className="text-label-14 leading-[18px] font-medium">
                  {duration}
                </span>
              )}
              {estimateNote && (
                <span className="text-body-12 text-text-tertiary">
                  {estimateNote}
                </span>
              )}
            </div>
            {state && (
              <div className="flex items-center gap-2">
                {phase === 'drafting' ? (
                  <>
                    <Button
                      type="button"
                      rounded="full"
                      size="sm"
                      variant="ghost"
                      disabled={!onEdit}
                      onClick={onEdit}
                      leadingIcon={<RiEditLine />}
                    >
                      Ubah rencana
                    </Button>
                    <Button
                      type="button"
                      rounded="full"
                      size="sm"
                      disabled={!onStart}
                      onClick={onStart}
                      leadingIcon={<RiArrowRightUpLine />}
                    >
                      Mulai
                    </Button>
                  </>
                ) : phase === 'running' ? (
                  <Button
                    type="button"
                    rounded="full"
                    size="sm"
                    variant="outline"
                    disabled={!onStop}
                    onClick={onStop}
                    leadingIcon={<RiStopCircleLine />}
                  >
                    Stop
                  </Button>
                ) : (
                  <Button
                    type="button"
                    rounded="full"
                    size="sm"
                    variant="outline"
                    disabled={!onViewResult}
                    onClick={onViewResult}
                  >
                    Lihat hasil
                  </Button>
                )}
              </div>
            )}
          </footer>
        )}
      </CollapsibleContent>
    </Collapsible>
  )
}
