'use client'

import { useId, type ComponentProps, type ReactNode } from 'react'
import { RiArrowDownSLine } from '@remixicon/react'
import { cn } from '@/lib/utils'
import { FieldLabel, FieldDescription } from './field'

export type NativeSelectProps = Omit<
  ComponentProps<'select'>,
  'size' | 'multiple'
> & {
  size?: 'sm' | 'default' | 'lg'
  placeholder?: string
}

export function NativeSelect({
  size = 'default',
  placeholder,
  children,
  className,
  disabled,
  ...props
}: NativeSelectProps) {
  return (
    <div className={cn('relative w-full max-w-80', className)}>
      <select
        defaultValue={props.value === undefined && placeholder ? '' : undefined}
        {...props}
        disabled={disabled}
        data-slot="native-select"
        className={cn(
          'border-input bg-field-background text-text-primary enabled:hover:border-field-hover focus-visible:outline-field-focus aria-invalid:border-field-error! w-full appearance-none rounded-[12px] border ps-3 pe-9 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 forced-colors:appearance-auto',
          placeholder && 'has-[option[value=""]:checked]:text-text-secondary',
          {
            sm: 'text-body-12 h-8',
            default: 'text-body-14 h-9',
            lg: 'text-body-16 h-10',
          }[size]
        )}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <RiArrowDownSLine
        aria-hidden
        className={cn(
          'text-text-secondary pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 forced-colors:hidden',
          disabled && 'opacity-50'
        )}
      />
    </div>
  )
}

export function NativeSelectField({
  label,
  description,
  id,
  'aria-describedby': describedBy,
  ...props
}: NativeSelectProps & { label?: ReactNode; description?: ReactNode }) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? controlId + '-description' : undefined
  const invalid = props['aria-invalid'] && props['aria-invalid'] !== 'false'
  return (
    <div
      data-slot="native-select-field"
      className="flex w-full max-w-80 flex-col gap-1.5"
    >
      {label && (
        <FieldLabel
          htmlFor={controlId}
          className={cn(
            'text-text-primary gap-1.5',
            props.disabled && 'opacity-50'
          )}
        >
          {label}
          {props.required && (
            <span aria-hidden className="text-text-destructive">
              *
            </span>
          )}
        </FieldLabel>
      )}
      <NativeSelect
        {...props}
        id={controlId}
        aria-describedby={
          [describedBy, descriptionId].filter(Boolean).join(' ') || undefined
        }
      />
      {description && (
        <FieldDescription
          id={descriptionId}
          className={cn(
            'text-text-secondary',
            invalid && 'text-text-destructive',
            props.disabled && 'opacity-50'
          )}
        >
          {description}
        </FieldDescription>
      )}
    </div>
  )
}
