# Aturan penggunaan UI kit

Mulai dengan komponen yang tersedia. Jika satu komponen belum cukup, susun beberapa komponen. Untuk kebutuhan visual baru yang berulang, ajukan varian di repositori UI kit beserta contoh, state, dan alasan. Simpan logika bisnis, pemanggilan API, dan susunan halaman di aplikasi.

## Gunakan API publik

Impor dari `redpumpkin-ui-kit` dan muat `redpumpkin-ui-kit/style.css` sekali di entry aplikasi. Periksa tipe versi terpasang sebelum menentukan props. Hindari menyalin source, deep import, dan membuat ulang kontrol dengan HTML atau library lain.

Untuk varian Figma dari Alert, Badge, Pagination, Progress, dan Sidebar, impor `DesignSystem` dari `redpumpkin-ui-kit` dan gunakan misalnya `DesignSystem.Badge` atau `DesignSystem.SidebarProvider`. Gunakan keluarga Sidebar dari namespace yang sama agar provider dan kontrol berbagi context. Ekspor langsung untuk nama-nama tersebut mengikuti API aplikasi versi 0.0.6.

Gunakan `WorkspaceLayout` untuk tampilan awal Inbox. Kirim `sidebar` berisi data workspace dan handler navigasi, serta `onInboxSettings` untuk membuka pengaturan. Tanpa `children`, layout menampilkan enam baris skeleton. Setelah data siap, kirim konten melalui `children`. Gunakan `breadcrumb` dan `actions` untuk halaman lain. Menu awal memakai `workspaceNavigation`, pilihan awal `inbox`, dan pencarian hanya muncul jika `searchable` aktif.

Untuk sidebar workspace, gunakan `DesignSystem.WorkspaceSidebar` di dalam `DesignSystem.SidebarProvider`. Untuk berpindah workspace, kirim `workspaces` (setiap item memiliki `id` unik, `name`, dan `initials`), `workspace` aktif, dan `onWorkspaceChange` untuk menyimpan item yang dipilih. Untuk menu My Account, tambahkan `accountMenu={{ onAction, inviteUsers }}`. Tangani aksi akun melalui `onAction` dan isi `inviteUsers` dengan DropdownMenuItem. Pilihan workspace aktif muncul di submenu Workspace. Tanpa `accountMenu`, Sidebar menampilkan pilihan workspace langsung. Gunakan `workspaceMenu` hanya untuk isi menu khusus. Isi `tokenUsage` dengan nilai serta persentase dari aplikasi. Jika memakai `onInbox`, letakkan `DesignSystem.SidebarTrigger` di sebelah kiri breadcrumb saat sidebar terbuka maupun diciutkan. Tombol Inbox otomatis berada di bawah avatar workspace saat sidebar diciutkan ke mode ikon.

**Gunakan** props bawaan untuk tampilan dan perilaku. Class layout seperti `w-full`, `flex-1`, `self-end`, atau margin luar boleh digunakan. Taruh jarak antarbagian di parent.

```tsx
import { Button } from 'redpumpkin-ui-kit'
import { RiAddLine } from '@remixicon/react'

<Button type="submit" leadingIcon={<RiAddLine />} loading={saving}>
  Simpan
</Button>
<Button type="button" variant="outline" size="sm" className="self-end">
  Batal
</Button>
```

**Hindari** mengubah tampilan internal melalui CSS global, selector turunan, inline style, dan utility class.

```tsx
<button className="bg-blue-500">Simpan</button>
<Button className="rounded-2xl px-8 text-lg">Simpan</Button>
```

## Pemeriksaan pull request

- **Error** memblokir lint. Perbaiki kontrol native yang dicakup, library ikon terlarang, warna mentah, dan Button ukuran ikon tanpa nama aksesibel.
- **Warning** perlu ditinjau. Cek override visual, typography, serta spacing arbitrer. Jika memang perlu, dokumentasikan alasannya.
- **Panduan** diperiksa saat review. Pastikan pemilihan komponen, hierarki aksi, dan state cocok dengan tugas pengguna.

Untuk pengecualian, jelaskan kebutuhan teknis di PR dan minta review pemilik UI kit. Batasi pengecualian lint ke satu baris dan satu aturan dengan alasan. Jangan mematikan satu aturan untuk seluruh proyek.
