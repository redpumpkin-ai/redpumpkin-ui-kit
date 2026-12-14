import * as React from 'react'
import { Slot, Slottable } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import add from 'remixicon/icons/System/add-line.svg'
import dot from 'remixicon/icons/Design/circle-fill.svg'

const colors = {
  green:
    'bg-green-50 border-green-200 text-green-800 dark:bg-green-950 dark:border-green-900 dark:text-green-400',
  blue: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-950 dark:border-blue-900 dark:text-blue-400',
  purple:
    'bg-purple-50 border-purple-200 text-purple-800 dark:bg-purple-950 dark:border-purple-900 dark:text-purple-400',
  red: 'bg-red-50 border-red-100 text-red-800 dark:bg-red-950 dark:border-red-900 dark:text-red-400',
  orange:
    'bg-orange-50 border-orange-200 text-orange-800 dark:bg-orange-950 dark:border-orange-900 dark:text-orange-400',
  teal: 'bg-teal-50 border-teal-200 text-teal-800 dark:bg-teal-950 dark:border-teal-900 dark:text-teal-400',
  neutral:
    'bg-gray-100 border-gray-200 text-neutral-700 dark:bg-neutral-800 dark:border-neutral-800 dark:text-gray-150',
  pink: 'bg-pink-50 border-pink-200 text-pink-800 dark:bg-pink-950 dark:border-pink-900 dark:text-pink-400',
} as const

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  {
    variants: {
      shape: { pill: 'rounded-full', rounded: 'rounded-[6px]' },
      size: {
        sm: 'h-5 px-1.5 text-label-12',
        default: 'h-6 px-2 text-label-14',
        lg: 'h-8 px-3 text-label-16',
      },
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        destructive: 'bg-red-700 text-white dark:bg-red-800',
        outline: 'border border-border text-foreground',
        ghost: 'text-foreground',
        link: 'text-foreground hover:underline underline-offset-2',
      },
    },
    defaultVariants: { shape: 'pill', size: 'default', variant: 'default' },
  }
)

type BadgeProps = Omit<React.ComponentPropsWithoutRef<'span'>, 'color'> &
  VariantProps<typeof badgeVariants> & {
    color?: keyof typeof colors
    asChild?: boolean
    index?: number | string
    showDot?: boolean
    icon?: React.ReactNode
    showIcon?: boolean
  }

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    variant,
    shape,
    size,
    color,
    asChild,
    index,
    showDot,
    icon,
    showIcon = Boolean(icon),
    children,
    className,
    ...props
  },
  ref
) {
  const Comp = asChild ? Slot : 'span'
  return (
    <Comp
      ref={ref}
      data-slot="badge"
      {...props}
      className={cn(
        badgeVariants({ variant: color ? 'outline' : variant, shape, size }),
        color && colors[color],
        className
      )}
    >
      {index != null && <span className="opacity-60">{index}</span>}
      {showDot && (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 bg-current"
          style={{ mask: `url("${dot}") center / contain no-repeat` }}
        />
      )}
      {showIcon &&
        (icon ? (
          <span
            aria-hidden="true"
            className="inline-flex size-4 shrink-0 items-center justify-center [&>svg]:size-4"
          >
            {icon}
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="size-4 shrink-0 bg-current"
            style={{ mask: `url("${add}") center / contain no-repeat` }}
          />
        ))}
      <Slottable>{children}</Slottable>
    </Comp>
  )
})
export { Badge, badgeVariants }
export type { BadgeProps }
