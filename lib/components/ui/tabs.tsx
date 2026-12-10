'use client'

import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@/lib/utils'

type TabsVariant = 'segmented' | 'pill'
type TabsSize = 'sm' | 'default' | 'lg'
type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root> & {
  variant?: TabsVariant
  size?: TabsSize
}

const triggerSizes = {
  sm: 'h-[26px] text-body-12 [--tabs-icon:12px]',
  default: 'h-[30px] text-body-14 [--tabs-icon:16px]',
  lg: 'h-[34px] text-body-16 [--tabs-icon:20px]',
}
const VariantContext = React.createContext<TabsVariant>('segmented')
const SizeContext = React.createContext<TabsSize>('default')

function Tabs({
  className,
  variant = 'segmented',
  size = 'default',
  ...props
}: TabsProps) {
  return (
    <VariantContext.Provider value={variant}>
      <SizeContext.Provider value={size}>
        <TabsPrimitive.Root
          data-slot="tabs"
          className={cn(
            'flex min-w-0 flex-col gap-4 data-[orientation=vertical]:flex-row',
            className
          )}
          {...props}
        />
      </SizeContext.Provider>
    </VariantContext.Provider>
  )
}

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  const variant = React.useContext(VariantContext)
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(
        'inline-flex w-fit shrink-0 items-center self-start data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
        variant === 'segmented'
          ? 'bg-secondary inset-ring-border rounded-xl p-[3px] inset-ring'
          : 'gap-1',
        className
      )}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const variant = React.useContext(VariantContext)
  const size = React.useContext(SizeContext)
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        'text-muted-foreground hover:text-foreground data-[state=active]:text-foreground relative inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1 whitespace-nowrap transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gray-400 disabled:pointer-events-none disabled:opacity-50 data-[orientation=vertical]:flex-none data-[orientation=vertical]:justify-start dark:focus-visible:outline-neutral-600 [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-[var(--tabs-icon)]',
        triggerSizes[size],
        variant === 'pill'
          ? 'hover:bg-secondary data-[state=active]:bg-accent'
          : 'data-[state=active]:bg-background dark:data-[state=active]:bg-accent data-[state=active]:inset-ring-border data-[state=active]:inset-ring',
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        'bg-card text-card-foreground focus-visible:outline-ring min-w-0 flex-1 rounded-lg border p-6 focus-visible:outline-2',
        className
      )}
      {...props}
    />
  )
}
export { Tabs, TabsList, TabsTrigger, TabsContent }
export type { TabsProps, TabsSize, TabsVariant }
