import { useState, type ComponentProps, type ReactNode } from 'react'
import { ComposerBeam } from './composer-beam'
import {
  RiAddLine,
  RiBrainLine,
  RiArrowUpLine,
  RiCheckLine,
  RiCloseLine,
  RiFileCopyLine,
  RiFilePdf2Line,
  RiImageLine,
  RiSparkling2Line,
  RiSparkling2Fill,
  RiThumbUpLine,
  RiThumbDownFill,
  RiThumbUpFill,
  RiThumbDownLine,
  RiRefreshLine,
  RiMoreLine,
  RiStopFill,
  RiMicLine,
  RiGlobalLine,
  RiEditLine,
  RiErrorWarningLine,
} from '@remixicon/react'
import { Button } from '../button'
import { Textarea } from '../textarea'
import { Spinner } from '../spinner'
import { AgentOrb } from './orb'
import { cn } from '@/lib/utils'
import { agentWidth, IconAction } from './shared'

export function Attachment({
  name,
  type = 'file',
  state = 'default',
  src,
  onRemove,
  className,
}: {
  name: string
  type?: 'file' | 'image'
  state?: 'default' | 'uploading' | 'error'
  src?: string
  onRemove?: () => void
  className?: string
}) {
  const image = type === 'image'
  const status =
    state === 'error'
      ? 'Gagal mengunggah'
      : state === 'uploading'
        ? 'Mengunggah'
        : ''
  return (
    <div
      data-slot="attachment"
      data-state={state}
      className={cn(
        'relative flex items-center gap-2 border',
        image
          ? 'bg-muted size-14 justify-center rounded-xl'
          : 'h-9 w-60 max-w-full rounded-full pr-1 pl-3',
        state === 'error' && image && 'border-field-error',
        className
      )}
    >
      {image && src && state === 'default' && (
        <img
          src={src}
          alt={name}
          className="absolute inset-0 size-full rounded-[inherit] object-cover"
        />
      )}
      {state === 'uploading' ? (
        <Spinner size="sm" className="relative" />
      ) : state === 'error' ? (
        <RiErrorWarningLine
          aria-hidden
          className={cn('text-field-error', image ? 'size-5' : 'size-4')}
        />
      ) : image ? (
        src ? null : (
          <RiImageLine aria-hidden className="text-text-secondary size-5" />
        )
      ) : (
        <RiFilePdf2Line
          aria-hidden
          className="text-highcontrast-text-red size-4 shrink-0"
        />
      )}
      <span
        className={
          image ? 'sr-only' : 'text-label-13-medium min-w-0 flex-1 truncate'
        }
      >
        {name}
      </span>
      {status && (
        <span role="status" className="sr-only">
          {status}
        </span>
      )}
      {onRemove && (
        <IconAction
          label={'Hapus ' + name}
          onClick={onRemove}
          className={
            image
              ? 'bg-background/90 absolute top-0 right-0 size-5 rounded-full'
              : ''
          }
        >
          <RiCloseLine />
        </IconAction>
      )}
    </div>
  )
}

export function Suggestion({
  children,
  icon = <RiSparkling2Line />,
  ...props
}: ComponentProps<typeof Button> & { icon?: ReactNode }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      rounded="full"
      leadingIcon={icon}
      {...props}
    >
      {children}
    </Button>
  )
}

export function Loader({
  variant = 'dots',
  label = 'Sedang bekerja…',
  className,
}: {
  variant?: 'dots' | 'shimmer' | 'spinner'
  label?: string
  className?: string
}) {
  return (
    <span
      data-slot="agent-loader"
      role="status"
      className={cn(
        'text-body-14 text-text-secondary inline-flex min-h-5 items-center gap-2',
        className
      )}
    >
      <AgentOrb />
      <span className={variant === 'dots' ? 'sr-only' : undefined}>
        {label}
      </span>
    </span>
  )
}

