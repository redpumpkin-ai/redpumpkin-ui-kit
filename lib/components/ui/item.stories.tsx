import webhook from 'remixicon/icons/Logos/webhook-line.svg'
import sheet from 'remixicon/icons/Document/file-excel-2-line.svg'
import schedule from 'remixicon/icons/System/time-line.svg'
import pdf from 'remixicon/icons/Document/file-pdf-2-line.svg'
import more from 'remixicon/icons/System/more-line.svg'
import lock from 'remixicon/icons/System/lock-line.svg'
import folder from 'remixicon/icons/Document/folder-line.svg'
import file from 'remixicon/icons/Document/file-line.svg'
import event from 'remixicon/icons/Weather/flashlight-line.svg'
import trash from 'remixicon/icons/System/delete-bin-line.svg'
import database from 'remixicon/icons/Device/database-2-line.svg'
import connection from 'remixicon/icons/Device/connector-line.svg'
import add from 'remixicon/icons/System/add-line.svg'
import addHeader from 'remixicon/icons/System/add-line.svg'
import { useState } from 'react'
import { Button } from './button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from './dropdown-menu'
import type { Meta, StoryObj } from '@storybook/react'
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
} from './item'

const meta = {
  title: 'UI/Item',
  component: Item,
  subcomponents: {
    ItemMedia,
    ItemContent,
    ItemActions,
    ItemGroup,
    ItemSeparator,
    ItemTitle,
    ItemDescription,
    ItemHeader,
    ItemFooter,
  },
  tags: ['autodocs'],
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof Item>

export default meta

type Story = StoryObj<typeof Item>

const glyphs = {
  addHeader,
  add,
  connection,
  database,
  trash,
  event,
  file,
  folder,
  lock,
  more,
  pdf,
  schedule,
  sheet,
  webhook,
} as const
function Glyph({ name }: { name: keyof typeof glyphs }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-4 shrink-0 bg-current"
      style={{ mask: `url("${glyphs[name]}") center / contain no-repeat` }}
    />
  )
}
const triggers = [
  { name: 'Schedule', detail: 'Setiap Senin, 09:00 WIB', icon: 'schedule' },
  { name: 'Webhook', detail: 'POST /hooks/competitor-watch', icon: 'webhook' },
  { name: 'Event', detail: 'Saat dokumen baru diunggah', icon: 'event' },
] as const
type Size = 'sm' | 'default'
function TriggerGroup({
  empty = false,
  size = 'default',
  variant = 'outline',
}: {
  empty?: boolean
  size?: Size
  variant?: 'outline' | 'default' | 'muted'
}) {
  const [rows, setRows] = useState<number[]>(empty ? [] : [0, 1, 2])
  function addRow() {
    setRows((previous) => [...previous, Math.max(-1, ...previous) + 1])
  }
  return (
    <section className="w-full max-w-[560px]">
      <ItemHeader className="mb-2">
        <span className="text-muted-foreground text-body-14">Triggers</span>
        <Button type="button" size="sm" variant="ghost" onClick={addRow}>
          <Glyph name="addHeader" />
          Add
        </Button>
      </ItemHeader>
      {rows.length === 0 ? (
        <Item variant="add" size={size} className="w-full" onClick={addRow}>
          <Glyph name="add" />
          Add trigger
        </Item>
      ) : (
        <ItemGroup aria-label="Triggers">
          {rows.map((i) => {
            const row = triggers[i % triggers.length]
            return (
              <Item key={i} role="listitem" variant={variant} size={size}>
                <ItemMedia variant="icon">
                  <Glyph name={row.icon} />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{row.name}</ItemTitle>
                  <ItemDescription>{row.detail}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        type="button"
                        variant="ghost"
                        size={size === 'sm' ? 'icon-sm' : 'icon'}
                        aria-label={`Opsi ${row.name}`}
                      >
                        <Glyph name="more" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        variant="destructive"
                        onSelect={() => setRows(rows.filter((id) => id !== i))}
                      >
                        Hapus trigger
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </ItemActions>
              </Item>
            )
          })}
        </ItemGroup>
      )}
    </section>
  )
}
const resources = [
  ['AEO Improvement Plan', 'file', 'blue'],
  ['Brand guideline', 'file', 'purple'],
  ['Kontrak vendor', 'file', 'red'],
  ['Folder kampanye', 'file', 'orange'],
  ['Laporan Q4', 'file', 'green'],
  ['Riset kompetitor', 'file', 'teal'],
  ['Moodboard', 'file', 'pink'],
  ['Catatan rapat', 'file', 'muted'],
  ['Customer database', 'database', 'purple'],
  ['Kontrak vendor.pdf', 'pdf', 'red'],
  ['Laporan Q4.xlsx', 'sheet', 'green'],
  ['Kampanye 2027', 'folder', 'orange'],
  ['Google Drive connection', 'connection', 'teal'],
] as const
function Cards({ size }: { size?: Size }) {
  const [visible, setVisible] = useState([...resources])
  return (
    <ItemGroup
      className="grid max-w-none grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4"
      aria-label="File dan koneksi"
    >
      {visible.map(([name, icon, tone]) => (
        <Item key={name} role="listitem" variant="card" size={size}>
          <ItemMedia tone={tone} variant="icon">
            <Glyph name={icon} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>
              {name}
              {icon !== 'connection' && (
                <span
                  role="img"
                  aria-label="Terkunci"
                  className="text-muted-foreground inline-flex"
                >
                  <Glyph name="lock" />
                </span>
              )}
            </ItemTitle>
          </ItemContent>
          <ItemActions>
            <Button
              size="icon"
              variant="ghost"
              className="text-muted-foreground"
              aria-label={`Hapus ${name}`}
              onClick={() =>
                setVisible(visible.filter(([label]) => label !== name))
              }
            >
              <Glyph name="trash" />
            </Button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  )
}
export const Default: Story = {
  args: { size: 'default', variant: 'outline' },
  argTypes: {
    variant: { control: 'radio', options: ['outline', 'default', 'muted'] },
    size: { control: 'radio', options: ['default', 'sm'] },
  },
  render: ({ size, variant }) => (
    <TriggerGroup
      size={size ?? 'default'}
      variant={
        variant === 'default' || variant === 'muted' ? variant : 'outline'
      }
    />
  ),
}
export const Empty: Story = {
  render: ({ size }) => <TriggerGroup empty size={size ?? 'default'} />,
}
export const Small: Story = {
  args: { size: 'sm' },
  render: ({ size }) => <TriggerGroup size={size ?? 'sm'} />,
}
export const Card: Story = {
  render: ({ size }) => <Cards size={size ?? 'default'} />,
}
