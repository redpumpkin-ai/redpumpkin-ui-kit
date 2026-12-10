import { RiSearchLine, RiArrowUpLine } from '@remixicon/react'
import { Kbd, KbdGroup } from './kbd'
import type { Meta, StoryObj } from '@storybook/react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
} from './input-group'

const meta = {
  title: 'UI/InputGroup',
  component: InputGroup,
  subcomponents: {
    InputGroupAddon,
    InputGroupButton,
    InputGroupText,
    InputGroupInput,
    InputGroupTextarea,
  },
  tags: ['autodocs'],
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof InputGroup>

export default meta

type Story = StoryObj<typeof InputGroup>

export const Default: Story = {
  render: (args) => (
    <InputGroup {...args} className="max-w-80">
      <InputGroupInput
        aria-label="Cari workflow"
        placeholder="Cari workflow..."
      />
      <InputGroupAddon>
        <RiSearchLine />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <KbdGroup size="sm">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>
  ),
}
export const Address: Story = {
  render: (args) => (
    <InputGroup {...args} className="max-w-80">
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="redpumpkin.ai" aria-label="Domain" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>/app</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
}
export const Action: Story = {
  render: (args) => (
    <InputGroup {...args} className="max-w-80">
      <InputGroupInput
        type="email"
        aria-label="Email"
        placeholder="Masukkan email"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton variant="secondary">Undang</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}
export const Composer: Story = {
  render: (args) => (
    <InputGroup {...args} className="max-w-80">
      <InputGroupTextarea aria-label="Pesan" placeholder="Tulis pesan..." />
      <InputGroupAddon align="block-end">
        <InputGroupButton
          variant="default"
          className="ml-auto"
          size="icon-xs"
          aria-label="Kirim"
        >
          <RiArrowUpLine />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}
