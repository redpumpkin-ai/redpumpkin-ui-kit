'use client'

import * as React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { RiCheckLine, RiSubtractLine } from '@remixicon/react'

import { cn } from '@/lib/utils'

import { Label } from './label'
import { FieldDescription } from './field'

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  size?: 'default' | 'lg'
}

function Checkbox({ className, size = 'default', ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'peer group/checkbox inline-grid shrink-0 place-items-center rounded-[4px] border outline-none disabled:cursor-not-allowed disabled:opacity-50',
        'border-checkbox-checked-background bg-checkbox-checked-background text-checkbox-checked-foreground enabled:hover:border-checkbox-checked-background-hover enabled:hover:bg-checkbox-checked-background-hover',
        'data-[state=unchecked]:border-border-checkbox data-[state=unchecked]:bg-field-background data-[state=unchecked]:enabled:hover:border-border-checkbox-hover data-[state=unchecked]:enabled:hover:bg-field-background',
        'focus-visible:ring-field-focus focus-visible:ring-offset-background focus-visible:ring-2 focus-visible:ring-offset-2',
        'aria-invalid:border-field-error! forced-colors:focus-visible:outline-auto',
        size === 'lg' ? 'size-5 [&_svg]:size-4' : 'size-4 [&_svg]:size-3',
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <RiCheckLine
          aria-hidden="true"
          className="group-data-[state=indeterminate]/checkbox:hidden"
        />
        <RiSubtractLine
          aria-hidden="true"
          className="hidden group-data-[state=indeterminate]/checkbox:block"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

function CheckboxField({
  label,
  description,
  id,
  disabled,
  'aria-describedby': describedBy,
  ...props
}: CheckboxProps & { label?: React.ReactNode; description?: React.ReactNode }) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? controlId + '-description' : undefined
  const invalid = props['aria-invalid'] && props['aria-invalid'] !== 'false'

  return (
    <div
      data-slot="checkbox-field"
      className="flex w-full max-w-[320px] items-start gap-2"
    >
      <Checkbox
        {...props}
        id={controlId}
        disabled={disabled}
        aria-describedby={
          [describedBy, descriptionId].filter(Boolean).join(' ') || undefined
        }
      />
      {(label || description) && (
        <div
          className={cn(
            'flex min-w-0 flex-1 flex-col gap-1.5',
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
              className={
                invalid ? 'text-text-destructive' : 'text-text-secondary'
              }
            >
              {description}
            </FieldDescription>
          )}
        </div>
      )}
    </div>
  )
}

export { Checkbox, CheckboxField }
