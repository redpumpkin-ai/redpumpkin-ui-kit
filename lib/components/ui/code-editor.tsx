'use client'
import { useState, useRef, useMemo, useEffect } from 'react'
import CodeMirror, { type ReactCodeMirrorRef } from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { javascript } from '@codemirror/lang-javascript'
import { json } from '@codemirror/lang-json'
import { EditorView } from '@codemirror/view'
import { syntaxHighlighting, HighlightStyle } from '@codemirror/language'
import { tags } from '@lezer/highlight'
import {
  RiFileCodeLine,
  RiFileCopyLine,
  RiCheckLine,
  RiClipboardLine,
  RiFullscreenLine,
} from '@remixicon/react'
import { Button } from './button'
import { ButtonGroup } from './button-group'
import { Badge } from './badge'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './dialog'
import { cn } from '@/lib/utils'

const colors = syntaxHighlighting(
  HighlightStyle.define([
    { tag: tags.keyword, color: 'var(--code-keyword)' },
    { tag: tags.string, color: 'var(--code-string)' },
    { tag: [tags.number, tags.bool], color: 'var(--code-number)' },
    { tag: tags.function(tags.variableName), color: 'var(--code-function)' },
    { tag: tags.comment, color: 'var(--text-tertiary)' },
  ])
)
const editorTheme = EditorView.theme({
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    lineHeight: '20px',
    scrollbarWidth: 'thin',
  },
  '.cm-content': { padding: '10px 0', caretColor: 'var(--foreground)' },
  '.cm-line': { padding: '0 12px' },
  '.cm-gutters': {
    background: 'var(--background)',
    color: 'var(--text-tertiary)',
    border: 'none',
  },
  '.cm-lineNumbers .cm-gutterElement': { padding: '0', minWidth: '26px' },
  '.cm-cursor': { borderLeftColor: 'var(--foreground)' },
})
export interface CodeEditorProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  height?: string
  language?: 'python' | 'javascript' | 'typescript' | 'json' | 'text'
  filename?: string
  showHeader?: boolean
  showLineNumbers?: boolean
  showScrollbar?: boolean
  actions?: 'floating' | 'group' | 'none'
  disabled?: boolean
  readOnly?: boolean
  className?: string
}
export function CodeEditor({
  value,
  defaultValue = '',
  onChange,
  language = 'python',
  height = '174px',
  filename,
  showHeader = !!filename,
  showLineNumbers = true,
  showScrollbar = true,
  actions = 'floating',
  disabled = false,
  readOnly = actions === 'none',
  className,
}: CodeEditorProps) {
  const [internal, setInternal] = useState(defaultValue)
  const code = value ?? internal
  const editor = useRef<ReactCodeMirrorRef>(null)
  const [notice, setNotice] = useState('')
  useEffect(() => {
    if (notice) {
      const id = setTimeout(() => setNotice(''), 2000)
      return () => clearTimeout(id)
    }
  }, [notice])
  const extensions = useMemo(
    () => [
      editorTheme,
      colors,
      language === 'python'
        ? python()
        : language === 'json'
          ? json()
          : language === 'text'
            ? []
            : javascript({ typescript: language === 'typescript' }),
      EditorView.contentAttributes.of({ 'aria-label': filename ?? language }),
    ],
    [language, filename]
  )
  const setup = useMemo(
    () => ({
      lineNumbers: showLineNumbers,
      foldGutter: false,
      highlightActiveLine: false,
      highlightActiveLineGutter: false,
    }),
    [showLineNumbers]
  )
  const update = (next: string) => {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }
  async function clipboard(copy: boolean) {
    try {
      if (copy) {
        await navigator.clipboard.writeText(code)
        setNotice('Tersalin')
      } else {
        const text = await navigator.clipboard.readText()
        const view = editor.current?.view
        if (view && !view.state.readOnly) {
          view.dispatch(view.state.replaceSelection(text))
          view.focus()
        }
      }
    } catch {
      setNotice('Akses clipboard gagal')
    }
  }
  const renderEditor = (expanded: boolean) => (
    <CodeMirror
      ref={expanded ? undefined : editor}
      theme="none"
      extensions={extensions}
      basicSetup={setup}
      value={code}
      onChange={update}
      editable={!disabled && !readOnly}
      readOnly={disabled || readOnly}
      height={expanded ? '60dvh' : height}
      className={cn(
        'min-w-0',
        !showScrollbar &&
          '[&_.cm-scroller]:[scrollbar-width:none] [&_.cm-scroller::-webkit-scrollbar]:hidden'
      )}
    />
  )
  const expand = (
    <DialogTrigger asChild>
      <Button
        type="button"
        size="icon-sm"
        variant={actions === 'group' ? 'outline' : 'secondary'}
        aria-label="Perbesar editor"
        disabled={disabled}
      >
        <RiFullscreenLine />
      </Button>
    </DialogTrigger>
  )
  return (
    <div
      data-slot="code-editor"
      className={cn(
        'bg-background text-foreground focus-within:border-code-focus w-full min-w-0 overflow-hidden rounded-[12px] border',
        disabled && 'opacity-50',
        className
      )}
    >
      {showHeader && (
        <div className="bg-code-header text-label-13 flex items-center gap-2 border-b px-3 py-2">
          <RiFileCodeLine className="size-4 shrink-0" />
          <span className="truncate">{filename ?? language}</span>
          <Badge size="sm" variant="outline" className="ml-auto">
            {language}
          </Badge>
        </div>
      )}
      <div className="relative">
        {renderEditor(false)}
        {actions !== 'none' && (
          <Dialog>
            <div className="absolute top-2 right-4 z-10">
              {actions === 'group' ? (
                <ButtonGroup size="sm">
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    aria-label="Salin kode"
                    disabled={disabled}
                    onClick={() => clipboard(true)}
                  >
                    {notice === 'Tersalin' ? (
                      <RiCheckLine />
                    ) : (
                      <RiFileCopyLine />
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    aria-label="Tempel kode"
                    disabled={disabled || readOnly}
                    onClick={() => clipboard(false)}
                  >
                    <RiClipboardLine />
                  </Button>
                  {expand}
                </ButtonGroup>
              ) : (
                expand
              )}
              <span
                role="status"
                className={
                  notice === 'Tersalin'
                    ? 'sr-only'
                    : 'bg-background text-body-12'
                }
              >
                {notice}
              </span>
            </div>
            <DialogContent
              size="lg"
              aria-describedby={undefined}
              className="grid-cols-[minmax(0,1fr)]"
            >
              <DialogTitle>{filename ?? language}</DialogTitle>
              {renderEditor(true)}
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
