import type { Meta, StoryObj } from '@storybook/react'
import { NativeSelect, NativeSelectField } from './native-select'

const meta: Meta<typeof NativeSelect> = {
  title: 'UI/NativeSelect',
  component: NativeSelect,
  subcomponents: { NativeSelectField },
  tags: ['autodocs'],
  args: {
    placeholder: 'Pilih negara',
    'aria-label': 'Negara',
    defaultValue: '',
    children: (
      <>
        <option value="ID">Indonesia</option>
        <option value="SG">Singapura</option>
        <option value="MY">Malaysia</option>
      </>
    ),
  },
}
export default meta
type Story = StoryObj<typeof NativeSelect>
export const Default: Story = {}
export const Sizes: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <NativeSelect {...args} size={size} key={size} />
      ))}
    </div>
  ),
}
export const Field: Story = {
  render: (args) => (
    <NativeSelectField
      {...args}
      label="Negara"
      description="Pilih negara tempat tinggal."
    />
  ),
}
export const Error: Story = {
  render: (args) => (
    <NativeSelectField
      {...args}
      label="Negara"
      required
      aria-invalid
      description="Negara wajib dipilih."
    />
  ),
}
export const Disabled: Story = {
  ...Field,
  args: { disabled: true, defaultValue: 'ID' },
}
