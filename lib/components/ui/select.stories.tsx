import { useId, useState } from 'react'
import { Field, FieldDescription, FieldError, FieldLabel } from './field'
import type { SelectProps } from './select'
import type { Meta, StoryObj } from '@storybook/react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select'

const meta = {
  title: 'UI/Select',
  component: Select,
  subcomponents: {
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectScrollDownButton,
    SelectScrollUpButton,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
  },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'radio', options: ['sm', 'default', 'lg'] },
    rounded: {
      control: 'select',
      options: ['none', 'small', 'default', 'large', 'full'],
    },
    onValueChange: { action: 'onValueChange' },
  },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof Select>

function TeamSelect({
  invalid = false,
  onValueChange,
  ...props
}: SelectProps & { invalid?: boolean }) {
  const id = useId()
  const [hasChoice, setHasChoice] = useState(false)
  const showError = invalid && !hasChoice
  return (
    <Field className="max-w-[320px] gap-2" data-disabled={props.disabled}>
      <FieldLabel
        htmlFor={id}
        className="text-label-14"
      >
        Tim
      </FieldLabel>
      <Select
        {...props}
        onValueChange={(value) => {
          setHasChoice(Boolean(value))
          onValueChange?.(value)
        }}
      >
        <SelectTrigger
          id={id}
          aria-invalid={showError || undefined}
          aria-describedby={id + '-help'}
        >
          <SelectValue placeholder="Pilih tim" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Product</SelectLabel>
            {['Design', 'Engineering', 'Marketing'].map((team) => (
              <SelectItem key={team} value={team}>
                {team}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Operations</SelectLabel>
            {['Finance', 'People', 'Archived'].map((team) => (
              <SelectItem
                key={team}
                value={team}
                disabled={team === 'Archived'}
              >
                {team}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {showError ? (
        <FieldError
          id={id + '-help'}
          className="text-body-12 text-red-600 dark:text-red-400"
        >
          Pilih salah satu tim.
        </FieldError>
      ) : (
        <FieldDescription
          id={id + '-help'}
          className="text-body-12"
        >
          Pilih tim untuk project ini.
        </FieldDescription>
      )}
    </Field>
  )
}
export const Default: Story = {
  args: { size: 'default', rounded: 'large' },
  render: (args) => <TeamSelect {...args} />,
}
export const GroupedOptions: Story = {
  args: { defaultValue: 'Design' },
  render: (args) => <TeamSelect {...args} />,
}
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-6">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <TeamSelect {...args} key={size} size={size} />
      ))}
    </div>
  ),
}
export const Rounded: Story = {
  args: { rounded: 'full', defaultValue: 'Design' },
  render: (args) => <TeamSelect {...args} />,
}
export const ErrorState: Story = {
  render: (args) => <TeamSelect {...args} invalid />,
}
export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => <TeamSelect {...args} />,
}
