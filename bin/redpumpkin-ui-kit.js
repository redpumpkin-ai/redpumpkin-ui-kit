#!/usr/bin/env node
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { createRequire } from 'node:module'

const usage = 'Usage: redpumpkin-ui-kit init [--dry-run]'
const [command, ...flags] = process.argv.slice(2)
if (command === '--help' || command === '-h') {
  console.log(usage)
} else if (command !== 'init' || flags.some((arg) => arg !== '--dry-run')) {
  console.error(usage)
  process.exitCode = 1
} else {
  try {
    init(flags.includes('--dry-run'))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}

function init(dry) {
  const cwd = process.cwd()
  const pkgPath = join(cwd, 'package.json')
  if (!existsSync(pkgPath))
    throw new Error(
      'Jalankan init di root aplikasi yang memiliki package.json.'
    )
  const changes = []
  function read(file) {
    let current = cwd
    for (const part of file.split('/')) {
      current = join(current, part)
      const stats = lstatSync(current, { throwIfNoEntry: false })
      if (stats?.isSymbolicLink())
        throw new Error('Path berupa symlink. Periksa ' + file)
    }
    return existsSync(current) ? readFileSync(current, 'utf8') : null
  }
  function plan(file, content, replace = false) {
    const old = read(file)
    if (old === content) return
    if (old !== null && !replace)
      throw new Error(
        'Konflik di ' +
          file +
          '. Gabungkan secara manual sesuai README. Tidak ada perubahan.'
      )
    changes.push({ file, content, create: old === null })
  }
  const original = read('package.json')
  const pkg = JSON.parse(original)
  if (pkg.name === 'redpumpkin-ui-kit')
    throw new Error('Jalankan init di aplikasi konsumen UI kit.')
  const script = 'eslint --config eslint.redpumpkin.config.mjs .'
  pkg.scripts ??= {}
  if ('lint:ui' in pkg.scripts && pkg.scripts['lint:ui'] !== script)
    throw new Error(
      'Script lint:ui sudah digunakan. Pilih integrasi manual di README.'
    )
  if (!pkg.scripts['lint:ui']) {
    pkg.scripts['lint:ui'] = script
    const indent = original.match(/\n([ \t]+)"/)?.[1] ?? 2
    plan('package.json', JSON.stringify(pkg, null, indent) + '\n', true)
  }
  plan(
    'eslint.redpumpkin.config.mjs',
    `import { recommended } from 'redpumpkin-ui-kit/eslint'
import parser from '@typescript-eslint/parser'

export default [
  { ignores: ['**/dist/**', '**/build/**', '**/.next/**', '**/coverage/**', '**/storybook-static/**', '**/out/**'] },
  { files: ['**/*.{ts,tsx,mts,cts}'], languageOptions: { parser } },
  recommended,
]
`
  )
  const skill = 'skills/redpumpkin-ui-kit/SKILL.md'
  plan(
    '.agents/' + skill,
    readFileSync(new URL('../' + skill, import.meta.url), 'utf8')
  )
  const instructions = readFileSync(
    new URL('../AGENTS.md', import.meta.url),
    'utf8'
  ).trim()
  const start = '<!-- redpumpkin-ui-kit:start -->'
  const end = '<!-- redpumpkin-ui-kit:end -->'
  const section = [start, instructions, end].join('\n')
  for (const file of ['AGENTS.md', 'CLAUDE.md']) {
    const old = read(file) ?? ''
    if (old.includes(start) || old.includes(end)) {
      if (!old.includes(section))
        throw new Error(
          'Blok UI kit di ' +
            file +
            ' sudah diubah. Tinjau sebelum memperbarui.'
        )
      continue
    }
    plan(file, old + (old ? '\n\n' : '') + section + '\n', true)
  }
  for (const { file, content, create } of changes) {
    console.log((dry ? 'Rencana: ' : 'Setup: ') + file)
    if (!dry) {
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, content, { flag: create ? 'wx' : 'w' })
    }
  }
  if (!changes.length) console.log('Konfigurasi UI kit sudah terpasang.')
  const resolve = createRequire(pkgPath).resolve
  const missing = ['eslint', '@typescript-eslint/parser', 'typescript'].filter(
    (dep) => {
      try {
        resolve(dep)
        return false
      } catch {
        return true
      }
    }
  )
  if (missing.length)
    console.log(
      'Siapkan dev dependencies untuk lint: npm install -D eslint @typescript-eslint/parser typescript'
    )
  console.log(
    'Import redpumpkin-ui-kit/style.css sekali di entry aplikasi. Jalankan npm run lint:ui saat review dan di CI.'
  )
}
