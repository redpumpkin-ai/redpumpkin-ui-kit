import * as React from 'react'
import * as AvatarPrimitive from '@radix-ui/react-avatar'

import { cn } from '@/lib/utils'

import { avatarStyles, type AvatarAppearance } from './avatar-styles'
function Avatar({
  size,
  shape,
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & AvatarAppearance) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size ?? 'default'}
      className={cn(
        'group/avatar relative flex shrink-0',
        avatarStyles({ size, shape }),
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        'aspect-square size-full rounded-[inherit] object-cover',
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        'bg-muted flex size-full items-center justify-center rounded-[inherit]',
        className
      )}
      {...props}
    />
  )
}

function AvatarStatus({
  status = 'online',
  className,
  ...props
}: React.ComponentProps<'span'> & {
  status?: 'online' | 'offline' | 'away' | 'busy'
}) {
  return (
    <span
      data-slot="avatar-status"
      role="img"
      aria-label={status}
      className={cn(
        'ring-background absolute right-0 bottom-0 size-2 rounded-full ring-2 group-data-[size=lg]/avatar:size-3 group-data-[size=xl]/avatar:size-3',
        {
          online: 'bg-green-600',
          offline: 'bg-text-disabled',
          away: 'bg-orange-500',
          busy: 'bg-red-500',
        }[status],
        className
      )}
      {...props}
    />
  )
}
export { AvatarStatus, Avatar, AvatarImage, AvatarFallback }
