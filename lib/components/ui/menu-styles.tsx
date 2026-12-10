import { cn } from '@/lib/utils'

export const menuPanel =
  'group/menu bg-popover text-popover-foreground z-50 flex min-w-[min(224px,var(--radix-popper-available-width))] max-h-(--radix-popper-available-height) flex-col gap-1 overflow-x-hidden overflow-y-auto rounded-xl border p-1 shadow-[0_4px_8px_rgb(0_0_0/0.08)] origin-(--radix-popper-transform-origin) data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2'
export const menuRow =
  "relative flex shrink-0 min-h-[var(--menu-row,32px)] cursor-default items-center gap-2 rounded-lg px-2 text-body-14 group-data-[size=sm]/menu:text-body-12 group-data-[size=lg]/menu:text-body-16 outline-hidden select-none data-[highlighted]:bg-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset=true]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
export function MenuGlyph({
  src,
  className,
}: {
  src: string
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-4 shrink-0 bg-current', className)}
      style={{ mask: `url("${src}") center / contain no-repeat` }}
    />
  )
}
