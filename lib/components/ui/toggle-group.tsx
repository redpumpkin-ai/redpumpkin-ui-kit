import * as React from 'react'
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group'
import { type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { toggleVariants } from '@/lib/components/ui/toggle'

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
  }
>({
  size: 'default',
  variant: 'default',
  spacing: 0,
})

function ToggleGroup({
  className,
  variant,
  rounded,
  size,
  spacing = variant === 'outline' && rounded !== 'full' ? 0 : 1,
  style,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
  }) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-orientation={props.orientation ?? 'horizontal'}
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      style={{ gap: `calc(var(--spacing, 0.25rem) * ${spacing})`, ...style }}
      className={cn(
        'group/toggle-group flex w-fit items-center rounded-[8px] data-[orientation=vertical]:flex-col',
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, rounded, size, spacing }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant,
  rounded,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
          rounded: rounded ?? context.rounded,
        }),
        'relative shrink-0 focus-visible:z-10',
        context.spacing === 0 &&
          (rounded ?? context.rounded) !== 'full' && [
            'rounded-none group-data-[orientation=horizontal]/toggle-group:first:rounded-s-[8px] group-data-[orientation=horizontal]/toggle-group:last:rounded-e-[8px]',
            'group-data-[orientation=vertical]/toggle-group:first:rounded-t-[8px] group-data-[orientation=vertical]/toggle-group:last:rounded-b-[8px]',
            'data-[variant=outline]:not-first:group-data-[orientation=horizontal]/toggle-group:-ms-px data-[variant=outline]:not-first:group-data-[orientation=vertical]/toggle-group:-mt-px',
          ],
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
