import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarInput,
} from './sidebar'

import {
  WorkspaceSidebar,
  type WorkspaceSidebarProps,
} from './workspace-sidebar'
import { SidebarGlyph } from './sidebar-glyph'
import overview from 'remixicon/icons/System/dashboard-line.svg'
import projects from 'remixicon/icons/Document/folder-line.svg'
import inbox from 'remixicon/icons/Media/notification-3-line.svg'
import team from 'remixicon/icons/User & Faces/team-line.svg'
import analytics from 'remixicon/icons/Business/bar-chart-line.svg'
import settings from 'remixicon/icons/System/settings-3-line.svg'
import help from 'remixicon/icons/System/question-line.svg'
import { Skeleton } from './skeleton'
import { Separator } from './separator'
import { useSidebar } from './sidebar'

const menu: WorkspaceSidebarProps['groups'] = [
  {
    label: 'Workspace',
    items: [
      {
        id: 'overview',
        label: 'Overview',
        icon: <SidebarGlyph src={overview} />,
      },
      {
        id: 'projects',
        label: 'Projects',
        icon: <SidebarGlyph src={projects} />,
        children: [
          { id: 'all-projects', label: 'All projects' },
          { id: 'active-projects', label: 'Active projects' },
          { id: 'archived', label: 'Archived' },
        ],
      },
      {
        id: 'inbox',
        label: 'Inbox',
        icon: <SidebarGlyph src={inbox} />,
        badge: 4,
      },
      { id: 'team', label: 'Team', icon: <SidebarGlyph src={team} /> },
    ],
  },
  {
    label: 'Manage',
    items: [
      {
        id: 'analytics',
        label: 'Analitik',
        icon: <SidebarGlyph src={analytics} />,
      },
      {
        id: 'settings',
        label: 'Pengaturan',
        icon: <SidebarGlyph src={settings} />,
      },
      { id: 'help', label: 'Bantuan', icon: <SidebarGlyph src={help} /> },
    ],
  },
]

const meta = {
  title: 'UI/Sidebar',
  component: Sidebar,
  subcomponents: {
    SidebarProvider,
    SidebarTrigger,
    SidebarInset,
    SidebarHeader,
    SidebarFooter,
    SidebarContent,
    SidebarSeparator,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuAction,
    SidebarMenuBadge,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
    SidebarInput,
  },
  tags: ['autodocs'],
  args: {
    side: 'left',
    variant: 'inset',
    collapsible: 'offcanvas',
  },
  argTypes: {
    side: { control: { type: 'radio' }, options: ['left', 'right'] },
    variant: {
      control: { type: 'radio' },
      options: ['sidebar', 'floating', 'inset'],
    },
    collapsible: {
      control: { type: 'radio' },
      options: ['offcanvas', 'icon', 'none'],
    },
  },
  parameters: {
    layout: 'fullscreen',
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof Sidebar>
function WorkspacePreview(args: React.ComponentProps<typeof Sidebar>) {
  const [selectedId, setSelectedId] = useState('overview')
  const { isMobile, state } = useSidebar()
  const destinations = menu.flatMap((group) =>
    group.items.flatMap((item) => [item, ...(item.children ?? [])])
  )
  const title = destinations.find((item) => item.id === selectedId)?.label
  const needsTrigger =
    args.collapsible !== 'none' &&
    (isMobile || (state === 'collapsed' && args.collapsible === 'offcanvas'))
  const navigation = (
    <WorkspaceSidebar
      {...args}
      groups={menu}
      selectedId={selectedId}
      onSelect={setSelectedId}
      workspace={{
        name: 'RedPumpkin',
        detail: 'Team workspace',
        initials: 'RP',
      }}
      account={{
        name: 'Admin Workspace',
        detail: 'admin@redpumpkin.ai',
        initials: 'AW',
      }}
    />
  )

  return (
    <>
      {navigation}
      <SidebarInset className="gap-6 p-6">
        <div className="text-muted-foreground text-body-14 flex items-center gap-3">
          {needsTrigger && <SidebarTrigger />}
          <span>Home</span>
          <span aria-hidden="true">›</span>
          <span className="text-foreground">{title}</span>
        </div>
        <h1 className="text-heading-24">
          {selectedId === 'overview' ? 'Workspace overview' : title}
        </h1>
        <Separator />
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="flex items-center gap-4"
            aria-hidden="true"
          >
            <Skeleton className="size-8 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-40 max-w-full" />
            </div>
          </div>
        ))}
      </SidebarInset>
    </>
  )
}

export const Default: Story = {
  args: { collapsible: 'icon' },
  render: (args) => (
    <SidebarProvider
      className={args.side === 'right' ? 'flex-row-reverse' : undefined}
    >
      <WorkspacePreview {...args} />
    </SidebarProvider>
  ),
}
