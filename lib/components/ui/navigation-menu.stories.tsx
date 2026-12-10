import type { Meta, StoryObj } from '@storybook/react'
import {
  RiRobot2Fill,
  RiBookOpenFill,
  RiBarChartFill,
  RiFlowChart,
  RiChat3Fill,
  RiShieldCheckFill,
  RiSparkling2Fill,
} from '@remixicon/react'
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuLinkItem,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from './navigation-menu'

const meta = {
  title: 'UI/NavigationMenu',
  component: NavigationMenu,
  subcomponents: {
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuContent,
    NavigationMenuTrigger,
    NavigationMenuLink,
    NavigationMenuIndicator,
    NavigationMenuLinkItem,
    NavigationMenuViewport,
  },
  tags: ['autodocs'],
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof NavigationMenu>

export default meta

type Story = StoryObj<typeof NavigationMenu>

const links = [
  {
    title: 'AI Agent',
    description: 'Otomasi tugas tim dengan agent yang bisa memakai tools.',
    icon: RiRobot2Fill,
    href: '#ai-agent',
  },
  {
    title: 'Knowledge Base',
    description: 'Chunk dan index dokumen untuk jawaban yang akurat.',
    icon: RiBookOpenFill,
    href: '#knowledge-base',
  },
  {
    title: 'Analytics',
    description: 'Pantau visibilitas dan performa agent di satu tempat.',
    icon: RiBarChartFill,
    href: '#analytics',
  },
  {
    title: 'Workflow Builder',
    description: 'Susun alur kerja dengan node dan trigger tanpa kode.',
    icon: RiFlowChart,
    href: '#workflow-builder',
  },
  {
    title: 'Chat Assistant',
    description: 'Asisten percakapan untuk pelanggan dan tim internal.',
    icon: RiChat3Fill,
    href: '#chat-assistant',
  },
  {
    title: 'Governance',
    description: 'Kontrol akses, audit log, dan kebijakan data.',
    icon: RiShieldCheckFill,
    href: '#governance',
  },
]

function LinkColumn({ items }: { items: typeof links }) {
  return (
    <ul className="grid content-start gap-1">
      {items.map(({ title, description, href, icon: Icon }) => (
        <li key={href}>
          <NavigationMenuLinkItem
            href={href}
            icon={<Icon />}
            description={description}
          >
            {title}
          </NavigationMenuLinkItem>
        </li>
      ))}
    </ul>
  )
}

export const Default: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenuList>
        <NavigationMenuItem value="produk">
          <NavigationMenuTrigger>Produk</NavigationMenuTrigger>
          <NavigationMenuContent layout="grid">
            <LinkColumn items={links.slice(0, 3)} />
            <LinkColumn items={links.slice(3)} />
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="solusi">
          <NavigationMenuTrigger>Solusi</NavigationMenuTrigger>
          <NavigationMenuContent layout="featured">
            <NavigationMenuLink
              href="#platform"
              className="bg-muted justify-end gap-1.5 rounded-[6px] p-4"
            >
              <RiSparkling2Fill aria-hidden="true" />
              <span className="text-body-16 font-medium">
                Redpumpkin AI Platform
              </span>
              <span className="text-body-12 text-text-secondary">
                Bangun, jalankan, dan pantau agent AI untuk tim enterprise.
              </span>
            </NavigationMenuLink>
            <LinkColumn items={links.slice(0, 3)} />
          </NavigationMenuContent>
        </NavigationMenuItem>
        {['Harga', 'Dokumentasi', 'Blog'].map((label) => (
          <NavigationMenuItem key={label}>
            <NavigationMenuLink
              className={navigationMenuTriggerStyle()}
              href={'#' + label.toLowerCase()}
            >
              {label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  ),
}
export const Grid: Story = { ...Default, args: { defaultValue: 'produk' } }
export const Featured: Story = { ...Default, args: { defaultValue: 'solusi' } }
