# Warna, teks, dan ikon

Gunakan token semantik seperti `bg-background`, `text-foreground`, `text-text-secondary`, `border-border`, dan `text-destructive`. Untuk CSS aplikasi, gunakan variabel seperti `var(--foreground)`. Jangan menyalin hex, RGB, atau kelas palet mentah. Pasang kelas `dark` pada root untuk menguji tema gelap.

Gunakan Inter untuk teks UI. Pilih role sesuai fungsi, misalnya `text-heading-16`, `text-body-14`, `text-label-14`, dan `text-button-14`. Gunakan `text-code-12` untuk kode dengan Geist Mono. Role sudah mencakup ukuran, bobot, line height, dan tracking. Pertahankan style teks internal setiap komponen.

```tsx
<p className="text-body-14 text-text-secondary">Deskripsi project</p>
```

Gunakan skala spacing proyek seperti `gap-2` dan `gap-4` pada layout. Pertahankan radius, shadow, dan padding bawaan kontrol. Pastikan utility layout aplikasi dibuat oleh pipeline CSS aplikasi.

Gunakan Remix Icon dari `@remixicon/react` atau aset `remixicon/icons`. Pilih Line sebagai default dan Fill untuk penekanan atau status aktif. Gunakan props leadingIcon dan trailingIcon pada Button agar jaraknya mengikuti komponen.
