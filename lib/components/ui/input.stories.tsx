import { useState } from 'react'
import { RiSearchLine, RiMailLine } from '@remixicon/react'
import { FieldLabel, FieldDescription } from './field'
import type { Meta, StoryObj } from '@storybook/react'
import { Input, InputInfo } from './input'

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  subcomponents: { InputInfo },
  tags: ['autodocs'],
  args: { placeholder: 'Type here', type: 'text' },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    onChange: { action: 'onChange' },
  },
}

export default meta

type Story = StoryObj<typeof Input>

export const Default: Story = {}
export const Password: Story = {
  args: { type: 'password', placeholder: 'Password' },
}

export const Compact: Story = { args: { size: 'sm' } }
export const Invalid: Story = {
  args: { 'aria-invalid': true, defaultValue: 'cad@' },
}

export const Clearable: Story = {
  render: function ClearableInput() {
    const [value, setValue] = useState('Figma')
    return (
      <div className="grid max-w-80 gap-1.5">
        <FieldLabel htmlFor="client">Klien</FieldLabel>
        <Input
          id="client"
          leadingIcon={<RiSearchLine />}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onClear={value ? () => setValue('') : undefined}
        />
      </div>
    )
  },
}
export const ErrorIcon: Story = {
  render: function BillingEmail() {
    const [value, setValue] = useState('billing@figma')
    const invalid = !value.includes('.')
    return (
      <div className="grid max-w-80 gap-1.5">
        <FieldLabel htmlFor="billing">Email penagihan</FieldLabel>
        <Input
          id="billing"
          type="email"
          leadingIcon={<RiMailLine />}
          aria-invalid={invalid}
          aria-describedby={invalid ? 'billing-error' : undefined}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        {invalid && (
          <FieldDescription
            id="billing-error"
            className="text-text-destructive"
          >
            Tambahkan domain lengkap, mis. billing@figma.com.
          </FieldDescription>
        )}
      </div>
    )
  },
}
