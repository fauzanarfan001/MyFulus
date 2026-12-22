# MyFulus

Aplikasi pencatat keuangan pribadi berbasis **PWA (Progressive Web App)** dengan dukungan multi mata uang, multi bahasa, dan sinkronisasi data lewat **Supabase**.

## Fitur Utama

- **Autentikasi akun** (Supabase Auth): Daftar, Login, Lupa password, dan Ganti password.
- **Jenis transaksi lengkap**: Pengeluaran, Pemasukan, Tukar Uang (dengan hitung kurs otomatis), Nabung & Tarik Tabungan per target, Hutang & Bayar Hutang, serta **Piutang & Terima Piutang** lengkap dengan tombol cepat **Bayar / Terima**.
- **Multi mata uang & Estimasi Total**: Mendukung `YER`, `SAR`, `USD`, `IDR`, `OMR`, `MYR`, `EGP`, dan `JOD`. Saldo tetap dipisah per mata uang, ditambah fitur **Estimasi Total Kekayaan** dengan kurs manual (atau ambil otomatis dari riwayat *Tukar Uang*).
- **Multi Dompet & Transfer**: Kelola dompet (Tunai, Bank, E-Wallet, dll.), lihat saldo per dompet, dan catat transfer antar dompet.
- **Ringkasan, Insight & Peringatan Anggaran**:
  - Grafik pemasukan & pengeluaran (Harian, Mingguan, Bulanan)
  - **Insight Bulanan**: rata-rata pengeluaran/hari dan perbandingan vs bulan lalu (%)
  - **Peringatan Anggaran**: banner otomatis saat kategori mencapai ≥ 80% atau melebihi batas (100%)
  - Target tabungan dengan progress bar
- **Input Cepat & Kenyamanan UI**:
  - **Mode Privasi** (ikon mata di kanan atas) untuk menyamarkan seluruh nominal saldo
  - **Preset Transaksi Cepat** (catat transaksi rutin sekali ketuk di tab Transaksi)
  - Preview angka berpemisah ribuan saat mengetik nominal
  - **Catatan/memo** dan **Foto Struk** (dikompresi otomatis & preview layar penuh)
  - **Kategori Kustom** yang langsung muncul di semua dropdown
  - Tutup sheet dengan ketuk area luar / tombol `Escape`, serta toast notifikasi & dialog konfirmasi di dalam aplikasi
- **Filter, Pencarian, Backup & Import**:
  - Filter per bulan, pencarian (termasuk catatan), filter jenis, kategori, mata uang, dan urutan (terbaru, terlama, terbesar, terkecil)
  - **Export CSV** aman (proteksi formula injection), **Backup JSON** lengkap, dan **Import JSON / CSV** (dengan preview & deteksi duplikat)
- **Transaksi Berulang**: Jadwal otomatis mingguan atau bulanan saat aplikasi dibuka.
- **4 Bahasa & 6 Tema**: Bahasa Indonesia (`id`), Bahasa Melayu (`ms`), English (`en`), dan العربية (`ar` dengan layout RTL), serta 6 pilihan tema warna.
- **PWA / Offline-ready**: Bisa dipasang ke layar utama (*Add to Home Screen*) dengan Service Worker dan ikon lengkap.

## Struktur File

| File | Keterangan |
| --- | --- |
| `index.html` | Aplikasi utama (HTML, CSS, dan JavaScript dalam satu file) |
| `manifest.json` | Konfigurasi PWA (nama, warna tema, dan daftar ikon) |
| `sw.js` | Service Worker (*network-first* dengan fallback cache untuk shell aplikasi; data Supabase tidak di-cache) |
| `icon.jpg` | Sumber logo asli |
| `icon-192.png` | Ikon PWA `192×192` (`any`) |
| `icon-512.png` | Ikon PWA `512×512` (`any`) |
| `icon-maskable-512.png` | Ikon PWA `512×512` (`maskable`) |
| `icon.png` | Ikon `apple-touch-icon` `180×180` untuk iOS |

## Tabel Supabase

Aplikasi ini menggunakan 4 tabel di Supabase (semuanya di-scope per `user_id`; pastikan **Row Level Security (RLS)** aktif agar setiap pengguna hanya dapat mengakses datanya sendiri):

- **`expenses`**: `id`, `user_id`, `title`, `category`, `amount`, `currency`, `type`, `to_amount`, `to_currency`, `created_at` *(opsional: `note`)*
- **`targets`** *(fallback ke `localStorage` jika tabel belum ada)*: `id`, `user_id`, `nama`, `jumlah`, `cur`, `created_at`
- **`budgets`** *(fallback ke `localStorage` jika tabel belum ada)*: `id`, `user_id`, `kategori`, `cur`, `jumlah` *(unique pada `user_id, kategori, cur`)*
- **`recurring`**: `id`, `user_id`, `title`, `category`, `amount`, `currency`, `type`, `freq`, `anchor_day`, `next_date`

### SQL Opsional (Migrasi Fitur Lanjutan)

Fitur **Dompet, Transfer, Kurs Manual, Kategori Kustom, Preset, Catatan, dan Foto Struk** tetap langsung berjalan via `localStorage` dan ikut tersimpan di **Backup JSON** tanpa mengubah database. Jika ingin menyinkronkan kolom `note` ke cloud dan memastikan `piutang` / `terima_piutang` diterima oleh constraint di Supabase, jalankan SQL ini di **Supabase SQL Editor**:

```sql
-- 1. Kolom catatan (otomatis terdeteksi oleh aplikasi)
ALTER TABLE public.expenses
ADD COLUMN IF NOT EXISTS note text;

-- 2. Hanya jalankan jika tabel expenses memiliki CHECK constraint pada kolom type
--    (ganti nama constraint sesuai yang ada di proyekmu bila berbeda)
-- ALTER TABLE public.expenses DROP CONSTRAINT IF EXISTS expenses_type_check;
-- ALTER TABLE public.expenses ADD CONSTRAINT expenses_type_check
--   CHECK (type IN (
--     'pengeluaran','pemasukan','tukar','nabung','tarik_tabungan',
--     'hutang','bayar_hutang','piutang','terima_piutang'
--   ));
```

## Menjalankan Secara Lokal

Karena menggunakan Service Worker dan manifest PWA, jalankan melalui server HTTP lokal (bukan membuka file langsung lewat `file://`):

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

Untuk mengarahkan ke proyek Supabase milik sendiri, ganti URL dan *publishable/anon key* di dalam `index.html` pada pemanggilan `supabase.createClient(...)`.