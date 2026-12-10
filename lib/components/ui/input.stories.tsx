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
