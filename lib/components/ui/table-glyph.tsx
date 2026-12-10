import { cn } from '@/lib/utils'
import actions from 'remixicon/icons/System/more-line.svg'
import add from 'remixicon/icons/System/add-line.svg'
import backlog from 'remixicon/icons/Design/circle-line.svg'
import canceled from 'remixicon/icons/System/close-circle-fill.svg'
import doc from 'remixicon/icons/Document/file-word-2-line.svg'
import done from 'remixicon/icons/System/checkbox-circle-fill.svg'
import dot from 'remixicon/icons/Design/circle-fill.svg'
import folder from 'remixicon/icons/Document/folder-line.svg'
import high from 'remixicon/icons/Device/signal-cellular-3-line.svg'
import low from 'remixicon/icons/Device/signal-cellular-1-line.svg'
import medium from 'remixicon/icons/Device/signal-cellular-2-line.svg'
import none from 'remixicon/icons/System/more-line.svg'
import pdf from 'remixicon/icons/Document/file-pdf-2-line.svg'
import progress from 'remixicon/icons/System/progress-4-line.svg'
import review from 'remixicon/icons/System/progress-6-line.svg'
import sheet from 'remixicon/icons/Document/file-excel-2-line.svg'
import sort from 'remixicon/icons/Arrows/arrow-down-s-line.svg'
import todo from 'remixicon/icons/System/checkbox-blank-circle-line.svg'
import urgent from 'remixicon/icons/System/error-warning-fill.svg'
import user from 'remixicon/icons/User & Faces/user-line.svg'

const icons = {
  actions: [actions, 'text-foreground'],
  add: [add, 'text-foreground'],
  backlog: [backlog, 'text-text-muted'],
  canceled: [canceled, 'text-text-muted'],
  doc: [doc, 'text-highcontrast-text-blue'],
  done: [done, 'text-highcontrast-text-purple'],
  dot: [dot, 'text-foreground'],
  folder: [folder, 'text-orange-500'],
  high: [high, 'text-muted-foreground'],
  low: [low, 'text-muted-foreground'],
  medium: [medium, 'text-muted-foreground'],
  none: [none, 'text-text-muted'],
  pdf: [pdf, 'text-highcontrast-text-red'],
  progress: [progress, 'text-orange-500'],
  review: [review, 'text-highcontrast-text-green'],
  sheet: [sheet, 'text-highcontrast-text-green'],
  sort: [sort, 'text-text-muted'],
  todo: [todo, 'text-muted-foreground'],
  urgent: [urgent, 'text-highcontrast-text-orange'],
  user: [user, 'text-foreground'],
} as const

export function TableGlyph({
  name,
  label,
  className,
}: {
  name: keyof typeof icons
  label?: string
  className?: string
}) {
  const [src, color] = icons[name]
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label}
      className={cn(
        'inline-block size-4 shrink-0 bg-current align-middle',
        color,
        className
      )}
      style={{ mask: `url("${src}") center / contain no-repeat` }}
    />
  )
}
