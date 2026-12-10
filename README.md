# Redpumpkin UI Kit

A reusable React component library intended to be installed via `npm install` and consumed in other projects.

The kit ships both ES Module and UMD builds, type definitions, and a compiled stylesheet. Components are built on top of Radix UI and related libraries.

## Installation

```bash
npm install redpumpkin-ui-kit
```

This library declares `react` and `react-dom` as peer dependencies. Ensure they are installed in your project. Components that rely on Radix UI also expect the corresponding `@radix-ui/react-*` package to be present; install peers as needed based on the components you use.

## Aturan penggunaan untuk aplikasi

Paket ini masih privat. Untuk menguji versi lokal, jalankan `npm pack` di repositori kit lalu `npm install /path/redpumpkin-ui-kit-0.0.0.tgz` di aplikasi. Gunakan nama paket dari registry setelah tersedia di registry tim. Instalasi tidak mengedit konfigurasi aplikasi.

Jalankan sekali di root aplikasi setelah memasang kit. Jika tooling sudah kompatibel, lewati instalasi dev dependencies. Gunakan ESLint flat config dengan parser TypeScript yang kompatibel dengan versi Node proyek.

```bash
npm install -D eslint @typescript-eslint/parser typescript
npx redpumpkin-ui-kit init --dry-run
npx redpumpkin-ui-kit init
npm run lint:ui
```

Jalankan CLI setelah kit terpasang secara lokal. CLI tidak mengunduh dependencies. Perintah init menambahkan script `lint:ui`, membuat `eslint.redpumpkin.config.mjs`, memasang skill di `.agents/skills/redpumpkin-ui-kit/SKILL.md`, dan menambahkan panduan ke `AGENTS.md` serta `CLAUDE.md`. Konfigurasi ESLint utama tetap utuh. Jalankan ulang setelah upgrade untuk mendeteksi konflik. Jika ada perubahan lokal, bandingkan dengan berkas dalam paket dan gabungkan secara manual. Dukungan instruksi AI bergantung pada editor atau agent.

Commit konfigurasi tersebut dan tambahkan `npm run lint:ui` setelah `npm ci` di CI aplikasi. Error membuat proses gagal. Gunakan `npm run lint:ui -- --max-warnings=0` untuk mewajibkan penyelesaian warning. CI harus dijadikan pemeriksaan wajib di repository aplikasi agar merge terblokir.

### Integrasi manual

Untuk menggabungkan dengan flat config yang sudah memiliki parser JSX/TSX, tambahkan preset di akhir array config. Pilih salah satu jalur agar aturan tidak dijalankan dua kali.

```js
import { recommended } from 'redpumpkin-ui-kit/eslint'

export default [
  // Konfigurasi aplikasi dan parser TypeScript
  recommended,
]
```

| Rule dengan prefix redpumpkin/ | Level | Cakupan |
| --- | --- | --- |
| use-kit-controls | error | button, input selain hidden, select, textarea native di JSX |
| remix-icons-only | error | Import, re-export, require atau import dinamis literal dari library ikon umum selain Remix |
| semantic-colors | error | Warna literal umum di JSX, inline style dan kelas palet Tailwind |
| icon-button-label | error | Button ukuran icon, icon-sm dan icon-lg tanpa aria-label atau aria-labelledby |
| kit-styles | warning | Override visual langsung pada komponen yang diimpor dari kit |
| typography | warning | Utilitas ukuran, font, leading atau tracking di luar role serta inline typography |
| spacing | warning | Nilai arbitrer untuk padding, margin, jarak dan posisi |

Lint memeriksa pola statis. Tinjau juga CSS terpisah, class dinamis, props spread, komponen pembungkus, sumber ikon lain, dan alur UX saat review. Untuk pengecualian yang sudah ditinjau, beri alasan di baris terkait. Contoh untuk native select yang memerlukan pemilih sistem operasi:

```jsx
// eslint-disable-next-line redpumpkin/use-kit-controls -- Form khusus memerlukan pemilih native OS.
const picker = <select aria-label="Negara" />
```

Panduan lengkap tersedia di Storybook → Foundations → Usage Rules dan di paket npm.

- [Penggunaan komponen](rules/component-usage.md)
- [Pemilihan komponen](rules/component-selection.md)
- [Token dan ikon](rules/design-tokens.md)
- [Aksesibilitas](rules/accessibility.md)
- [Pola interaksi](rules/ux-patterns.md)

## Styles

Import the compiled CSS once in your application entry:

```ts
import 'redpumpkin-ui-kit/style.css'
```

The kit supports light/dark color tokens. Apply `class="dark"` on a top-level element (e.g., `html` or your app wrapper) to enable dark mode.

The exported stylesheet bundles Inter and Geist Mono as variable WOFF2 fonts with
`font-display: swap`. Components use the Figma typography roles by default.
Use `text-code-12` for Geist Mono code and `text-label-13-medium` for the medium workspace label.

Palette and typography mappings follow the inspected
[Design-system-V.0.1 foundations](https://www.figma.com/design/mer2BopNIlIe5At9JahDuX/Design-system-V.0.1?node-id=1-33).
See [the mapping notes](docs/design-system-mappings.md) for source details and usage.

UI kit icons use Remix Icon. Import React components from `@remixicon/react` or individual SVG assets from `remixicon/icons` for CSS masks.

## Usage

Import components directly from the package:

```tsx
import { Button, Accordion } from 'redpumpkin-ui-kit'

export default function Example() {
  return (
    <div>
      <Button variant="default">Click me</Button>
      <Accordion type="single" collapsible>{/* ... */}</Accordion>
    </div>
  )
}
```

All components are exported from the package root. Examples include `Accordion`, `AlertDialog`, `Avatar`, `Badge`, `Breadcrumb`, `Button`, `Calendar`, `Card`, `Carousel`, `Chart`, `Checkbox`, `Collapsible`, `Command`, `ContextMenu`, `Dialog`, `Drawer`, `DropdownMenu`, `Empty`, `Field`, `Form`, `HoverCard`, `Input`, `InputGroup`, `InputOTP`, `Item`, `Kbd`, `Label`, `Menubar`, `NavigationMenu`, `Pagination`, `Popover`, `Progress`, `RadioGroup`, `ResizablePanelGroup`, `ScrollArea`, `Select`, `Separator`, `Sheet`, `Sidebar`, `Skeleton`, `Slider`, `Toaster`, `toast`, `Spinner`, `Switch`, `Table`, `Tabs`, `Textarea`, `Toggle`, `ToggleGroup`, `Tooltip`.

## Module Formats

- ESM: `redpumpkin-ui-kit.es.js` for modern bundlers (`import { Button } from 'redpumpkin-ui-kit'`).
- UMD: `redpumpkin-ui-kit.umd.js` with global `RedpumpkinUIKit` for non-ESM contexts.
- Types: `redpumpkin-ui-kit.d.ts` for TypeScript.

## Notes

- Tree-shaking works with named exports; import only what you use.
- When using components backed by Radix UI or other peer libraries, ensure the corresponding peer dependency is installed.

## Local Development

```bash
npm run dev
npm run build
npm run lint
```

This repository uses Vite in library mode and generates type declarations during `build`.
