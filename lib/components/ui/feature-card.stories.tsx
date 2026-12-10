import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import tile from 'remixicon/icons/Weather/flashlight-fill.svg'
import small from 'remixicon/icons/Weather/flashlight-fill.svg'
import { FeatureCard } from './card'

const glyph = (src: string, size: number) => (
  <span
    aria-hidden="true"
    className="inline-block shrink-0 bg-current"
    style={{
      width: size,
      height: size,
      mask: `url("${src}") center / contain no-repeat`,
    }}
  />
)

const meta = {
  title: 'UI/Card/Feature',
  component: FeatureCard,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    title: 'AEO Content Refresh',
    category: 'Content Optimization',
    description:
      'Takes a page URL and target prompts, pulls the real recorded query fanouts for those prompts.',
    className: 'w-[min(640px,82vw)]',
    icon: glyph(tile, 20),
    categoryIcon: glyph(small, 16),
    color: 'blue',
    size: 'default',
  },
  argTypes: {
    color: {
      control: 'select',
      options: [
        'blue',
        'purple',
        'red',
        'orange',
        'green',
        'teal',
        'pink',
        'neutral',
      ],
    },
    size: { control: 'radio', options: ['sm', 'default', 'lg'] },
    icon: { control: false },
    categoryIcon: { control: false },
  },
} satisfies Meta<typeof FeatureCard>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Selectable: Story = {
  render: function Example(args) {
    const [selected, setSelected] = useState(false)
    return (
      <FeatureCard
        {...args}
        selected={selected}
        onClick={() => setSelected(!selected)}
      />
    )
  },
}
