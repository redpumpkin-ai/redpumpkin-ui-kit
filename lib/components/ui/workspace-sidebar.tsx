'use client'

import * as React from 'react'
import searchIcon from 'remixicon/icons/System/search-line.svg'
import chevronIcon from 'remixicon/icons/Arrows/arrow-down-s-line.svg'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'
import { SidebarGlyph } from './sidebar-glyph'
import { Tag } from './badge'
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
}
type Destination = { id: string; label: string; href?: string }
type MenuItem = Destination & {
  icon: React.ReactNode
  badge?: React.ReactNode
  children?: Destination[]
}
type MenuGroup = { label: string; items: MenuItem[] }

export type WorkspaceSidebarProps = Omit<
  React.ComponentProps<typeof Sidebar>,
  'children' | 'onSelect'
> & {
  workspace: Identity
  account?: Identity
  groups: MenuGroup[]
  selectedId: string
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
        <span
          className={
            workspace
              ? 'text-label-13 truncate '
              : 'text-label-13 truncate'
          }
        >
          {identity.name}
        </span>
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
      {hasChildren && (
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
  account,
  groups,
  selectedId,
  onSelect,
  searchable = true,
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

  return (
    <Sidebar collapsible={collapsible} {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col">
          <SidebarIdentity identity={workspace} workspace />
          {collapsible !== 'none' && <SidebarTrigger />}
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
              className="bg-card dark:bg-card rounded-xl pl-9 text-body-12"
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
          <SidebarGroup key={group.label} className="gap-1 p-0">
            <SidebarGroupLabel className="group-data-[collapsible=icon]:sr-only">
              {group.label}
            </SidebarGroupLabel>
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
      {account && (
        <SidebarFooter>
          <SidebarSeparator className="mx-0 w-full" />
          <div className="flex items-center gap-2">
            <SidebarIdentity identity={account} />
          </div>
        </SidebarFooter>
      )}
    </Sidebar>
  )
}
