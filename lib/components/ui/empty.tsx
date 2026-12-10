import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const emptyVariants = cva(
  'group/empty flex w-full min-w-0 flex-col items-center justify-center gap-4 rounded-lg text-center',
  {
    variants: {
      size: { default: 'max-w-[560px] p-12', sm: 'max-w-[400px] p-6' },
      border: { dashed: 'border border-dashed', none: 'border-0' },
    },
    defaultVariants: { size: 'default', border: 'dashed' },
  }
)

function Empty({
  className,
  size = 'default',
  border,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof emptyVariants>) {
  return (
    <div
      data-slot="empty"
      data-size={size}
      className={cn(emptyVariants({ size, border }), className)}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        'flex w-full max-w-[400px] flex-col items-center gap-1 text-center group-data-[size=sm]/empty:max-w-80 [&>[data-slot=empty-icon]:not(:last-child)]:mb-3',
        className
      )}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  'flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        icon: "bg-muted text-foreground flex size-10 shrink-0 items-center justify-center rounded-lg [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

function EmptyMedia({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        'text-foreground text-heading-16 group-data-[size=sm]/empty:text-heading-14',
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        'text-muted-foreground [&>a:hover]:text-primary text-body-14 group-data-[size=sm]/empty:text-body-12 [&>a]:underline [&>a]:underline-offset-4',
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        'text-body-14 flex max-w-full flex-wrap items-center justify-center gap-2',
        className
      )}
      {...props}
    />
  )
}

function EmptyLink({ className, ...props }: React.ComponentProps<'a'>) {
  return (
    <a
      data-slot="empty-link"
      className={cn(
        'text-text-link hover:text-text-link-hover text-body-14 group-data-[size=sm]/empty:text-body-12 hover:underline',
        className
      )}
      {...props}
    />
  )
}

export {
  EmptyLink,
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}
