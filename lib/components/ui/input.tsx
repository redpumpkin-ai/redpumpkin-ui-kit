import {
  RiEyeLine,
  RiEyeOffLine,
  RiCloseLine,
  RiErrorWarningLine,
} from '@remixicon/react'
import type { AnyFieldApi } from '@tanstack/form-core'
import * as React from 'react'

import { cn } from '@/lib/utils'

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  leadingIcon?: React.ReactNode
  onClear?: () => void
  showErrorIcon?: boolean
  field?: AnyFieldApi
  size?: 'sm' | 'default' | 'lg' | number
}

function Input(inputProps: InputProps) {
  const {
    field,
    leadingIcon,
    onClear,
    showErrorIcon = true,
    className,
    size = 'default',
    type,
    ...props
  } = inputProps
  const [visible, setVisible] = React.useState(false)
  const password = type === 'password'
  const errorIcon =
    showErrorIcon && props['aria-invalid'] && props['aria-invalid'] !== 'false'
  const clear =
    onClear && !props.disabled && !props.readOnly && !password && !errorIcon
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
        'border-input bg-field-background placeholder:text-text-tertiary hover:border-field-hover focus-visible:ring-field-focus focus-visible:ring-offset-background aria-invalid:border-field-error! file:text-foreground file:text-button-14 selection:bg-primary selection:text-primary-foreground w-full min-w-0 rounded-[12px] border px-3 outline-none file:h-7 file:border-0 file:bg-transparent focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        {
          sm: 'text-body-12 h-8',
          default: 'text-body-14 h-9',
          lg: 'text-body-16 h-10',
        }[typeof size === 'number' ? 'default' : size],
        leadingIcon && 'ps-9',
        (password || clear || errorIcon) && 'pe-9',
        password && errorIcon && 'pe-16',
        className
      )}
      {...props}
    />
  )
  if (
    !password &&
    !field &&
    !leadingIcon &&
    !('onClear' in inputProps) &&
    !(showErrorIcon && 'aria-invalid' in props)
  )
    return input
  return (
    <div className="relative w-full">
      <div className="relative">
        {leadingIcon && (
          <span
            aria-hidden
            className="text-foreground pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 [&>svg]:size-4"
          >
            {leadingIcon}
          </span>
        )}
        {input}
        {clear && (
          <button
            type="button"
            aria-label="Hapus isi"
            className="text-text-secondary focus-visible:outline-field-focus absolute end-3 top-1/2 -translate-y-1/2"
            onClick={(event) => {
              event.currentTarget.parentElement?.querySelector('input')?.focus()
              onClear()
            }}
          >
            <RiCloseLine aria-hidden className="size-4" />
          </button>
        )}
        {errorIcon && (
          <RiErrorWarningLine
            aria-hidden
            className="text-text-destructive pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2"
          />
        )}
        {password && (
          <button
            type="button"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible(!visible)}
            disabled={props.disabled}
            className={cn(
              'text-text-secondary absolute top-1/2 -translate-y-1/2',
              errorIcon ? 'end-10' : 'end-3'
            )}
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
