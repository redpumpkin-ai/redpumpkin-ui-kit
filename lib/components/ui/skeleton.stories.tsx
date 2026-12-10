import type { Meta, StoryObj } from '@storybook/react'
import {
  Skeleton,
  SkeletonAvatar,
  SkeletonText,
  SkeletonCard,
  SkeletonRow,
} from './skeleton'

const meta: Meta<typeof Skeleton> = {
  title: 'UI/Skeleton',
  component: Skeleton,
  subcomponents: { SkeletonAvatar, SkeletonText, SkeletonCard, SkeletonRow },
  tags: ['autodocs'],
  args: { className: 'h-4 w-24' },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
}

export default meta

type Story = StoryObj<typeof Skeleton>

export const Default: Story = {}

export const Examples: Story = {
  render: () => (
    <div className="grid w-[360px] max-w-full gap-6">
      <SkeletonText />
      <SkeletonRow />
      <SkeletonRow showAvatar={false} size="sm" />
      <SkeletonCard />
    </div>
  ),
}
