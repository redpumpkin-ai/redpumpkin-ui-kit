import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { ButtonGroupContext } from './button-group-context'
import { Spinner } from './spinner'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-button-14 transition-colors outline-none focus-visible:ring-field-focus focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background forced-colors:focus-visible:outline-auto disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-busy:opacity-100 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:bg-button-primary-hover active:bg-button-primary-hover',
        destructive:
          'bg-button-negative text-white hover:bg-button-negative-hover active:bg-button-negative-hover',
        outline:
          'border border-input bg-background text-foreground hover:bg-accent active:bg-accent',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-gray-150 active:bg-gray-150 dark:hover:bg-neutral-700 dark:active:bg-neutral-700',
        ghost: 'text-foreground hover:bg-accent active:bg-accent',
        link: 'text-foreground',
      },
      size: {
        default: 'h-9 px-4',
        sm: 'h-8 gap-1.5 px-3',
        lg: 'h-10 px-6',
        icon: 'size-9',
        'icon-sm': 'size-8',
        'icon-lg': 'size-10',
      },
      rounded: {
        none: 'rounded-none',
        sm: 'rounded-[4px]',
        default: 'rounded-[8px]',
        lg: 'rounded-[12px]',
        full: 'rounded-full',
      },
    },
    compoundVariants: [
      {
        size: ['sm', 'default', 'lg'],
        // Compensate for the transparent edges of an icon next to a label.
        className: '[&>svg]:-mx-[3px] [&>span[aria-hidden=true]]:-mx-[3px]',
      },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      rounded: 'default',
    },
  }
)

const iconColors = {
  default: {
    purple: '[&_svg]:text-purple-300 dark:[&_svg]:text-purple-700',
    orange: '[&_svg]:text-orange-300 dark:[&_svg]:text-orange-700',
    green: '[&_svg]:text-green-300 dark:[&_svg]:text-green-700',
    blue: '[&_svg]:text-blue-300 dark:[&_svg]:text-blue-700',
    muted: '[&_svg]:text-neutral-300 dark:[&_svg]:text-neutral-700',
  },
  destructive: {
    purple: '[&_svg]:text-purple-200',
    orange: '[&_svg]:text-orange-500 dark:[&_svg]:text-orange-400',
    green: '[&_svg]:text-green-500 dark:[&_svg]:text-green-400',
    blue: '[&_svg]:text-blue-300',
    muted: '[&_svg]:text-neutral-300',
  },
  subtle: {
    purple: '[&_svg]:text-purple-600 dark:[&_svg]:text-purple-400',
    orange: '[&_svg]:text-orange-700 dark:[&_svg]:text-orange-400',
    green: '[&_svg]:text-green-700 dark:[&_svg]:text-green-400',
    blue: '[&_svg]:text-blue-600 dark:[&_svg]:text-blue-400',
    muted: '[&_svg]:text-neutral-600 dark:[&_svg]:text-neutral-400',
  },
}

function Button({
  className,
  variant = 'default',
  size: buttonSize,
  rounded,
  iconColor = 'default',
  leadingIcon,
  trailingIcon,
  loading = false,
  disabled,
  children,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    iconColor?: 'default' | keyof typeof iconColors.default
    leadingIcon?: React.ReactNode
    trailingIcon?: React.ReactNode
    loading?: boolean
  }) {
  const group = React.useContext(ButtonGroupContext)
  const size = buttonSize === 'icon' && group.size && group.size !== 'default'
    ? `icon-${group.size}` as const
    : buttonSize ?? group.size
  const Comp = asChild ? Slot : 'button'
  const palette =
    variant === 'destructive'
      ? iconColors.destructive
      : !variant || variant === 'default'
        ? iconColors.default
        : iconColors.subtle
  const inactive = disabled || loading
  function content(label: React.ReactNode) {
    return (
      <>
        {loading ? (
          <Spinner
            aria-hidden="true"
            size="sm"
            className="text-current"
          />
        ) : (
          leadingIcon
        )}
        {loading && size?.startsWith('icon') ? (
          <span className="sr-only">{label}</span>
        ) : (
          label
        )}
        {!loading && trailingIcon}
      </>
    )
  }
  let body = children
  if (loading || leadingIcon || trailingIcon) {
    if (
      asChild &&
      React.isValidElement<{ children?: React.ReactNode }>(children)
    ) {
      body = React.cloneElement(children, {}, content(children.props.children))
    } else if (!asChild) {
      body = content(children)
    }
  }

  return (
    <Comp
      {...props}
      data-slot="button"
      disabled={inactive}
      aria-busy={loading || props['aria-busy']}
      aria-disabled={asChild && inactive ? true : props['aria-disabled']}
      tabIndex={asChild && inactive ? -1 : props.tabIndex}
      onClickCapture={
        asChild && inactive
          ? (event) => {
              event.preventDefault()
              event.stopPropagation()
            }
          : props.onClickCapture
      }
      className={cn(
        buttonVariants({ variant, size, rounded }),
        iconColor !== 'default' && palette[iconColor],
        className
      )}
    >
      {body}
    </Comp>
  )
}

export { Button, buttonVariants }
