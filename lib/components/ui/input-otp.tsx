import * as React from 'react'
import { OTPInput, OTPInputContext } from 'input-otp'
import { RiSubtractLine } from '@remixicon/react'

import { cn } from '@/lib/utils'

function InputOTP({
  className,
  containerClassName,
  slotSize = 'default',
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
  slotSize?: 'sm' | 'default'
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      inputMode="numeric"
      autoComplete="one-time-code"
      containerClassName={cn(
        'flex items-center gap-2 has-disabled:opacity-50 has-[[aria-invalid=true]]:[&_[data-slot=input-otp-slot]]:border-field-error',
        slotSize === 'sm' ? '[--slot-size:36px]' : '[--slot-size:44px]',
        containerClassName
      )}
      className={cn('disabled:cursor-not-allowed', className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn('flex items-center', className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        'border-input bg-field-background text-body-14 data-[active=true]:outline-field-focus aria-invalid:border-field-error aria-invalid:data-[active=true]:outline-field-error relative flex size-[var(--slot-size,44px)] items-center justify-center border-y border-r outline-none first:rounded-l-[8px] first:border-l last:rounded-r-[8px] data-[active=true]:z-10 data-[active=true]:outline-2 data-[active=true]:-outline-offset-2',
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="input-otp-separator" role="separator" {...props}>
      <RiSubtractLine className="size-4" aria-hidden="true" />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
