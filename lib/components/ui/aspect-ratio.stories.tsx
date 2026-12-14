import type { Meta, StoryObj } from '@storybook/react'
import { AspectRatio, AspectRatioFigure } from './aspect-ratio'

const meta = {
  title: 'UI/AspectRatio',
  component: AspectRatio,
  tags: ['autodocs'],
  args: { ratio: 16 / 9 },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof AspectRatio>

export default meta

type Story = StoryObj<typeof AspectRatio>

export const Default: Story = {
  render: (args) => (
    <div className="w-full max-w-80">
      <AspectRatio {...args} />
    </div>
  ),
}
export const Ratios: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {[16 / 9, 4 / 3, 1, 3 / 4, 21 / 9].map((ratio) => (
        <div key={ratio} className="w-full max-w-80">
          <AspectRatio ratio={ratio} />
        </div>
      ))}
    </div>
  ),
}
export const Figure: Story = {
  render: (args) => (
    <AspectRatioFigure {...args} caption="Foto oleh Tim RedPumpkin" />
  ),
}
