import * as React from 'react'
import * as TogglePrimitive from '@radix-ui/react-toggle'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const toggleVariants = cva(
  "inline-flex items-center justify-center gap-1.5 text-body-14 text-text-secondary hover:bg-muted hover:text-text-primary disabled:pointer-events-none disabled:text-text-disabled data-[state=on]:bg-accent enabled:data-[state=on]:text-text-primary [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 data-[state=off]:focus-visible:bg-background focus-visible:ring-field-focus focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background forced-colors:focus-visible:outline-auto outline-none transition-[color,box-shadow] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive whitespace-nowrap",
  {
    variants: {
      rounded: { default: 'rounded-[8px]', full: 'rounded-full' },
      variant: {
        default: 'bg-transparent',
        outline: 'border border-border bg-transparent',
      },
      size: {
        default: 'h-8 px-2 min-w-8',
        sm: 'text-body-12 h-7 px-1.5 min-w-7',
        lg: 'h-9 px-2.5 min-w-9',
      },
    },
    defaultVariants: {
      rounded: 'default',
      variant: 'default',
      size: 'default',
    },
  }
)

function Toggle({
  className,
  variant,
  rounded,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, rounded, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
