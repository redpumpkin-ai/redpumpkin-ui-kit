import * as React from 'react'

import { cn } from '@/lib/utils'

type CardSize = 'sm' | 'default' | 'lg'
type CardColor =
  | 'blue'
  | 'purple'
  | 'red'
  | 'orange'
  | 'green'
  | 'teal'
  | 'pink'
  | 'neutral'

const sizing = {
  sm: '[--card-pad:16px] [--card-icon:32px]',
  default:
    '[--card-pad:24px] [--card-icon:40px]',
  lg: '[--card-pad:32px] [--card-icon:48px]',
}

function Card({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<'div'> & { size?: CardSize }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        'group/card bg-card text-card-foreground flex flex-col rounded-[8px] border shadow-[0_2px_4px_rgb(0_0_0/0.04)]',
        sizing[size],
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        '@container/card-header grid auto-rows-min items-start gap-x-4 gap-y-1 border-b p-[var(--card-pad,24px)] last:border-b-0 has-data-[slot=card-action]:grid-cols-[1fr_auto]',
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        'text-heading-16 group-data-[size=lg]/card:text-heading-20',
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        'text-muted-foreground text-body-14 group-data-[size=sm]/card:text-body-12 group-data-[size=lg]/card:text-body-16',
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        'text-muted-foreground flex flex-col gap-2 p-[var(--card-pad,24px)] text-body-14 group-data-[size=sm]/card:text-body-12 group-data-[size=lg]/card:text-body-16',
        className
      )}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        'text-muted-foreground flex items-center justify-end gap-2 border-t p-[var(--card-pad,24px)] text-body-14 group-data-[size=sm]/card:text-body-12 group-data-[size=lg]/card:text-body-16 first:border-t-0',
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}

type FeatureCardProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  'title' | 'color' | 'children'
> & {
  title: React.ReactNode
  description?: React.ReactNode
  category?: React.ReactNode
  icon?: React.ReactNode
  categoryIcon?: React.ReactNode
  color?: CardColor
  size?: CardSize
  disabled?: boolean
  selected?: boolean
}

function FeatureCard({
  title,
  description,
  category,
  icon,
  categoryIcon,
  color = 'blue',
  size = 'default',
  selected,
  onClick,
  disabled,
  className,
  style,
  ...props
}: FeatureCardProps) {
  const interactive = Boolean(onClick || disabled || selected !== undefined)
  const Element = interactive ? 'button' : 'div'
  return (
    <Element
      {...props}
      {...(interactive && {
        type: 'button',
        disabled,
        'aria-pressed': selected,
        onClick,
      })}
      data-slot="feature-card"
      data-size={size}
      style={
        {
          '--card-accent': `var(--highcontrast-text-${color})`,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        sizing[size],
        'group/card bg-card text-card-foreground flex flex-col items-start gap-12 rounded-[20px] border [background-image:linear-gradient(to_bottom,color-mix(in_srgb,var(--card-accent)_var(--tint),transparent),transparent)] p-[var(--card-pad)] text-left shadow-[0_2px_8px_rgb(0_0_0/0.04)] [--tint:3%]',
        interactive &&
          'focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 enabled:hover:border-[var(--card-accent)] enabled:hover:[--tint:6%] enabled:active:[--tint:6%] disabled:opacity-50 aria-pressed:border-[var(--card-accent)] aria-pressed:[--tint:6%]',
        className
      )}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="bg-card grid size-[var(--card-icon)] place-items-center rounded-xl border text-[var(--card-accent)] shadow-[0_2px_4px_rgb(0_0_0/0.04)]"
        >
          {icon}
        </span>
      )}
      <span className="flex w-full min-w-0 flex-col gap-4 text-body-16 group-data-[size=sm]/card:text-body-14 group-data-[size=lg]/card:text-body-18">
        {category && (
          <span className="flex items-center gap-2 text-[var(--card-accent)]">
            {categoryIcon}
            {category}
          </span>
        )}
        <span className="flex flex-col gap-2">
          <span className="text-heading-18 group-data-[size=sm]/card:text-heading-16 group-data-[size=lg]/card:text-heading-20">
            {title}
          </span>
          {description && (
            <span className="text-muted-foreground line-clamp-2">
              {description}
            </span>
          )}
        </span>
      </span>
    </Element>
  )
}

export { FeatureCard }
export type { CardColor, CardSize, FeatureCardProps }

function ActionCard({
  icon,
  title,
  description,
  color = 'neutral',
  className,
  style,
  ...props
}: Omit<React.ComponentProps<'button'>, 'title' | 'color' | 'children'> & {
  icon: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  color?: CardColor
}) {
  return (
    <button
      type="button"
      {...props}
      data-slot="action-card"
      style={style}
      className={cn(
        'bg-card text-card-foreground hover:border-ring focus-visible:outline-ring flex items-center gap-3 rounded-[8px] border p-4 text-left shadow-[0_2px_4px_rgb(0_0_0/0.04)] disabled:opacity-50',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-lg"
        style={{
          color: `var(--highcontrast-text-${color})`,
          backgroundColor: `var(--bg-hc-${color})`,
        }}
      >
        {icon}
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-heading-14">{title}</span>
        {description && (
          <span className="text-muted-foreground text-body-12">{description}</span>
        )}
      </span>
    </button>
  )
}

export { ActionCard }
