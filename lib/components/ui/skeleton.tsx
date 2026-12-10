import { cn } from '@/lib/utils'
import { avatarStyles, type AvatarAppearance } from './avatar-styles'

type BlockProps = React.ComponentProps<'div'>
type TextProps = BlockProps & {
  lines?: 1 | 2 | 3
  size?: 'sm' | 'default' | 'lg'
}
function Skeleton({
  className,
  radius = 'default',
  ...props
}: BlockProps & { radius?: 'none' | 'sm' | 'default' | 'lg' | 'full' }) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn(
        'bg-skeleton motion-safe:animate-pulse',
        {
          none: 'rounded-none',
          sm: 'rounded-[4px]',
          default: 'rounded-[6px]',
          lg: 'rounded-[12px]',
          full: 'rounded-full',
        }[radius],
        className
      )}
      {...props}
    />
  )
}
function SkeletonText({
  lines = 3,
  size = 'default',
  className,
  ...props
}: TextProps) {
  return (
    <div
      data-slot="skeleton-text"
      className={cn('grid min-w-0 gap-2', className)}
      {...props}
    >
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton
          key={i}
          className={cn(
            { sm: 'h-3', default: 'h-4', lg: 'h-5' }[size],
            lines > 1 && i === lines - 1 ? 'w-40 max-w-full' : 'w-full'
          )}
        />
      ))}
    </div>
  )
}
function SkeletonAvatar({
  size,
  shape,
  className,
  ...props
}: BlockProps & AvatarAppearance) {
  return (
    <Skeleton
      data-slot="skeleton-avatar"
      className={cn(avatarStyles({ size, shape }), className)}
      {...props}
    />
  )
}
function SkeletonRow({
  showAvatar = true,
  className,
  size,
  lines = 2,
  ...props
}: TextProps & { showAvatar?: boolean }) {
  return (
    <div
      data-slot="skeleton-row"
      className={cn('flex items-center gap-4', className)}
      {...props}
    >
      {showAvatar && <SkeletonAvatar size={size} />}
      <SkeletonText className="flex-1" size={size} lines={lines} />
    </div>
  )
}
function SkeletonCard({
  showMedia = true,
  className,
  ...props
}: BlockProps & { showMedia?: boolean }) {
  return (
    <div
      data-slot="skeleton-card"
      className={cn('grid gap-4 rounded-[12px] border p-4', className)}
      {...props}
    >
      {showMedia && <Skeleton className="aspect-video" />}
      <SkeletonRow />
      <SkeletonText />
    </div>
  )
}
export { Skeleton, SkeletonAvatar, SkeletonCard, SkeletonRow, SkeletonText }
