const kit = 'redpumpkin-ui-kit'
const otherIcons =
  /^(?:lucide(?:-react)?|react-icons|@heroicons|@phosphor-icons|phosphor-react|@tabler\/icons-react|@fortawesome|@mui\/icons-material|@ant-design\/icons|@radix-ui\/react-icons|@carbon\/icons-react|@icons-pack\/react-simple-icons|@iconify\/react|@fluentui\/react-icons|react-feather)(?:\/|$)/
const rawColor =
  /(?:^|[^\w])(?:#[\da-f]{3,4}(?:[\da-f]{2}){0,2}\b|(?:rgba?|hsla?|oklch|oklab|hwb|lab|lch|color)\()/i
const palette =
  /^(?:bg|text|border(?:-[trblxy])?|ring|outline|fill|stroke|shadow|from|via|to|decoration|accent|placeholder|caret|divide)-(?:white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:\d{2,3}))(?:\/.*)?$/
const typography =
  /^(?:text-(?:xs|sm|base|lg|xl|\d+xl|\[(?:length:)?[\d.]+(?:px|rem|em|%)\])(?:\/.*)?|font-.+|leading-.+|tracking-.+)$/
const spacing =
  /^-?(?:[pm][xytrblse]?|space-[xy]|gap(?:-[xy])?|inset|top|bottom|left|right)-\[/
const visual =
  /^(?:bg|rounded|border|ring|shadow|outline|size|p[xytrblse]?|fill|stroke|opacity|gap|h|min-h|max-h)(?:-|$)|^text-(?!left$|right$|center$|start$|end$|justify$|wrap$|nowrap$|balance$|pretty$)/
const visualProperty =
  /^(?:background|border|padding|font|color|lineHeight|letterSpacing|boxShadow|textShadow|height|minHeight|maxHeight|opacity|fill|stroke|gap|outline)/
const colorProperty = /(?:color|background|fill|stroke|shadow|border|outline)$/i

function rule(message, create) {
  return {
    meta: { type: 'problem', schema: [], messages: { violation: message } },
    create(context) {
      return create(context, (node, data = {}) =>
        context.report({ node, messageId: 'violation', data })
      )
    },
  }
}
function unbox(node) {
  return node?.type === 'JSXExpressionContainer' ? node.expression : node
}
function literal(node) {
  if (node?.type === 'Literal') return node.value
  if (node?.type === 'TemplateLiteral' && !node.expressions.length)
    return node.quasis[0].value.cooked
}
function attribute(node, key) {
  return node.attributes.find(
    (a) => a.type === 'JSXAttribute' && a.name.name === key
  )
}
// Resolve JSX through lexical bindings so unrelated local components keep their own APIs.
function component(context, node) {
  const tag = node.name
  const member = tag.type === 'JSXMemberExpression'
  const local = member ? tag.object.name : tag.name
  if (typeof local !== 'string') return
  for (
    let scope = context.sourceCode.getScope(node);
    scope;
    scope = scope.upper
  ) {
    const binding = scope.set.get(local)
    if (!binding) continue
    const def = binding.defs.find(
      (d) => d.type === 'ImportBinding' && d.parent.source.value === kit
    )
    if (member && def?.node.type === 'ImportNamespaceSpecifier')
      return tag.property.name
    if (!member && def?.node.type === 'ImportSpecifier')
      return def.node.imported.name
    return
  }
}
function strings(node, visit) {
  if (!node) return
  switch (node.type) {
    case 'Literal':
      if (typeof node.value === 'string') visit(node.value)
      break
    case 'TemplateLiteral':
      node.quasis.forEach((q) => visit(q.value.cooked ?? ''))
      node.expressions.forEach((n) => strings(n, visit))
      break
    case 'ConditionalExpression':
      strings(node.consequent, visit)
      strings(node.alternate, visit)
      break
    case 'LogicalExpression':
      strings(node.right, visit)
      if (node.operator !== '&&') strings(node.left, visit)
      break
    case 'ArrayExpression':
      node.elements.forEach((n) => strings(n, visit))
      break
    case 'ObjectExpression':
      node.properties.forEach((p) => strings(p.key, visit))
      break
    case 'CallExpression':
      if (['cn', 'clsx', 'classNames', 'twMerge'].includes(node.callee.name))
        node.arguments.forEach((n) => strings(n, visit))
  }
}
function styleRule(message, checkClass, checkStyle, onlyKit = false) {
  return rule(message, (context, report) => ({
    JSXAttribute(node) {
      const key = node.name.name
      if (onlyKit && !component(context, node.parent)) return
      const value = unbox(node.value)
      if (key === 'className') {
        const violations = new Set()
        strings(value, (text) => {
          for (const token of text.split(/\s+/)) {
            const base = token
              .replace(/^(?:[^\s[\]:]+:|\[[^\]]+\]:)*/, '')
              .replace(/^!|!$/g, '')
            if (checkClass(base)) violations.add(token)
          }
        })
        if (violations.size) report(node, { value: [...violations].join(', ') })
      } else if (key === 'style' && value?.type === 'ObjectExpression') {
        for (const prop of value.properties) {
          if (prop.type !== 'Property') continue
          const name = prop.key.name ?? literal(prop.key)
          if (name && checkStyle(name, prop.value))
            report(prop, { value: name })
        }
      } else if (
        !onlyKit &&
        ['fill', 'stroke', 'bgcolor', 'color'].includes(key) &&
        !(key === 'color' && component(context, node.parent)) &&
        checkStyle(key, value)
      )
        report(node, { value: key })
    },
  }))
}
const rules = {
  'remix-icons-only': rule(
    'Gunakan @remixicon/react atau remixicon/icons sebagai pengganti {{value}}.',
    (_, report) => {
      const check = (node) => {
        const value = literal(node)
        if (typeof value === 'string' && otherIcons.test(value))
          report(node, { value })
      }
      return {
        ImportDeclaration: (n) => check(n.source),
        ExportNamedDeclaration: (n) => check(n.source),
        ExportAllDeclaration: (n) => check(n.source),
        ImportExpression: (n) => check(n.source),
        CallExpression(n) {
          if (n.callee.name === 'require') check(n.arguments[0])
        },
      }
    }
  ),
  'use-kit-controls': rule(
    'Gunakan {{value}} dari redpumpkin-ui-kit.',
    (_, report) => ({
      JSXOpeningElement(node) {
        const tag = node.name.name
        if (typeof tag !== 'string') return
        let replacement = new Map([
          ['button', 'Button'],
          ['textarea', 'Textarea'],
          ['select', 'Select'],
          ['input', 'Input'],
        ]).get(tag)
        if (tag === 'input') {
          const type = literal(unbox(attribute(node, 'type')?.value))
          if (type === 'hidden') return
          if (['button', 'submit', 'reset', 'image'].includes(type))
            replacement = 'Button'
          if (type === 'checkbox') replacement = 'Checkbox'
          if (type === 'radio') replacement = 'RadioGroupItem'
          if (type === 'range') replacement = 'Slider'
        }
        if (replacement) report(node, { value: replacement })
      },
    })
  ),
  'semantic-colors': styleRule(
    'Gunakan token warna semantik untuk {{value}}.',
    (s) => palette.test(s) || rawColor.test(s),
    (key, node) => {
      if (typeof key !== 'string' || !colorProperty.test(key)) return false
      let found = false
      strings(node, (s) => {
        if (
          rawColor.test(s) ||
          /^(?:white|black|red|green|blue|orange|yellow|purple|gray|grey|pink)$/i.test(
            s
          )
        )
          found = true
      })
      return found
    }
  ),
  'kit-styles': styleRule(
    'Pilih variant atau size. Hindari override visual {{value}} pada komponen UI kit.',
    (s) => visual.test(s) || typography.test(s),
    (key) => visualProperty.test(key),
    true
  ),
  typography: styleRule(
    'Gunakan role typography UI kit untuk {{value}}.',
    (s) => typography.test(s),
    (key) =>
      /^(?:font(?:Size|Family|Weight)?|lineHeight|letterSpacing)$/.test(key)
  ),
  spacing: styleRule(
    'Gunakan skala spacing proyek untuk {{value}}.',
    (s) => spacing.test(s),
    () => false
  ),
  'icon-button-label': rule(
    'Berikan aria-label atau aria-labelledby pada Button ikon.',
    (context, report) => ({
      JSXOpeningElement(node) {
        if (
          component(context, node) !== 'Button' ||
          !/^icon(?:-sm|-lg)?$/.test(
            literal(unbox(attribute(node, 'size')?.value))
          )
        )
          return
        if (node.attributes.some((a) => a.type === 'JSXSpreadAttribute')) return
        const named = ['aria-label', 'aria-labelledby'].some((k) => {
          const a = attribute(node, k)
          if (!a?.value) return false
          const v = literal(unbox(a.value))
          return v === undefined || (typeof v === 'string' && v.trim() !== '')
        })
        if (!named) report(node)
      },
    })
  ),
}
const plugin = { meta: { name: 'redpumpkin-ui-kit' }, rules }
export const recommended = {
  name: 'redpumpkin-ui-kit/recommended',
  files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
  languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  plugins: { redpumpkin: plugin },
  rules: {
    'redpumpkin/remix-icons-only': 'error',
    'redpumpkin/use-kit-controls': 'error',
    'redpumpkin/semantic-colors': 'error',
    'redpumpkin/icon-button-label': 'error',
    'redpumpkin/kit-styles': 'warn',
    'redpumpkin/typography': 'warn',
    'redpumpkin/spacing': 'warn',
  },
}
export default plugin
