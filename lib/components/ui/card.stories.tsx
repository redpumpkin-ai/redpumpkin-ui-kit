import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import workflow from 'remixicon/icons/Development/git-merge-fill.svg'
import { Button } from './button'
import {
  ActionCard,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  subcomponents: {
    CardHeader,
    CardFooter,
    CardTitle,
    CardAction,
    CardDescription,
    CardContent,
  },
  tags: ['autodocs'],
  args: {
    className: 'w-[350px]',
  },
  parameters: {
    layout: 'centered',
  },
}

export default meta

type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Project settings</CardTitle>
        <CardDescription>
          Kelola informasi dan preferensi project.
        </CardDescription>
      </CardHeader>
      <CardContent>Atur nama dan deskripsi project.</CardContent>
      <CardFooter>
        <Button variant="ghost">Batal</Button>
        <Button>Simpan</Button>
      </CardFooter>
    </Card>
  ),
}

export const Action: Story = {
  render: function Example() {
    const [selected, setSelected] = useState(false)
    return (
      <ActionCard
        color="purple"
        title="Workflow"
        description="Bulk run a Workflow"
        aria-pressed={selected}
        className="aria-pressed:border-ring w-64"
        onClick={() => setSelected(!selected)}
        icon={
          <span
            className="size-4 bg-current"
            style={{ mask: `url("${workflow}") center / contain no-repeat` }}
          />
        }
      />
    )
  },
}
