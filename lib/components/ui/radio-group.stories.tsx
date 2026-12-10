import type { Meta, StoryObj } from '@storybook/react'
import { RadioGroup, RadioGroupItem } from './radio-group'

const meta: Meta<typeof RadioGroup> = {
  title: 'UI/RadioGroup',
  component: RadioGroup,
  subcomponents: { RadioGroupItem },
  tags: ['autodocs'],
  args: { defaultValue: 'a' },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    onValueChange: { action: 'onValueChange' },
  },
}

export default meta

type Story = StoryObj<typeof RadioGroup>

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="a" id="a" />
        <label htmlFor="a">Email</label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="b" id="b" />
        <label htmlFor="b">SMS</label>
      </div>
    </RadioGroup>
  ),
}

export const Horizontal: Story = {
  ...Default,
  args: { orientation: 'horizontal', size: 'lg' },
}
