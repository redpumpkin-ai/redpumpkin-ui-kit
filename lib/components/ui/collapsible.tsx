'use client'

import { createContext, useContext, type ComponentProps } from 'react'
import { RiArrowDownSLine } from '@remixicon/react'
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import { cn } from '@/lib/utils'

type CollapsibleVariant = 'inline' | 'card'
const VariantContext = createContext<CollapsibleVariant | undefined>(undefined)

function Collapsible({
  variant,
  className,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Root> & {
  variant?: CollapsibleVariant
}) {
  return (
    <VariantContext.Provider value={variant}>
      <CollapsiblePrimitive.Root
        data-slot="collapsible"
        data-variant={variant}
        className={cn(
          variant &&
            'group/disclosure flex w-full max-w-[360px] flex-col gap-2',
          className
        )}
        {...props}
      />
    </VariantContext.Provider>
  )
}

function CollapsibleTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  const inline = useContext(VariantContext) === 'inline'
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={cn(
        inline &&
          'group/disclosure-trigger text-body-14 text-text-secondary focus-visible:outline-field-focus inline-flex items-center gap-1.5 self-start rounded-[6px] px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2',
        className
      )}
      {...props}
    >
      {inline && !props.asChild ? (
        <>
          {children}
          <RiArrowDownSLine
            aria-hidden
            className="size-3 group-data-[state=open]/disclosure-trigger:rotate-180"
          />
        </>
      ) : (
        children
      )}
    </CollapsiblePrimitive.Trigger>
  )
}

function CollapsibleContent({
  className,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Content>) {
  const variant = useContext(VariantContext)
  return (
    <CollapsiblePrimitive.Content
      data-slot="collapsible-content"
      className={cn(
        variant === 'inline' &&
          'text-body-14 text-text-secondary flex flex-col gap-1.5 border-s ps-3',
        variant === 'card' && 'grid gap-2',
        className
      )}
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
