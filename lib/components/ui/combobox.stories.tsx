import type { Meta, StoryObj } from '@storybook/react'
import { Combobox, ComboboxField } from './combobox'
const meta: Meta<typeof Combobox> = {
  title: 'UI/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  args: {
    placeholder: 'Pilih anggota',
    searchPlaceholder: 'Cari anggota...',
    options: [
      { value: 'leia', label: 'Leia Eleven' },
      { value: 'cad', label: 'Cad' },
      { value: 'ana', label: 'Ana', disabled: true },
    ],
  },
}
export default meta
type Story = StoryObj<typeof Combobox>
export const Default: Story = {}
export const Compact: Story = { args: { size: 'sm', defaultValue: 'leia' } }
export const Disabled: Story = { args: { disabled: true } }

export const Multiple: Story = {
  args: { multiple: true, defaultValue: ['leia', 'cad'] },
}
export const Empty: Story = { args: { options: [] } }
export const Field: Story = {
  render: (args) => (
    <ComboboxField
      {...args}
      label="Assignee"
      description="Pilih anggota tim."
    />
  ),
}
export const FieldError: Story = {
  render: (args) => (
    <ComboboxField
      {...args}
      label="Assignee"
      aria-invalid
      description="Assignee wajib diisi."
    />
  ),
}
