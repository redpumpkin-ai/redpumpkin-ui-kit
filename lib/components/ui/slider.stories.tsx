import type { Meta, StoryObj } from '@storybook/react'
import { Slider } from './slider'

const meta: Meta<typeof Slider> = {
  title: 'UI/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: {
    defaultValue: [50],
    min: 0,
    max: 100,
    size: 'default',
    'aria-label': 'Volume',
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
    onValueChange: { action: 'onValueChange' },
  },
}

export default meta

type Story = StoryObj<typeof Slider>

export const Default: Story = {}

export const Range: Story = {
  args: { defaultValue: [25, 75], 'aria-label': 'Rentang harga' },
}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = { args: { disabled: true } }
