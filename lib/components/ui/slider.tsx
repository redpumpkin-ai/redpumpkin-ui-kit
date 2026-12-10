'use client'

import * as React from 'react'
import * as SliderPrimitive from '@radix-ui/react-slider'

import { cn } from '@/lib/utils'

const sizes = {
  sm: '[--slider-track:4px] [--slider-thumb:12px]',
  default: '[--slider-track:6px] [--slider-thumb:16px]',
  lg: '[--slider-track:8px] [--slider-thumb:20px]',
}

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  size = 'default',
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  size?: keyof typeof sizes
}) {
  const values = value ?? defaultValue ?? [min]

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        'relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=horizontal]:h-8 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        sizes[size],
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          'bg-progress/5 relative grow overflow-hidden rounded-full data-[orientation=horizontal]:mx-[calc(var(--slider-thumb)/2)] data-[orientation=horizontal]:h-(--slider-track) data-[orientation=vertical]:my-[calc(var(--slider-thumb)/2)] data-[orientation=vertical]:w-(--slider-track)'
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            'bg-progress absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full'
          )}
        />
      </SliderPrimitive.Track>
      {values.map((_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          {...(values.length === 1 && {
            'aria-label': props['aria-label'],
            'aria-labelledby': props['aria-labelledby'],
          })}
          className="border-progress ring-progress/20 block size-(--slider-thumb) shrink-0 rounded-full border bg-white transition-shadow not-data-disabled:hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
