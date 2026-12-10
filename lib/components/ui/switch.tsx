'use client'

import * as React from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'

import { cn } from '@/lib/utils'
import { Label } from './label'
import { FieldDescription } from './field'

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: 'default' | 'lg'
}

function Switch({ className, size = 'default', ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        'peer inline-flex shrink-0 items-center rounded-full border p-px transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50',
        size === 'lg' ? 'h-6 w-10' : 'h-5 w-8',
        'border-switch-border-off bg-switch-track-off data-[state=unchecked]:enabled:hover:bg-switch-track-off-hover data-[state=unchecked]:enabled:active:bg-switch-track-off-hover',
        'data-[state=checked]:border-switch-track-on data-[state=checked]:bg-switch-track-on data-[state=checked]:enabled:hover:border-switch-track-on-hover data-[state=checked]:enabled:hover:bg-switch-track-on-hover data-[state=checked]:enabled:active:border-switch-track-on-hover data-[state=checked]:enabled:active:bg-switch-track-on-hover',
        'focus-visible:ring-field-focus focus-visible:ring-offset-background aria-invalid:border-field-error! forced-colors:focus-visible:outline-auto focus-visible:border-2 focus-visible:p-0 focus-visible:ring-2 focus-visible:ring-offset-2 aria-invalid:border-2 aria-invalid:p-0',
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'bg-switch-thumb-off data-[state=checked]:bg-switch-thumb-on pointer-events-none block shrink-0 rounded-full transition-transform motion-reduce:transition-none',
          size === 'lg'
            ? 'size-5 data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4'
            : 'size-4 data-[state=checked]:translate-x-3 rtl:data-[state=checked]:-translate-x-3'
        )}
      />
    </SwitchPrimitive.Root>
  )
}

function SwitchField({
  label,
  description,
  id,
  size,
  disabled,
  'aria-describedby': describedBy,
  ...props
}: SwitchProps & { label?: React.ReactNode; description?: React.ReactNode }) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? controlId + '-description' : undefined
  return (
    <div
      data-slot="switch-field"
      className="flex w-full max-w-[360px] items-start gap-3"
    >
      <Switch
        {...props}
        id={controlId}
        size={size}
        disabled={disabled}
        aria-describedby={
          [describedBy, descriptionId].filter(Boolean).join(' ') || undefined
        }
      />
      {(label || description) && (
        <div
          className={cn(
            'flex min-w-0 flex-1 flex-col gap-1.5',
            size === 'lg' ? 'pt-[5px]' : 'pt-[3px]',
            disabled && 'opacity-50'
          )}
        >
          {label && (
            <Label htmlFor={controlId} className="text-text-primary">
              {label}
            </Label>
          )}
          {description && (
            <FieldDescription
              id={descriptionId}
              className={cn(
                props['aria-invalid'] &&
                  props['aria-invalid'] !== 'false' &&
                  'text-text-destructive'
              )}
            >
              {description}
            </FieldDescription>
          )}
        </div>
      )}
    </div>
  )
}
export { Switch, SwitchField }
