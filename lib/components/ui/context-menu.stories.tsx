import split from 'remixicon/icons/Design/scissors-line.svg'
import rename from 'remixicon/icons/Design/edit-line.svg'
import openFile from 'remixicon/icons/Document/folder-open-line.svg'
import move from 'remixicon/icons/Document/folder-transfer-line.svg'
import merge from 'remixicon/icons/Development/git-merge-line.svg'
import link from 'remixicon/icons/Business/links-line.svg'
import history from 'remixicon/icons/System/history-line.svg'
import download from 'remixicon/icons/System/download-line.svg'
import trash from 'remixicon/icons/System/delete-bin-line.svg'
import copy from 'remixicon/icons/Document/file-copy-line.svg'
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { MenuGlyph } from './menu-styles'
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
} from './context-menu'

const meta = {
  title: 'UI/ContextMenu',
  component: ContextMenu,
  subcomponents: {
    ContextMenuTrigger,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuCheckboxItem,
    ContextMenuRadioItem,
    ContextMenuLabel,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuGroup,
    ContextMenuPortal,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuRadioGroup,
  },
  tags: ['autodocs'],
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof ContextMenu>

export default meta

type Story = StoryObj<typeof ContextMenu>

type CommandProps = {
  label: string
  shortcut?: string
  icon?: string
  disabled?: boolean
  destructive?: boolean
  onSelect: (label: string) => void
}
function Command({
  label,
  shortcut,
  icon,
  disabled,
  destructive,
  onSelect,
}: CommandProps) {
  return (
    <ContextMenuItem
      disabled={disabled}
      variant={destructive ? 'destructive' : 'default'}
      onSelect={() => onSelect(label)}
    >
      {icon && (
        <MenuGlyph
          src={icon}
          className={destructive ? undefined : 'text-muted-foreground'}
        />
      )}
      {label}
      {shortcut && <ContextMenuShortcut>{shortcut}</ContextMenuShortcut>}
    </ContextMenuItem>
  )
}
function Demo({ kind }: { kind: 'browser' | 'file' | 'chunk' }) {
  const [action, setAction] = useState('')
  const [bookmarks, setBookmarks] = useState(true)
  const [urls, setUrls] = useState(false)
  const [person, setPerson] = useState('Pedro Duarte')
  function command(
    label: string,
    shortcut?: string,
    icon?: string,
    destructive = false
  ) {
    return (
      <Command
        label={label}
        shortcut={shortcut}
        icon={icon}
        destructive={destructive}
        onSelect={setAction}
      />
    )
  }
  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger />
        <ContextMenuContent aria-label={kind}>
          {kind === 'browser' && (
            <>
              {command('Back', '⌘[')}
              <Command
                label="Forward"
                shortcut="⌘]"
                disabled
                onSelect={setAction}
              />
              {command('Reload', '⌘R')}
              <ContextMenuSub>
                <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
                <ContextMenuPortal>
                  <ContextMenuSubContent>
                    {command('Save page as…', '⇧⌘S')}
                    {command('Create shortcut…')}
                    {command('Name window…')}
                    <ContextMenuSeparator />
                    {command('Developer tools')}
                  </ContextMenuSubContent>
                </ContextMenuPortal>
              </ContextMenuSub>
              <ContextMenuSeparator />
              <ContextMenuCheckboxItem
                checked={bookmarks}
                onCheckedChange={setBookmarks}
              >
                Show bookmarks<ContextMenuShortcut>⇧⌘B</ContextMenuShortcut>
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem checked={urls} onCheckedChange={setUrls}>
                Show full URLs
              </ContextMenuCheckboxItem>
              <ContextMenuSeparator />
              <ContextMenuLabel>People</ContextMenuLabel>
              <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
                {['Pedro Duarte', 'Colm Tuite'].map((name) => (
                  <ContextMenuRadioItem key={name} value={name}>
                    {name}
                  </ContextMenuRadioItem>
                ))}
              </ContextMenuRadioGroup>
            </>
          )}
          {kind === 'file' && (
            <>
              {command('Buka', '↵', openFile)}
              {command('Ganti nama', 'F2', rename)}
              {command('Duplikat', '⌘D', copy)}
              <ContextMenuSub>
                <ContextMenuSubTrigger>
                  <MenuGlyph src={move} className="text-muted-foreground" />
                  Pindahkan ke
                </ContextMenuSubTrigger>
                <ContextMenuPortal>
                  <ContextMenuSubContent>
                    {command('Dokumen')}
                    {command('Arsip')}
                  </ContextMenuSubContent>
                </ContextMenuPortal>
              </ContextMenuSub>
              {command('Download', undefined, download)}
              <ContextMenuSeparator />
              {command('Salin tautan', undefined, link)}
              <ContextMenuSeparator />
              {command('Hapus', '⌫', trash, true)}
            </>
          )}
          {kind === 'chunk' && (
            <>
              {command('Edit chunk', 'E', rename)}
              {command('Salin teks', '⌘C', copy)}
              {command('Gabung ke berikutnya', undefined, merge)}
              {command('Pisah di kursor', undefined, split)}
              {command('Lihat riwayat', undefined, history)}
              <ContextMenuSeparator />
              {command('Hapus chunk', '⌫', trash, true)}
            </>
          )}
        </ContextMenuContent>
      </ContextMenu>
      {action && (
        <output className="text-muted-foreground mt-2 block text-body-14">
          {action}
        </output>
      )}
    </>
  )
}
export const Default: Story = { render: () => <Demo kind="browser" /> }
export const File: Story = { render: () => <Demo kind="file" /> }
export const Chunk: Story = { render: () => <Demo kind="chunk" /> }
