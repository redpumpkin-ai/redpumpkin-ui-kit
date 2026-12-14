'use client'

import { RiImageLine } from '@remixicon/react'
import { cn } from '@/lib/utils'
import * as AspectRatioPrimitive from '@radix-ui/react-aspect-ratio'

function AspectRatio({
  className,
  children,
  ratio = 1,
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  const label = ['16:9', '4:3', '1:1', '3:4', '21:9'].find((pair) => {
    const [width, height] = pair.split(':').map(Number)
    return width / height === ratio
  })
  return (
    <AspectRatioPrimitive.Root
      data-slot="aspect-ratio"
      ratio={ratio}
      className={cn(
        'bg-aspect-ratio-media-background text-aspect-ratio-media-foreground border-aspect-ratio-border flex flex-col items-center justify-center gap-2 overflow-hidden rounded-[8px] border [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover',
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <RiImageLine aria-hidden className="size-8" />
          {label && <span className="text-label-12">{label}</span>}
        </>
      )}
    </AspectRatioPrimitive.Root>
  )
}

export { AspectRatio }

export function AspectRatioFigure({
  caption,
  className,
  ...props
}: React.ComponentProps<typeof AspectRatio> & { caption: React.ReactNode }) {
  return (
    <figure className={cn('w-full max-w-80', className)}>
      <AspectRatio {...props} />
      <figcaption className="text-body-12 text-text-secondary mt-2">
        {caption}
      </figcaption>
    </figure>
  )
}
