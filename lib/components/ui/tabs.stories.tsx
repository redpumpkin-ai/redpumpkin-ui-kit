import type { Meta, StoryObj } from '@storybook/react'
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  type TabsProps,
} from './tabs'
import summary from 'remixicon/icons/System/dashboard-line.svg'
import activity from 'remixicon/icons/Business/bar-chart-line.svg'
import settings from 'remixicon/icons/System/settings-3-line.svg'

const meta = {
  title: 'UI/Tabs',
  component: Tabs,
  subcomponents: { TabsList, TabsTrigger, TabsContent },
  tags: ['autodocs'],
  args: { size: 'default', variant: 'segmented', orientation: 'horizontal' },
  argTypes: {
    size: { control: 'radio', options: ['sm', 'default', 'lg'] },
    variant: { control: 'radio', options: ['segmented', 'pill'] },
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
  },
} satisfies Meta<typeof Tabs>
export default meta
type Story = StoryObj<typeof meta>
const sections = [
  {
    title: 'Ringkasan',
    icon: summary,
    text: 'Lihat ringkasan performa dan status project.',
  },
  {
    title: 'Aktivitas',
    icon: activity,
    text: 'Lihat aktivitas terbaru di project ini.',
  },
  {
    title: 'Pengaturan',
    icon: settings,
    text: 'Kelola preferensi dan pengaturan project.',
  },
]
function ProjectTabs({
  icons = false,
  disableActivity = false,
  ...props
}: TabsProps & { icons?: boolean; disableActivity?: boolean }) {
  return (
    <Tabs defaultValue="Ringkasan" className="max-w-[640px]" {...props}>
      <TabsList aria-label="Project">
        {sections.map(({ title, icon }) => (
          <TabsTrigger
            value={title}
            key={title}
            disabled={disableActivity && title === 'Aktivitas'}
          >
            {icons && (
              <span
                aria-hidden="true"
                className="size-[var(--tabs-icon)] shrink-0 bg-current"
                style={{ mask: `url("${icon}") center / contain no-repeat` }}
              />
            )}
            {title}
          </TabsTrigger>
        ))}
      </TabsList>
      {sections.map(({ title, text }) => (
        <TabsContent key={title} value={title}>
          <h3>{title}</h3>
          <p className="text-muted-foreground mt-2 text-body-14">
            {text}
          </p>
        </TabsContent>
      ))}
    </Tabs>
  )
}
export const Default: Story = { render: (args) => <ProjectTabs {...args} /> }
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => <ProjectTabs {...args} />,
}
export const WithIcons: Story = {
  render: (args) => <ProjectTabs {...args} icons />,
}
export const Disabled: Story = {
  render: (args) => <ProjectTabs {...args} disableActivity />,
}
export const Pill: Story = {
  args: { variant: 'pill', size: 'lg' },
  render: (args) => (
    <Tabs {...args} defaultValue="All">
      <TabsList aria-label="Documents">
        {['All', 'My Documents', 'Favorites'].map((label) => (
          <TabsTrigger key={label} value={label}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  ),
}
