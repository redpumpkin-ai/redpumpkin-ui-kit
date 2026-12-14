import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { WorkspaceLayout } from './workspace-layout'
import { WorkspacePreview } from './workspace-preview'

const meta = {
  title: 'UI/WorkspaceLayout',
  component: WorkspaceLayout,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', controls: { disable: true } },
} satisfies Meta<typeof WorkspaceLayout>

export default meta

export const Default: StoryObj = {
  render: () => <WorkspacePreview />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status')).toHaveTextContent('Loading inbox')
    await expect(
      canvasElement.querySelectorAll('[data-slot="skeleton-row"]')
    ).toHaveLength(6)
    await expect(canvas.queryByRole('searchbox')).toBeNull()
    await expect(
      canvas.getByRole('button', { name: 'Inbox settings' })
    ).toBeVisible()
  },
}

export const Settings: StoryObj = {
  render: () => <WorkspacePreview />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Inbox settings' })
    )
    await expect(
      canvas.getByRole('heading', { name: 'Inbox settings' })
    ).toBeVisible()
    await expect(canvas.queryByRole('status')).toBeNull()
  },
}
