import type { Meta, StoryObj } from '@storybook/react'
import { DatePicker } from './date-picker'
const meta: Meta<typeof DatePicker> = {
  title: 'UI/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof DatePicker>
export const Default: Story = {}
export const Compact: Story = {
  args: { size: 'sm', defaultValue: new Date(2026, 10, 17) },
}
export const Weekdays: Story = {
  args: { disabledDates: { dayOfWeek: [0, 6] } },
}
export const Disabled: Story = { args: { disabled: true } }
