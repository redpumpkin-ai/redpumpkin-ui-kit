import test from 'node:test'
import assert from 'node:assert/strict'
import { Linter } from 'eslint'
import { spawnSync } from 'node:child_process'
import {
  mkdtempSync,
  readFileSync,
  writeFileSync,
  rmSync,
  existsSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { recommended } from '../eslint/index.js'

function lint(code) {
  return new Linter()
    .verify(code, [recommended], { filename: 'screen.jsx' })
    .map((m) => [m.ruleId?.split('/')[1] ?? m.message, m.severity])
}
test('Allows public props, layout, tokens, valid labels and lexical shadowing', () => {
  assert.deepEqual(
    lint(`
 import {Button as Save, Badge} from 'redpumpkin-ui-kit'
 import {RiAddLine} from '@remixicon/react'
 const layout=<><Save variant="outline" className="flex-1 w-full self-end" size="icon" aria-label="Tambah"><RiAddLine/></Save>
 <Badge color="green">Aktif</Badge>
 <input type="hidden"/><p className="text-body-14 text-text-secondary bg-background" style={{color:'var(--foreground)'}} /></>
 function Example(Save){return <Save className="rounded-lg" />}
 `),
    []
  )
})
test('Errors on other icons, native controls, inline colors and unnamed icon buttons', () => {
  assert.deepEqual(
    lint(`
 import * as Kit from 'redpumpkin-ui-kit'
 import {Plus} from 'lucide-react'
 const el=<><button /><input type="radio"/><Kit.Button size="icon-sm" /><div style={{color:'#fff'}} className="dark:hover:bg-blue-500/50"/></>
 `),
    [
      ['remix-icons-only', 2],
      ['use-kit-controls', 2],
      ['use-kit-controls', 2],
      ['icon-button-label', 2],
      ['semantic-colors', 2],
      ['semantic-colors', 2],
    ]
  )
})
test('Warnings on styles, spacing and typography, including aliases and cn', () => {
  assert.deepEqual(
    lint(`import {Button as B} from 'redpumpkin-ui-kit'
 const el=<><B className={cn(active && 'hover:rounded-lg')}/><p className="mt-[13px]"/><p className="text-[14px]"/></>`),
    [
      ['kit-styles', 1],
      ['spacing', 1],
      ['typography', 1],
    ]
  )
})
test('Catches dynamically imported icon packages and raw JSX colors', () => {
  assert.deepEqual(
    lint(
      `import('react-icons/fa');require('@heroicons/react/24/outline');const view=<svg fill="#222" />`
    ),
    [
      ['remix-icons-only', 2],
      ['remix-icons-only', 2],
      ['semantic-colors', 2],
    ]
  )
})
function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'rp-lint-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const path = (file) => join(cwd, file)
  writeFileSync(
    path('package.json'),
    '{"name":"example","scripts":{"lint":"eslint src"}}'
  )
  const run = (...args) =>
    spawnSync(
      process.execPath,
      [
        fileURLToPath(new URL('../bin/redpumpkin-ui-kit.js', import.meta.url)),
        'init',
        ...args,
      ],
      { cwd, encoding: 'utf8' }
    )
  return { path, run }
}
test('Init previews, preserves project files and can run twice', (t) => {
  const { path, run } = fixture(t)
  writeFileSync(path('AGENTS.md'), 'Existing instructions')
  writeFileSync(path('eslint.config.js'), '// Existing config')
  assert.equal(run('--dry-run').status, 0)
  assert.equal(existsSync(path('eslint.redpumpkin.config.mjs')), false)
  assert.equal(run().status, 0)
  assert.equal(run().status, 0)
  const scripts = JSON.parse(readFileSync(path('package.json'))).scripts
  assert.equal(scripts.lint, 'eslint src')
  assert.match(scripts['lint:ui'], /eslint.redpumpkin.config.mjs/)
  assert.equal(
    readFileSync(path('eslint.config.js'), 'utf8'),
    '// Existing config'
  )
  const agents = readFileSync(path('AGENTS.md'), 'utf8')
  assert.match(agents, /^Existing instructions/)
  assert.equal(agents.split('redpumpkin-ui-kit:start').length, 2)
  assert.ok(existsSync(path('.agents/skills/redpumpkin-ui-kit/SKILL.md')))
})
test('Conflicting files stop setup before any writes', (t) => {
  const { path, run } = fixture(t)
  writeFileSync(path('eslint.redpumpkin.config.mjs'), 'custom')
  assert.equal(run().status, 1)
  assert.equal(existsSync(path('AGENTS.md')), false)
  assert.equal(
    JSON.parse(readFileSync(path('package.json'))).scripts['lint:ui'],
    undefined
  )
})
