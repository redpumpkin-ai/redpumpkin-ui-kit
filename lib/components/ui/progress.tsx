import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@/lib/utils'

const heights = { sm: 'h-1', default: 'h-2', lg: 'h-3' }

type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root> & {
  size?: keyof typeof heights
}

function percentage(value: ProgressProps['value'], max = 100) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100
  return typeof value === 'number' && value >= 0 && value <= limit
    ? (value / limit) * 100
    : null
}

function Progress({
  className,
  value,
  max,
  size = 'default',
  ...props
}: ProgressProps) {
  const percent = percentage(value, max)
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={cn(
        'bg-progress/5 relative w-full overflow-hidden rounded-full',
        heights[size],
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-progress h-full transition-[width] motion-reduce:transition-none"
        style={{ width: `${percent ?? 0}%` }}
      />
    </ProgressPrimitive.Root>
  )
}

function ProgressField({
  label,
  description,
  className,
  value,
  max,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ...props
}: ProgressProps & { label?: string; description?: string }) {
  const id = React.useId()
  const percent = percentage(value, max)
  return (
    <div
      data-slot="progress-field"
      className={cn('flex w-full flex-col gap-2', className)}
    >
      {label && (
        <div className="flex items-center justify-between gap-2">
          <span id={id + '-label'} className="text-body-14 text-text-primary">
            {label}
          </span>
          {percent !== null && (
            <span
              aria-hidden="true"
              className="text-body-12 text-text-secondary"
            >
              {Math.round(percent)}%
            </span>
          )}
        </div>
      )}
      <Progress
        {...props}
        value={value}
        max={max}
        aria-labelledby={
          labelledBy ??
          (label && !props['aria-label'] ? id + '-label' : undefined)
        }
        aria-describedby={
          [describedBy, description && id + '-description']
            .filter(Boolean)
            .join(' ') || undefined
        }
      />
      {description && (
        <span
          id={id + '-description'}
          className="text-body-12 text-text-secondary"
        >
          {description}
        </span>
      )}
    </div>
  )
}

export { Progress, ProgressField }
