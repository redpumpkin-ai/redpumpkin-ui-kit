import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './badge'

const variants = [
  'default',
  'secondary',
  'destructive',
  'outline',
  'ghost',
  'link',
] as const
const labels = {
  green: 'Aktif',
  blue: 'Informasi',
  purple: 'Premium',
  red: 'Perlu revisi',
  orange: 'Menunggu',
  teal: 'Terhubung',
  neutral: 'Draft',
  pink: 'Baru',
} as const
const colorNames = Object.keys(labels) as Array<keyof typeof labels>
const shapes = ['pill', 'rounded'] as const
const sizes = ['sm', 'default', 'lg'] as const
const columns = shapes.flatMap((shape) =>
  sizes.map((size) => ({ shape, size }))
)

const meta = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Badge',
    variant: 'default',
    shape: 'pill',
    size: 'default',
  },
  argTypes: {
    variant: { control: 'select', options: variants },
    shape: { control: 'radio', options: shapes },
    size: { control: 'radio', options: sizes },
    color: { control: 'select', options: [undefined, ...colorNames] },
    showDot: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    icon: { control: false },
  },
} satisfies Meta<typeof Badge>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
function Matrix({ custom = false }: { custom?: boolean }) {
  const rows = custom
    ? colorNames.map((color) => ({
        name: color,
        props: { color, showDot: true },
        label: labels[color],
      }))
    : variants.map((variant) => ({
        name: variant,
        props: { variant },
        label: variant === 'destructive' ? 'Peringatan' : 'Badge',
      }))
  return (
    <div className="overflow-x-auto">
      <table
        aria-label={custom ? 'Custom RedPumpkin colors' : 'Standard variants'}
        className="text-body-12 border-separate border-spacing-x-4 border-spacing-y-3 text-left"
      >
        <thead>
          <tr>
            <th scope="col">Variant / Color</th>
            {columns.map(({ shape, size }) => (
              <th
                scope="col"
                className="font-normal whitespace-nowrap"
                key={shape + size}
              >
                {shape} / {size}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, props, label }) => (
            <tr key={name}>
              <th scope="row" className="font-normal">
                {name}
              </th>
              {columns.map(({ shape, size }) => (
                <td key={shape + size}>
                  <Badge
                    {...props}
                    shape={shape}
                    size={size}
                    showIcon={!custom && size === 'default'}
                  >
                    {label}
                  </Badge>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export const StandardVariants: Story = { render: () => <Matrix /> }
export const Colors: Story = { render: () => <Matrix custom /> }
export const Content: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <Badge color="green" showDot>
        Aktif
      </Badge>
      <Badge color="blue" showIcon>
        Tambah label
      </Badge>
      <Badge variant="outline" shape="rounded">
        Tanpa icon
      </Badge>
      <Badge variant="secondary" size="sm">
        12
      </Badge>
    </div>
  ),
}

export const Indexed: Story = {
  args: { index: 1, variant: 'outline', children: 'CRM internal' },
}
