import {
  RiListCheck,
  RiLayoutColumnLine,
  RiCalendarLine,
} from '@remixicon/react'
import type { Meta, StoryObj } from '@storybook/react'
import { ToggleGroup, ToggleGroupItem } from './toggle-group'

const meta: Meta<typeof ToggleGroup> = {
  title: 'UI/ToggleGroup',
  component: ToggleGroup,
  subcomponents: { ToggleGroupItem },
  tags: ['autodocs'],
  args: {
    type: 'single',
    defaultValue: 'list',
    variant: 'outline',
    size: 'default',
  },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    type: { control: false },
    variant: { control: { type: 'radio' }, options: ['default', 'outline'] },
    size: { control: { type: 'radio' }, options: ['default', 'sm', 'lg'] },
  },
}

export default meta

type Story = StoryObj<typeof ToggleGroup>

const views = [
  { value: 'list', label: 'Daftar', icon: RiListCheck },
  { value: 'board', label: 'Board', icon: RiLayoutColumnLine },
  { value: 'calendar', label: 'Kalender', icon: RiCalendarLine },
]

export const Default: Story = {
  render: (args) => (
    <ToggleGroup {...args} aria-label="Mode tampilan">
      {views.map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem key={value} value={value}>
          <Icon aria-hidden="true" />
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ),
}
export const Icons: Story = {
  render: (args) => (
    <ToggleGroup {...args} aria-label="Mode tampilan">
      {views.map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label}>
          <Icon aria-hidden="true" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ),
}
export const Spaced: Story = {
  ...Icons,
  args: { variant: 'default', size: 'sm' },
}
export const Multiple: Story = {
  args: { type: 'multiple', defaultValue: ['bold'] },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Full: Story = { ...Icons, args: { rounded: 'full' } }
