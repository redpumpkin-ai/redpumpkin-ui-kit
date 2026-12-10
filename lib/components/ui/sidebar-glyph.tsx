import { cn } from '@/lib/utils'

/** Use the SVG as a mask so it follows the item's text color. */
export function SidebarGlyph({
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
