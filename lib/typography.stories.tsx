import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = { title: 'Foundations/Typography' } satisfies Meta
export default meta

const roles = [
  'Heading/72',
  'Heading/64',
  'Heading/56',
  'Heading/48',
  'Heading/40',
  'Heading/32',
  'Heading/24',
  'Heading/20',
  'Heading/18',
  'Heading/16',
  'Heading/14',
  'Body/24',
  'Body/20',
  'Body/18',
  'Body/16',
  'Body/14',
  'Body/12',
  'Label/20',
  'Label/18',
  'Label/16',
  'Label/14',
  'Label/13',
  'Label/12',
  'Button/16',
  'Button/14',
  'Button/12',
  'Label/13 Medium',
  'Code/12',
] as const

export const AllStyles: StoryObj<typeof meta> = {
  render: () => (
    <dl className="grid gap-4">
      {roles.map((role) => (
        <div key={role} className="grid gap-2 border-b pb-4">
          <dt className="text-label-12 text-muted-foreground">RP/{role}</dt>
          <dd className={'text-' + role.toLowerCase().replace(/[ /]/g, '-')}>
            {role.startsWith('Code') ? 'const status = "aktif"' : 'Ringkasan project'}
          </dd>
        </div>
      ))}
    </dl>
  ),
}
