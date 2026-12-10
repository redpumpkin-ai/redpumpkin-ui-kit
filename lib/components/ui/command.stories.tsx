import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from './command'
import { Button } from './button'
import { MenuGlyph } from './menu-styles'
import add from 'remixicon/icons/System/add-line.svg'
import pullRequest from 'remixicon/icons/Development/git-pull-request-line.svg'
import tag from 'remixicon/icons/Finance/price-tag-3-line.svg'
import user from 'remixicon/icons/User & Faces/user-line.svg'
import settings from 'remixicon/icons/System/settings-3-line.svg'

const meta = {
  title: 'UI/Command',
  component: Command,
  subcomponents: {
    CommandDialog,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandShortcut,
    CommandSeparator,
  },
  tags: ['autodocs'],
  args: { size: 'default' },
  argTypes: { size: { control: 'inline-radio', options: ['default', 'sm'] } },
} satisfies Meta<typeof Command>
export default meta
type Story = StoryObj<typeof meta>

const groups = [
  {
    heading: 'Saran',
    items: [
      { label: 'Buat tiket baru', icon: add, shortcut: 'C' },
      { label: 'Hubungkan pull request', icon: pullRequest },
      { label: 'Ubah label', icon: tag },
    ],
  },
  {
    heading: 'Pengaturan',
    items: [
      { label: 'Profil', icon: user, shortcut: '⌘P' },
      { label: 'Pengaturan', icon: settings, shortcut: '⌘S' },
    ],
  },
]

function Contents({
  initialQuery = '',
  onSelect,
}: {
  initialQuery?: string
  onSelect?: (value: string) => void
}) {
  const [query, setQuery] = useState(initialQuery)
  return (
    <>
      <CommandInput
        aria-label="Cari perintah"
        placeholder="Ketik perintah atau cari..."
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>Tidak ada hasil.</CommandEmpty>
        {groups.map(({ heading, items }, i) => (
          <Group
            key={heading}
            heading={heading}
            items={items}
            separator={i > 0}
            onSelect={onSelect}
          />
        ))}
      </CommandList>
    </>
  )
}

function Group({
  heading,
  items,
  separator,
  onSelect,
}: (typeof groups)[number] & {
  separator: boolean
  onSelect?: (value: string) => void
}) {
  return (
    <>
      {separator && <CommandSeparator />}
      <CommandGroup heading={heading}>
        {items.map(({ label, icon, shortcut }) => (
          <CommandItem key={label} value={label} onSelect={onSelect}>
            <MenuGlyph
              src={icon}
              className={
                icon === user ? 'text-foreground' : 'text-muted-foreground'
              }
            />
            {label}
            {shortcut && <CommandShortcut>{shortcut}</CommandShortcut>}
          </CommandItem>
        ))}
      </CommandGroup>
    </>
  )
}

export const Default: Story = {
  render: (args) => (
    <Command {...args} label="Perintah">
      <Contents />
    </Command>
  ),
}
export const Small: Story = { ...Default, args: { size: 'sm' } }
export const Empty: Story = {
  render: (args) => (
    <Command {...args} label="Perintah">
      <Contents initialQuery="deploy staging" />
    </Command>
  ),
}

function DialogExample({ size }: React.ComponentProps<typeof CommandDialog>) {
  const [open, setOpen] = useState(true)
  const [selected, setSelected] = useState('')
  return (
    <>
      <Button onClick={() => setOpen(true)}>Buka perintah</Button>
      <p role="status" className="text-body-14 mt-2">
        {selected}
      </p>
      <CommandDialog
        size={size}
        open={open}
        onOpenChange={setOpen}
        title="Perintah"
        description="Cari dan pilih perintah."
      >
        <Contents
          onSelect={(value) => {
            setSelected(value)
            setOpen(false)
          }}
        />
      </CommandDialog>
    </>
  )
}
export const Dialog: Story = {
  render: (args) => <DialogExample size={args.size} />,
}
