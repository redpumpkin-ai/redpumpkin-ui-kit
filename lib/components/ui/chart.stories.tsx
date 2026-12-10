import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select'
import type { Meta, StoryObj } from '@storybook/react'
import {
  ChartContainer,
  ChartCard,
  BarListItem,
  ChartLegendItem,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from './chart'
import { LineChart, CartesianGrid, XAxis, YAxis, Line } from 'recharts'

const meta: Meta<typeof ChartContainer> = {
  title: 'UI/Chart',
  component: ChartContainer,
  subcomponents: {
    ChartCard,
    BarListItem,
    ChartLegendItem,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
  },
  tags: ['autodocs'],
  args: {
    config: {
      desktop: { label: 'Desktop', color: 'var(--chart-1)' },
      mobile: { label: 'Mobile', color: 'var(--chart-2)' },
    } satisfies ChartConfig,
    className: '',
  },
  parameters: {
    controls: { exclude: ['className', 'style', 'ref', 'asChild'] },
  },
}

export default meta

type Story = StoryObj<typeof ChartContainer>

export const Basic: Story = {
  render: (args) => (
    <ChartContainer {...args}>
      <LineChart
        data={[
          { month: 'Jan', desktop: 186, mobile: 80 },
          { month: 'Feb', desktop: 305, mobile: 200 },
          { month: 'Mar', desktop: 237, mobile: 120 },
          { month: 'Apr', desktop: 73, mobile: 90 },
          { month: 'May', desktop: 209, mobile: 130 },
          { month: 'Jun', desktop: 214, mobile: 150 },
        ]}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          type="monotone"
          dataKey="desktop"
          stroke="var(--color-desktop)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="mobile"
          stroke="var(--color-mobile)"
          strokeWidth={2}
          dot={false}
        />
        <ChartLegend content={<ChartLegendContent />} />
      </LineChart>
    </ChartContainer>
  ),
}

export const Dashboard: Story = {
  render: () => (
    <ChartCard
      className="w-[440px] max-w-full"
      title="How many New Yorkers smoke?"
      description="Share of NYC adults by smoking status"
      period={
        <Select defaultValue="2020" size="sm">
          <SelectTrigger aria-label="Periode">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2020">2020</SelectItem>
          </SelectContent>
        </Select>
      }
      footer={
        <>
          <ChartLegendItem series={2} label="Share of adults" />
          <ChartLegendItem series={4} label="Health risk" />
        </>
      }
    >
      <BarListItem label="Never smoked" value={68} />
      <BarListItem label="Former smoker" value={21} />
      <BarListItem label="Current smoker" value={11} tone="highlight" />
    </ChartCard>
  ),
}

export const Series: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {([1, 2, 3, 4, 5, 6, 7, 8] as const).map((series) => (
        <ChartLegendItem
          key={series}
          series={series}
          label={`chart-${series}`}
        />
      ))}
    </div>
  ),
}
