import * as React from 'react'
import {
  RiAlertLine,
  RiCheckboxCircleLine,
  RiCloseLine,
  RiErrorWarningLine,
  RiInformationLine,
} from '@remixicon/react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Button } from './button'

const alertVariants = cva(
  'group/alert relative grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-start rounded-[16px] bg-card text-card-foreground shadow-[inset_0_0_0_1px_var(--border),0_2px_8px_rgb(0_0_0/0.04)] [background-image:linear-gradient(to_right,transparent,color-mix(in_srgb,var(--alert-tone)_6%,transparent))]',
  {
    variants: {
      variant: {
        default: '[--alert-tone:var(--foreground)] [--alert-tile:var(--card)]',
        info: '[--alert-tone:var(--color-blue-800)] [--alert-tile:var(--color-blue-50)] dark:[--alert-tone:var(--color-blue-400)] dark:[--alert-tile:var(--color-blue-950)]',
        success:
          '[--alert-tone:var(--color-green-800)] [--alert-tile:var(--color-green-50)] dark:[--alert-tone:var(--color-green-400)] dark:[--alert-tile:var(--color-green-950)]',
        warning:
          '[--alert-tone:var(--color-orange-800)] [--alert-tile:var(--color-orange-50)] dark:[--alert-tone:var(--color-orange-400)] dark:[--alert-tile:var(--color-orange-950)]',
        destructive:
          '[--alert-tone:var(--color-red-600)] [--alert-tile:var(--color-pink-50)] dark:[--alert-tone:var(--color-red-400)] dark:[--alert-tile:var(--color-pink-950)]',
      },
      size: { sm: 'p-3', default: 'p-4', lg: 'p-5' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
)
const icons = {
  default: RiInformationLine,
  info: RiInformationLine,
  success: RiCheckboxCircleLine,
  warning: RiAlertLine,
  destructive: RiErrorWarningLine,
}

function Alert({
  className,
  variant,
  size,
  showIcon = true,
  onDismiss,
  children,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof alertVariants> & {
    showIcon?: boolean
    onDismiss?: () => void
  }) {
  const Icon = icons[variant ?? 'default']
  return (
    <div
      {...props}
      data-slot="alert"
      data-size={size ?? 'default'}
      data-show-icon={showIcon}
      role={props.role ?? 'alert'}
      className={cn(alertVariants({ variant, size }), className)}
    >
      {showIcon && <Icon data-slot="alert-icon" aria-hidden="true" />}
      {children}
      {onDismiss && (
        <Button
          data-alert-close=""
          type="button"
          size="icon-sm"
          variant="ghost"
          rounded="sm"
          aria-label="Tutup pemberitahuan"
          onClick={onDismiss}
          className="col-start-3 row-start-1 row-end-[-1] ms-4"
        >
          <RiCloseLine aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        'text-heading-16 group-data-[size=sm]/alert:text-heading-14 group-data-[size=lg]/alert:text-heading-18 col-start-2 min-w-0 break-words',
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'text-muted-foreground text-body-14 group-data-[size=sm]/alert:text-body-12 group-data-[size=lg]/alert:text-body-16 col-start-2 min-w-0 break-words',
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }
