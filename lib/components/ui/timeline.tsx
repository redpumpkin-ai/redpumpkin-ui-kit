import * as React from 'react'
import { cn } from '@/lib/utils'

const dotColors = {
  blue: 'bg-blue-500',
  neutral: 'bg-gray-800 dark:bg-neutral-200',
  green: 'bg-green-500',
  orange: 'bg-orange-500',
  red: 'bg-red-500',
}

export interface TimelineEvent {
  id: React.Key
  /** Human-readable time and its machine-readable ISO representation. */
  time: string
  dateTime: string
  title: string
  meta?: string
  tone?: keyof typeof dotColors
  showRelative?: boolean
}

export interface TimelineProps extends Omit<
  React.ComponentPropsWithoutRef<'ol'>,
  'children'
> {
  items: readonly TimelineEvent[]
  locale?: string
}

function relativeTime(
  dateTime: string,
  now: number,
  formatter: Intl.RelativeTimeFormat
) {
  const delta = Date.parse(dateTime) - now
  if (!Number.isFinite(delta)) return null
  const minutes = Math.round(delta / 60000)
  if (Math.abs(minutes) < 60) return formatter.format(minutes, 'minute')
  if (Math.abs(minutes) < 1440)
    return formatter.format(Math.round(minutes / 60), 'hour')
  return formatter.format(Math.round(minutes / 1440), 'day')
}

export function TimelineItem({
  time,
  dateTime,
  title,
  meta,
  tone = 'blue',
  first = true,
  last = true,
  relativeLabel,
}: Omit<TimelineEvent, 'id' | 'showRelative'> & {
  first?: boolean
  last?: boolean
  relativeLabel?: string | null
}) {
  return (
    <li data-slot="timeline-item" className="flex gap-4">
      <span
        aria-hidden="true"
        className="flex w-4 shrink-0 flex-col items-center"
      >
        <span
          className={cn(
            'h-[5px] w-px',
            !first && 'bg-gray-300 dark:bg-neutral-700'
          )}
        />
        <span className={cn('size-2 rounded-full', dotColors[tone])} />
        {!last && (
          <span className="w-px grow bg-gray-300 dark:bg-neutral-700" />
        )}
      </span>
      <div className={cn('min-w-0 flex-1 space-y-0.5', !last && 'pb-5')}>
        <div className="flex flex-wrap items-baseline gap-x-2">
          <time
            dateTime={dateTime}
            className="text-heading-14 text-text-primary"
          >
            {time}
          </time>
          {relativeLabel && (
            <span className="text-body-12 text-text-secondary">
              {relativeLabel}
            </span>
          )}
        </div>
        <div className="text-body-14 flex items-baseline gap-1">
          <span className="text-text-primary min-w-0 wrap-break-word">
            {title}
          </span>
          {meta && (
            <>
              <span aria-hidden="true" className="text-text-secondary">
                ·
              </span>
              <span
                className="text-text-secondary min-w-0 truncate"
                title={meta}
              >
                {meta}
              </span>
            </>
          )}
        </div>
      </div>
    </li>
  )
}

export const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(
  ({ items, locale = 'id', className, ...props }, ref) => {
    const hasRelative = items.some((item) => item.showRelative)
    const [now, setNow] = React.useState<number | null>(null)
    React.useEffect(() => {
      if (!hasRelative) return
      setNow(Date.now())
      const timer = setInterval(() => setNow(Date.now()), 60000)
      return () => clearInterval(timer)
    }, [hasRelative])
    const formatter = React.useMemo(
      () => new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }),
      [locale]
    )
    return (
      <ol
        ref={ref}
        data-slot="timeline"
        className={cn('m-0 w-[360px] max-w-full list-none p-0', className)}
        {...props}
      >
        {items.map(({ id, showRelative, ...item }, index) => (
          <TimelineItem
            key={id}
            {...item}
            first={index === 0}
            last={index === items.length - 1}
            relativeLabel={
              showRelative && now !== null
                ? relativeTime(item.dateTime, now, formatter)
                : null
            }
          />
        ))}
      </ol>
    )
  }
)
Timeline.displayName = 'Timeline'
