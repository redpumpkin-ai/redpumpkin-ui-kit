import type { Meta, StoryObj } from '@storybook/react'
import { CodeEditor } from './code-editor'
const meta: Meta<typeof CodeEditor> = {
  title: 'UI/CodeEditor',
  component: CodeEditor,
  tags: ['autodocs'],
  args: {
    className: 'max-w-[360px]',
    defaultValue: `import re
from datetime import datetime

# _items holds every input item.
# Return a list of items or dicts.
REQUIRED = ["invoice_id", "amount", "currency"]

def validate(item):
    for field in REQUIRED:
        if field not in item:
            return False
    return True`,
  },
}
export default meta
type Story = StoryObj<typeof CodeEditor>
export const Default: Story = {}
export const Toolbar: Story = {
  args: { filename: 'validate.py', actions: 'group' },
}
export const ReadOnly: Story = {
  args: {
    language: 'json',
    defaultValue: '{"status": "ok", "count": 12}',
    actions: 'none',
    showLineNumbers: false,
  },
}
