import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox } from './checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'UI/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { defaultChecked: true },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    onCheckedChange: { action: 'onCheckedChange' },
  },
}

export default meta

type Story = StoryObj<typeof Checkbox>

export const Default: Story = {}

export const Indeterminate: Story = {
  args: { defaultChecked: 'indeterminate', size: 'lg' },
}
export const WithDescription: Story = {
  render: (args) => (
    <label className="text-label-14 flex items-start gap-2">
      <Checkbox {...args} />
      <span>
        Aktifkan notifikasi
        <span className="text-text-secondary text-body-12 mt-1 block">
          Dapatkan pembaruan melalui email.
        </span>
      </span>
    </label>
  ),
}
