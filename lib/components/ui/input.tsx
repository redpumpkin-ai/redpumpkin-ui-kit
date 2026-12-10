import { RiEyeLine, RiEyeOffLine } from '@remixicon/react'
import type { AnyFieldApi } from '@tanstack/form-core'
import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({
  field,
  className,
  size = 'default',
  type,
  ...props
}: Omit<React.ComponentProps<'input'>, 'size'> & {
  field?: AnyFieldApi
  size?: 'sm' | 'default' | 'lg' | number
}) {
  const [visible, setVisible] = React.useState(false)
  const password = type === 'password'
  const input = (
    <input
      type={password && visible ? 'text' : type}
      value={field?.state.value}
      onChange={
        field
          ? (event) =>
              field.handleChange(
                type === 'number'
                  ? Number(event.target.value)
                  : event.target.value
              )
          : undefined
      }
      size={typeof size === 'number' ? size : undefined}
      data-slot="input"
      className={cn(
        'border-input bg-field-background placeholder:text-text-tertiary hover:border-field-hover focus-visible:border-field-focus focus-visible:ring-field-focus aria-invalid:border-field-error aria-invalid:focus-visible:ring-field-error file:text-foreground file:text-button-14 selection:bg-primary selection:text-primary-foreground w-full min-w-0 rounded-[12px] border px-3 outline-none file:h-7 file:border-0 file:bg-transparent focus-visible:ring-1 focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-50',
        {
          sm: 'text-body-12 h-8',
          default: 'text-body-14 h-9',
          lg: 'text-body-16 h-10',
        }[typeof size === 'number' ? 'default' : size],
        password && 'pr-10',
        className
      )}
      {...props}
    />
  )
  if (!password && !field) return input
  return (
    <div className="relative w-full">
      <div className="relative">
        {input}
        {password && (
          <button
            type="button"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible(!visible)}
            className="text-text-secondary absolute top-1/2 right-3 -translate-y-1/2"
          >
            {visible ? (
              <RiEyeOffLine className="size-4" />
            ) : (
              <RiEyeLine className="size-4" />
            )}
          </button>
        )}
      </div>
      {field && <InputInfo field={field} />}
    </div>
  )
}

function InputInfo({ field }: { field: AnyFieldApi }) {
  return (
    <>
      {field.state.meta.isTouched && !field.state.meta.isValid ? (
        <ul className="mt-1 list-inside list-disc">
          {field.state.meta.errors.map((e, key: number) => (
            <li key={key} className="text-destructive text-sm font-medium">
              {e ? e.message || e : null}
            </li>
          ))}
        </ul>
      ) : null}
      {field.state.meta.isValidating ? (
        <p className="text-muted-foreground mt-1 text-sm">Validating...</p>
      ) : null}
    </>
  )
}

export { Input, InputInfo }
