import { useState } from 'react'
import type { ComponentProps } from 'react'
import { Button } from './button'
import profile from 'remixicon/icons/User & Faces/user-line.svg'
import billing from 'remixicon/icons/Finance/bank-card-line.svg'
import settings from 'remixicon/icons/System/settings-3-line.svg'
import keyboard from 'remixicon/icons/Device/keyboard-line.svg'
import team from 'remixicon/icons/User & Faces/team-line.svg'
import invite from 'remixicon/icons/System/add-line.svg'
import logout from 'remixicon/icons/System/logout-box-r-line.svg'
import type { Meta, StoryObj } from '@storybook/react'
import {
  DropdownMenu,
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
  args: { size: 'default' },
  argTypes: { size: { control: 'radio', options: ['sm', 'default', 'lg'] } },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof DropdownMenu>

export default meta

type Story = StoryObj<typeof DropdownMenu>

function Glyph({ src, muted = true }: { src: string; muted?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`size-4 shrink-0 bg-current ${muted ? 'text-muted-foreground' : ''}`}
      style={{ mask: `url("${src}") center / contain no-repeat` }}
    />
  )
}

function AccountMenu(props: ComponentProps<typeof DropdownMenu>) {
  const [action, setAction] = useState('')
  return (
    <>
      <DropdownMenu {...props}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">My Account</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            {[
              [profile, 'Profile', '⇧⌘P'],
              [billing, 'Billing', '⌘B'],
              [settings, 'Settings', '⌘S'],
              [keyboard, 'Keyboard shortcuts', '⌘K'],
            ].map(([src, label, shortcut]) => (
              <DropdownMenuItem key={label} onSelect={() => setAction(label)}>
                <Glyph src={src} muted={label !== 'Profile'} />
                {label}
                <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => setAction('Team')}>
              <Glyph src={team} />
              Team
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Glyph src={invite} />
                Invite users
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  {['Email', 'Invite link'].map((label) => (
                    <DropdownMenuItem
                      key={label}
                      onSelect={() => setAction(label)}
                    >
                      {label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setAction('Log out')}
          >
            <Glyph src={logout} muted={false} />
            Log out<DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <output className="text-muted-foreground ml-3 text-body-14">{action}</output>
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

export const Small: Story = { ...Default, args: { size: 'sm' } }
export const Large: Story = { ...Default, args: { size: 'lg' } }
