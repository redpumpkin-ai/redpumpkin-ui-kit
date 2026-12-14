import { useState } from 'react'
import { DropdownMenuItem } from './dropdown-menu'
import type { Sidebar } from './sidebar'
import type { WorkspaceSidebarProps } from './workspace-sidebar'
import { WorkspaceLayout } from './workspace-layout'
import { workspaceNavigation } from './workspace-sidebar'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
} from './breadcrumb'
import workspaceMark from '../../assets/sidebar/workspace-mark.svg'
const workspaces = [
  {
    id: 'rp',
    name: 'Redpumpkin',
    initials: 'RP',
    mark: <img src={workspaceMark} alt="" className="size-3" />,
  },
  { id: 'personal', name: 'Personal', initials: 'AW' },
]
const usage = {
  prompt: { label: '205.78K', percent: 25 },
  completion: { label: '7.72K', percent: 50 },
  usage: { label: '213.51K', percent: 50 },
}
export function WorkspacePreview({
  defaultOpen,
  ...args
}: React.ComponentProps<typeof Sidebar> & { defaultOpen?: boolean }) {
  const [selectedId, select] = useState('inbox')
  const [action, setAction] = useState('')
  const setSelectedId = (id: string) => {
    setAction('')
    select(id)
  }
  const [workspace, setWorkspace] = useState<
    WorkspaceSidebarProps['workspace'] & {
      id: string
    }
  >(workspaces[0])
  const destinations = workspaceNavigation.flatMap((group) =>
    group.items.flatMap((item) => [item, ...(item.children ?? [])])
  )
  const title =
    action ||
    (selectedId === 'inbox'
      ? 'Inbox'
      : destinations.find((item) => item.id === selectedId)?.label)
  const inbox = !action && selectedId === 'inbox'
  return (
    <WorkspaceLayout
      defaultOpen={defaultOpen}
      sidebar={{
        ...args,
        selectedId: action ? '' : selectedId,
        onSelect: setSelectedId,
        workspace,
        tokenUsage: usage,
        workspaces,
        accountMenu: {
          onAction: setAction,
          inviteUsers: ['Email', 'Invite link'].map((label) => (
            <DropdownMenuItem key={label} onSelect={() => setAction(label)}>
              {label}
            </DropdownMenuItem>
          )),
        },
        onWorkspaceChange: (next) => {
          setWorkspace(next)
          setSelectedId('home')
        },
        account: {
          name: 'Admin Workspace',
          detail: 'admin@redpumpkin.ai',
          initials: 'AW',
        },
      }}
      onInboxSettings={() => setAction('Inbox settings')}
      breadcrumb={
        inbox ? undefined : (
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        )
      }
      actions={inbox ? undefined : null}
    >
      {inbox ? undefined : <h1 className="text-heading-24">{title}</h1>}
    </WorkspaceLayout>
  )
}
