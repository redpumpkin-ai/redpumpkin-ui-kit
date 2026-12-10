import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { Separator } from '@/lib/components/ui/separator'

function ItemGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(
        'group/item-group flex w-full max-w-[560px] flex-col gap-2',
        className
      )}
      {...props}
    />
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn('my-0', className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  'group/item text-foreground flex flex-wrap items-center rounded-xl text-left transition-colors focus-visible:outline-2 focus-visible:outline-gray-400 dark:focus-visible:outline-neutral-500 disabled:opacity-50 aria-disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'inset-ring inset-ring-border',
        muted: 'bg-muted',
        card: 'bg-card inset-ring inset-ring-border shadow-[0_2px_4px_rgb(0_0_0/0.04)]',
        add: 'text-muted-foreground inset-ring inset-ring-border enabled:hover:text-foreground',
      },
      size: {
        default:
          'gap-3 px-4 py-3 text-body-14',
        sm: 'gap-2 px-3 py-2 text-label-13',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
)

type ItemProps = VariantProps<typeof itemVariants> &
  (
    | ({ variant: 'add'; asChild?: false } & React.ComponentProps<'button'>)
    | ({ asChild?: boolean } & React.ComponentProps<'div'>)
  )

function Item(props: ItemProps) {
  const {
    className,
    variant = 'default',
    size = 'default',
    asChild,
    ...rest
  } = props
  const shared = {
    'data-slot': 'item',
    'data-variant': variant,
    'data-size': size,
    className: cn(
      itemVariants({ variant, size }),
      '[&:is(a,button):not(:disabled):hover]:bg-accent',
      className
    ),
  }
  if (variant === 'add' && !asChild) {
    return (
      <button
        type="button"
        {...(rest as React.ComponentProps<'button'>)}
        {...shared}
      />
    )
  }
  const Comp = asChild ? Slot : 'div'
  return <Comp {...(rest as React.ComponentProps<'div'>)} {...shared} />
}

const itemMediaVariants = cva(
  'flex shrink-0 items-center justify-center [&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        icon: 'size-4 [&_svg]:size-4',
        image:
          'size-10 rounded-sm overflow-hidden [&_img]:size-full [&_img]:object-cover',
      },
      tone: {
        default: '',
        muted: 'text-muted-foreground',
        blue: 'text-highcontrast-text-blue',
        purple: 'text-highcontrast-text-purple',
        red: 'text-highcontrast-text-red',
        orange: 'text-highcontrast-text-orange',
        green: 'text-highcontrast-text-green',
        teal: 'text-highcontrast-text-teal',
        pink: 'text-highcontrast-text-pink',
      },
    },
    defaultVariants: { variant: 'default', tone: 'default' },
  }
)

function ItemMedia({
  className,
  variant = 'default',
  tone,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, tone, className }))}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        'flex min-w-0 flex-1 flex-col gap-0.5 [&+[data-slot=item-content]]:flex-none',
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        'text-heading-14 flex items-center gap-2 group-data-[size=sm]/item:text-label-13-medium',
        className
      )}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        'text-muted-foreground line-clamp-2 text-body-14 group-data-[size=sm]/item:text-body-12',
        '[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4',
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-actions"
      className={cn('flex shrink-0 items-center gap-1', className)}
      {...props}
    />
  )
}

function ItemHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        'flex basis-full items-center justify-between gap-2',
        className
      )}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        'flex basis-full items-center justify-between gap-2',
        className
      )}
      {...props}
    />
  )
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
}

export type { ItemProps }
