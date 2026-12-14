import { cn } from '@/lib/utils'
import {
  RiCloseLine,
  RiCheckboxCircleFill,
  RiInformationFill,
  RiLoader4Line,
  RiCloseCircleFill,
  RiAlertFill,
} from '@remixicon/react'
import { useTheme } from 'next-themes'
import { Toaster as Sonner, type ToasterProps, toast } from 'sonner'

const Toaster = ({
  className,
  layout = 'detailed',
  ...props
}: ToasterProps & { layout?: 'detailed' | 'compact' }) => {
  const { theme = 'system' } = useTheme()

  return (
    <Sonner
      gap={12}
      offset={24}
      theme={theme as ToasterProps['theme']}
      className={cn(
        'rp-toaster toaster group',
        layout === 'compact' && 'rp-toaster-compact',
        className
      )}
      icons={{
        close: <RiCloseLine className="size-4" />,
        success: <RiCheckboxCircleFill className="size-4" />,
        info: <RiInformationFill className="size-4" />,
        warning: <RiAlertFill className="size-4" />,
        error: <RiCloseCircleFill className="size-4" />,
        loading: <RiLoader4Line className="size-4 animate-spin" />,
      }}
      style={
        {
          '--width': '356px',
          '--normal-bg': 'var(--background)',
          '--normal-text': 'var(--foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': '16px',
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster, toast }
