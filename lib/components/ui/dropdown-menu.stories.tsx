import { useState } from 'react'
import type { ComponentProps } from 'react'
import { Button } from './button'
import type { Meta, StoryObj } from '@storybook/react'
import {
  DropdownMenu,
  DropdownMenuAccountItems,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from './dropdown-menu'

const meta = {
  title: 'UI/DropdownMenu',
  component: DropdownMenu,
  subcomponents: {
    DropdownMenuPortal,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
  },
  tags: ['autodocs'],
  args: { size: 'sm' },
  argTypes: { size: { control: 'radio', options: ['sm', 'default', 'lg'] } },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof DropdownMenu>

export default meta

type Story = StoryObj<typeof DropdownMenu>

function AccountMenu(props: ComponentProps<typeof DropdownMenu>) {
  const [action, setAction] = useState('')
  const [workspace, setWorkspace] = useState('RedPumpkin')
  return (
    <>
      <DropdownMenu {...props}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">My Account</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuAccountItems
            onAction={setAction}
            workspace={
              <DropdownMenuRadioGroup
                value={workspace}
                onValueChange={setWorkspace}
              >
                {['RedPumpkin', 'Personal'].map((name) => (
                  <DropdownMenuRadioItem key={name} value={name}>
                    {name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            }
            inviteUsers={['Email', 'Invite link'].map((label) => (
              <DropdownMenuItem key={label} onSelect={() => setAction(label)}>
                {label}
              </DropdownMenuItem>
            ))}
          />
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-muted-foreground text-body-14 ml-3">
        {action}
      </output>
    </>
  )
}
function AppearanceMenu(props: ComponentProps<typeof DropdownMenu>) {
  const [status, setStatus] = useState(true)
  const [activity, setActivity] = useState(false)
  const [position, setPosition] = useState('Top')
  return (
    <DropdownMenu {...props}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">View options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked={status} onCheckedChange={setStatus}>
          Status bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={activity}
          onCheckedChange={setActivity}
        >
          Activity bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked disabled>
          Panel
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Panel position</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          {['Top', 'Bottom', 'Right'].map((value) => (
            <DropdownMenuRadioItem key={value} value={value}>
              {value}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
export const Default: Story = { render: (args) => <AccountMenu {...args} /> }
export const Appearance: Story = {
  render: (args) => <AppearanceMenu {...args} />,
}

export const Medium: Story = { ...Default, args: { size: 'default' } }
export const Small: Story = { ...Default, args: { size: 'sm' } }
export const Large: Story = { ...Default, args: { size: 'lg' } }
