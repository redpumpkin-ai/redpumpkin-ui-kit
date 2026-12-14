'use client'

import { RiLayoutLeft2Line } from '@remixicon/react'
import type { ReactNode } from 'react'
import { SidebarProvider, SidebarInset, SidebarTrigger } from './sidebar'
import {
  WorkspaceSidebar,
  type WorkspaceSidebarProps,
} from './workspace-sidebar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './breadcrumb'
import { Button } from './button'
import { SkeletonRow } from './skeleton'

export type WorkspaceLayoutProps = {
  sidebar: WorkspaceSidebarProps
  defaultOpen?: boolean
  onInboxSettings: () => void
  breadcrumb?: ReactNode
  actions?: ReactNode
  children?: ReactNode
}

export function WorkspaceLayout({
  sidebar,
  defaultOpen,
  onInboxSettings,
  breadcrumb,
  actions,
  children,
}: WorkspaceLayoutProps) {
  const openInbox = sidebar.onInbox ?? (() => sidebar.onSelect('inbox'))
  const loading = children === undefined
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      className={sidebar.side === 'right' ? 'flex-row-reverse' : undefined}
    >
      <WorkspaceSidebar {...sidebar} onInbox={openInbox} />
      <SidebarInset className="min-w-0 overflow-hidden">
        <header className="border-border flex shrink-0 flex-wrap items-center gap-2 border-b px-4 py-2 sm:gap-4">
          {sidebar.collapsible !== 'none' && (
            <SidebarTrigger>
              <RiLayoutLeft2Line aria-hidden />
            </SidebarTrigger>
          )}
          {breadcrumb === undefined ? (
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <button type="button" onClick={openInbox}>
                      Inbox
                    </button>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>All</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          ) : (
            breadcrumb
          )}
          <div className="ml-auto flex items-center gap-2">
            {actions === undefined ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onInboxSettings}
              >
                Inbox settings
              </Button>
            ) : (
              actions
            )}
          </div>
        </header>
        <div
          className="flex min-w-0 flex-1 flex-col gap-4 px-4 py-6 sm:px-8"
          aria-busy={loading}
        >
          {loading ? (
            <>
              <span role="status" className="sr-only">
                Loading inbox
              </span>
              {Array.from({ length: 6 }, (_, index) => (
                <SkeletonRow
                  key={index}
                  size={index === 0 ? 'lg' : 'default'}
                  showAvatar={false}
                />
              ))}
            </>
          ) : (
            children
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
