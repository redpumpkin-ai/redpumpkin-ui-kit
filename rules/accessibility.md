# Aksesibilitas

- Berikan nama pada semua kontrol. Tombol ikon menggunakan aria-label atau aria-labelledby. Tandai ikon dekoratif dengan aria-hidden.
- Hubungkan FieldLabel ke input dengan htmlFor dan id unik. Tampilkan FieldError di dekat kontrol. Hubungkan pesan dengan aria-describedby dan nyatakan aria-invalid saat invalid.
- Sediakan DialogTitle atau SheetTitle. Pastikan fokus kembali ke pemicu setelah ditutup.
- Uji Tab, Shift+Tab, Enter, Escape, dan tombol panah sesuai jenis kontrol. Pertahankan indikator fokus.
- Lengkapi warna status dengan teks. Periksa keterbacaan di kedua tema, teks panjang, zoom, dan layar sempit.

```tsx
<Button type="button" size="icon" variant="ghost" aria-label="Tambah anggota">
  <RiAddLine aria-hidden="true" />
</Button>
<Field data-invalid={Boolean(error)}>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input id="email" type="email" aria-invalid={Boolean(error)}
    aria-describedby={error ? 'email-error' : undefined} />
  {error && <FieldError id="email-error">{error}</FieldError>}
</Field>
```
