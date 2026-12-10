import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from './textarea'

const meta: Meta<typeof Textarea> = {
  title: 'UI/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { placeholder: 'Write a message' },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    onChange: { action: 'onChange' },
  },
}

export default meta

type Story = StoryObj<typeof Textarea>

export const Default: Story = {}

export const Large: Story = { args: { size: 'lg' } }
export const Invalid: Story = { args: { 'aria-invalid': true } }
