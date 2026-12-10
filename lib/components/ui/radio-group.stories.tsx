import type { Meta, StoryObj } from '@storybook/react'
import { RadioGroup, RadioGroupItem, RadioGroupItemField } from './radio-group'

const meta: Meta<typeof RadioGroup> = {
  title: 'UI/RadioGroup',
  component: RadioGroup,
  subcomponents: { RadioGroupItem, RadioGroupItemField },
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
    <RadioGroup
      label="Metode notifikasi"
      required
      description={
        args['aria-invalid']
          ? 'Pilih satu metode notifikasi.'
          : 'Pilih metode yang Anda inginkan.'
      }
      {...args}
    >
      <RadioGroupItemField value="a" label="Email" />
      <RadioGroupItemField value="b" label="SMS" />
      <RadioGroupItemField value="c" label="Push notification" />
    </RadioGroup>
  ),
}

export const Horizontal: Story = {
  ...Default,
  args: { orientation: 'horizontal', size: 'lg' },
}

export const Disabled: Story = { ...Default, args: { disabled: true } }
export const Error: Story = { ...Default, args: { 'aria-invalid': true } }
export const WithDescription: Story = {
  render: (args) => (
    <RadioGroup {...args} aria-label="Metode notifikasi">
      <RadioGroupItemField
        value="a"
        label="Email"
        description="Terima informasi melalui email."
      />
    </RadioGroup>
  ),
}
