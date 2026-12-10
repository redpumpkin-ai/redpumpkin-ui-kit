'use client'

import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { RiCircleFill } from '@remixicon/react'

import { cn } from '@/lib/utils'

function RadioGroup({
  size = 'default',
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  size?: 'default' | 'lg'
}) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn(
        'grid gap-3 data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap',
        size === 'lg' ? '[--radio-size:20px]' : '[--radio-size:16px]',
        className
      )}
      {...props}
    />
  )
}

function RadioGroupItem({
  size,
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  size?: 'default' | 'lg'
}) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        'border-border-checkbox hover:border-foreground data-[state=checked]:border-primary text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-[var(--radio-size,16px)] shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        size && (size === 'lg' ? 'size-5' : 'size-4'),
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex size-full items-center justify-center"
      >
        <RiCircleFill className="fill-primary absolute top-1/2 left-1/2 size-[55%] -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
