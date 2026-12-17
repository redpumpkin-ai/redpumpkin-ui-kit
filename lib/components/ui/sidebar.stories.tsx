import { expect, userEvent, within } from 'storybook/test'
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

import { WorkspacePreview } from './workspace-preview'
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
export const Default: Story = {
  args: { collapsible: 'icon' },
  render: (args) => <WorkspacePreview {...args} />,
}

export const Collapsed: Story = {
  args: { collapsible: 'icon' },
  render: (args) => <WorkspacePreview {...args} defaultOpen={false} />,
}

export const WorkspaceMenu: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const page = within(canvasElement.ownerDocument.body)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Workspace: Redpumpkin' })
    )
    const panel = await page.findByRole('menu')
    const menu = within(panel)
    const foreground = getComputedStyle(menu.getByText('Profile')).color
    const icons = panel.querySelectorAll(
      '[role="menuitem"] > svg, [data-slot="dropdown-menu-sub-trigger"] > span[aria-hidden]'
    )
    await expect(icons).toHaveLength(8)
    for (const icon of icons) {
      await expect(getComputedStyle(icon).color).toBe(foreground)
    }
    await expect(menu.getByText('My Account')).toBeVisible()
    await expect(menu.getAllByRole('menuitem')).toHaveLength(6)
    await expect(menu.queryByText('Keyboard shortcuts')).toBeNull()
    await expect(menu.getByText('Workspace')).toHaveAttribute(
      'aria-haspopup',
      'menu'
    )
    await expect(menu.getByText('Invite users')).toHaveAttribute(
      'aria-haspopup',
      'menu'
    )
    await expect(menu.getByText('Log out')).toBeVisible()
  },
}
