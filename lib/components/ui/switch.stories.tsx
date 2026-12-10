import type { Meta, StoryObj } from '@storybook/react'
import { Switch, SwitchField } from './switch'

const meta = {
  title: 'UI/Switch',
  component: Switch,
  subcomponents: { SwitchField },
  tags: ['autodocs'],
  args: { 'aria-label': 'Ringkasan harian' },
  argTypes: {
    size: { control: 'inline-radio', options: ['default', 'lg'] },
    onCheckedChange: { action: 'onCheckedChange' },
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof Switch>

export const Default: Story = {}
export const On: Story = { args: { defaultChecked: true } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
}

export const Field: Story = {
  render: ({ 'aria-label': accessibleLabel, ...args }) => (
    <SwitchField
      {...args}
      label={accessibleLabel}
      description="Dapatkan ringkasan harian melalui email."
    />
  ),
}

export const Error: Story = {
  args: { 'aria-invalid': true },
  render: ({ 'aria-label': accessibleLabel, ...args }) => (
    <SwitchField
      {...args}
      label={accessibleLabel}
      description="Pengaturan belum bisa disimpan."
    />
  ),
}
