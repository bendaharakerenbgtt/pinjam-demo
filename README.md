# PinjamIMIP - Public Demo Mode

Versi **Mode Demo Publik** dari aplikasi web **PinjamIMIP** (Sistem Peminjaman Inventaris & Alat Organisasi).

Repo ini berjalan **100% di sisi klien (browser)** menggunakan `localStorage` tanpa terhubung ke Google Apps Script, Google Sheets, atau Google Drive asli sehingga aman untuk dicoba siapa saja sebagai bagian dari portofolio.

## Fitur yang Dapat Dicoba

- **Katalog Inventaris (`index.html`)** - pencarian real-time, filter kategori, keranjang peminjaman, validasi H-3 dan bentrok jadwal, serta simulasi kirim pengajuan.
- **Lacak Status (`status.html`)** - cek status pengajuan memakai Kode Peminjaman atau Nomor WhatsApp contoh:
  - `PJM-DEMO-001` (Status: `MENUNGGU VERIFIKASI`)
  - `PJM-DEMO-002` (Status: `DIKONFIRMASI`)
- **Panduan (`panduan.html`)** - panduan alur peminjaman inventaris.
- **Dashboard Admin Demo (`admin.html`)** - verifikasi pengajuan, kelola inventaris, lihat ringkasan data.
  - Username: `admin`
  - Password: `admin`
  - Atau klik tombol **Masuk Mode Demo** di halaman login.

## Reset Data

Klik tombol **Reset Demo** pada banner paling atas untuk mengembalikan katalog dan daftar pengajuan simulasi ke kondisi awal.

---
Dibuat oleh **Riski Raditiya** untuk showcase portofolio.
