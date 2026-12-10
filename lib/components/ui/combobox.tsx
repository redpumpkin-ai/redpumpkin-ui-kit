'use client'
import { useId, useState } from 'react'
import { RiCheckLine, RiArrowDownSLine } from '@remixicon/react'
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

export interface ComboboxProps {
  options: readonly { value: string; label: string; disabled?: boolean }[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  size?: 'sm' | 'default'
  disabled?: boolean
  className?: string
}
export function Combobox({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Pilih opsi',
  searchPlaceholder = 'Cari...',
  emptyText = 'Tidak ada hasil',
  size = 'default',
  disabled,
  className,
}: ComboboxProps) {
  const [open, setOpen] = useState(false)
  const [internal, setInternal] = useState(defaultValue)
  const selected = options.find(
    (option) => option.value === (value ?? internal)
  )
  const id = useId()
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          data-slot="combobox"
          type="button"
          role="combobox"
          aria-label={
            selected ? placeholder + ', ' + selected.label : placeholder
          }
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          aria-haspopup="dialog"
          variant="outline"
          rounded="lg"
          size={size}
          disabled={disabled}
          className={cn(
            'w-60 max-w-full justify-between px-3',
            size === 'sm' ? 'text-body-12' : 'text-body-14',
            !selected && 'text-text-tertiary',
            className
          )}
        >
          <span className="truncate">{selected?.label ?? placeholder}</span>
          <RiArrowDownSLine aria-hidden className="text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        id={id}
        aria-label={placeholder}
        align="start"
        className="w-(--radix-popover-trigger-width) p-0"
      >
        <Command
          size={size}
          className="border-0 shadow-none"
          label={placeholder}
        >
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            {options.map((option) => (
              <CommandItem
                key={option.value}
                value={option.value}
                keywords={[option.label]}
                disabled={option.disabled}
                onSelect={() => {
                  if (value === undefined) setInternal(option.value)
                  onValueChange?.(option.value)
                  setOpen(false)
                }}
              >
                {option.label}
                {selected === option && (
                  <RiCheckLine
                    aria-label="Dipilih"
                    className="ml-auto size-4"
                  />
                )}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
