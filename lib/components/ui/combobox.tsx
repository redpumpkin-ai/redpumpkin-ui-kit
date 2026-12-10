'use client'
import { useId, useState, type ReactNode, type AriaAttributes } from 'react'
import { RiCheckLine, RiArrowDownSLine } from '@remixicon/react'
import { Badge } from './design-badge'
import { FieldLabel, FieldDescription } from './field'
import { Button } from './button'
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from './command'
import { Popover, PopoverTrigger, PopoverContent } from './popover'
import { cn } from '@/lib/utils'

interface CommonProps extends Pick<
  AriaAttributes,
  'aria-describedby' | 'aria-invalid' | 'aria-labelledby' | 'aria-required'
> {
  id?: string
  options: readonly { value: string; label: string; disabled?: boolean }[]
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  size?: 'sm' | 'default'
  disabled?: boolean
  className?: string
}
export interface ComboboxProps extends CommonProps {
  multiple?: false
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export interface MultipleComboboxProps extends CommonProps {
  multiple: true
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

type SelectionProps = ComboboxProps | MultipleComboboxProps

export function Combobox(props: SelectionProps) {
  const {
    options,
    placeholder = 'Pilih opsi',
    searchPlaceholder = 'Cari...',
    emptyText = 'Tidak ada hasil',
    size = 'default',
    disabled,
    className,
  } = props
  const [open, setOpen] = useState(false)
  const [internal, setInternal] = useState(props.defaultValue)
  const selection = props.value ?? internal
  const values = Array.isArray(selection)
    ? selection
    : selection === undefined
      ? []
      : [selection]
  const labels = values.flatMap((value) => {
    const option = options.find((option) => option.value === value)
    return option ? [option.label] : []
  })
  const id = useId()

  function select(value: string) {
    if (props.multiple) {
      const next = values.includes(value)
        ? values.filter((v) => v !== value)
        : [...values, value]
      if (props.value === undefined) setInternal(next)
      props.onValueChange?.(next)
    } else {
      if (props.value === undefined) setInternal(value)
      props.onValueChange?.(value)
      setOpen(false)
    }
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          data-slot="combobox"
          type="button"
          role="combobox"
          id={props.id}
          aria-label={[placeholder, ...labels].join(', ')}
          aria-labelledby={props['aria-labelledby']}
          aria-describedby={props['aria-describedby']}
          aria-required={props['aria-required']}
          aria-invalid={props['aria-invalid']}
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          aria-haspopup="dialog"
          variant="outline"
          rounded="lg"
          size={size}
          disabled={disabled}
          className={cn(
            'bg-field-background text-text-secondary data-[state=open]:border-field-focus aria-invalid:border-field-error! w-60 max-w-full justify-between px-3 data-[state=open]:border-2',
            size === 'sm' ? 'text-body-12' : 'text-body-14',
            !labels.length && 'text-text-tertiary',
            className
          )}
        >
          {props.multiple && labels.length > 0 ? (
            <span className="flex min-w-0 items-center gap-1">
              <Badge variant="secondary" size="sm" className="min-w-0 shrink">
                <span className="truncate">{labels[0]}</span>
              </Badge>
              {labels.length > 1 && (
                <Badge variant="secondary" size="sm">
                  +{labels.length - 1}
                </Badge>
              )}
            </span>
          ) : (
            <span className="truncate">{labels[0] ?? placeholder}</span>
          )}
          <RiArrowDownSLine
            aria-hidden
            className={cn('text-muted-foreground', open && 'rotate-180')}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        id={id}
        aria-label={placeholder}
        align="start"
        className="w-(--radix-popover-trigger-width) overflow-hidden p-0"
      >
        <Command
          size={size}
          className="border-0 shadow-none"
          label={placeholder}
        >
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty className="mx-1 my-1">{emptyText}</CommandEmpty>
            {options.map((option) => (
              <CommandItem
                key={option.value}
                value={option.value}
                keywords={[option.label]}
                disabled={option.disabled}
                aria-label={
                  props.multiple && values.includes(option.value)
                    ? option.label + ', dipilih'
                    : option.label
                }
                onSelect={() => select(option.value)}
              >
                <span className="size-4 shrink-0" aria-hidden>
                  {values.includes(option.value) && (
                    <RiCheckLine className="text-text-primary size-4" />
                  )}
                </span>
                {option.label}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export function ComboboxField({
  label,
  description,
  required,
  ...props
}: SelectionProps & {
  label?: ReactNode
  description?: ReactNode
  required?: boolean
}) {
  const generatedId = useId()
  const id = props.id ?? generatedId
  const invalid = props['aria-invalid'] && props['aria-invalid'] !== 'false'
  return (
    <div
      data-slot="combobox-field"
      className="flex w-full max-w-80 flex-col items-start gap-1.5"
    >
      {label && (
        <FieldLabel
          id={id + '-label'}
          htmlFor={id}
          className={cn('gap-1.5', props.disabled && 'opacity-50')}
        >
          {label}
          {required && (
            <span aria-hidden className="text-text-destructive">
              *
            </span>
          )}
        </FieldLabel>
      )}
      <Combobox
        {...props}
        id={id}
        aria-required={required || props['aria-required']}
        aria-labelledby={
          [props['aria-labelledby'], label && id + '-label']
            .filter(Boolean)
            .join(' ') || undefined
        }
        aria-describedby={
          [props['aria-describedby'], description && id + '-description']
            .filter(Boolean)
            .join(' ') || undefined
        }
      />
      {description && (
        <FieldDescription
          id={id + '-description'}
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
