import { cn } from '@/lib/utils'

const sizes = { sm: 'size-4', default: 'size-5', lg: 'size-6' }
const tones = {
  default: 'text-text-primary',
  muted: 'text-gray-400 dark:text-neutral-500',
  inverse: 'text-primary-foreground',
}

function Spinner({
  size = 'default',
  tone = 'default',
  className,
  children,
  ...props
}: React.ComponentProps<'svg'> & {
  size?: keyof typeof sizes
  tone?: keyof typeof tones
}) {
  // Figma uses a 75% inner diameter at 16/20 px and 78% at 24 px.
  const strokeWidth = size === 'lg' ? 2.64 : 3
  const radius = (24 - strokeWidth) / 2
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label="Memuat"
      viewBox="0 0 24 24"
      fill="none"
      className={cn(
        'shrink-0 animate-[spin_0.8s_linear_infinite] motion-reduce:animate-pulse',
        sizes[size],
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
      <g stroke="currentColor" strokeWidth={strokeWidth}>
        <circle cx="12" cy="12" r={radius} opacity="0.2" />
        <circle
          cx="12"
          cy="12"
          r={radius}
          pathLength="100"
          strokeDasharray="25 75"
          transform="rotate(-90 12 12)"
        />
      </g>
    </svg>
  )
}

export { Spinner }
