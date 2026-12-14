import { RiInformationLine } from '@remixicon/react'
import { DialogSummary } from './dialog'
import { Input } from './input'
import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import userEvent from '@testing-library/user-event'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog'
import { Button } from './button'

const meta = {
  title: 'UI/Dialog',
  component: Dialog,
  subcomponents: {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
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
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof Dialog>

export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = React.useState(false)

    return (
      <Dialog {...args} open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>Open Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button variant="destructive">Delete Account</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  },
  play: async ({ canvasElement }) => {
    const buttons = Array.from(canvasElement.querySelectorAll('button'))
    const trigger = buttons.find((b) =>
      /open dialog/i.test(b.textContent || '')
    )
    if (trigger) await userEvent.click(trigger)
  },
}

export const Controlled: Story = {
  render: function Render(args) {
    const [open, setOpen] = React.useState(false)
    // open: true

    return (
      <Dialog {...args} open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Open Controlled Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Controlled Dialog</DialogTitle>
            <DialogDescription>
              This dialog is controlled with the open prop set to true by
              default.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  },
}

export const WithCustomContent: Story = {
  render: function Render(args) {
    const [open, setOpen] = React.useState(false)

    return (
      <Dialog {...args} open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">Open Custom Dialog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="name" className="text-body-14 text-right">
                Name
              </label>
              <input
                id="name"
                defaultValue="Pedro Duarte"
                className="text-body-14 col-span-3 rounded border px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label htmlFor="username" className="text-body-14 text-right">
                Username
              </label>
              <input
                id="username"
                defaultValue="@peduarte"
                className="text-body-14 col-span-3 rounded border px-3 py-2"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  },
}

export const WithoutCloseButton: Story = {
  render: function Render(args) {
    const [open, setOpen] = React.useState(false)

    return (
      <Dialog {...args} open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>Open Dialog Without Close Button</Button>
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Dialog without close button</DialogTitle>
            <DialogDescription>
              This dialog doesn't have a close button. You can close it by
              clicking outside or pressing the Escape key.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button>Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex gap-2">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <Dialog key={size}>
          <DialogTrigger asChild>
            <Button variant="outline">{size}</Button>
          </DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>Edit profil</DialogTitle>
              <DialogDescription>
                Ubah informasi profil Anda di sini.
              </DialogDescription>
            </DialogHeader>
            <label className="text-label-14 grid gap-1">
              Nama
              <Input size={size} defaultValue="Cad" />
            </label>
            <DialogFooter>
              <DialogClose asChild>
                <Button size={size}>Simpan perubahan</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  ),
}

export const Summary: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Lihat proyek</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader icon={<RiInformationLine />}>
          <DialogTitle>Detail proyek</DialogTitle>
          <DialogDescription>Informasi proyek yang dipilih.</DialogDescription>
        </DialogHeader>
        <DialogSummary
          items={[
            { label: 'Proyek', value: 'Atlas Web' },
            { label: 'Dibuat', value: '12 Nov 2026' },
            { label: 'Pemilik', value: 'Rina Putri' },
          ]}
        />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Tutup</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
