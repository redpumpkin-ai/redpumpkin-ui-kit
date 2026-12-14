'use client'

import {
  RiHome4Line,
  RiApps2Line,
  RiBarChartBoxLine,
  RiFileAiLine,
  RiFileListLine,
  RiWindowLine,
  RiBrainLine,
  RiDatabase2Line,
  RiAppsAiLine,
  RiSettings3Line,
} from '@remixicon/react'
import * as React from 'react'
import searchIcon from 'remixicon/icons/System/search-line.svg'
import chevronIcon from 'remixicon/icons/Arrows/arrow-down-s-line.svg'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'
import { SidebarGlyph } from './sidebar-glyph'
import { Tag } from './badge'
import { Button } from './button'
import { Progress } from './progress'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuAccountItems,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from './dropdown-menu'
import { RiArrowDownSLine, RiInbox2Line } from '@remixicon/react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from './sidebar'

type Identity = {
  name: string
  detail?: string
  initials: string
  image?: string
  mark?: React.ReactNode
}
type Destination = { id: string; label: string; href?: string }
type MenuItem = Destination & {
  icon: React.ReactNode
  badge?: React.ReactNode
  children?: Destination[]
  showChevron?: boolean
}
type MenuGroup = { label?: string; items: MenuItem[] }
export const workspaceNavigation: MenuGroup[] = [
  { items: [{ id: 'home', label: 'Home', icon: <RiHome4Line aria-hidden /> }] },
  {
    label: 'Platform',
    items: [
      { id: 'studio', label: 'Studio', icon: <RiApps2Line aria-hidden /> },
      {
        id: 'analytics',
        label: 'Dashboard analytics',
        icon: <RiBarChartBoxLine aria-hidden />,
      },
      {
        id: 'intelligence',
        label: 'Document intelligence',
        icon: <RiFileAiLine aria-hidden />,
      },
      {
        id: 'extraction',
        label: 'Document extraction',
        icon: <RiFileListLine aria-hidden />,
      },
    ],
  },
  {
    label: 'Manage',
    items: [
      {
        id: 'usages',
        label: 'Usages',
        icon: <RiBarChartBoxLine aria-hidden />,
      },
      { id: 'widget', label: 'Widget', icon: <RiWindowLine aria-hidden /> },
      {
        id: 'context',
        label: 'Context Manager',
        icon: <RiBrainLine aria-hidden />,
      },
      {
        id: 'data',
        label: 'Data Sources',
        icon: <RiDatabase2Line aria-hidden />,
      },
      {
        id: 'tools',
        label: 'Tools & integrations',
        icon: <RiAppsAiLine aria-hidden />,
      },
      {
        id: 'settings',
        label: 'Setting',
        icon: <RiSettings3Line aria-hidden />,
      },
    ],
  },
]

type TokenMetric = { label: string; percent: number }
type SidebarUsage = {
  prompt: TokenMetric
  completion: TokenMetric
  usage: TokenMetric
}

function UsagePanel({ usage }: { usage: SidebarUsage }) {
  const rows = [
    {
      metric: usage.prompt,
      title: 'Prompt tokens',
      tone: '[--progress:var(--palette-purple-solid)] bg-palette-purple-subtle',
      dot: 'bg-palette-purple-solid',
    },
    {
      metric: usage.completion,
      title: 'Completion tokens',
      tone: '[--progress:var(--palette-blue-solid)] bg-palette-blue-subtle',
      dot: 'bg-palette-blue-solid',
    },
    {
      metric: usage.usage,
      title: 'Usage tokens',
      tone: '[--progress:var(--palette-green-solid)] bg-palette-green-subtle',
      dot: 'bg-palette-green-solid',
    },
  ]
  return (
    <section
      data-slot="sidebar-token-usage"
      aria-label="Token usage"
      className="bg-background text-text-secondary border-border flex w-full flex-col gap-3 rounded-[8px] border p-3"
    >
      <h2 className="text-body-14">Token usage</h2>
      <div className="grid gap-2">
        {rows.map(({ metric, title, tone }) => (
          <Progress
            key={title}
            value={metric.percent}
            aria-label={title}
            className={tone}
          />
        ))}
      </div>
      <ul className="text-body-12 leading-[19px]">
        {rows.map(({ metric, title, dot }) => (
          <li key={title} className="flex items-center gap-1">
            <span
              aria-hidden
              className={`size-2 shrink-0 rounded-full ${dot}`}
            />
            <span className="text-text-primary font-medium">
              {metric.label}
            </span>
            {title}
          </li>
        ))}
      </ul>
    </section>
  )
}

