# Design-system-V.0.1 mappings

Inspected 3 December 2026: [Foundation](https://www.figma.com/design/mer2BopNIlIe5At9JahDuX/Design-system-V.0.1?node-id=1-33), palette `4:2`, typography `4:294`, and the RP / Primitives, RP / Color, and RP / Typography variable collections.

The exported stylesheet is built from `lib/index.css`. It keeps the existing
Tailwind `--color-*` primitives, semantic custom properties, and `@theme inline`
aliases. Explicit `@theme static` foundations survive compilation even when no
component currently uses a value.

## Palette

Figma primitive paths map directly: `gray/150` → `--color-gray-150`,
`neutral/950` → `--color-neutral-950`, `red/600` → `--color-red-600`.
`base/white` and `base/black` retain the existing `--color-white` and
`--color-black` names. Gray and Neutral are separate families. Yellow and alpha
primitives from the live collection are also exported.

Existing properties with an exact RP / Color name use that token's Light/Dark
bindings: background, foreground, card, popover, primary, secondary, muted,
accent, destructive, border, input, ring, chart-1–5, and sidebar roles.

The existing UI kit names below map to their corresponding Figma roles:

| CSS property              | RP / Color token                |
| ------------------------- | ------------------------------- |
| `--text-primary`          | `text/primary`                  |
| `--text-secondary`        | `text/secondary`                |
| `--text-link`             | `text/link`                     |
| `--text-btn-primary`      | `primary-foreground`            |
| `--button-primary`        | `primary`                       |
| `--button-primary-hover`  | `button/primary-hover`          |
| `--button-negative`       | `button/destructive-background` |
| `--button-negative-hover` | `button/destructive-hover`      |
| `--border-checkbox`       | `checkbox/border`               |
| `--border-checkbox-hover` | `checkbox/border-hover` |
| `--checkbox-checked-background` | `checkbox/checked-background` |
| `--checkbox-checked-background-hover` | `checkbox/checked-background-hover` |
| `--checkbox-checked-foreground` | `checkbox/checked-foreground` |
| `--text-destructive` | `text/destructive` |
| `--border-input-default`  | `input`                         |

Other existing aliases keep their primitive levels and mode conventions. This
includes high-contrast text/material/background groups, white-button roles,
link-hover, and sidebar-ring. Their primitive colors now come from the confirmed
palette; no new semantic equivalence is assumed. Radius, spacing, breakpoints,
and component classes remain unchanged.

## Typography

Inter is the sans family. Heading styles use Medium 500; Body, Label, and Button
styles use Regular 400 except RP/Label/13 Medium (500). RP/Code/12 uses Geist Mono Regular 400. The inspected
specimens have no enabled OpenType features; the older Geist `ss03` convention
is not applied.

Role styles are exposed as Tailwind text tokens, for example `text-heading-72`,
`text-body-14`, `text-label-13`, `text-button-14`, and `text-code-12`. Each includes
the confirmed size, line height, tracking, and weight. The exported CSS includes all 28 utilities. Components and Storybook examples use these roles.
Body/16 is the default for unstyled content. Code/12 selects Geist Mono automatically.
Both font families ship with the kit.

Bound variables and actual text styles take precedence over stale captions.
For example, Heading/72 is 72px / 80px with −1.6px tracking, despite its caption
still saying 110px / −0.5. Label/13 is actually 13px. Numeric precision from Figma
is rounded to four decimal places in CSS.
