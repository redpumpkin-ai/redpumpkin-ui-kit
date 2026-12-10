import * as React from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import chevron from 'remixicon/icons/Arrows/arrow-down-s-line.svg'
import check from 'remixicon/icons/System/check-line.svg'

import { cn } from '@/lib/utils'

type SelectSize = 'sm' | 'default' | 'lg'
type SelectRadius = 'none' | 'small' | 'default' | 'large' | 'full'
const SizeContext = React.createContext<SelectSize>('default')
const RadiusContext = React.createContext<SelectRadius>('large')
const triggerSize = {
  sm: 'h-8 text-body-12',
  default:
    'h-9 text-body-14',
  lg: 'h-10 text-body-16',
}
const optionSize = {
  sm: 'min-h-7 text-body-12',
  default:
    'min-h-8 text-body-14',
  lg: 'min-h-9 text-body-16',
}
const radii = {
  none: 'rounded-none',
  small: 'rounded-[4px]',
  default: 'rounded-[8px]',
  large: 'rounded-[12px]',
  full: 'rounded-full',
}
type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root> & {
  size?: SelectSize
  rounded?: SelectRadius
}
function Select({
  size = 'default',
  rounded = 'large',
  ...props
}: SelectProps) {
  return (
    <SizeContext.Provider value={size}>
      <RadiusContext.Provider value={rounded}>
        <SelectPrimitive.Root data-slot="select" {...props} />
      </RadiusContext.Provider>
    </SizeContext.Provider>
  )
}

function SelectGlyph({ src, className }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('block size-4 shrink-0 bg-current', className)}
      style={{ mask: `url("${src}") center / contain no-repeat` }}
    />
  )
}

function SelectGroup({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

function SelectTrigger({
  className,
  size,
  rounded,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: SelectSize
  rounded?: SelectRadius
}) {
  const rootSize = React.useContext(SizeContext)
  const rootRadius = React.useContext(RadiusContext)
  const resolvedSize = size ?? rootSize
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={resolvedSize}
      className={cn(
        "bg-card text-foreground border-input data-[placeholder]:text-muted-foreground flex w-fit items-center justify-between gap-2 border px-3 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500 hover:enabled:border-neutral-200 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-700 aria-invalid:focus-visible:outline-red-700 data-[state=open]:outline-2 data-[state=open]:-outline-offset-2 data-[state=open]:outline-blue-500 dark:focus-visible:outline-blue-600 dark:hover:enabled:border-neutral-700 dark:aria-invalid:border-red-300 dark:aria-invalid:focus-visible:outline-red-300 dark:data-[state=open]:outline-blue-600 [&_[data-slot=select-value]]:truncate [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        triggerSize[resolvedSize],
        radii[rounded ?? rootRadius],
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="text-muted-foreground shrink-0 [[data-state=open]>&]:rotate-180">
        <SelectGlyph src={chevron} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  rounded,
  sideOffset = 8,
  position = 'popper',
  align = 'center',
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content> & {
  rounded?: SelectRadius
}) {
  const rootRadius = React.useContext(RadiusContext)
  const radius = rounded ?? rootRadius
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn(
          'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto border',
          radius === 'full'
            ? 'rounded-[16px]'
            : radius === 'default'
              ? 'rounded-[12px]'
              : radii[radius],
          className
        )}
        sideOffset={sideOffset}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cn(
            'space-y-1 p-1',
            position === 'popper' &&
              'w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1'
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        'text-muted-foreground px-2 py-1.5 text-body-12',
        className
      )}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  const size = React.useContext(SizeContext)
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-[8px] pr-8 pl-2 outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        optionSize[size],
        className
      )}
      {...props}
    >
      <span className="absolute right-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <SelectGlyph src={check} />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn('bg-border pointer-events-none h-px', className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        'flex cursor-default items-center justify-center py-1',
        className
      )}
      {...props}
    >
      <SelectGlyph src={chevron} className="rotate-180" />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        'flex cursor-default items-center justify-center py-1',
        className
      )}
      {...props}
    >
      <SelectGlyph src={chevron} />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}

export type { SelectProps, SelectSize, SelectRadius }