type Action = 'copy' | 'like' | 'dislike' | 'regenerate' | 'more'
const actions = [
  ['copy', 'Salin', RiFileCopyLine],
  ['like', 'Suka', RiThumbUpLine],
  ['dislike', 'Tidak suka', RiThumbDownLine],
  ['regenerate', 'Buat ulang', RiRefreshLine],
  ['more', 'Lainnya', RiMoreLine],
] as const
export function MessageActions({
  onAction,
  copied = false,
  showFeedback = true,
  showRegenerate = true,
  feedback,
  className,
}: {
  onAction: (action: Action) => void
  showFeedback?: boolean
  showRegenerate?: boolean
  copied?: boolean
  feedback?: 'like' | 'dislike' | null
  className?: string
}) {
  return (
    <div
      data-slot="message-actions"
      role="group"
      aria-label="Aksi pesan"
      className={cn(
        'text-text-secondary flex flex-wrap items-center gap-0.5',
        className
      )}
    >
      {actions.map(([action, label, Icon]) => {
        const vote = action === 'like' || action === 'dislike'
        if (
          (vote && !showFeedback) ||
          (action === 'regenerate' && !showRegenerate)
        )
          return null
        const ActionIcon =
          feedback === action
            ? action === 'like'
              ? RiThumbUpFill
              : RiThumbDownFill
            : Icon
        if (action === 'copy' && copied)
          return (
            <Button
              key={action}
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => onAction(action)}
              leadingIcon={<RiCheckLine />}
            >
              Disalin
            </Button>
          )
        return (
          <IconAction
            key={action}
            label={label}
            aria-pressed={vote ? feedback === action : undefined}
            className={feedback === action ? 'bg-muted text-foreground' : ''}
            onClick={() => onAction(action)}
          >
            <ActionIcon />
          </IconAction>
        )
      })}
    </div>
  )
}

export function PromptInput({
  value,
  onValueChange,
  onSend,
  onStop,
  streaming = false,
  disabled = false,
  attachments,
  onAttach,
  onVoice,
  research = false,
  onResearchChange,
  reasoning = false,
  onReasoningChange,
  contextUsage,
  modelSelector,
  placeholder = 'Cari pendapatan Q3 per kota…',
  className,
}: {
  value: string
  onValueChange: (value: string) => void
  onSend: (value: string) => void
  onStop?: () => void
  streaming?: boolean
  disabled?: boolean
  attachments?: ReactNode
  onAttach?: () => void
  onVoice?: () => void
  research?: boolean
  onResearchChange?: (value: boolean) => void
  reasoning?: boolean
  onReasoningChange?: (value: boolean) => void
  contextUsage?: number
  modelSelector?: ReactNode
  placeholder?: string
  className?: string
}) {
  const [focused, setFocused] = useState(false)
  const usage =
    contextUsage !== undefined && Number.isFinite(contextUsage)
      ? Math.min(100, Math.max(0, contextUsage))
      : undefined
  const canSend =
    !disabled && !streaming && Boolean(value.trim() || attachments)
  return (
    <form
      data-slot="prompt-input"
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false)
      }}
      className={cn(
        agentWidth,
        'bg-card focus-within:border-field-focus relative isolate flex min-h-[106px] flex-col gap-2 rounded-[20px] border p-3 shadow-[0_2px_8px_rgb(0_0_0/0.04)]',
        disabled && 'opacity-50',
        className
      )}
      onSubmit={(event) => {
        event.preventDefault()
        if (canSend) onSend(value)
      }}
    >
      {!disabled && (focused || streaming) && <ComposerBeam />}
      <fieldset disabled={disabled} className="contents">
        {attachments && (
          <div className="flex flex-wrap gap-2">{attachments}</div>
        )}
        <Textarea
          aria-label="Pesan untuk agent"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === 'Enter' &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault()
              if (canSend) e.currentTarget.form?.requestSubmit()
            }
          }}
          className="min-h-10 flex-1 resize-none rounded-none border-0 bg-transparent px-1 py-1 shadow-none focus-visible:ring-0"
        />
        <div className="flex flex-wrap items-center gap-1">
          {onAttach && (
            <IconAction
              variant="outline"
              rounded="full"
              label="Lampirkan file"
              onClick={onAttach}
            >
              <RiAddLine />
            </IconAction>
          )}
          {onResearchChange && (
            <Button
              type="button"
              size="sm"
              rounded="full"
              variant={research ? 'secondary' : 'outline'}
              aria-pressed={research}
              className="text-button-12 h-7"
              leadingIcon={<RiGlobalLine />}
              onClick={() => onResearchChange(!research)}
            >
              Cari
            </Button>
          )}
          {onReasoningChange && (
            <Button
              type="button"
              size="sm"
              rounded="full"
              variant={reasoning ? 'secondary' : 'outline'}
              aria-pressed={reasoning}
              className="text-button-12 h-7"
              leadingIcon={<RiBrainLine />}
              onClick={() => onReasoningChange(!reasoning)}
            >
              Nalar
            </Button>
          )}
          {modelSelector}
          <div className="ml-auto flex items-center gap-1">
            {usage !== undefined && (
              <span
                className="text-body-12 text-text-tertiary inline-flex items-center gap-1"
                role="meter"
                aria-label="Penggunaan konteks"
                aria-valuenow={usage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="size-3.5 -rotate-90 fill-none stroke-current"
                  strokeWidth="2"
                >
                  <circle cx="8" cy="8" r="6" opacity=".25" />
                  <circle
                    cx="8"
                    cy="8"
                    r="6"
                    pathLength="100"
                    strokeDasharray={usage + ' 100'}
                  />
                </svg>
                {usage}%
              </span>
            )}
            {onVoice && (
              <IconAction label="Input suara" onClick={onVoice}>
                <RiMicLine />
              </IconAction>
            )}
            {streaming ? (
              <Button
                type="button"
                aria-label="Hentikan respons"
                rounded="full"
                size="icon-sm"
                disabled={!onStop}
                onClick={onStop}
              >
                <RiStopFill />
              </Button>
            ) : (
              <Button
                type="submit"
                aria-label="Kirim pesan"
                rounded="full"
                size="icon-sm"
                variant={canSend ? 'default' : 'outline'}
                disabled={!canSend}
              >
                <RiArrowUpLine />
              </Button>
            )}
          </div>
        </div>
      </fieldset>
    </form>
  )
}

