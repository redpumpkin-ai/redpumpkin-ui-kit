import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { RiAddLine, RiArrowRightLine, RiLayoutGridLine } from '@remixicon/react'

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Simpan',
    className: '',
  },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    rounded: {
      control: 'inline-radio',
      options: ['none', 'sm', 'default', 'lg', 'full'],
    },
    iconColor: {
      control: 'inline-radio',
      options: ['default', 'purple', 'orange', 'green', 'blue', 'muted'],
    },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    variant: {
      control: { type: 'radio' },
      options: [
        'default',
        'destructive',
        'outline',
        'secondary',
        'ghost',
        'link',
      ],
    },
    size: {
      control: { type: 'radio' },
      options: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'],
    },
  },
}

export default meta

type Story = StoryObj<typeof Button>

export const Default: Story = {
  args: { leadingIcon: <RiAddLine aria-hidden /> },
}

export const Destructive: Story = {
  args: { variant: 'destructive' },
}

export const Outline: Story = {
  args: { variant: 'outline' },
}

export const Secondary: Story = {
  args: { variant: 'secondary' },
}

export const Ghost: Story = {
  args: { variant: 'ghost' },
}

export const Link: Story = {
  args: { variant: 'link' },
}

export const Small: Story = {
  args: { size: 'sm' },
}

export const Large: Story = {
  args: { size: 'lg' },
}

export const WithIconSize: Story = {
  args: {
    size: 'icon',
    'aria-label': 'Dashboard',
    children: <RiLayoutGridLine />,
  },
}

export const Loading: Story = { args: { loading: true } }
export const Disabled: Story = { args: { disabled: true } }
export const IconPlacement: Story = {
  args: {
    leadingIcon: <RiAddLine aria-hidden />,
    trailingIcon: <RiArrowRightLine aria-hidden />,
    iconColor: 'purple',
  },
}
export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      {(
        [
          'default',
          'secondary',
          'outline',
          'ghost',
          'destructive',
          'link',
        ] as const
      ).map((variant) => (
        <Button
          {...args}
          key={variant}
          variant={variant}
          leadingIcon={<RiAddLine aria-hidden />}
        >
          {variant === 'default' ? 'Primary' : variant}
        </Button>
      ))}
    </div>
  ),
}
