import type { Meta, StoryObj } from '@storybook/react'
import { fn } from 'storybook/test'
import folder from 'remixicon/icons/Document/folder-open-fill.svg'
import upload from 'remixicon/icons/System/upload-2-line.svg'
import { Button } from './button'
import { MenuGlyph } from './menu-styles'
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
  EmptyLink,
} from './empty'

type ExampleProps = React.ComponentProps<typeof Empty> & {
  showMedia: boolean
  showPrimaryAction: boolean
  showSecondaryAction: boolean
  showLink: boolean
  onUpload: () => void
  onCreate: () => void
}

const meta = {
  title: 'UI/Empty',
  component: Empty,
  subcomponents: {
    EmptyHeader,
    EmptyTitle,
    EmptyDescription,
    EmptyContent,
    EmptyMedia,
    EmptyLink,
  },
  tags: ['autodocs'],
  args: {
    size: 'default',
    border: 'dashed',
    showMedia: true,
    showPrimaryAction: true,
    showSecondaryAction: true,
    showLink: false,
    onUpload: fn(),
    onCreate: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['default', 'sm'] },
    border: { control: 'inline-radio', options: ['dashed', 'none'] },
  },
  render: ({
    showMedia,
    showPrimaryAction,
    showSecondaryAction,
    showLink,
    onUpload,
    onCreate,
    ...args
  }) => (
    <Empty {...args}>
      <EmptyHeader>
        {showMedia && (
          <EmptyMedia variant="icon">
            <MenuGlyph src={folder} className="size-5" />
          </EmptyMedia>
        )}
        <EmptyTitle>Belum ada dokumen</EmptyTitle>
        <EmptyDescription>
          Unggah PDF atau dokumen lain untuk mulai membuat chunk dan index
          knowledge base.
        </EmptyDescription>
      </EmptyHeader>
      {(showPrimaryAction || showSecondaryAction) && (
        <EmptyContent>
          {showPrimaryAction && (
            <Button
              size="sm"
              className="text-button-14 rounded-lg"
              onClick={onUpload}
            >
              <MenuGlyph src={upload} />
              Unggah dokumen
            </Button>
          )}
          {showSecondaryAction && (
            <Button
              size="sm"
              variant="outline"
              className="text-button-14 rounded-lg shadow-none"
              onClick={onCreate}
            >
              Buat dari teks
            </Button>
          )}
        </EmptyContent>
      )}
      {showLink && (
        <EmptyLink href="/?path=/docs/ui-empty--docs" target="_top">
          Pelajari lebih lanjut
        </EmptyLink>
      )}
    </Empty>
  ),
} satisfies Meta<ExampleProps>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Borderless: Story = { args: { border: 'none' } }
export const SmallBorderless: Story = { args: { size: 'sm', border: 'none' } }
