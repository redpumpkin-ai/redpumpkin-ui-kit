import { RiPushpinLine, RiStarLine, RiUserLine } from '@remixicon/react'
import type { Meta, StoryObj } from '@storybook/react'
import { Toggle } from './toggle'

const meta: Meta<typeof Toggle> = {
  title: 'UI/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  args: {
    children: <RiPushpinLine aria-hidden="true" />,
    'aria-label': 'Sematkan',
    variant: 'default',
    size: 'default',
    defaultPressed: false,
  },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    variant: { control: { type: 'radio' }, options: ['default', 'outline'] },
    size: { control: { type: 'radio' }, options: ['default', 'sm', 'lg'] },
  },
}

export default meta

type Story = StoryObj<typeof Toggle>

export const Default: Story = {}
export const Outline: Story = { args: { variant: 'outline' } }

export const Pressed: Story = { args: { defaultPressed: true } }
export const Disabled: Story = { args: { disabled: true } }
export const WithLabel: Story = {
  render: ({ variant }) => (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle variant={variant} defaultPressed>
        <RiPushpinLine aria-hidden="true" />
        Sematkan
      </Toggle>
      <Toggle variant={variant}>
        <RiStarLine aria-hidden="true" />
        Favorit
      </Toggle>
      <Toggle variant={variant} size="sm" defaultPressed>
        <RiUserLine aria-hidden="true" />
        Milik saya
      </Toggle>
    </div>
  ),
}

export const Full: Story = { args: { rounded: 'full', variant: 'outline' } }
