import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({
  className,
  size = 'default',
  type,
  ...props
}: Omit<React.ComponentProps<'input'>, 'size'> & {
  size?: 'sm' | 'default' | 'lg' | number
}) {
  return (
    <input
      type={type}
      size={typeof size === 'number' ? size : undefined}
      data-slot="input"
      className={cn(
        'border-input bg-field-background placeholder:text-text-tertiary hover:border-field-hover focus-visible:border-field-focus focus-visible:ring-field-focus aria-invalid:border-field-error aria-invalid:focus-visible:ring-field-error file:text-foreground file:text-button-14 selection:bg-primary selection:text-primary-foreground w-full min-w-0 rounded-[12px] border px-3 outline-none file:h-7 file:border-0 file:bg-transparent focus-visible:ring-1 focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-50',
        {
          sm: 'text-body-12 h-8',
          default: 'text-body-14 h-9',
          lg: 'text-body-16 h-10',
        }[typeof size === 'number' ? 'default' : size],
        className
      )}
      {...props}
    />
  )
}

export { Input }
