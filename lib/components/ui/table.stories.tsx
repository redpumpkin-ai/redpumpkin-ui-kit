import { useState } from 'react'
import type { ComponentProps, FormEvent } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Avatar, AvatarFallback } from './avatar'
import { Tag } from './badge'
import { Button } from './button'
import { Checkbox } from './checkbox'
import { Input } from './input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog'
import {
  Table,
  TableCaption,
  TableFooter,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  TableGroupHeader,
  TableSortHead,
  TableGlyph,
} from './table'

const meta = {
  title: 'UI/Table',
  component: Table,
  subcomponents: {
    TableHeader,
    TableBody,
    TableFooter,
    TableHead,
    TableRow,
    TableCell,
    TableCaption,
    TableGroupHeader,
    TableSortHead,
    TableGlyph,
  },
  tags: ['autodocs'],
  args: { size: 'default' },
  argTypes: { size: { control: 'radio', options: ['default', 'sm'] } },
} satisfies Meta<typeof Table>
export default meta
type Story = StoryObj<typeof meta>
type Props = ComponentProps<typeof Table>
type Glyph = ComponentProps<typeof TableGlyph>['name']
type Issue = {
  id: number
  title: string
  group: string
  priority: Glyph
  label: string
  initials: string
  date: number
}
const groups = [
  ['In Progress', 'progress'],
  ['Todo', 'todo'],
  ['Done', 'done'],
] as const
const initialIssues: Issue[] = [
  {
    id: 142,
    title: 'Webhook GitHub gagal mengirim status ke tiket',
    group: 'In Progress',
    priority: 'urgent',
    label: 'backend',
    initials: 'CA',
    date: 28,
  },
  {
    id: 139,
    title: 'Tambahkan filter berdasarkan label di daftar tiket',
    group: 'In Progress',
    priority: 'high',
    label: 'frontend',
    initials: 'DP',
    date: 27,
  },
  {
    id: 137,
    title: 'Notifikasi Slack terkirim dua kali untuk komentar yang sama',
    group: 'Todo',
    priority: 'medium',
    label: 'bug',
    initials: 'AR',
    date: 26,
  },
  {
    id: 135,
    title: 'Perbarui dokumentasi API endpoint milestone',
    group: 'Todo',
    priority: 'low',
    label: 'docs',
    initials: 'LN',
    date: 25,
  },
  {
    id: 133,
    title: 'Rapikan copy halaman onboarding',
    group: 'Todo',
    priority: 'none',
    label: 'design',
    initials: 'CA',
    date: 24,
  },
  {
    id: 128,
    title: 'Sinkronisasi branch otomatis saat tiket pindah ke Review',
    group: 'Done',
    priority: 'high',
    label: 'github',
    initials: 'DP',
    date: 22,
  },
]
function useSelection(initial: number[]) {
  const [ids, setIds] = useState(initial)
  return {
    ids,
    setIds,
    toggle: (id: number) =>
      setIds((prev) =>
        prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]
      ),
  }
}
function EditName({
  heading,
  initial = '',
  onSave,
  onClose,
}: {
  heading: string
  initial?: string
  onSave: (value: string) => void
  onClose: () => void
}) {
  const [value, setValue] = useState(initial)
  function submit(e: FormEvent) {
    e.preventDefault()
    if (value.trim()) {
      onSave(value.trim())
      onClose()
    }
  }
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{heading}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4">
          <Input
            aria-label="Nama"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
          />
          <Button type="submit" disabled={!value.trim()}>
            Simpan
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
function Issues(props: Props) {
  const [rows, setRows] = useState(initialIssues)
  const selection = useSelection([137])
  const [ascending, setAscending] = useState(false)
  const [adding, setAdding] = useState('')
  return (
    <>
      <Table
        {...props}
        aria-label="Daftar tiket"
        className="min-w-[800px] table-fixed"
      >
        <colgroup>
          {[38, 28, 76, 28, undefined, 132, 36, 74].map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>
        <TableHeader>
          <TableRow>
            {[
              'Pilihan',
              'Prioritas',
              'ID',
              'Status',
              'Title',
              'Label',
              'Assignee',
            ].map((name, i) => (
              <TableHead key={name} scope="col">
                <span
                  className={[0, 1, 3, 6].includes(i) ? 'sr-only' : undefined}
                >
                  {name}
                </span>
              </TableHead>
            ))}
            <TableSortHead
              className="text-right"
              direction={ascending ? 'ascending' : 'descending'}
              onSort={() => setAscending(!ascending)}
            >
              Updated
            </TableSortHead>
          </TableRow>
        </TableHeader>
        {groups.map(([group, icon]) => {
          const items = rows
            .filter((row) => row.group === group)
            .sort((a, b) => (ascending ? a.date - b.date : b.date - a.date))
          return (
            <TableBody key={group}>
              <TableGroupHeader
                colSpan={8}
                count={items.length}
                icon={<TableGlyph name={icon} />}
                action={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-7"
                    aria-label={`Tambah tiket ${group}`}
                    onClick={() => setAdding(group)}
                  >
                    <TableGlyph name="add" />
                  </Button>
                }
              >
                {group}
              </TableGroupHeader>
              {items.map((r) => (
                <TableRow
                  className="group"
                  key={r.id}
                  data-state={
                    selection.ids.includes(r.id) ? 'selected' : undefined
                  }
                >
                  <TableCell>
                    <Checkbox
                      className="border-muted-foreground group-hover:opacity-100 focus-visible:opacity-100 data-[state=checked]:opacity-100 [@media(hover:hover)]:opacity-0"
                      aria-label={`Pilih SYNC-${r.id}`}
                      checked={selection.ids.includes(r.id)}
                      onCheckedChange={() => selection.toggle(r.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <TableGlyph name={r.priority} label={r.priority} />
                  </TableCell>
                  <TableCell className="dark:text-muted-foreground text-body-12 text-gray-400">
                    SYNC-{r.id}
                  </TableCell>
                  <TableCell>
                    <TableGlyph name={icon} label={group} />
                  </TableCell>
                  <TableCell className="truncate" title={r.title}>
                    {r.title}
                  </TableCell>
                  <TableCell>
                    {r.label && (
                      <Tag
                        color="neutral"
                        className="border-border text-foreground h-5 gap-1 rounded-full bg-transparent px-1.5 text-body-12"
                      >
                        <TableGlyph name="dot" className="size-1.5" />
                        {r.label}
                      </Tag>
                    )}
                  </TableCell>
                  <TableCell>
                    {r.initials && (
                      <Avatar className="size-5 text-body-12">
                        <AvatarFallback>{r.initials}</AvatarFallback>
                      </Avatar>
                    )}
                  </TableCell>
                  <TableCell className="dark:text-muted-foreground text-right text-body-12 text-gray-400">
                    {r.date} Nov
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          )
        })}
      </Table>
      {adding && (
        <EditName
          heading={`Tambah tiket · ${adding}`}
          onClose={() => setAdding('')}
          onSave={(title) =>
            setRows((prev) => [
              ...prev,
              {
                id: Math.max(...prev.map((r) => r.id)) + 1,
                title,
                group: adding,
                priority: 'none',
                label: '',
                initials: '',
                date: 29,
              },
            ])
          }
        />
      )}
    </>
  )
}
const files = [
  {
    name: 'analytics',
    detail: 'Empty',
    kind: 'folder',
    user: 'Leia Eleven',
    updated: '1d ago',
  },
  {
    name: 'Laporan pendapatan Q4',
    detail: 'XLSX · 3 sheet',
    kind: 'sheet',
    user: 'Cad',
    updated: '3h ago',
  },
  {
    name: 'Kontrak vendor 2027',
    detail: 'PDF · 2,4 MB',
    kind: 'pdf',
    user: 'Dimas Pratama',
    updated: '2d ago',
  },
  {
    name: 'Roadmap produk',
    detail: 'DOCX · 84 KB',
    kind: 'doc',
    user: 'Ayu Lestari',
    updated: '1w ago',
  },
] as const
function FilesExample(props: Props) {
  const [names, setNames] = useState<string[]>(files.map((f) => f.name))
  const [edit, setEdit] = useState<number | null>(null)
  const selection = useSelection([1])
  return (
    <>
      <Table
        {...props}
        aria-label="Daftar file"
        className="min-w-[720px] table-fixed"
      >
        <colgroup>
          {[38, undefined, 204, 172, 86].map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                aria-label="Pilih semua file"
                checked={
                  selection.ids.length === files.length ||
                  (selection.ids.length > 0 ? 'indeterminate' : false)
                }
                onCheckedChange={(checked) =>
                  selection.setIds(checked ? files.map((_, i) => i) : [])
                }
              />
            </TableHead>
            {['Name', 'Created by', 'Last modified', 'Actions'].map((h) => (
              <TableHead
                key={h}
                scope="col"
                className={h === 'Actions' ? 'text-right' : undefined}
              >
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map((f, i) => (
            <TableRow
              key={i}
              data-state={selection.ids.includes(i) ? 'selected' : undefined}
            >
              <TableCell>
                <Checkbox
                  aria-label={`Pilih ${names[i]}`}
                  checked={selection.ids.includes(i)}
                  onCheckedChange={() => selection.toggle(i)}
                />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5">
                  <TableGlyph name={f.kind} />
                  <span className="truncate">{names[i]}</span>
                  <span className="dark:text-muted-foreground text-gray-400">
                    {f.detail}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <span className="flex items-center gap-1.5">
                  <Avatar className="size-5">
                    <AvatarFallback>
                      <TableGlyph name="user" className="size-3" />
                    </AvatarFallback>
                  </Avatar>
                  {f.user}
                </span>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {f.updated}
              </TableCell>
              <TableCell className="text-right">
                <Button
                  size="icon"
                  variant="ghost"
                  className="size-8"
                  aria-label={`Ubah nama ${names[i]}`}
                  onClick={() => setEdit(i)}
                >
                  <TableGlyph name="actions" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {edit !== null && (
        <EditName
          heading="Ubah nama file"
          initial={names[edit]}
          onClose={() => setEdit(null)}
          onSave={(name) =>
            setNames((prev) => prev.map((v, i) => (i === edit ? name : v)))
          }
        />
      )}
    </>
  )
}
export const Default: Story = { render: (args) => <Issues {...args} /> }
export const Compact: Story = {
  args: { size: 'sm' },
  render: (args) => <Issues {...args} />,
}
export const Files: Story = { render: (args) => <FilesExample {...args} /> }
