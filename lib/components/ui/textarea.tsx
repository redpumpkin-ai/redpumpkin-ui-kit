import * as React from 'react'

import { cn } from '@/lib/utils'

function Textarea({
  className,
  size = 'default',
  ...props
}: Omit<React.ComponentProps<'textarea'>, 'size'> & {
  size?: 'sm' | 'default' | 'lg'
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input bg-field-background placeholder:text-text-tertiary hover:border-field-hover focus-visible:border-field-focus focus-visible:ring-field-focus aria-invalid:border-field-error aria-invalid:focus-visible:ring-field-error flex field-sizing-content w-full min-w-0 rounded-[8px] border px-3 py-2 outline-none focus-visible:ring-1 focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-50',
        {
          sm: 'text-body-12 min-h-20',
          default: 'text-body-14 min-h-[104px]',
          lg: 'text-body-16 min-h-32',
        }[size],
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
