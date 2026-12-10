import { cn } from '@/lib/utils'

function Kbd({
  className,
  size,
  variant = 'outline',
  ...props
}: React.ComponentProps<'kbd'> & {
  size?: 'sm' | 'default'
  variant?: 'outline' | 'secondary'
}) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        'text-muted-foreground text-code-12 pointer-events-none inline-flex w-fit items-center justify-center gap-1 rounded-[4px] px-1 select-none',
        size === 'sm'
          ? 'h-[18px] min-w-[18px]'
          : size === 'default'
            ? 'h-5 min-w-5'
            : 'h-[var(--kbd-size,20px)] min-w-[var(--kbd-size,20px)]',
        variant === 'outline' ? 'bg-background border border-b-2' : 'bg-muted',
        "[&_svg:not([class*='size-'])]:size-3",
        '[[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background dark:[[data-slot=tooltip-content]_&]:bg-background/10',
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<'kbd'> & { size?: 'sm' | 'default' }) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn(
        'inline-flex items-center gap-1',
        size === 'sm' && '[--kbd-size:18px]',
        className
      )}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
