import type { Meta, StoryObj } from '@storybook/react'
import { Timeline, TimelineItem, type TimelineEvent } from './timeline'

const items: TimelineEvent[] = [
  {
    id: 'uptime',
    time: '21.40',
    dateTime: '2026-12-04T21:40:00+07:00',
    title: '[RP] Uptime watch',
    meta: 'Setiap lima menit',
  },
  {
    id: 'scanner',
    time: '22.00',
    dateTime: '2026-12-04T22:00:00+07:00',
    title: 'Token scanner',
    meta: 'Setiap 30 menit',
  },
  {
    id: 'workflow',
    time: 'Sen 00.00',
    dateTime: '2026-12-07T00:00:00+07:00',
    title: 'Workflow saya',
    meta: 'Pemicu terjadwal',
  },
]

const meta: Meta<typeof Timeline> = {
  title: 'UI/Timeline',
  component: Timeline,
  subcomponents: { TimelineItem },
  tags: ['autodocs'],
  args: { items },
}
export default meta
type Story = StoryObj<typeof Timeline>
export const Default: Story = {}
export const Single: Story = {
  args: { items: [{ ...items[0], meta: undefined }] },
}
export const Tones: Story = {
  args: {
    items: (['blue', 'neutral', 'green', 'orange', 'red'] as const).map(
      (tone, i) => ({
        ...items[0],
        id: tone,
        tone,
        title: ['Terjadwal', 'Draft', 'Berhasil', 'Tertunda', 'Gagal'][i],
        meta: 'Workflow',
      })
    ),
  },
}
const nextRun = new Date(Date.now() + 4 * 60000)
export const RelativeTime: Story = {
  args: {
    items: [
      {
        ...items[0],
        time: nextRun.toLocaleTimeString('id', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        dateTime: nextRun.toISOString(),
        showRelative: true,
      },
    ],
  },
}
