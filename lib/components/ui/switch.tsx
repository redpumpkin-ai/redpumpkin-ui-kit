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
        'data-[state=unchecked]:border-muted-foreground data-[state=unchecked]:bg-neutral-500 data-[state=unchecked]:enabled:hover:bg-neutral-600 data-[state=unchecked]:enabled:active:bg-neutral-600 dark:data-[state=unchecked]:bg-neutral-600 dark:data-[state=unchecked]:enabled:hover:bg-neutral-500 dark:data-[state=unchecked]:enabled:active:bg-neutral-500',
        'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:enabled:hover:border-button-primary-hover data-[state=checked]:enabled:hover:bg-button-primary-hover data-[state=checked]:enabled:active:border-button-primary-hover data-[state=checked]:enabled:active:bg-button-primary-hover',
        'aria-invalid:focus-visible:ring-ring focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500 aria-invalid:outline-2 aria-invalid:-outline-offset-2 aria-invalid:outline-red-700 aria-invalid:focus-visible:ring-2 dark:focus-visible:outline-blue-600 dark:aria-invalid:outline-red-300',
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'bg-gray-0 data-[state=checked]:bg-primary-foreground pointer-events-none block shrink-0 rounded-full transition-transform motion-reduce:transition-none',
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
          {label && <Label htmlFor={controlId}>{label}</Label>}
          {description && (
            <FieldDescription
              id={descriptionId}
              className={cn(
                props['aria-invalid'] &&
                  props['aria-invalid'] !== 'false' &&
                  'text-destructive'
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
