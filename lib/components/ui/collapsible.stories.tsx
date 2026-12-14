import type { Meta, StoryObj } from '@storybook/react'
import {
  RiContractUpDownLine,
  RiExpandUpDownLine,
  RiGitCommitLine,
} from '@remixicon/react'
import { Button } from './button'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from './item'
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from './collapsible'

const meta: Meta<typeof Collapsible> = {
  title: 'UI/Collapsible',
  component: Collapsible,
  subcomponents: { CollapsibleTrigger, CollapsibleContent },
  tags: ['autodocs'],
  args: { defaultOpen: true },
  argTypes: { onOpenChange: { action: 'onOpenChange' } },
}
export default meta
type Story = StoryObj<typeof Collapsible>

export const Default: Story = {
  render: (args) => (
    <Collapsible {...args} variant="inline">
      <CollapsibleTrigger>
        <span className="group-data-[state=open]/disclosure-trigger:hidden">
          Tampilkan detail
        </span>
        <span className="hidden group-data-[state=open]/disclosure-trigger:inline">
          Sembunyikan detail
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p>Dibuat oleh Leia Eleven, 3 Des 2026</p>
        <p>Terakhir diubah 2 jam lalu</p>
        <p>Dibagikan ke 4 anggota tim</p>
      </CollapsibleContent>
    </Collapsible>
  ),
}
function Deployment({ title, time }: { title: string; time: string }) {
  return (
    <Item variant="outline" size="sm">
      <ItemMedia variant="icon">
        <RiGitCommitLine aria-hidden />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{title}</ItemTitle>
        <ItemDescription>{time} · berhasil</ItemDescription>
      </ItemContent>
    </Item>
  )
}
export const Card: Story = {
  render: (args) => (
    <Collapsible {...args} variant="card">
      <div className="flex items-center justify-between px-1">
        <span className="text-heading-14">Riwayat deploy · 3 terbaru</span>
        <CollapsibleTrigger asChild>
          <Button size="icon-sm" variant="ghost" aria-label="Riwayat deploy">
            <RiContractUpDownLine
              aria-hidden
              className="hidden group-data-[state=open]/disclosure:block"
            />
            <RiExpandUpDownLine
              aria-hidden
              className="group-data-[state=open]/disclosure:hidden"
            />
          </Button>
        </CollapsibleTrigger>
      </div>
      <Deployment title="main · a3f9c21" time="2 menit lalu" />
      <CollapsibleContent>
        <Deployment title="feat/agent-ui · 7c1e0b4" time="1 jam lalu" />
        <Deployment title="fix/checkbox · 19d2aa8" time="kemarin" />
      </CollapsibleContent>
    </Collapsible>
  ),
}
