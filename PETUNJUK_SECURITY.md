# MyFulus – pembaruan keamanan frontend (security-v1)

## Pemasangan
Buat backup repository GitHub terlebih dahulu. Ekstrak ZIP dan unggah `index.html`, `app.js`, dan `sw.js` ke direktori yang sama di repository MyFulus, dalam satu commit. Biarkan `manifest.json`, seluruh ikon, dan file lain yang sudah ada tetap di repository. JavaScript dipisahkan dari HTML supaya kebijakan Content Security Policy bisa menolak inline script dan inline event handler. Halaman utama masih menggunakan tema, bahasa, dan tata letak asli. Tidak ada perubahan ke database yang diperlukan oleh paket ini.

Setelah GitHub Pages selesai memublikasikan commit, buka MyFulus di browser, muat ulang, lalu uji aplikasinya. Apabila PWA lama masih menggunakan cache lama, tutup aplikasi dan buka lagi setelah service worker baru aktif. Utamakan backup JSON sebelum menangani cache; jangan hapus site data/LocalStorage karena data lokal (dompet, foto, transfer, dan sebagainya) masih digunakan.

## Yang berubah
- Kata sandi baru pada pendaftaran dan pemulihan: minimum 12 karakter; login lama tidak dibatasi minimum baru.
- Konfirmasi password saat reset, penanganan kesalahan dan logout, pesan pemulihan yang tidak mengonfirmasi keberadaan akun, pembatasan tampilan selama proses pemulihan, serta pemeriksaan identitas akun saat beberapa operasi asinkron.
- CSP melarang inline script/handler dan membatasi sumber koneksi, aset, frame serta object. Gaya CSS inline lama dipertahankan.
- Event handler dinamis menggunakan atribut data dan fungsi yang diizinkan, bukan kode dalam atribut HTML.
- Import JSON/CSV dan metadata lokal diperlakukan sebagai data tidak tepercaya, validasi mata uang, tipe, nominal, tanggal, pertukaran, kurs, dan format foto. File import maksimum 20 MB; foto maksimum 15 MB sebelum kompresi. File backup yang tidak sesuai skema ditolak sebelum import; format JSON versi 1/2 MyFulus didukung sejauh isinya memenuhi aturan. File CSV dengan struktur lama yang normal didukung; parser CSV multi-baris masih perlu penyempurnaan.
- Service Worker hanya menyimpan shell aplikasi dan library CDN yang dipakai; permintaan API Supabase tidak di-cache. Cache fallback HTML hanya untuk navigasi aplikasi, bukan permintaan script atau data.

## Pengaturan Supabase yang masih perlu diselesaikan
- Atur password minimum 12 di Supabase agar ketentuan server sama dengan frontend. Jangan ubah password lama secara paksa pada login.
- Site URL dan Redirect URL: https://fauzanarfan001.github.io/MyFulus/
- Matikan anonymous sign-ins jika tidak digunakan.
- Confirm email dan custom SMTP belum aktif berdasarkan screenshot terakhir. Untuk penggunaan umum, siapkan dan uji SMTP terlebih dahulu, baru aktifkan Confirm email, lalu uji pendaftaran dan reset dengan akun percobaan.
- Uji secure password change; bila Supabase meminta reautentikasi/nonce, UI pemulihan versi ini belum menyediakan alur nonce. Jangan aktifkan kewajiban password lama tanpa penyesuaian UI.
- Uji dua akun terpisah agar isolasi RLS dan fitur CRUD benar-benar terverifikasi.

## Checklist QA setelah deployment
- Login dengan akun lama dan pastikan saldo, riwayat, tabungan, anggaran, dompet serta tema/bahasa lama tetap terlihat.
- Tambah, edit, hapus transaksi dummy; uji transaksi tukar uang, foto, target, anggaran, kategori, preset, transfer dan transaksi berulang.
- Uji import file dummy valid dan file dengan format salah. Uji export/backup sebelum melakukan restore.
- Uji alur password reset melalui email dengan akun khusus pengujian.
- Instal/muat ulang PWA, uji offline shell dan kembali online. Jangan hapus data situs.
- Gunakan DevTools Console untuk mendeteksi pelanggaran CSP jika ada.

## Pengujian dalam paket ini
Sintaks `app.js` dan `sw.js` diperiksa dengan Node.js. Pengujian simulasi JavaScript dengan DOM dan Supabase tiruan lulus untuk panjang password pendaftaran, login akun lama, konfirmasi reset, validasi input/backup/kurs/struk, 106 referensi handler, dan perilaku cache Service Worker. Browser lokal tidak dapat dijalankan karena executable Chromium tidak tersedia, sehingga belum ada pengujian end-to-end browser atau akun produksi. Supabase yang sesungguhnya tidak dihubungi selama pengujian.

## Batasan yang belum diselesaikan
- SMTP dan verifikasi email perlu dikonfigurasi. MFA belum ditambahkan.
- Library Supabase masih dimuat dari CDN dengan versi terkunci; SRI belum ditambahkan karena hash bytes resmi belum diverifikasi. CSP adalah lapisan tambahan, bukan jaminan bebas XSS.
- Token sesi dan data keuangan lokal masih menggunakan penyimpanan lokal sesuai desain awal. Tidak ada enkripsi backup baru atau sinkronisasi penuh. File backup sensitivitas tinggi harus dijaga sendiri.
- Import/restore lengkap, pemetaan ID foto/dompet/catatan, duplikasi, transfer, integritas saldo, presisi nominal dan transaksi recurring atomik merupakan pekerjaan tahap berikutnya. Validasi import hanya membatasi data yang bisa diproses, bukan memperbaiki semua logika restore.
- Tidak ada file yang diunggah ke GitHub secara otomatis. Paket merupakan salinan baru siap diuji.
