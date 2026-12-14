import { AspectRatio } from './aspect-ratio'
import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'

import { Card, CardContent } from './card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselDots,
  CarouselPrevious,
  type CarouselApi,
} from './carousel'

const meta = {
  title: 'UI/Carousel',
  component: Carousel,
  subcomponents: {
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
    CarouselDots,
  },
  tags: ['autodocs'],
  args: {
    className: 'w-full max-w-xs',
  },
  parameters: {
    layout: 'centered',
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof Carousel>

export default meta

type Story = StoryObj<typeof Carousel>

function Gallery({
  multi = false,
  ...args
}: React.ComponentProps<typeof Carousel> & { multi?: boolean }) {
  return (
    <Carousel
      {...args}
      opts={{ align: 'start', ...args.opts }}
      className="mx-auto w-[calc(100%-6rem)] max-w-[640px]"
      aria-label="Galeri"
    >
      <div className="relative">
        <CarouselContent>
          {Array.from({ length: multi ? 7 : 5 }, (_, i) => (
            <CarouselItem
              key={i}
              className={multi ? 'max-w-full basis-[200px]' : undefined}
              aria-label={`Slide ${i + 1}`}
            >
              <AspectRatio ratio={multi ? 1 : 16 / 9} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </div>
      <CarouselDots />
    </Carousel>
  )
}
export const Default: Story = {
  parameters: { layout: 'padded' },
  render: (args) => <Gallery {...args} />,
}
export const Multi: Story = {
  parameters: { layout: 'padded' },
  render: (args) => <Gallery {...args} multi />,
}

export const Sizes: Story = {
  render: (args) => (
    <Carousel {...args} className="w-full max-w-sm">
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-heading-32">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

export const Spacing: Story = {
  render: (args) => (
    <Carousel {...args} className="w-full max-w-sm">
      <CarouselContent className="-ml-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="pl-1 md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-heading-24">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

export const Orientation: Story = {
  render: (args) => (
    <Carousel
      {...args}
      opts={{
        align: 'start',
      }}
      orientation="vertical"
      className="w-full max-w-xs"
    >
      <CarouselContent className="-mt-1 h-[200px]">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="pt-1 md:basis-1/2">
            <div className="p-1">
              <Card>
                <CardContent className="flex items-center justify-center p-6">
                  <span className="text-heading-32">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

export const WithAPI: Story = {
  render: function CarouselWithAPI(args) {
    const [api, setApi] = React.useState<CarouselApi>()
    const [current, setCurrent] = React.useState(0)
    const [count, setCount] = React.useState(0)

    React.useEffect(() => {
      if (!api) {
        return
      }

      setCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap() + 1)

      const updateCurrent = () => setCurrent(api.selectedScrollSnap() + 1)
      api.on('select', updateCurrent)
      return () => {
        api.off('select', updateCurrent)
      }
    }, [api])

    return (
      <div className="mx-auto max-w-xs">
        <Carousel {...args} setApi={setApi} className="w-full max-w-xs">
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index}>
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-heading-40">{index + 1}</span>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <div className="text-muted-foreground text-body-14 py-2 text-center">
          Slide {current} of {count}
        </div>
      </div>
    )
  },
}
