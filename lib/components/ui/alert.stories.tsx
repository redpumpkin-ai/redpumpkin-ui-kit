import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Alert, AlertDescription, AlertTitle } from './alert'
import { Button } from './button'

const copy = {
  default: ['Perhatian', 'Informasi penting terkait aktivitas workspace Anda.'],
  info: [
    'Pembaruan tersedia',
    'Versi terbaru siap digunakan. Muat ulang halaman untuk menerapkan pembaruan.',
  ],
  success: ['Perubahan tersimpan', 'Konfigurasi project berhasil diperbarui.'],
  warning: [
    'Kuota hampir habis',
    'Pemakaian bulan ini sudah mencapai 85%. Tinjau penggunaan sebelum kuota habis.',
  ],
  destructive: [
    'Perubahan gagal disimpan',
    'Terjadi kesalahan saat menyimpan data. Periksa koneksi lalu coba kembali.',
  ],
}

const meta = {
  title: 'UI/Alert',
  component: Alert,
  subcomponents: { AlertTitle, AlertDescription },
  tags: ['autodocs'],
  args: { variant: 'default', size: 'default', showIcon: true },
  argTypes: {
    variant: { control: 'select', options: Object.keys(copy) },
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[640px]">
        <Story />
      </div>
    ),
  ],
  render: (args) => {
    const [title, description] = copy[args.variant ?? 'default']
    return (
      <Alert {...args}>
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{description}</AlertDescription>
      </Alert>
    )
  },
} satisfies Meta<typeof Alert>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Info: Story = { args: { variant: 'info' } }
export const Success: Story = { args: { variant: 'success' } }
export const Warning: Story = { args: { variant: 'warning' } }
export const Destructive: Story = { args: { variant: 'destructive' } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Simple: Story = { args: { showIcon: false } }
export const OnlyTitle: Story = {
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>{copy.default[0]}</AlertTitle>
    </Alert>
  ),
}
export const OnlyDescription: Story = {
  render: (args) => (
    <Alert {...args}>
      <AlertDescription>{copy.default[1]}</AlertDescription>
    </Alert>
  ),
}
export const Dismissible: Story = {
  args: { variant: 'info' },
  render: function Example(args) {
    const [visible, setVisible] = useState(true)
    const [title, description] = copy[args.variant ?? 'info']
    return visible ? (
      <Alert {...args} onDismiss={() => setVisible(false)}>
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{description}</AlertDescription>
      </Alert>
    ) : (
      <Button variant="outline" onClick={() => setVisible(true)}>
        Tampilkan pemberitahuan
      </Button>
    )
  },
}
