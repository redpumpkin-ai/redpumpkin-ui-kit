import type { Meta, StoryObj } from '@storybook/react'
import { Progress, ProgressField } from './progress'

const meta: Meta<typeof Progress> = {
  title: 'UI/Progress',
  component: Progress,
  subcomponents: { ProgressField },
  tags: ['autodocs'],
  args: { value: 50, size: 'default' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
}
export default meta
type Story = StoryObj<typeof Progress>
export const Default: Story = { args: { 'aria-label': 'Progres unggahan' } }
export const SizesAndValues: Story = {
  render: () => (
    <div className="grid gap-6">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <div key={size} className="grid gap-2">
          {[0, 25, 50, 75, 100].map((value) => (
            <Progress
              key={value}
              size={size}
              value={value}
              aria-label={`Progres ${size} ${value}%`}
            />
          ))}
        </div>
      ))}
    </div>
  ),
  parameters: { controls: { disable: true } },
}
export const Field: Story = {
  render: (args) => (
    <ProgressField
      {...args}
      label="Mengunggah berkas"
      description="Mohon tunggu hingga proses selesai."
    />
  ),
}
export const DescriptionOnly: Story = {
  render: (args) => (
    <ProgressField
      {...args}
      aria-label="Persiapan workspace"
      description="Sedang menyiapkan workspace."
    />
  ),
}
export const FileUpload: Story = {
  args: { value: 24, max: 48 },
  render: (args) => (
    <ProgressField
      {...args}
      label="project-assets.zip"
      description={`${args.value} dari ${args.max} MB · Mengunggah berkas`}
    />
  ),
  argTypes: { value: { control: { type: 'range', min: 0, max: 48, step: 1 } } },
}