type Workspace = Identity & { id: string }
type WorkspaceSelection =
  | {
      workspace: Workspace
      workspaces: readonly Workspace[]
      onWorkspaceChange: (workspace: Workspace) => void
      accountMenu?: Pick<
        React.ComponentProps<typeof DropdownMenuAccountItems>,
        'onAction' | 'inviteUsers'
      >
      workspaceMenu?: never
    }
  | {
      workspace: Identity
      workspaceMenu?: React.ReactNode
      accountMenu?: never
      workspaces?: never
      onWorkspaceChange?: never
    }

export type WorkspaceSidebarProps = Omit<
  React.ComponentProps<typeof Sidebar>,
  'children' | 'onSelect'
> &
  WorkspaceSelection & {
    onInbox?: () => void
    tokenUsage?: SidebarUsage
    account?: Identity
    groups?: MenuGroup[]
    selectedId?: string
    onSelect: (id: string) => void
    searchable?: boolean
  }

function SidebarIdentity({
  identity,
  workspace,
}: {
  identity: Identity
  workspace?: boolean
}) {
  return (
    <>
      <Avatar
        className={workspace ? 'rounded-lg' : undefined}
        title={identity.name}
      >
        {identity.image && <AvatarImage src={identity.image} alt="" />}
        <AvatarFallback
          className={
            workspace ? 'text-heading-14 rounded-lg' : 'text-heading-14'
          }
        >
          {identity.initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 group-data-[collapsible=icon]:sr-only">
        <span className="text-label-13 truncate">{identity.name}</span>
        {identity.detail && (
          <span className="text-body-12 text-muted-foreground truncate">
            {identity.detail}
          </span>
        )}
      </div>
    </>
  )
}

type MenuRowProps = {
  item: MenuItem
  selectedId: string
  onSelect: (id: string) => void
  query: string
  collapsed: boolean
}

function MenuRow({
  item,
  selectedId,
  onSelect,
  query,
  collapsed,
}: MenuRowProps) {
  const { setOpen } = useSidebar()
  const submenuId = React.useId()
  const selectedChild = item.children?.some((child) => child.id === selectedId)
  const [disclosure, setDisclosure] = React.useState<{
    selectedId: string
    query: string
    open: boolean
  }>()
  const expanded =
    disclosure?.selectedId === selectedId && disclosure.query === query
      ? disclosure.open
      : !!selectedChild || !!query
  const active = item.id === selectedId || selectedChild
  const hasChildren = !!item.children?.length
  const showChildren = hasChildren && !collapsed && expanded
  const contents = (
    <>
      {item.icon}
      <span className="min-w-0 flex-1 truncate group-data-[collapsible=icon]:sr-only">
        {item.label}
      </span>
      {item.badge != null && (
        <Tag
          color="neutral"
          variant="rounded"
          padding="sm"
          className="bg-muted dark:text-gray-150 border-border h-5 min-w-5 justify-center text-neutral-700 group-data-[collapsible=icon]:hidden"
        >
          {item.badge}
        </Tag>
      )}
      {hasChildren && item.showChevron !== false && (
        <SidebarGlyph
          src={chevronIcon}
          className={`text-muted-foreground group-data-[collapsible=icon]:hidden ${showChildren ? '' : '-rotate-90'}`}
        />
      )}
    </>
  )

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        type={item.href && !hasChildren ? undefined : 'button'}
        tooltip={item.label}
        isActive={active}
        asChild={!!item.href && !hasChildren}
        aria-label={item.label}
        aria-expanded={hasChildren ? showChildren : undefined}
        aria-controls={showChildren ? submenuId : undefined}
        aria-current={item.id === selectedId ? 'page' : undefined}
        onClick={() => {
          if (hasChildren) {
            if (collapsed) setOpen(true)
            setDisclosure({ selectedId, query, open: collapsed || !expanded })
          } else {
            onSelect(item.id)
          }
        }}
      >
        {item.href && !hasChildren ? (
          <a href={item.href}>{contents}</a>
        ) : (
          contents
        )}
      </SidebarMenuButton>
      {showChildren && (
        <SidebarMenuSub id={submenuId}>
          {item.children?.map((child) => (
            <SidebarMenuSubItem key={child.id}>
              <SidebarMenuSubButton
                asChild
                isActive={child.id === selectedId}
                aria-current={child.id === selectedId ? 'page' : undefined}
                onClick={() => onSelect(child.id)}
              >
                {child.href ? (
                  <a href={child.href}>{child.label}</a>
                ) : (
                  <button type="button">{child.label}</button>
                )}
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      )}
    </SidebarMenuItem>
  )
}

export function WorkspaceSidebar({
  workspace,
  workspaceMenu,
  accountMenu,
  workspaces,
  onWorkspaceChange,
  onInbox,
  tokenUsage,
  account,
  groups = workspaceNavigation,
  selectedId = 'inbox',
  onSelect,
  searchable = false,
  collapsible = 'icon',
  ...props
}: WorkspaceSidebarProps) {
  const { state, isMobile, setOpenMobile } = useSidebar()
  const collapsed = !isMobile && state === 'collapsed' && collapsible === 'icon'
  const [search, setSearch] = React.useState('')
  const query = searchable && !collapsed ? search.trim().toLowerCase() : ''
  const visibleGroups = groups
    .map((group) => ({
      ...group,
      items: group.items.flatMap((item) => {
        if (!query || item.label.toLowerCase().includes(query)) return [item]
        const children = item.children?.filter((child) =>
          child.label.toLowerCase().includes(query)
        )
        return children?.length ? [{ ...item, children }] : []
      }),
    }))
    .filter((group) => group.items.length)

  function navigate(id: string) {
    onSelect(id)
    if (isMobile) setOpenMobile(false)
  }

  const options = workspaces ? (
    <DropdownMenuRadioGroup
      value={workspace.id}
      onValueChange={(id) => {
        const next = workspaces.find((item) => item.id === id)
        if (next && id !== workspace.id) onWorkspaceChange(next)
      }}
    >
      {workspaces.map((item) => (
        <DropdownMenuRadioItem key={item.id} value={item.id}>
          <span className="min-w-0 flex-1 truncate">{item.name}</span>
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  ) : (
    workspaceMenu
  )
  return (
    <Sidebar collapsible={collapsible} {...props}>
      <SidebarHeader>
        <div className="flex min-h-8 items-center justify-between gap-2 group-data-[collapsible=icon]:flex-col">
          {workspaces?.length || workspaceMenu ? (
            <DropdownMenu size="sm">
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={`Workspace: ${workspace.name}`}
                  className="focus-visible:outline-field-focus data-[expanded=true]:border-border data-[expanded=true]:bg-background flex min-w-0 items-center gap-2 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 data-[expanded=true]:border data-[expanded=true]:p-0.5 data-[expanded=true]:pe-2"
                  data-expanded={!collapsed}
                >
                  <Avatar size={collapsed ? 'default' : 'xs'} shape="rounded">
                    {workspace.image && (
                      <AvatarImage src={workspace.image} alt="" />
                    )}
                    <AvatarFallback className="bg-sidebar text-sidebar-foreground">
                      {workspace.mark ?? workspace.initials}
                    </AvatarFallback>
                  </Avatar>
                  {!collapsed && (
                    <>
                      <span className="text-text-secondary text-body-12 min-w-[71px] truncate">
                        {workspace.name}
                      </span>
                      <RiArrowDownSLine
                        aria-hidden
                        className="size-4 shrink-0"
                      />
                    </>
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {accountMenu ? (
                  <DropdownMenuAccountItems
                    {...accountMenu}
                    workspace={options}
                  />
                ) : (
                  options
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <SidebarIdentity identity={workspace} workspace />
          )}
          {onInbox ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Inbox"
              aria-current={selectedId === 'inbox' ? 'page' : undefined}
              className="aria-[current=page]:bg-accent"
              onClick={() => {
                onInbox()
                if (isMobile) setOpenMobile(false)
              }}
            >
              <RiInbox2Line aria-hidden />
            </Button>
          ) : (
            collapsible !== 'none' && <SidebarTrigger />
          )}
        </div>
        {searchable && !collapsed && (
          <div className="relative">
            <SidebarGlyph
              src={searchIcon}
              className="text-muted-foreground pointer-events-none absolute top-2 left-3"
            />
            <SidebarInput
              type="search"
              aria-label="Cari menu"
              placeholder="Cari menu..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              size="sm"
              className="bg-field-background placeholder:text-text-secondary rounded-xl pl-9"
            />
          </div>
        )}
      </SidebarHeader>
      <SidebarContent
        className="gap-4 p-2"
        role="navigation"
        aria-label={workspace.name}
      >
        {visibleGroups.map((group) => (
          <SidebarGroup
            key={group.label || group.items[0]?.id}
            className="gap-1 p-0"
          >
            {group.label && !collapsed && (
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            )}
            <SidebarMenu>
              {group.items.map((item) => (
                <MenuRow
                  key={item.id}
                  item={item}
                  selectedId={selectedId}
                  onSelect={navigate}
                  query={query}
                  collapsed={collapsed}
                />
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
        {query && !visibleGroups.length && (
          <p role="status" className="text-body-12 text-muted-foreground p-2">
            Menu tidak ditemukan.
          </p>
        )}
      </SidebarContent>
      {tokenUsage && !collapsed ? (
        <SidebarFooter className="group-data-[variant=inset]:pb-4">
          <UsagePanel usage={tokenUsage} />
        </SidebarFooter>
      ) : (
        account && (
          <SidebarFooter>
            <SidebarSeparator className="mx-0 w-full" />
            <div className="flex items-center gap-2">
              <SidebarIdentity identity={account} />
            </div>
          </SidebarFooter>
        )
      )}
    </Sidebar>
  )
}
