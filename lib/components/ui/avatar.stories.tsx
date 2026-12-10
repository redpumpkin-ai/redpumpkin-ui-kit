import type { Meta, StoryObj } from '@storybook/react'
import { Avatar, AvatarImage, AvatarFallback, AvatarStatus } from './avatar'

const meta: Meta<typeof Avatar> = {
  title: 'UI/Avatar',
  component: Avatar,
  subcomponents: { AvatarImage, AvatarFallback, AvatarStatus },
  tags: ['autodocs'],
  args: { children: <AvatarFallback>RP</AvatarFallback> },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
}

export default meta

type Story = StoryObj<typeof Avatar>

export const Default: Story = {}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {(['xs', 'sm', 'default', 'lg', 'xl'] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>RP</AvatarFallback>
          <AvatarStatus />
        </Avatar>
      ))}
    </div>
  ),
}
export const Presence: Story = {
  render: () => (
    <div className="flex gap-4">
      {(['online', 'away', 'busy', 'offline'] as const).map((status) => (
        <Avatar key={status} shape="rounded" size="lg">
          <AvatarFallback>LE</AvatarFallback>
          <AvatarStatus status={status} />
        </Avatar>
      ))}
    </div>
  ),
}
