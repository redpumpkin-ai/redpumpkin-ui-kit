import * as React from 'react'
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import {
  RiUserLine,
  RiBankCardLine,
  RiSettings3Line,
  RiKeyboardLine,
  RiTeamLine,
  RiAddLine,
  RiLogoutBoxRLine,
} from '@remixicon/react'
import check from 'remixicon/icons/System/check-line.svg'
import radio from 'remixicon/icons/Design/circle-fill.svg'
import submenu from 'remixicon/icons/Arrows/arrow-right-s-line.svg'

import { menuPanel as panel, menuRow, MenuGlyph } from './menu-styles'
import { cn } from '@/lib/utils'

type DropdownMenuSize = 'sm' | 'default' | 'lg'
const dropdownPanel = cn(
  panel,
  'rounded-[12px] border-border shadow-[0_4px_16px_rgb(0_0_0/0.08)]'
)
const row = cn(menuRow, 'rounded-[8px]')
const SizeContext = React.createContext<DropdownMenuSize>('default')
const sizes = {
  sm: '[--menu-row:28px]',
  default: '[--menu-row:32px]',
  lg: '[--menu-row:36px]',
}
function DropdownMenu({
  size = 'default',
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root> & {
  size?: DropdownMenuSize
}) {
  return (
    <SizeContext.Provider value={size}>
      <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
    </SizeContext.Provider>
  )
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  const size = React.useContext(SizeContext)
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        data-size={size}
        className={cn(dropdownPanel, sizes[size], className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group
      data-slot="dropdown-menu-group"
      className={cn('flex flex-col gap-1', className)}
      {...props}
    />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        row,
        'data-[variant=destructive]:text-red-600 data-[variant=destructive]:data-[highlighted]:bg-red-50 dark:data-[variant=destructive]:text-red-400 dark:data-[variant=destructive]:data-[highlighted]:bg-red-950',
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(row, 'pl-8', className)}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator className="inline-flex items-center">
          <MenuGlyph src={check} />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      className={cn('flex flex-col gap-1', className)}
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(row, 'pl-8', className)}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator className="inline-flex items-center">
          <MenuGlyph src={radio} className="size-2" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        'text-muted-foreground text-body-12 group-data-[size=lg]/menu:text-body-14 shrink-0 px-2 py-1.5 data-[inset=true]:pl-8',
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn('bg-border h-px shrink-0', className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn('text-muted-foreground text-body-12 ml-auto', className)}
      {...props}
    />
  )
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(row, 'data-[state=open]:bg-accent', className)}
      {...props}
    >
      {children}
      <MenuGlyph src={submenu} className="text-muted-foreground ml-auto" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  const size = React.useContext(SizeContext)
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      data-size={size}
      className={cn(dropdownPanel, sizes[size], className)}
      {...props}
    />
  )
}

const accountActions = [
  ['Profile', RiUserLine, '⇧⌘P'],
  ['Billing', RiBankCardLine, '⌘B'],
  ['Settings', RiSettings3Line, '⌘S'],
  ['Keyboard shortcuts', RiKeyboardLine, '⌘K'],
] as const

export type DropdownMenuAccountAction =
  | (typeof accountActions)[number][0]
  | 'Log out'

function DropdownMenuAccountItems({
  onAction,
  workspace,
  inviteUsers,
}: {
  onAction: (action: DropdownMenuAccountAction) => void
  workspace: React.ReactNode
  inviteUsers: React.ReactNode
}) {
  return (
    <>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        {accountActions.map(([label, Icon, shortcut]) => (
          <DropdownMenuItem key={label} onSelect={() => onAction(label)}>
            <Icon
              aria-hidden
              className={
                label === 'Profile' ? undefined : 'text-text-secondary'
              }
            />
            {label}
            <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut>
          </DropdownMenuItem>
        ))}
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <RiTeamLine aria-hidden className="text-text-secondary" />
            Workspace
          </DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>{workspace}</DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <RiAddLine aria-hidden className="text-text-secondary" />
            Invite users
          </DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>{inviteUsers}</DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        variant="destructive"
        onSelect={() => onAction('Log out')}
      >
        <RiLogoutBoxRLine aria-hidden />
        Log out
        <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
      </DropdownMenuItem>
    </>
  )
}

export {
  DropdownMenuAccountItems,
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
