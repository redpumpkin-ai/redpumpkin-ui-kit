'use client'
import { useState } from 'react'
import { RiCalendarLine, RiArrowDownSLine } from '@remixicon/react'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import type { Matcher } from 'react-day-picker'
import { Button } from './button'
import { Calendar } from './calendar'
import { Popover, PopoverTrigger, PopoverContent } from './popover'
import { cn } from '@/lib/utils'

export interface DatePickerProps {
  value?: Date | null
  defaultValue?: Date
  onValueChange?: (date: Date) => void
  disabled?: boolean
  disabledDates?: Matcher | Matcher[]
  placeholder?: string
  size?: 'sm' | 'default'
  className?: string
}
export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  disabled,
  disabledDates,
  placeholder = 'Pilih tanggal',
  size = 'default',
  className,
}: DatePickerProps) {
  const [open, setOpen] = useState(false)
  const [internal, setInternal] = useState(defaultValue)
  const selected = value === undefined ? internal : (value ?? undefined)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          data-slot="date-picker"
          type="button"
          variant="outline"
          rounded="lg"
          disabled={disabled}
          size={size}
          className={cn(
            'w-60 max-w-full justify-start gap-2 px-3 [&>svg]:mx-0',
            size === 'sm' ? 'text-body-12' : 'text-body-14',
            !selected && 'text-text-tertiary',
            className
          )}
        >
          <RiCalendarLine aria-hidden className="text-muted-foreground" />
          <span className="flex-1 truncate text-left">
            {selected
              ? format(selected, 'd MMM yyyy', { locale: id })
              : placeholder}
          </span>
          <RiArrowDownSLine aria-hidden className="text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-auto p-0"
        aria-label={placeholder}
      >
        <Calendar
          autoFocus
          size={size}
          mode="single"
          required
          disabled={disabledDates}
          defaultMonth={selected}
          selected={selected}
          onSelect={(date) => {
            if (value === undefined) setInternal(date)
            onValueChange?.(date)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
