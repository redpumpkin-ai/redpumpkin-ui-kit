import { Fragment, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { RiHomeLine } from '@remixicon/react'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
  BreadcrumbEllipsis,
} from './breadcrumb'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from './dropdown-menu'

const meta: Meta<typeof Breadcrumb> = {
  title: 'UI/Breadcrumb',
  component: Breadcrumb,
  subcomponents: {
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbSeparator,
    BreadcrumbPage,
    BreadcrumbEllipsis,
  },
  tags: ['autodocs'],
  args: { size: 'default' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
  },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
}
export default meta
type Story = StoryObj<typeof Breadcrumb>

function Trail({
  levels,
  collapsed,
  homeIcon,
  disabled,
  ...props
}: ComponentProps<typeof Breadcrumb> & {
  levels: string[]
  collapsed?: boolean
  homeIcon?: boolean
  disabled?: boolean
}) {
  return (
    <Breadcrumb {...props}>
      <BreadcrumbList>
        {levels.map((label, index) => (
          <Fragment key={label}>
            {index > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {index === levels.length - 1 ? (
                <BreadcrumbPage>{label}</BreadcrumbPage>
              ) : collapsed && index === 1 ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      aria-label="Tampilkan level tersembunyi"
                    >
                      <BreadcrumbEllipsis />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                      <a href="#workspace">{label}</a>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <BreadcrumbLink
                  disabled={disabled && index === 1}
                  href={'#' + label.toLowerCase()}
                >
                  {homeIcon && index === 0 && <RiHomeLine aria-hidden="true" />}
                  {label}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

const levels = ['Home', 'Workspace', 'Projects', 'Detail project']
export const Default: Story = {
  render: (args) => (
    <Trail {...args} levels={['Home', 'Projects', 'Detail project']} />
  ),
}
export const TwoLevels: Story = {
  render: (args) => <Trail {...args} levels={['Home', 'Projects']} />,
}
export const FourLevels: Story = {
  render: (args) => <Trail {...args} levels={levels} homeIcon />,
}
export const Collapsed: Story = {
  render: (args) => <Trail {...args} levels={levels} collapsed />,
}
export const DisabledLink: Story = {
  render: (args) => <Trail {...args} levels={levels} disabled />,
}
export const Wrapping: Story = {
  render: (args) => (
    <div className="w-80 max-w-full">
      <Trail
        {...args}
        levels={[
          ...levels.slice(0, 3),
          'Rangkuman implementasi design system RedPumpkin untuk workspace',
        ]}
      />
    </div>
  ),
}
