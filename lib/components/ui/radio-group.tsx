'use client'

import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { RiCircleFill } from '@remixicon/react'
import { cn } from '@/lib/utils'
import { Label } from './label'
import { FieldDescription } from './field'

type RadioSize = 'default' | 'lg'
type ItemProps = React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  size?: RadioSize
}

function RadioGroup({
  size = 'default',
  className,
  label,
  description,
  children,
  orientation,
  disabled,
  required,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  size?: RadioSize
  label?: React.ReactNode
  description?: React.ReactNode
}) {
  const id = React.useId()
  const withCopy = Boolean(label || description)
  const optionsClass =
    orientation === 'horizontal' ? 'flex flex-wrap gap-3' : 'grid gap-3'
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      orientation={orientation}
      disabled={disabled}
      required={required}
      aria-labelledby={
        [labelledBy, label && id + '-label'].filter(Boolean).join(' ') ||
        undefined
      }
      aria-describedby={
        [describedBy, description && id + '-description']
          .filter(Boolean)
          .join(' ') || undefined
      }
      className={cn(
        'group/radio',
        withCopy
          ? cn(
              'grid w-full gap-3',
              orientation === 'horizontal' ? 'max-w-[720px]' : 'max-w-[360px]'
            )
          : optionsClass,
        size === 'lg' ? '[--radio-size:20px]' : '[--radio-size:16px]',
        className
      )}
      {...props}
    >
      {withCopy ? (
        <>
          {label && (
            <span
              id={id + '-label'}
              className={cn(
                'text-label-14 text-text-primary inline-flex gap-1.5',
                disabled && 'opacity-50'
              )}
            >
              {label}
              {required && (
                <span aria-hidden className="text-text-destructive">
                  *
                </span>
              )}
            </span>
          )}
          <div className={optionsClass}>{children}</div>
          {description && (
            <FieldDescription
              id={id + '-description'}
              className={cn(
                'group-aria-invalid/radio:text-text-destructive',
                disabled && 'opacity-50'
              )}
            >
              {description}
            </FieldDescription>
          )}
        </>
      ) : (
        children
      )}
    </RadioGroupPrimitive.Root>
  )
}

function RadioGroupItem({ size, className, ...props }: ItemProps) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        'peer border-border-checkbox bg-field-background text-radio-checked enabled:hover:border-border-checkbox-hover inline-grid size-[var(--radio-size,16px)] shrink-0 place-items-center rounded-full border outline-none disabled:cursor-not-allowed disabled:opacity-50',
        'data-[state=checked]:border-radio-checked data-[state=checked]:enabled:hover:border-radio-checked-hover data-[state=checked]:enabled:hover:text-radio-checked-hover',
        'focus-visible:ring-field-focus focus-visible:ring-offset-background forced-colors:focus-visible:outline-auto aria-invalid:border-field-error! group-aria-invalid/radio:border-field-error! focus-visible:ring-2 focus-visible:ring-offset-2',
        size && (size === 'lg' ? '[--radio-size:20px]' : '[--radio-size:16px]'),
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="grid place-items-center"
      >
        <RiCircleFill
          aria-hidden
          className="size-[calc(var(--radio-size,16px)/2)]"
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

function RadioGroupItemField({
  label,
  description,
  id,
  'aria-describedby': describedBy,
  ...props
}: ItemProps & { label?: React.ReactNode; description?: React.ReactNode }) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? controlId + '-description' : undefined
  return (
    <div
      data-slot="radio-group-item-field"
      className="flex w-full max-w-[320px] items-start gap-2 group-data-[orientation=horizontal]/radio:flex-1"
    >
      <RadioGroupItem
        {...props}
        id={controlId}
        aria-describedby={
          [describedBy, descriptionId].filter(Boolean).join(' ') || undefined
        }
      />
      {(label || description) && (
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 peer-disabled:opacity-50">
          {label && (
            <Label htmlFor={controlId} className="text-text-primary">
              {label}
            </Label>
          )}
          {description && (
            <FieldDescription id={descriptionId}>
              {description}
            </FieldDescription>
          )}
        </div>
      )}
    </div>
  )
}
export { RadioGroup, RadioGroupItem, RadioGroupItemField }