export function MessageUser({
  children,
  attachments,
  error,
  onRetry,
  onCopy,
  onEdit,
  className,
}: {
  children: ReactNode
  attachments?: ReactNode
  error?: string
  onRetry?: () => void
  onCopy?: () => void
  onEdit?: () => void
  className?: string
}) {
  return (
    <div
      data-slot="message-user"
      className={cn(
        agentWidth,
        'group flex flex-col items-end gap-1.5',
        className
      )}
    >
      {attachments && <div className="flex flex-wrap gap-2">{attachments}</div>}
      <div className="bg-muted text-body-12 w-fit max-w-full rounded-[20px] px-4 py-2.5">
        <div className="max-w-[420px] break-words whitespace-pre-wrap">
          {children}
        </div>
      </div>
      {error ? (
        <div
          role="alert"
          className="text-body-12 text-highcontrast-text-red flex items-center gap-2"
        >
          <RiErrorWarningLine className="size-4" />
          {error}
          {onRetry && (
            <Button type="button" size="sm" variant="ghost" onClick={onRetry}>
              Coba lagi
            </Button>
          )}
        </div>
      ) : (
        (onCopy || onEdit) && (
          <div className="flex gap-1 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
            {onCopy && (
              <IconAction label="Salin pesan" onClick={onCopy}>
                <RiFileCopyLine />
              </IconAction>
            )}
            {onEdit && (
              <IconAction label="Edit pesan" onClick={onEdit}>
                <RiEditLine />
              </IconAction>
            )}
          </div>
        )
      )}
    </div>
  )
}
export function MessageAssistant({
  children,
  name = 'RedPumpkin Agent',
  avatar = (
    <RiSparkling2Fill className="text-highcontrast-text-purple size-4" />
  ),
  state = 'complete',
  actions,
  time,
  thinking,
  citations,
  showHeader = true,
  error = 'Respons terhenti karena koneksi terputus.',
  onRetry,
  className,
}: {
  children: ReactNode
  name?: string
  avatar?: ReactNode
  state?: 'complete' | 'streaming' | 'error'
  time?: string
  thinking?: ReactNode
  citations?: ReactNode
  showHeader?: boolean
  actions?: ReactNode
  error?: string
  onRetry?: () => void
  className?: string
}) {
  return (
    <div
      data-slot="message-assistant"
      className={cn(agentWidth, 'grid gap-2.5', className)}
    >
      {showHeader && (
        <div className="flex items-center gap-2">
          {avatar && (
            <span
              aria-hidden
              className="bg-muted grid size-6 place-items-center rounded-full"
            >
              {avatar}
            </span>
          )}
          {name && <span className="text-label-13-medium">{name}</span>}
          {time && (
            <span className="text-body-12 text-text-tertiary">{time}</span>
          )}
        </div>
      )}
      {thinking}
      <div className="text-body-14 text-text-body break-words whitespace-pre-wrap">
        {children}
      </div>
      {citations && <div className="flex flex-wrap gap-1.5">{citations}</div>}
      {state === 'streaming' ? (
        <span role="status">
          <span className="sr-only">Sedang menulis…</span>
          <AgentOrb />
        </span>
      ) : state === 'error' ? (
        <div
          role="alert"
          className="text-body-12 text-field-error flex flex-wrap items-center gap-2"
        >
          <RiErrorWarningLine aria-hidden className="size-4" />
          {error}
          {onRetry && (
            <Button type="button" size="sm" variant="link" onClick={onRetry}>
              Coba lagi
            </Button>
          )}
        </div>
      ) : (
        actions
      )}
    </div>
  )
}
