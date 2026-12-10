import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { RiArrowDownSLine } from '@remixicon/react'

import { cn } from '@/lib/utils'
import { Tag } from '@/lib/components/ui/badge'

function Accordion({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root> & {
  size?: 'sm' | 'default' | 'lg'
}) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-size={size}
      className={cn('group/accordion', className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('border-border border-b last:border-b-0', className)}
      {...props}
    />
  )
}

interface AccordionTriggerProps extends React.ComponentProps<
  typeof AccordionPrimitive.Trigger
> {
  leadingIcon?: React.ReactNode
  badge?: string
  badgesVariant?: 'default' | 'outline' | 'rounded'
}

function AccordionTrigger({
  className,
  children,
  leadingIcon,
  badge,
  badgesVariant,
  ...props
}: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'focus-visible:ring-ring/50 text-body-16 group-data-[size=sm]/accordion:text-body-14 group-data-[size=lg]/accordion:text-body-18 flex flex-1 items-center justify-between gap-4 px-4 py-4 text-left transition-all outline-none group-data-[size=lg]/accordion:py-5 group-data-[size=sm]/accordion:py-3 focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180',
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          {leadingIcon}
          <span>{children}</span>
          {badge && (
            <Tag variant={badgesVariant} color="green">
              {badge}
            </Tag>
          )}
        </div>
        <RiArrowDownSLine className="text-text-secondary pointer-events-none size-4 shrink-0 transition-transform duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down text-body-14 overflow-hidden px-4"
      {...props}
    >
      <div
        className={cn(
          'text-body-14 text-text-secondary group-data-[size=sm]/accordion:text-body-12 group-data-[size=lg]/accordion:text-body-16 pb-4',
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
