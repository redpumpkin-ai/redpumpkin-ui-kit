import { Input } from './input'
import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import userEvent from '@testing-library/user-event'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { Button } from './button'

const meta = {
  title: 'UI/Popover',
  component: Popover,
  subcomponents: {
    PopoverContent,
    PopoverTrigger,
  },
  tags: ['autodocs'],
  args: {
    open: false,
  },
  argTypes: {
    onOpenChange: { action: 'onOpenChange' },
  },
  parameters: {
    controls: {
      exclude: ['className', 'style', 'ref', 'asChild'],
    },
  },
} satisfies Meta<typeof Popover>

export default meta

type Story = StoryObj<typeof Popover>

export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = React.useState(false)
    return (
      <Popover {...args} open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline">Open popover</Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="text-heading-16">Dimensions</h4>
              <p className="text-muted-foreground text-body-14">
                Set the dimensions for the layer.
              </p>
            </div>
            <div className="grid gap-2">
              <div className="grid grid-cols-3 items-center gap-4">
                <label htmlFor="width">Width</label>
                <input
                  id="width"
                  defaultValue="100%"
                  className="text-body-14 col-span-2 h-8 w-full rounded border px-3 py-1"
                />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <label htmlFor="maxWidth">Max. width</label>
                <input
                  id="maxWidth"
                  defaultValue="300px"
                  className="text-body-14 col-span-2 h-8 w-full rounded border px-3 py-1"
                />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <label htmlFor="height">Height</label>
                <input
                  id="height"
                  defaultValue="25px"
                  className="text-body-14 col-span-2 h-8 w-full rounded border px-3 py-1"
                />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <label htmlFor="maxHeight">Max. height</label>
                <input
                  id="maxHeight"
                  defaultValue="none"
                  className="text-body-14 col-span-2 h-8 w-full rounded border px-3 py-1"
                />
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    )
  },
  play: async ({ canvasElement }) => {
    const buttons = Array.from(canvasElement.querySelectorAll('button'))
    const trigger = buttons.find((b) =>
      /open popover/i.test(b.textContent || '')
    )
    if (trigger) await userEvent.click(trigger)
  },
}

export const Controlled: Story = {
  render: function Render(args) {
    const [open, setOpen] = React.useState(false)
    // open: true

    return (
      <Popover {...args} open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline">Open Controlled Popover</Button>
        </PopoverTrigger>
        <PopoverContent>
          <div className="p-4">
            <p>
              This popover is controlled with the open prop set to true by
              default.
            </p>
          </div>
        </PopoverContent>
      </Popover>
    )
  },
}

export const WithForm: Story = {
  render: function Render(args) {
    const [open, setOpen] = React.useState(false)
    return (
      <Popover {...args} open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline">Open form popover</Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="text-heading-16">New team member</h4>
              <p className="text-muted-foreground text-body-14">
                Invite a new member to your team.
              </p>
            </div>
            <div className="grid gap-2">
              <div className="grid grid-cols-4 items-center gap-4">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  placeholder="John Doe"
                  className="text-body-14 col-span-3 h-8 w-full rounded border px-3 py-1"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  placeholder="john@example.com"
                  className="text-body-14 col-span-3 h-8 w-full rounded border px-3 py-1"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <label htmlFor="role">Role</label>
                <select className="text-body-14 col-span-3 h-8 w-full rounded border px-3 py-1">
                  <option>Member</option>
                  <option>Admin</option>
                  <option>Owner</option>
                </select>
              </div>
            </div>
            <Button size="sm">Send invitation</Button>
          </div>
        </PopoverContent>
      </Popover>
    )
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex gap-2">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <Popover key={size}>
          <PopoverTrigger asChild>
            <Button variant="outline">{size}</Button>
          </PopoverTrigger>
          <PopoverContent size={size}>
            <div className="grid gap-2">
              <h3 className="text-heading-16">Dimensi</h3>
              <p className="text-body-12 text-text-secondary">
                Atur dimensi untuk layer ini.
              </p>
            </div>
            <label className="text-label-14 grid gap-1">
              Lebar
              <Input size={size} defaultValue="100%" />
            </label>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
}
