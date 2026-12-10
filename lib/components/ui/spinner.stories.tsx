import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { Spinner } from './spinner'

const meta: Meta<typeof Spinner> = {
  title: 'UI/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: { size: 'default', tone: 'default' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
    tone: { control: 'inline-radio', options: ['default', 'muted', 'inverse'] },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={
          args.tone === 'inverse'
            ? 'bg-primary inline-flex rounded-lg p-4'
            : 'inline-flex p-4'
        }
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
}

export default meta
type Story = StoryObj<typeof Spinner>
export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Muted: Story = { args: { tone: 'muted' } }
export const Inverse: Story = { args: { tone: 'inverse' } }
export const InButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Button loading>Menyimpan…</Button>,
}
