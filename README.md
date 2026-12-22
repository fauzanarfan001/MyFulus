# MyFulus

Aplikasi pencatat keuangan pribadi berbasis **PWA (Progressive Web App)** dengan dukungan multi mata uang, multi bahasa, dan sinkronisasi data lewat **Supabase**.

## Fitur Utama

- **Autentikasi akun** (Supabase Auth): Daftar, Login, Lupa password, dan Ganti password.
- **Jenis transaksi lengkap**: Pengeluaran, Pemasukan, Tukar Uang (dengan hitung kurs otomatis), Nabung & Tarik Tabungan per target, serta Hutang & Bayar Hutang.
- **Multi mata uang**: `YER`, `SAR`, `USD`, `IDR`, `OMR`, `MYR`, `EGP`, dan `JOD` (saldo dan ringkasan dihitung terpisah per mata uang).
- **Ringkasan & Grafik**: Grafik pemasukan/pengeluaran (Harian, Mingguan, Bulanan), total per bulan, sisa hutang, tabungan, dan breakdown pengeluaran per kategori.
- **Anggaran & Target**: Batas anggaran bulanan per kategori dan target tabungan (dengan progress bar).
- **Transaksi Berulang**: Jadwal otomatis mingguan atau bulanan saat aplikasi dibuka.
- **Filter, Pencarian & Export CSV**: Filter per bulan, cari nama/kategori, dan export CSV dengan proteksi formula injection.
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

- **`expenses`**: `id`, `user_id`, `title`, `category`, `amount`, `currency`, `type`, `to_amount`, `to_currency`, `created_at`
- **`targets`** *(fallback ke `localStorage` jika tabel belum ada)*: `id`, `user_id`, `nama`, `jumlah`, `cur`, `created_at`
- **`budgets`** *(fallback ke `localStorage` jika tabel belum ada)*: `id`, `user_id`, `kategori`, `cur`, `jumlah` *(unique pada `user_id, kategori, cur`)*
- **`recurring`**: `id`, `user_id`, `title`, `category`, `amount`, `currency`, `type`, `freq`, `anchor_day`, `next_date`

## Menjalankan Secara Lokal

Karena menggunakan Service Worker dan manifest PWA, jalankan melalui server HTTP lokal (bukan membuka file langsung lewat `file://`):

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

Untuk mengarahkan ke proyek Supabase milik sendiri, ganti URL dan *publishable/anon key* di dalam `index.html` pada pemanggilan `supabase.createClient(...)`.