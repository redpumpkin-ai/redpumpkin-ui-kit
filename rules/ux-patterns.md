# Pola interaksi

- Batasi satu aksi utama per area aksi. Gunakan kata kerja spesifik seperti “Simpan perubahan”. Tempatkan Batal sebagai aksi alternatif.
- Konfirmasikan tindakan destruktif yang tidak dapat dibatalkan. Sebutkan objek dan dampaknya, lalu beri pilihan batal.
- Gunakan Sidebar inset dan pertahankan CardTitle default 16px. Untuk varian lain, gunakan size pada Card.
- Setiap tampilan berbasis data menangani kondisi memuat, kosong, gagal, dan berhasil. Bedakan hasil pencarian kosong dengan data yang belum ada.
- Saat menyimpan, pakai Button loading dan cegah pengiriman ganda. Pertahankan input saat gagal dan sediakan cara mencoba lagi.
- Gunakan toast untuk konfirmasi singkat. Informasi yang masih dibutuhkan setelah toast hilang harus tersedia di halaman.
- Saat review, periksa label, keyboard, responsivitas, tema terang dan gelap, serta seluruh state yang relevan.
