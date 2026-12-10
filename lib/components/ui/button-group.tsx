import * as React from 'react'
import {
  ButtonGroupContext,
  type ButtonGroupSize,
} from './button-group-context'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { Separator } from '@/lib/components/ui/separator'

const buttonGroupVariants = cva(
  "flex w-fit items-stretch [&>*]:focus-visible:z-10 [&>*]:focus-visible:relative [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-[8px] has-[>[data-slot=button-group]]:gap-2",
  {
    variants: {
      orientation: {
        horizontal:
          '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none [&>*:has(+[data-slot=button-group-separator])]:border-r-0',
        vertical:
          'flex-col [&>*:has(+[data-slot=button-group-separator])]:border-b-0 [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
)

function ButtonGroup({
  className,
  orientation = 'horizontal',
  size,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof buttonGroupVariants> & { size?: ButtonGroupSize }) {
  return (
    <ButtonGroupContext.Provider
      value={{ orientation: orientation ?? 'horizontal', size }}
    >
      <div
        role="group"
        data-slot="button-group"
        data-orientation={orientation}
        className={cn(buttonGroupVariants({ orientation }), className)}
        {...props}
      />
    </ButtonGroupContext.Provider>
  )
}

function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<'div'> & {
  asChild?: boolean
}) {
  const { size } = React.useContext(ButtonGroupContext)
  const Comp = asChild ? Slot : 'div'

  return (
    <Comp
      data-slot="button-group-text"
      className={cn(
        "bg-muted border-input text-button-14 flex items-center gap-2 rounded-[8px] border px-4 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        size && { sm: 'min-h-8', default: 'min-h-9', lg: 'min-h-10' }[size],
        className
      )}
      {...props}
    />
  )
}

function ButtonGroupSeparator({
  className,
  orientation,
  ...props
}: React.ComponentProps<typeof Separator>) {
  const group = React.useContext(ButtonGroupContext)
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={
        orientation ??
        (group.orientation === 'vertical' ? 'horizontal' : 'vertical')
      }
      className={cn(
        'bg-input relative !m-0 self-stretch data-[orientation=vertical]:h-auto',
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
