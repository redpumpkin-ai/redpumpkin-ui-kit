import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox, CheckboxField } from './checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'UI/Checkbox',
  component: Checkbox,
  subcomponents: { CheckboxField },
  tags: ['autodocs'],
  args: { defaultChecked: true, 'aria-label': 'Aktifkan notifikasi' },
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
    <CheckboxField
      {...args}
      aria-label={undefined}
      label="Aktifkan notifikasi"
      description="Dapatkan pembaruan melalui email."
    />
  ),
}
export const States: Story = {
  render: () => (
    <div className="grid gap-5">
      {(['default', 'lg'] as const).map((size) => (
        <div key={size} className="grid gap-2">
          {([false, true, 'indeterminate'] as const).map((checked) => (
            <div key={String(checked)} className="grid gap-2">
              <CheckboxField
                size={size}
                defaultChecked={checked}
                label="Aktifkan notifikasi"
                description="Dapatkan pembaruan melalui email."
              />
              <CheckboxField
                size={size}
                defaultChecked={checked}
                disabled
                label="Aktifkan notifikasi"
                description="Dapatkan pembaruan melalui email."
              />
              <CheckboxField
                size={size}
                defaultChecked={checked}
                aria-invalid
                label="Aktifkan notifikasi"
                description="Pilihan ini wajib diisi."
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
}
