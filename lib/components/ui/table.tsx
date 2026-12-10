import * as React from 'react'

import { TableGlyph } from './table-glyph'
import { cn } from '@/lib/utils'

type TableSize = 'sm' | 'default'
function Table({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<'table'> & { size?: TableSize }) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        data-size={size}
        className={cn(
          'bg-background text-foreground w-full caption-bottom text-body-14 [--group-h:36px] [--head-h:32px] [--row-h:40px]',
          size === 'sm' &&
            'text-body-12 [--group-h:32px] [--head-h:28px] [--row-h:32px]',
          className
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return (
    <thead
      data-slot="table-header"
      className={cn('[&_tr]:border-b', className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot="table-body"
      className={cn('[&_tr:last-child]:border-0', className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        'bg-muted/50 border-t text-heading-14 [&>tr]:last:border-b-0',
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        '[tbody_&]:hover:bg-background-secondary data-[state=selected]:bg-accent [tbody_&][data-state=selected]:hover:bg-accent border-b transition-colors',
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        'text-muted-foreground h-[var(--head-h)] px-1.5 py-0 text-left align-middle text-body-12 whitespace-nowrap first:pl-4 last:pr-4',
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        'h-[var(--row-h)] px-1.5 py-0 align-middle whitespace-nowrap first:pl-4 last:pr-4',
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<'caption'>) {
  return (
    <caption
      data-slot="table-caption"
      className={cn('text-muted-foreground mt-4 text-body-14', className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}

function TableGroupHeader({
  children,
  count,
  icon,
  action,
  colSpan,
}: {
  children: React.ReactNode
  count: number
  icon?: React.ReactNode
  action?: React.ReactNode
  colSpan: number
}) {
  return (
    <tr className="bg-secondary border-b">
      <th
        scope="rowgroup"
        colSpan={colSpan}
        className="h-[var(--group-h)] px-4 py-0 text-left text-heading-14"
      >
        <div className="flex items-center gap-1.5">
          {icon}
          {children}
          <span className="text-text-muted text-body-12">{count}</span>
          {action && <span className="ml-auto">{action}</span>}
        </div>
      </th>
    </tr>
  )
}

function TableSortHead({
  children,
  direction,
  onSort,
  className,
  ...props
}: React.ComponentProps<'th'> & {
  direction: 'ascending' | 'descending' | 'none'
  onSort: () => void
}) {
  return (
    <TableHead
      {...props}
      className={className}
      scope="col"
      aria-sort={direction}
    >
      <button
        type="button"
        onClick={onSort}
        className="focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-sm"
      >
        {children}
        {direction !== 'none' && (
          <TableGlyph
            name="sort"
            className={cn('size-3', direction === 'ascending' && 'rotate-180')}
          />
        )}
      </button>
    </TableHead>
  )
}

export { TableGroupHeader, TableSortHead, TableGlyph }
export type { TableSize }
