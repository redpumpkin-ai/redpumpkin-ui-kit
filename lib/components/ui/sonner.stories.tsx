import type { Meta, StoryObj } from '@storybook/react'
import { ThemeProvider } from 'next-themes'
import { RiNotificationFill } from '@remixicon/react'
import { toast, Toaster } from './sonner'
import { Button } from './button'

const meta: Meta<typeof Toaster> = {
  title: 'UI/Sonner',
  component: Toaster,
  tags: ['autodocs'],
  args: {
    position: 'top-right',
  },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
}

export default meta

type Story = StoryObj<typeof Toaster>

export const Default: Story = {
  render: (args) => (
    <ThemeProvider attribute="class">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={() =>
            toast('Tiket berhasil dibuat', {
              icon: <RiNotificationFill className="size-4" />,
              description: 'SYNC-143 ditambahkan ke Redpumpkin Sync.',
              action: { label: 'Lihat', onClick: () => toast.dismiss() },
            })
          }
        >
          Toast
        </Button>
        <Button variant="secondary" onClick={() => toast.success('Saved')}>
          Success
        </Button>
        <Button variant="destructive" onClick={() => toast.error('Failed')}>
          Error
        </Button>
        <Button variant="outline" onClick={() => toast.info('Info')}>
          Info
        </Button>
        <Button variant="ghost" onClick={() => toast.warning('Warning')}>
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.loading('Menyimpan perubahan…', {
              duration: 3000,
              closeButton: true,
            })
          }
        >
          Loading
        </Button>
      </div>
      <Toaster {...args} />
    </ThemeProvider>
  ),
}
