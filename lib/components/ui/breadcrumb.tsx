import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { RiArrowRightSLine, RiMoreLine } from '@remixicon/react'

import { cn } from '@/lib/utils'

const sizes = {
  sm: 'gap-1.5 text-body-12 [--breadcrumb-icon:12px]',
  default: 'gap-2.5 text-body-14 [--breadcrumb-icon:16px]',
  lg: 'gap-3 text-body-16 [--breadcrumb-icon:20px]',
}
const SizeContext = React.createContext<keyof typeof sizes>('default')

function Breadcrumb({
  size = 'default',
  ...props
}: React.ComponentProps<'nav'> & { size?: keyof typeof sizes }) {
  return (
    <SizeContext.Provider value={size}>
      <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />
    </SizeContext.Provider>
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
  const size = React.useContext(SizeContext)
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        'text-text-secondary flex flex-wrap items-center break-words',
        sizes[size],
        className
      )}
      {...props}
    />
  )
}

const content =
  'inline-flex min-w-0 max-w-full items-center gap-1.5 [overflow-wrap:anywhere] [&>svg]:size-[var(--breadcrumb-icon,16px)] [&>svg]:shrink-0'

function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn(
        'inline-flex max-w-[min(240px,100%)] min-w-0 items-center gap-1.5',
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  disabled = false,
  className,
  ...props
}: React.ComponentProps<'a'> & {
  disabled?: boolean
  asChild?: boolean
}) {
  if (disabled) {
    const label =
      asChild &&
      React.isValidElement<{ children?: React.ReactNode }>(props.children)
        ? props.children.props.children
        : props.children
    return (
      <span
        data-slot="breadcrumb-link"
        role="link"
        aria-disabled="true"
        className={cn(content, 'rounded-[4px] opacity-50', className)}
      >
        {label}
      </span>
    )
  }
  const Comp = asChild ? Slot : 'a'

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        content,
        'hover:text-text-primary focus-visible:text-text-primary focus-visible:outline-ring rounded-[4px] transition-colors focus-visible:outline-1',
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(content, 'text-text-primary', className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn(
        'shrink-0 [&>svg]:size-[var(--breadcrumb-icon,16px)]',
        className
      )}
      {...props}
    >
      {children ?? <RiArrowRightSLine />}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <RiMoreLine className="size-[var(--breadcrumb-icon,16px)]" />
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
