import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import search from 'remixicon/icons/System/search-line.svg'
import { MenuGlyph } from './menu-styles'

import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/lib/components/ui/dialog'

type CommandSize = 'sm' | 'default'

function Command({
  size = 'default',
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive> & { size?: CommandSize }) {
  return (
    <CommandPrimitive
      data-slot="command"
      data-size={size}
      className={cn(
        'bg-popover text-popover-foreground group/command flex w-full max-w-lg flex-col overflow-hidden rounded-xl border shadow-[0_4px_16px_rgb(0_0_0/0.08)] data-[size=sm]:max-w-80',
        className
      )}
      {...props}
    />
  )
}

function CommandDialog({
  size = 'default',
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  size?: CommandSize
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        className={cn(
          'block overflow-hidden rounded-xl border-0 p-0 shadow-[0_4px_16px_rgb(0_0_0/0.08)]',
          size === 'sm' && 'max-w-[min(320px,calc(100%-2rem))] sm:max-w-80',
          className
        )}
        showCloseButton={showCloseButton}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Command
          size={size}
          className={cn(
            'max-w-none shadow-none',
            showCloseButton && '[&_[data-slot=command-input-wrapper]]:pr-12'
          )}
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-11 shrink-0 items-center gap-2 border-b px-3 group-data-[size=sm]/command:h-9"
    >
      <MenuGlyph src={search} className="text-muted-foreground" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          'text-body-14 group-data-[size=sm]/command:text-body-12 h-full min-w-0 flex-1 bg-transparent outline-hidden placeholder:text-gray-400 disabled:cursor-not-allowed disabled:opacity-50 dark:placeholder:text-neutral-400',
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        'max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto [&_[cmdk-list-sizer]]:flex [&_[cmdk-list-sizer]]:flex-col [&_[cmdk-list-sizer]]:gap-1 [&_[cmdk-list-sizer]]:p-1 [&_[cmdk-list-sizer]:has([cmdk-empty])]:p-0',
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn(
        'text-body-14 text-muted-foreground group-data-[size=sm]/command:text-body-12 min-h-[60px] pt-6 text-center',
        className
      )}
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        'text-foreground [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:text-body-12 overflow-hidden [&_[cmdk-group-heading]]:mb-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-items]]:flex [&_[cmdk-group-items]]:flex-col [&_[cmdk-group-items]]:gap-1',
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn('bg-border h-px shrink-0', className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground text-body-14 group-data-[size=sm]/command:text-body-12 relative flex min-h-8 cursor-default items-center gap-2 rounded-lg px-2 outline-hidden select-none group-data-[size=sm]/command:min-h-7 data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn('text-muted-foreground text-body-12 ml-auto', className)}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
