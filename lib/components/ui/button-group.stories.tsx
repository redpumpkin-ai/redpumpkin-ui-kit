import { Fragment, useState, type ComponentProps } from 'react'
import {
  RiArrowDownSLine,
  RiBold,
  RiItalic,
  RiUnderline,
} from '@remixicon/react'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from './dropdown-menu'
import type { Meta, StoryObj } from '@storybook/react'
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from './button-group'
import { Button } from './button'

const meta: Meta<typeof ButtonGroup> = {
  title: 'UI/ButtonGroup',
  component: ButtonGroup,
  subcomponents: { ButtonGroupSeparator, ButtonGroupText },
  tags: ['autodocs'],
  args: { orientation: 'horizontal', size: 'default' },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
    orientation: {
      control: { type: 'radio' },
      options: ['horizontal', 'vertical'],
    },
  },
}

export default meta

type Story = StoryObj<typeof ButtonGroup>

type GroupProps = ComponentProps<typeof ButtonGroup>

function Actions({
  variant = 'outline',
  ...props
}: GroupProps & { variant?: ComponentProps<typeof Button>['variant'] }) {
  return (
    <ButtonGroup
      aria-label="Aksi"
      {...props}
      className="data-[orientation=vertical]:w-40"
    >
      <Button variant={variant}>Tambah</Button>
      <ButtonGroupSeparator />
      <Button variant={variant}>Ubah</Button>
      <ButtonGroupSeparator />
      <Button variant={variant}>Hapus</Button>
    </ButtonGroup>
  )
}
export const Default: Story = { render: (args) => <Actions {...args} /> }
export const Vertical: Story = { ...Default, args: { orientation: 'vertical' } }
export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      {(
        [
          'outline',
          'default',
          'secondary',
          'ghost',
          'destructive',
          'link',
        ] as const
      ).map((variant) => (
        <Actions key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
}
function Formatting(props: GroupProps) {
  const [active, setActive] = useState<string[]>([])
  return (
    <ButtonGroup {...props} aria-label="Format teks">
      {(
        [
          ['Tebal', RiBold],
          ['Miring', RiItalic],
          ['Garis bawah', RiUnderline],
        ] as const
      ).map(([label, Icon], index) => (
        <Fragment key={label}>
          {index > 0 && <ButtonGroupSeparator />}
          <Button
            variant="outline"
            size="icon"
            aria-label={label}
            aria-pressed={active.includes(label)}
            className="aria-pressed:bg-accent"
            onClick={() =>
              setActive((values) =>
                values.includes(label)
                  ? values.filter((v) => v !== label)
                  : [...values, label]
              )
            }
          >
            <Icon aria-hidden="true" />
          </Button>
        </Fragment>
      ))}
    </ButtonGroup>
  )
}
export const Icon: Story = { render: (args) => <Formatting {...args} /> }
function SplitAction(props: GroupProps) {
  const [result, setResult] = useState('')
  return (
    <div className="grid gap-2">
      <ButtonGroup
        {...props}
        aria-label="Penyimpanan"
        className="data-[orientation=vertical]:w-40"
      >
        <Button variant="outline" onClick={() => setResult('Tersimpan')}>
          Simpan
        </Button>
        <ButtonGroupSeparator />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className={
                props.orientation === 'vertical' ? 'w-full' : undefined
              }
              aria-label="Opsi simpan"
            >
              <RiArrowDownSLine aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setResult('Draf tersimpan')}>
              Simpan sebagai draf
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
      <output className="text-body-12">{result}</output>
    </div>
  )
}
export const Split: Story = { render: (args) => <SplitAction {...args} /> }
export const WithText: Story = {
  render: (args) => (
    <ButtonGroup {...args} className="data-[orientation=vertical]:w-40">
      <ButtonGroupText>Actions</ButtonGroupText>
      <ButtonGroupSeparator />
      <Button variant="outline">Tambah</Button>
      <ButtonGroupSeparator />
      <Button variant="outline">Ubah</Button>
    </ButtonGroup>
  ),
}
export const States: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Tambah</Button>
      <ButtonGroupSeparator />
      <Button variant="outline" loading>
        Simpan
      </Button>
      <ButtonGroupSeparator />
      <Button variant="outline" disabled>
        Hapus
      </Button>
    </ButtonGroup>
  ),
}
