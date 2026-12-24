if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});

const L={
id:{judul:'MyFulus',daftar:'Daftar',daftarOk:'Daftar berhasil, sekarang Login',targetBaru:'Target baru, contoh: HP',jumlahTarget:'Jumlah target',tambahTarget:'Tambah Target',filterBulan:'Filter bulan',cari:'Cari nama / kategori... (cuma buat nyari)',pengeluaran:'Pengeluaran',pemasukan:'Pemasukan',tukar:'Tukar Uang',nabung:'Nabung',hutang:'Hutang (pinjam)',bayar_hutang:'Bayar Hutang',bilik:'Masuk bilik target mana?',nama:'Nama (boleh kosong)',namaOrang:'Nama orangnya (wajib)',jumlah:'Jumlah',dapat:'Dapat jumlah',simpan:'Simpan',memuat:'Memuat...',saldo:'Saldo pegangan',tabungan:'Tabungan',total:'total',target:'Target',sisa:'Sisa',hapusTarget:'Hapus Target',sisaHutang:'Sisa Hutang',gakHutang:'Gak ada hutang',semuaBulan:'semua bulan',masuk:'masuk',keluar:'keluar',perKategori:'Pengeluaran per kategori',belum:'Belum ada',belumData:'Belum ada data',edit:'Edit',hapus:'Hapus',kurs:'Kurs',belumTarget:'Belum ada target, nabung umum',isiTarget:'Nama dan jumlah target isi dulu',isiJumlah:'Jumlah isi dulu (harus lebih dari 0)',isiOrang:'Nama orangnya isi dulu',yakinHapus:'Hapus data ini?',yakinTarget:'Hapus target ini? Data nabungnya tetep ada.',kat:{Makan:'Makan','Belanja Dapur':'Belanja Dapur',Transport:'Transport','Tempat Tinggal':'Tempat Tinggal','Listrik & Air':'Listrik & Air','Internet & Pulsa':'Internet & Pulsa',Kuliah:'Kuliah','Kitab & Buku':'Kitab & Buku','Alat Tulis':'Alat Tulis','Visa & Iqomah':'Visa & Iqomah','Paspor & Dokumen':'Paspor & Dokumen','Tiket & Perjalanan':'Tiket & Perjalanan',Kesehatan:'Kesehatan',Obat:'Obat',Pakaian:'Pakaian',Laundry:'Laundry','Kebersihan & Mandi':'Kebersihan & Mandi',Hadiah:'Hadiah','Sedekah & Zakat':'Sedekah & Zakat',Hutang:'Hutang','Kiriman Keluarga':'Kiriman Keluarga',Hiburan:'Hiburan',Olahraga:'Olahraga','Servis & Perbaikan':'Servis & Perbaikan',Lainnya:'Lainnya'}},
ms:{judul:'MyFulus',daftar:'Daftar',daftarOk:'Pendaftaran berjaya, sekarang Log Masuk',targetBaru:'Sasaran baru, contoh: HP',jumlahTarget:'Jumlah sasaran',tambahTarget:'Tambah Sasaran',filterBulan:'Tapis bulan',cari:'Cari nama / kategori... (untuk carian sahaja)',pengeluaran:'Perbelanjaan',pemasukan:'Pendapatan',tukar:'Tukar Wang',nabung:'Simpanan',hutang:'Hutang (pinjam)',bayar_hutang:'Bayar Hutang',bilik:'Masuk tabung sasaran mana?',nama:'Nama (boleh kosong)',namaOrang:'Nama orang itu (wajib)',jumlah:'Jumlah',dapat:'Jumlah diterima',simpan:'Simpan',memuat:'Memuatkan...',saldo:'Baki di tangan',tabungan:'Tabungan',total:'jumlah',target:'Sasaran',sisa:'Baki',hapusTarget:'Padam Sasaran',sisaHutang:'Baki Hutang',gakHutang:'Tiada hutang',semuaBulan:'semua bulan',masuk:'masuk',keluar:'keluar',perKategori:'Perbelanjaan ikut kategori',belum:'Belum ada',belumData:'Belum ada data',edit:'Edit',hapus:'Padam',kurs:'Kadar',belumTarget:'Belum ada sasaran, simpanan umum',isiTarget:'Isi nama dan jumlah sasaran dahulu',isiJumlah:'Isi jumlah dahulu (mesti lebih daripada 0)',isiOrang:'Isi nama orang itu dahulu',yakinHapus:'Padam data ini?',yakinTarget:'Padam sasaran ini? Data simpanan kekal.',kat:{Makan:'Makanan','Belanja Dapur':'Barang Dapur',Transport:'Pengangkutan','Tempat Tinggal':'Tempat Tinggal','Listrik & Air':'Elektrik & Air','Internet & Pulsa':'Internet & Topup',Kuliah:'Kuliah','Kitab & Buku':'Kitab & Buku','Alat Tulis':'Alat Tulis','Visa & Iqomah':'Visa & Iqomah','Paspor & Dokumen':'Pasport & Dokumen','Tiket & Perjalanan':'Tiket & Perjalanan',Kesehatan:'Kesihatan',Obat:'Ubat',Pakaian:'Pakaian',Laundry:'Dobi','Kebersihan & Mandi':'Kebersihan & Mandi',Hadiah:'Hadiah','Sedekah & Zakat':'Sedekah & Zakat',Hutang:'Hutang','Kiriman Keluarga':'Kiriman Keluarga',Hiburan:'Hiburan',Olahraga:'Sukan','Servis & Perbaikan':'Servis & Pembaikan',Lainnya:'Lain-lain'}},
en:{judul:'MyFulus',daftar:'Sign Up',daftarOk:'Sign up successful, now Login',targetBaru:'New target, e.g. Phone',jumlahTarget:'Target amount',tambahTarget:'Add Target',filterBulan:'Filter by month',cari:'Search name / category... (search only)',pengeluaran:'Expense',pemasukan:'Income',tukar:'Exchange Money',nabung:'Savings',hutang:'Debt (borrow)',bayar_hutang:'Pay Debt',bilik:'Which target pot?',nama:'Name (optional)',namaOrang:"Person's name (required)",jumlah:'Amount',dapat:'Amount received',simpan:'Save',memuat:'Loading...',saldo:'Cash balance',tabungan:'Savings',total:'total',target:'Target',sisa:'Remaining',hapusTarget:'Delete Target',sisaHutang:'Remaining Debt',gakHutang:'No debt',semuaBulan:'all months',masuk:'in',keluar:'out',perKategori:'Expenses by category',belum:'None yet',belumData:'No data yet',edit:'Edit',hapus:'Delete',kurs:'Rate',belumTarget:'No target yet, general savings',isiTarget:'Fill target name and amount first',isiJumlah:'Fill amount first (must be above 0)',isiOrang:"Fill person's name first",yakinHapus:'Delete this data?',yakinTarget:'Delete this target? Savings data stays.',kat:{Makan:'Food','Belanja Dapur':'Groceries',Transport:'Transport','Tempat Tinggal':'Housing','Listrik & Air':'Electricity & Water','Internet & Pulsa':'Internet & Credit',Kuliah:'College','Kitab & Buku':'Books','Alat Tulis':'Stationery','Visa & Iqomah':'Visa & Iqomah','Paspor & Dokumen':'Passport & Documents','Tiket & Perjalanan':'Tickets & Travel',Kesehatan:'Health',Obat:'Medicine',Pakaian:'Clothing',Laundry:'Laundry','Kebersihan & Mandi':'Hygiene',Hadiah:'Gifts','Sedekah & Zakat':'Charity & Zakat',Hutang:'Debt','Kiriman Keluarga':'Family Remittance',Hiburan:'Entertainment',Olahraga:'Sports','Servis & Perbaikan':'Service & Repair',Lainnya:'Other'}},
ar:{judul:'MyFulus',daftar:'إنشاء حساب',daftarOk:'تم إنشاء الحساب، سجل الدخول الآن',targetBaru:'هدف جديد، مثال: جوال',jumlahTarget:'مبلغ الهدف',tambahTarget:'إضافة هدف',filterBulan:'تصفية حسب الشهر',cari:'ابحث عن اسم / فئة... (للبحث فقط)',pengeluaran:'مصروف',pemasukan:'دخل',tukar:'صرف عملة',nabung:'ادخار',hutang:'دين (اقتراض)',bayar_hutang:'سداد دين',bilik:'إلى أي هدف؟',nama:'الاسم (اختياري)',namaOrang:'اسم الشخص (إلزامي)',jumlah:'المبلغ',dapat:'المبلغ المستلم',simpan:'حفظ',memuat:'جار التحميل...',saldo:'الرصيد النقدي',tabungan:'المدخرات',total:'المجموع',target:'الهدف',sisa:'المتبقي',hapusTarget:'حذف الهدف',sisaHutang:'الدين المتبقي',gakHutang:'لا يوجد دين',semuaBulan:'كل الشهور',masuk:'داخل',keluar:'خارج',perKategori:'المصروفات حسب الفئة',belum:'لا يوجد بعد',belumData:'لا توجد بيانات بعد',edit:'تعديل',hapus:'حذف',kurs:'سعر الصرف',belumTarget:'لا يوجد هدف بعد، ادخار عام',isiTarget:'املأ اسم الهدف والمبلغ أولا',isiJumlah:'املأ المبلغ أولا (أكبر من 0)',isiOrang:'املأ اسم الشخص أولا',yakinHapus:'حذف هذه البيانات؟',yakinTarget:'حذف هذا الهدف؟ بيانات الادخار تبقى.',kat:{Makan:'طعام','Belanja Dapur':'مقاضي المطبخ',Transport:'مواصلات','Tempat Tinggal':'سكن','Listrik & Air':'كهرباء وماء','Internet & Pulsa':'إنترنت وشحن',Kuliah:'دراسة','Kitab & Buku':'كتب','Alat Tulis':'قرطاسية','Visa & Iqomah':'تأشيرة وإقامة','Paspor & Dokumen':'جواز ووثائق','Tiket & Perjalanan':'تذاكر وسفر',Kesehatan:'صحة',Obat:'دواء',Pakaian:'ملابس',Laundry:'غسيل','Kebersihan & Mandi':'نظافة',Hadiah:'هدايا','Sedekah & Zakat':'صدقة وزكاة',Hutang:'دين','Kiriman Keluarga':'حوالة الأهل',Hiburan:'ترفيه',Olahraga:'رياضة','Servis & Perbaikan':'صيانة وإصلاح',Lainnya:'أخرى'}}
};
Object.assign(L.id,{batal:'Batal',isiDapat:'Isi "Dapat jumlah" dulu (harus lebih dari 0)',curSama:'Mata uang asal dan tujuan jangan sama'});
Object.assign(L.ms,{batal:'Batal',isiDapat:'Isi "Jumlah diterima" dahulu (mesti lebih daripada 0)',curSama:'Mata wang asal dan tujuan tidak boleh sama'});
Object.assign(L.en,{batal:'Cancel',isiDapat:'Fill "Amount received" first (must be above 0)',curSama:'From and to currency must be different'});
Object.assign(L.ar,{batal:'إلغاء',isiDapat:'املأ "المبلغ المستلم" أولا (أكبر من 0)',curSama:'يجب أن تختلف العملتان'});
Object.assign(L.id,{tRingkas:'Ringkasan',tTrans:'Transaksi',tTarget:'Target',tambahTx:'+ Tambah Transaksi',tambahTxPertama:'+ Tambah Transaksi Pertama',buatTarget:'+ Buat Target Baru',kosongTx:'Belum ada transaksi. Catat pemasukan atau pengeluaran pertamamu.',kosongTarget:'Belum ada target tabungan.',exportCsv:'Export CSV',keluarAkun:'Logout',eEmail:'Masukkan email yang valid',ePass:'Password minimal 6 karakter',eTgl:'Pilih tanggal yang valid',eTNama:'Nama target wajib diisi',eTJml:'Jumlah target harus lebih dari 0',judulBaru:'Transaksi Baru',judulEdit:'Edit Transaksi',tgl:'Tanggal',cari:'Cari nama atau kategori',targetBaru:'Nama target'});
Object.assign(L.en,{tRingkas:'Summary',tTrans:'Transactions',tTarget:'Targets',tambahTx:'+ Add Transaction',tambahTxPertama:'+ Add First Transaction',buatTarget:'+ New Target',kosongTx:'No transactions yet. Record your first income or expense.',kosongTarget:'No savings targets yet.',exportCsv:'Export CSV',keluarAkun:'Logout',eEmail:'Enter a valid email',ePass:'Password must be at least 6 characters',eTgl:'Pick a valid date',eTNama:'Target name is required',eTJml:'Target amount must be above 0',judulBaru:'New Transaction',judulEdit:'Edit Transaction',tgl:'Date',cari:'Search name or category',targetBaru:'Target name'});
Object.assign(L.ms,{tRingkas:'Ringkasan',tTrans:'Transaksi',tTarget:'Sasaran',tambahTx:'+ Tambah Transaksi',tambahTxPertama:'+ Tambah Transaksi Pertama',buatTarget:'+ Sasaran Baru',kosongTx:'Belum ada transaksi. Catat pendapatan atau perbelanjaan pertama anda.',kosongTarget:'Belum ada sasaran simpanan.',exportCsv:'Export CSV',keluarAkun:'Log Keluar',eEmail:'Masukkan e-mel yang sah',ePass:'Kata laluan minimum 6 aksara',eTgl:'Pilih tarikh yang sah',eTNama:'Nama sasaran wajib diisi',eTJml:'Jumlah sasaran mesti lebih daripada 0',judulBaru:'Transaksi Baru',judulEdit:'Edit Transaksi',tgl:'Tarikh',cari:'Cari nama atau kategori',targetBaru:'Nama sasaran'});
Object.assign(L.ar,{tRingkas:'الملخص',tTrans:'المعاملات',tTarget:'الأهداف',tambahTx:'+ إضافة معاملة',tambahTxPertama:'+ إضافة أول معاملة',buatTarget:'+ هدف جديد',kosongTx:'لا توجد معاملات بعد. سجل أول دخل أو مصروف.',kosongTarget:'لا توجد أهداف ادخار بعد.',exportCsv:'تصدير CSV',keluarAkun:'خروج',eEmail:'أدخل بريدا إلكترونيا صحيحا',ePass:'كلمة المرور 6 أحرف على الأقل',eTgl:'اختر تاريخا صحيحا',eTNama:'اسم الهدف مطلوب',eTJml:'مبلغ الهدف يجب أن يكون أكبر من 0',judulBaru:'معاملة جديدة',judulEdit:'تعديل المعاملة',tgl:'التاريخ',cari:'ابحث بالاسم أو الفئة',targetBaru:'اسم الهدف'});
Object.assign(L.id,{tarik_tabungan:'Tarik Tabungan',aturAnggaran:'Atur Anggaran',batasBulan:'Batas per bulan',pilihBulanBud:'Pilih bulan di filter untuk melihat anggaran.',eTarik:'Melebihi tabungan yang tersedia',tutup:'Tutup',kosongBud:'Belum ada anggaran.'});
Object.assign(L.en,{tarik_tabungan:'Withdraw Savings',aturAnggaran:'Set Budgets',batasBulan:'Monthly limit',pilihBulanBud:'Pick a month in the filter to see budgets.',eTarik:'Exceeds available savings',tutup:'Close',kosongBud:'No budgets yet.'});
Object.assign(L.ms,{tarik_tabungan:'Keluarkan Simpanan',aturAnggaran:'Tetapkan Bajet',batasBulan:'Had bulanan',pilihBulanBud:'Pilih bulan pada penapis untuk melihat bajet.',eTarik:'Melebihi simpanan yang ada',tutup:'Tutup',kosongBud:'Belum ada bajet.'});
Object.assign(L.ar,{tarik_tabungan:'سحب من الادخار',aturAnggaran:'ضبط الميزانية',batasBulan:'الحد الشهري',pilihBulanBud:'اختر شهرا في التصفية لعرض الميزانية.',eTarik:'يتجاوز المدخرات المتاحة',tutup:'إغلاق',kosongBud:'لا توجد ميزانيات بعد.'});
Object.assign(L.id,{lupa:'Lupa password?',lupaOk:'Link reset password sudah dikirim. Cek email lu.',daftarCek:'Pendaftaran berhasil. Kalau diminta, cek email untuk konfirmasi, lalu Login.',eKred:'Email atau password salah',eBelumKonf:'Email belum dikonfirmasi. Cek inbox lu.',eSudahAda:'Email sudah terdaftar. Silakan Login.',pwBaru:'Password baru',pengaturan:'Pengaturan',lJenis:'Jenis',lKat:'Kategori',totalJudul:'Total',emailPh:'Email',passPh:'Password',loginBtn:'Login',eBayar:'Melebihi sisa hutang'});
Object.assign(L.en,{lupa:'Forgot password?',lupaOk:'Reset link sent. Check your email.',daftarCek:'Sign up successful. If asked, confirm via email, then Login.',eKred:'Wrong email or password',eBelumKonf:'Email not confirmed. Check your inbox.',eSudahAda:'Email already registered. Please Login.',pwBaru:'New password',pengaturan:'Settings',lJenis:'Type',lKat:'Category',totalJudul:'Total',emailPh:'Email',passPh:'Password',loginBtn:'Login',eBayar:'Exceeds remaining debt'});
Object.assign(L.ms,{lupa:'Lupa kata laluan?',lupaOk:'Pautan tetapan semula dihantar. Semak e-mel anda.',daftarCek:'Pendaftaran berjaya. Jika diminta, sahkan melalui e-mel, kemudian Log Masuk.',eKred:'E-mel atau kata laluan salah',eBelumKonf:'E-mel belum disahkan. Semak peti masuk.',eSudahAda:'E-mel sudah didaftarkan. Sila Log Masuk.',pwBaru:'Kata laluan baharu',pengaturan:'Tetapan',lJenis:'Jenis',lKat:'Kategori',totalJudul:'Jumlah',emailPh:'E-mel',passPh:'Kata laluan',loginBtn:'Log Masuk',eBayar:'Melebihi baki hutang'});
Object.assign(L.ar,{lupa:'نسيت كلمة المرور؟',lupaOk:'تم إرسال رابط إعادة التعيين. تحقق من بريدك.',daftarCek:'تم إنشاء الحساب. إن طُلب، أكد عبر البريد ثم سجل الدخول.',eKred:'البريد أو كلمة المرور غير صحيحة',eBelumKonf:'البريد غير مؤكد. تحقق من الوارد.',eSudahAda:'البريد مسجل مسبقا. سجل الدخول.',pwBaru:'كلمة مرور جديدة',pengaturan:'الإعدادات',lJenis:'النوع',lKat:'الفئة',totalJudul:'المجموع',emailPh:'البريد الإلكتروني',passPh:'كلمة المرور',loginBtn:'دخول',eBayar:'يتجاوز الدين المتبقي'});
Object.assign(L.id,{berulang:'Transaksi Berulang',tiapBulan:'Tiap bulan',tiapMinggu:'Tiap minggu',berikutnya:'Berikutnya',mulaiTgl:'Mulai tanggal',ulangi:'Ulangi',kosongBerulang:'Belum ada transaksi berulang.',noDbBerulang:'Fitur ini butuh tabel "recurring" di Supabase. Jalankan SQL-nya dulu.',grafJudul:'Pengeluaran 6 bulan terakhir',grafKosong:'Belum ada pengeluaran.'});
Object.assign(L.en,{berulang:'Recurring Transactions',tiapBulan:'Monthly',tiapMinggu:'Weekly',berikutnya:'Next',mulaiTgl:'Start date',ulangi:'Repeat',kosongBerulang:'No recurring transactions yet.',noDbBerulang:'This feature needs a "recurring" table in Supabase. Run the SQL first.',grafJudul:'Expenses, last 6 months',grafKosong:'No expenses yet.'});
Object.assign(L.ms,{berulang:'Transaksi Berulang',tiapBulan:'Setiap bulan',tiapMinggu:'Setiap minggu',berikutnya:'Seterusnya',mulaiTgl:'Tarikh mula',ulangi:'Ulang',kosongBerulang:'Belum ada transaksi berulang.',noDbBerulang:'Ciri ini memerlukan jadual "recurring" di Supabase. Jalankan SQL dahulu.',grafJudul:'Perbelanjaan 6 bulan terakhir',grafKosong:'Belum ada perbelanjaan.'});
Object.assign(L.ar,{berulang:'معاملات متكررة',tiapBulan:'كل شهر',tiapMinggu:'كل أسبوع',berikutnya:'التالي',mulaiTgl:'تاريخ البدء',ulangi:'التكرار',kosongBerulang:'لا توجد معاملات متكررة بعد.',noDbBerulang:'هذه الميزة تحتاج جدول "recurring" في Supabase. شغّل SQL أولا.',grafJudul:'المصروفات لآخر 6 أشهر',grafKosong:'لا توجد مصروفات بعد.'});
Object.assign(L.id,{selisih:'Selisih',gHarian:'Harian',gMingguan:'Mingguan',gBulanan:'Bulanan',secLain:'Tukar, Tabungan & Hutang',grafJudul:'Pemasukan & Pengeluaran',grafKosong:'Belum ada pemasukan atau pengeluaran.',lBahasa:'Bahasa',lTema:'Tema'});
Object.assign(L.en,{selisih:'Net',gHarian:'Daily',gMingguan:'Weekly',gBulanan:'Monthly',secLain:'Exchange, Savings & Debt',grafJudul:'Income & Expenses',grafKosong:'No income or expenses yet.',lBahasa:'Language',lTema:'Theme'});
Object.assign(L.ms,{selisih:'Beza',gHarian:'Harian',gMingguan:'Mingguan',gBulanan:'Bulanan',secLain:'Tukar, Simpanan & Hutang',grafJudul:'Pendapatan & Perbelanjaan',grafKosong:'Belum ada pendapatan atau perbelanjaan.',lBahasa:'Bahasa',lTema:'Tema'});
Object.assign(L.ar,{selisih:'الفرق',gHarian:'يومي',gMingguan:'أسبوعي',gBulanan:'شهري',secLain:'صرف وادخار وديون',grafJudul:'الدخل والمصروفات',grafKosong:'لا يوجد دخل أو مصروفات بعد.',lBahasa:'اللغة',lTema:'المظهر'});
Object.assign(L.id,{
piutang:'Piutang (pinjamkan)',terima_piutang:'Terima Piutang',sisaPiutang:'Sisa Piutang',gakPiutang:'Tidak ada piutang',eTerima:'Melebihi sisa piutang',bayarCepat:'Bayar',terimaCepat:'Terima',
privasi:'Sembunyikan saldo',dompet:'Dompet',dompetJudul:'Dompet & Transfer',dompetTunai:'Tunai',saldoDompet:'Saldo per Dompet',tambahDompet:'Tambah dompet baru',dPh:'Contoh: Bank / E-Wallet',dAda:'Dompet sudah ada',dMin:'Minimal harus ada 1 dompet',dHapusOk:'Hapus dompet ini? Transaksi lama tetap ada.',
trJudul:'Transfer Antar Dompet',trDari:'Dari',trKe:'Ke',trSama:'Dompet asal dan tujuan harus berbeda',trBtn:'Transfer',trOk:'Transfer tersimpan',trRiwayat:'Riwayat Transfer',
katJudul:'Kategori Kustom',tambahKat:'Nama kategori baru',kPh:'Contoh: Kopi / Paket Data',kAda:'Kategori sudah ada',kKosong:'Belum ada kategori kustom.',
kursJudul:'Estimasi Total & Kurs Manual',baseCur:'Mata uang utama',kursHint:'Isi nilai 1 mata uang asing dalam mata uang utama. Data disinkronkan ke akun ini.',autoKurs:'Ambil dari riwayat Tukar Uang',autoKursOk:'Kurs diperbarui dari riwayat',autoKursNo:'Belum ada riwayat Tukar Uang yang cocok',simpanKurs:'Simpan Kurs',kursOk:'Kurs tersimpan',estimasi:'Estimasi Total Kekayaan',belumKurs:'Belum ada kurs untuk',
insightJudul:'Insight Bulanan',rataHari:'Rata-rata keluar/hari',vsLalu:'vs bulan lalu',
alertJudul:'Peringatan Anggaran',alertOver:'Melebihi anggaran!',alertWarn:'Hampir mencapai batas',
presetJudul:'Preset Transaksi Cepat',presetHint:'Tambahkan transaksi rutin supaya bisa dicatat sekali ketuk di tab Transaksi.',presetBtn:'Jadikan Preset Cepat',presetNama:'Nama preset',presetPh:'Contoh: Makan siang',presetAdd:'Tambah Preset',presetOk:'Preset tersimpan',presetKosong:'Belum ada preset.',presetChip:'+ Preset',
catatan:'Catatan (opsional)',catatanPh:'Catatan / keterangan tambahan',foto:'Foto struk (opsional)',fotoHapus:'Hapus Foto',fotoLihat:'Foto',fotoBesar:'Foto terlalu besar untuk disimpan lokal',
backupJudul:'Backup & Import Data',backupBtn:'Backup / Import',backupDesc:'Unduh seluruh data sebagai JSON lengkap (termasuk dompet, kurs, kategori kustom, preset, catatan & foto) atau import dari JSON/CSV.',expJson:'Download Backup JSON',impFile:'Import Backup JSON atau CSV',impBtn:'Import Sekarang',impSiap:'Siap import',impOk:'Import selesai',impGagal:'File tidak valid',impTx:'transaksi',impNoData:'Tidak ada data baru untuk diimport',
fJenisAll:'Semua jenis',fKatAll:'Semua kategori',fCurAll:'Semua mata uang',uBaru:'Terbaru',uLama:'Terlama',uBesar:'Nominal terbesar',uKecil:'Nominal terkecil',
cfJudul:'Konfirmasi',cfYa:'Ya',tersimpan:'Tersimpan',dihapus:'Dihapus',
secPiu:'Piutang'
});
Object.assign(L.en,{
piutang:'Receivable (lend)',terima_piutang:'Collect Receivable',sisaPiutang:'Remaining Receivables',gakPiutang:'No receivables',eTerima:'Exceeds remaining receivable',bayarCepat:'Pay',terimaCepat:'Collect',
privasi:'Hide balances',dompet:'Wallet',dompetJudul:'Wallets & Transfers',dompetTunai:'Cash',saldoDompet:'Balance by Wallet',tambahDompet:'Add new wallet',dPh:'e.g. Bank / E-Wallet',dAda:'Wallet already exists',dMin:'At least 1 wallet is required',dHapusOk:'Delete this wallet? Existing transactions remain.',
trJudul:'Transfer Between Wallets',trDari:'From',trKe:'To',trSama:'Source and destination wallets must differ',trBtn:'Transfer',trOk:'Transfer saved',trRiwayat:'Transfer History',
katJudul:'Custom Categories',tambahKat:'New category name',kPh:'e.g. Coffee / Data Plan',kAda:'Category already exists',kKosong:'No custom categories yet.',
kursJudul:'Net Worth & Manual Rates',baseCur:'Base currency',kursHint:'Enter how much 1 foreign unit equals in your base currency. Synced to this account.',autoKurs:'Use latest Exchange history',autoKursOk:'Rates updated from history',autoKursNo:'No matching Exchange history found',simpanKurs:'Save Rates',kursOk:'Rates saved',estimasi:'Estimated Net Worth',belumKurs:'No rate set for',
insightJudul:'Monthly Insights',rataHari:'Avg daily spend',vsLalu:'vs last month',
alertJudul:'Budget Alert',alertOver:'Over budget!',alertWarn:'Approaching limit',
presetJudul:'Quick Transaction Presets',presetHint:'Add frequent transactions for one-tap logging on the Transactions tab.',presetBtn:'Save as Quick Preset',presetNama:'Preset name',presetPh:'e.g. Lunch',presetAdd:'Add Preset',presetOk:'Preset saved',presetKosong:'No presets yet.',presetChip:'+ Preset',
catatan:'Note (optional)',catatanPh:'Extra note / details',foto:'Receipt photo (optional)',fotoHapus:'Remove Photo',fotoLihat:'Photo',fotoBesar:'Photo is too large for local storage',
backupJudul:'Backup & Import Data',backupBtn:'Backup / Import',backupDesc:'Download all data as JSON (including wallets, rates, custom categories, presets, notes & photos) or import from JSON/CSV.',expJson:'Download JSON Backup',impFile:'Import JSON or CSV',impBtn:'Import Now',impSiap:'Ready to import',impOk:'Import complete',impGagal:'Invalid file',impTx:'transactions',impNoData:'No new data to import',
fJenisAll:'All types',fKatAll:'All categories',fCurAll:'All currencies',uBaru:'Newest',uLama:'Oldest',uBesar:'Largest amount',uKecil:'Smallest amount',
cfJudul:'Confirm',cfYa:'Yes',tersimpan:'Saved',dihapus:'Deleted',
secPiu:'Receivables'
});
Object.assign(L.ms,{
piutang:'Piutang (bagi pinjam)',terima_piutang:'Terima Piutang',sisaPiutang:'Baki Piutang',gakPiutang:'Tiada piutang',eTerima:'Melebihi baki piutang',bayarCepat:'Bayar',terimaCepat:'Terima',
privasi:'Sembunyi baki',dompet:'Dompet',dompetJudul:'Dompet & Pindahan',dompetTunai:'Tunai',saldoDompet:'Baki ikut Dompet',tambahDompet:'Tambah dompet baru',dPh:'Contoh: Bank / E-Wallet',dAda:'Dompet sudah ada',dMin:'Sekurang-kurangnya 1 dompet diperlukan',dHapusOk:'Padam dompet ini? Transaksi lama kekal.',
trJudul:'Pindahan Antara Dompet',trDari:'Dari',trKe:'Ke',trSama:'Dompet asal dan tujuan mesti berbeza',trBtn:'Pindah',trOk:'Pindahan disimpan',trRiwayat:'Sejarah Pindahan',
katJudul:'Kategori Tersuai',tambahKat:'Nama kategori baru',kPh:'Contoh: Kopi / Pelan Data',kAda:'Kategori sudah ada',kKosong:'Belum ada kategori tersuai.',
kursJudul:'Anggaran Jumlah & Kadar Manual',baseCur:'Mata wang utama',kursHint:'Masukkan nilai 1 mata wang asing dalam mata wang utama. Disegerakkan ke akaun ini.',autoKurs:'Ambil dari sejarah Tukar Wang',autoKursOk:'Kadar dikemas kini dari sejarah',autoKursNo:'Tiada sejarah Tukar Wang yang sepadan',simpanKurs:'Simpan Kadar',kursOk:'Kadar disimpan',estimasi:'Anggaran Jumlah Harta',belumKurs:'Tiada kadar untuk',
insightJudul:'Ringkasan Bulanan',rataHari:'Purata belanja/hari',vsLalu:'vs bulan lepas',
alertJudul:'Amaran Bajet',alertOver:'Melebihi bajet!',alertWarn:'Hampir had',
presetJudul:'Preset Transaksi Pantas',presetHint:'Tambah transaksi kerap untuk rekod satu ketik di tab Transaksi.',presetBtn:'Simpan jadi Preset',presetNama:'Nama preset',presetPh:'Contoh: Makan tengah hari',presetAdd:'Tambah Preset',presetOk:'Preset disimpan',presetKosong:'Belum ada preset.',presetChip:'+ Preset',
catatan:'Nota (pilihan)',catatanPh:'Nota / keterangan tambahan',foto:'Foto resit (pilihan)',fotoHapus:'Padam Foto',fotoLihat:'Foto',fotoBesar:'Foto terlalu besar untuk storan tempatan',
backupJudul:'Sandaran & Import Data',backupBtn:'Backup / Import',backupDesc:'Muat turun semua data sebagai JSON lengkap atau import dari JSON/CSV.',expJson:'Muat Turun Sandaran JSON',impFile:'Import JSON atau CSV',impBtn:'Import Sekarang',impSiap:'Sedia diimport',impOk:'Import selesai',impGagal:'Fail tidak sah',impTx:'transaksi',impNoData:'Tiada data baru untuk diimport',
fJenisAll:'Semua jenis',fKatAll:'Semua kategori',fCurAll:'Semua mata wang',uBaru:'Terbaru',uLama:'Terlama',uBesar:'Jumlah terbesar',uKecil:'Jumlah terkecil',
cfJudul:'Pengesahan',cfYa:'Ya',tersimpan:'Disimpan',dihapus:'Dipadam',
secPiu:'Piutang'
});
Object.assign(L.ar,{
piutang:'إقراض (لنا عند الناس)',terima_piutang:'تحصيل إقراض',sisaPiutang:'المبالغ المستحقة لنا',gakPiutang:'لا توجد مستحقات',eTerima:'يتجاوز المبلغ المستحق',bayarCepat:'سداد',terimaCepat:'تحصيل',
privasi:'إخفاء الرصيد',dompet:'المحفظة',dompetJudul:'المحافظ والتحويل',dompetTunai:'نقدي',saldoDompet:'الرصيد حسب المحفظة',tambahDompet:'إضافة محفظة جديدة',dPh:'مثال: بنك / محفظة إلكترونية',dAda:'المحفظة موجودة بالفعل',dMin:'يجب وجود محفظة واحدة على الأقل',dHapusOk:'حذف هذه المحفظة؟ المعاملات السابقة تبقى.',
trJudul:'تحويل بين المحافظ',trDari:'من',trKe:'إلى',trSama:'يجب أن تختلف المحفظتان',trBtn:'تحويل',trOk:'تم حفظ التحويل',trRiwayat:'سجل التحويلات',
katJudul:'فئات مخصصة',tambahKat:'اسم الفئة الجديدة',kPh:'مثال: قهوة / باقة إنترنت',kAda:'الفئة موجودة بالفعل',kKosong:'لا توجد فئات مخصصة بعد.',
kursJudul:'صافي الثروة وأسعار الصرف',baseCur:'العملة الأساسية',kursHint:'أدخل قيمة 1 وحدة أجنبية بالعملة الأساسية. تتم مزامنته مع هذا الحساب.',autoKurs:'أخذ من سجل الصرف',autoKursOk:'تم التحديث من السجل',autoKursNo:'لا يوجد سجل صرف مطابق',simpanKurs:'حفظ الأسعار',kursOk:'تم حفظ الأسعار',estimasi:'إجمالي الثروة التقديري',belumKurs:'لا يوجد سعر لـ',
insightJudul:'ملخص شهري',rataHari:'متوسط الصرف/يوم',vsLalu:'مقارنة بالشهر الماضي',
alertJudul:'تنبيه الميزانية',alertOver:'تجاوز الميزانية!',alertWarn:'اقترب من الحد',
presetJudul:'اختصارات المعاملات السريعة',presetHint:'أضف معاملاتك المتكررة لتسجيلها بنقرة واحدة في تبويب المعاملات.',presetBtn:'حفظ كاختصار سريع',presetNama:'اسم الاختصار',presetPh:'مثال: غداء',presetAdd:'إضافة اختصار',presetOk:'تم حفظ الاختصار',presetKosong:'لا توجد اختصارات بعد.',presetChip:'+ اختصار',
catatan:'ملاحظة (اختياري)',catatanPh:'تفاصيل إضافية',foto:'صورة الإيصال (اختياري)',fotoHapus:'حذف الصورة',fotoLihat:'صورة',fotoBesar:'الصورة كبيرة جدا للتخزين المحلي',
backupJudul:'النسخ الاحتياطي والاستيراد',backupBtn:'نسخ / استيراد',backupDesc:'تنزيل جميع البيانات بصيغة JSON كاملة أو الاستيراد من JSON/CSV.',expJson:'تنزيل نسخة JSON',impFile:'استيراد JSON أو CSV',impBtn:'استيراد الآن',impSiap:'جاهز للاستيراد',impOk:'اكتمل الاستيراد',impGagal:'ملف غير صالح',impTx:'معاملات',impNoData:'لا توجد بيانات جديدة للاستيراد',
fJenisAll:'كل الأنواع',fKatAll:'كل الفئات',fCurAll:'كل العملات',uBaru:'الأحدث',uLama:'الأقدم',uBesar:'الأكبر مبلغا',uKecil:'الأصغر مبلغا',
cfJudul:'تأكيد',cfYa:'نعم',tersimpan:'تم الحفظ',dihapus:'تم الحذف',
secPiu:'مستحقات'
});
Object.entries({"id": {"ePass": "Password wajib diisi", "newPassMin": "Password baru minimal 12 karakter", "authFail": "Permintaan autentikasi gagal. Periksa koneksi lalu coba lagi.", "authRate": "Terlalu banyak permintaan. Coba kembali nanti.", "resetNeutral": "Jika alamat terdaftar, instruksi pemulihan akan dikirim melalui email.", "signupNeutral": "Ikuti instruksi yang dikirim melalui email jika diperlukan, atau coba login.", "pwAgain": "Ulangi password baru", "pwMismatch": "Password baru tidak sama", "pwExpired": "Sesi pemulihan berakhir. Minta link reset yang baru.", "pwOk": "Password berhasil diperbarui. Silakan login kembali.", "importInvalid": "File atau data tidak sesuai format MyFulus. Tidak ada data yang diubah.", "importPartial": "Import belum selesai. Transaksi yang berhasil: "}, "en": {"ePass": "Enter your password", "newPassMin": "New passwords must have at least 12 characters", "authFail": "Authentication request failed. Check your connection and try again.", "authRate": "Too many requests. Try again later.", "resetNeutral": "If the address is registered, recovery instructions will be sent by email.", "signupNeutral": "Follow the email instructions if required, or try signing in.", "pwAgain": "Confirm new password", "pwMismatch": "Passwords do not match", "pwExpired": "Recovery session expired. Request a new reset link.", "pwOk": "Password updated. Please sign in again.", "importInvalid": "Invalid MyFulus file or data. No data was changed.", "importPartial": "Import incomplete. Transactions saved: "}, "ms": {"ePass": "Kata laluan wajib diisi", "newPassMin": "Kata laluan baharu minimum 12 aksara", "authFail": "Permintaan pengesahan gagal. Semak sambungan dan cuba lagi.", "authRate": "Terlalu banyak permintaan. Cuba lagi kemudian.", "resetNeutral": "Jika alamat berdaftar, arahan pemulihan akan dihantar melalui e-mel.", "signupNeutral": "Ikut arahan e-mel jika perlu atau cuba log masuk.", "pwAgain": "Ulang kata laluan baharu", "pwMismatch": "Kata laluan tidak sama", "pwExpired": "Sesi pemulihan tamat. Minta pautan tetapan semula baharu.", "pwOk": "Kata laluan dikemas kini. Sila log masuk semula.", "importInvalid": "Fail atau data MyFulus tidak sah. Tiada data diubah.", "importPartial": "Import tidak lengkap. Transaksi disimpan: "}, "ar": {"ePass": "أدخل كلمة المرور", "newPassMin": "كلمة المرور الجديدة 12 حرفًا على الأقل", "authFail": "فشل طلب المصادقة. تحقق من الاتصال ثم حاول مجددًا.", "authRate": "طلبات كثيرة. حاول لاحقًا.", "resetNeutral": "إذا كان البريد مسجلاً، ستصلك تعليمات الاسترداد.", "signupNeutral": "اتبع تعليمات البريد إن لزم أو حاول تسجيل الدخول.", "pwAgain": "تأكيد كلمة المرور الجديدة", "pwMismatch": "كلمتا المرور غير متطابقتين", "pwExpired": "انتهت جلسة الاسترداد. اطلب رابطًا جديدًا.", "pwOk": "تم تحديث كلمة المرور. سجل الدخول مجددًا.", "importInvalid": "ملف أو بيانات غير صالحة. لم تتغير البيانات.", "importPartial": "الاستيراد غير مكتمل. المعاملات المحفوظة: "}}).forEach(([k,v])=>Object.assign(L[k],v));
const RELIABILITY_TEXT={
 id:{syncLoading:'Memuat data dari cloud…',syncError:'Sinkronisasi gagal. Data terakhir mungkin belum lengkap. Muat ulang sebelum mengubah data.',syncReady:'Data cloud berhasil dimuat',syncRetry:'Sinkronkan ulang',syncWait:'Tunggu sinkronisasi selesai dahulu.',recurringError:'Transaksi berulang belum diproses. Periksa migrasi SQL dan sinkronkan ulang.',localOnly:'Dompet, transfer, preset, kurs dan foto tersimpan di perangkat ini; buat backup JSON.',walletUsed:'Dompet masih digunakan oleh transaksi, transfer atau preset.',storageError:'Penyimpanan perangkat gagal. Backup data dan periksa ruang penyimpanan.',saveConflict:'Transaksi tidak ditemukan atau berbeda. Sinkronkan ulang sebelum mencoba lagi.',importScope:'Impor menggabungkan transaksi dan data lokal (bukan menimpa). Target dan anggaran yang belum ada ikut dipulihkan. Jadwal berulang tidak dipulihkan otomatis.',importDone:'Transaksi dan metadata berhasil diproses.',importPartial2:'Impor belum lengkap. Sinkronkan ulang lalu ulangi file yang sama.',retrySame:'Jika penyimpanan belum pasti, ulangi formulir yang sama setelah sinkronisasi.',noMixedSort:'Urutan nominal dibandingkan dalam mata uang yang sama.',backupIncomplete:'Backup belum dibuat karena data cloud belum lengkap.'},
 en:{syncLoading:'Loading cloud data…',syncError:'Sync failed. Last loaded data may be incomplete. Refresh before editing.',syncReady:'Cloud data loaded',syncRetry:'Sync again',syncWait:'Wait until sync finishes.',recurringError:'Recurring transactions were not processed. Check SQL migration and sync again.',localOnly:'Wallets, transfers, presets, rates and photos are device-local; export a JSON backup.',walletUsed:'Wallet is used by a transaction, transfer or preset.',storageError:'Device storage failed. Back up data and check available space.',saveConflict:'Transaction missing or changed. Sync again before retrying.',importScope:'Import merges transactions and local metadata. Missing targets and budgets are restored. Recurring schedules are not restored automatically.',importDone:'Transactions and metadata processed.',importPartial2:'Import incomplete. Sync and retry the same file.',retrySame:'If save is uncertain, sync and retry the same form.',noMixedSort:'Amounts are sorted within each currency.',backupIncomplete:'Backup not created because cloud data is incomplete.'},
 ms:{syncLoading:'Memuatkan data awan…',syncError:'Penyegerakan gagal. Data terakhir mungkin tidak lengkap. Segerakkan sebelum mengubah data.',syncReady:'Data awan dimuatkan',syncRetry:'Segerakkan semula',syncWait:'Tunggu penyegerakan selesai.',recurringError:'Transaksi berulang belum diproses. Semak migrasi SQL dan segerakkan semula.',localOnly:'Dompet, pindahan, preset, kadar dan foto disimpan pada peranti ini; eksport sandaran JSON.',walletUsed:'Dompet masih digunakan oleh transaksi, pindahan atau preset.',storageError:'Storan peranti gagal. Buat sandaran dan semak ruang.',saveConflict:'Transaksi tiada atau berubah. Segerakkan semula.',importScope:'Import menggabungkan transaksi dan data tempatan. Sasaran dan bajet yang tiada dipulihkan. Jadual berulang tidak dipulihkan automatik.',importDone:'Transaksi dan metadata diproses.',importPartial2:'Import belum lengkap. Segerakkan dan ulang fail yang sama.',retrySame:'Jika simpanan belum pasti, segerakkan dan ulang borang yang sama.',noMixedSort:'Amaun disusun dalam mata wang yang sama.',backupIncomplete:'Sandaran tidak dibuat kerana data awan tidak lengkap.'},
 ar:{syncLoading:'جار تحميل بيانات السحابة…',syncError:'فشلت المزامنة. قد تكون البيانات غير مكتملة. أعد المزامنة قبل التعديل.',syncReady:'تم تحميل بيانات السحابة',syncRetry:'إعادة المزامنة',syncWait:'انتظر اكتمال المزامنة.',recurringError:'لم تعالج المعاملات المتكررة. تحقق من ترحيل SQL وأعد المزامنة.',localOnly:'المحافظ والتحويلات والاختصارات والأسعار والصور محفوظة على هذا الجهاز؛ صدّر نسخة JSON.',walletUsed:'المحفظة مستخدمة في معاملة أو تحويل أو اختصار.',storageError:'فشل تخزين الجهاز. احفظ نسخة احتياطية وتحقق من المساحة.',saveConflict:'المعاملة غير موجودة أو تغيرت. أعد المزامنة.',importScope:'يدمج الاستيراد المعاملات والبيانات المحلية. تستعاد الأهداف والميزانيات المفقودة. لا تستعاد الجداول المتكررة تلقائيا.',importDone:'تمت معالجة المعاملات والبيانات.',importPartial2:'الاستيراد غير مكتمل. أعد المزامنة ونفس الملف.',retrySame:'إذا لم يتأكد الحفظ، أعد المزامنة والنموذج نفسه.',noMixedSort:'ترتب المبالغ ضمن العملة نفسها.',backupIncomplete:'لم تنشأ النسخة لأن بيانات السحابة غير مكتملة.'}
};
for(const k of Object.keys(RELIABILITY_TEXT))Object.assign(L[k],RELIABILITY_TEXT[k]);
const CLOUD_TEXT={
 id:{cloudHint:'Dompet, transfer, kategori, preset, kurs, catatan, dan foto tersimpan di cloud akun ini.',cloudLegacy:'Ada data lokal lama di perangkat ini. Unduh salinannya atau gabungkan data yang belum ada ke cloud.',cloudMerge:'Gabungkan data lokal lama',cloudDownload:'Unduh salinan data lokal lama',cloudMergeAsk:'Gabungkan data lokal lama yang belum ada ke cloud? Data cloud yang sudah ada tidak ditimpa. Data lama bisa termasuk item yang pernah dihapus.',cloudConflict:'Perubahan belum terkonfirmasi. Sinkronkan ulang, periksa data terbaru sebelum mencoba lagi.',cloudMergeOK:'Data lokal lama sudah diperiksa dan digabungkan.',cloudBusy:'Menyimpan ke cloud…',cloudSeed:'Memigrasikan data lokal ke cloud…',cloudStaleEdit:'Data berubah sejak formulir dibuka. Tutup lalu buka ulang transaksi.',cloudLocalCopy:'Salinan lokal lama masih tersimpan di perangkat ini.'},
 en:{cloudHint:'Wallets, transfers, categories, presets, rates, notes and photos are synced to this account.',cloudLegacy:'This device has older local data. Download a copy or merge missing items into the cloud.',cloudMerge:'Merge older local data',cloudDownload:'Download local data copy',cloudMergeAsk:'Merge missing old local data into cloud? Existing cloud data is not overwritten. Previously deleted items might be restored.',cloudConflict:'Change not confirmed. Sync again and check the latest data before retrying.',cloudMergeOK:'Older local data checked and merged.',cloudBusy:'Saving to cloud…',cloudSeed:'Migrating local data to cloud…',cloudStaleEdit:'Data changed since this form was opened. Reopen the transaction before editing.',cloudLocalCopy:'The old local copy remains on this device.'},
 ms:{cloudHint:'Dompet, pindahan, kategori, preset, kadar, nota dan foto disegerakkan ke akaun ini.',cloudLegacy:'Peranti ini mempunyai data tempatan lama. Muat turun salinan atau gabungkan item yang tiada ke awan.',cloudMerge:'Gabungkan data tempatan lama',cloudDownload:'Muat turun salinan data tempatan',cloudMergeAsk:'Gabungkan data lama yang tiada ke awan? Data awan sedia ada tidak ditulis ganti. Item yang pernah dipadam mungkin dipulihkan.',cloudConflict:'Perubahan belum disahkan. Segerakkan dan semak sebelum mencuba lagi.',cloudMergeOK:'Data tempatan lama disemak dan digabungkan.',cloudBusy:'Menyimpan ke awan…',cloudSeed:'Memindahkan data tempatan ke awan…',cloudStaleEdit:'Data berubah sejak borang dibuka. Buka semula transaksi.',cloudLocalCopy:'Salinan tempatan lama masih tersimpan pada peranti.'},
 ar:{cloudHint:'تتم مزامنة المحافظ والتحويلات والفئات والاختصارات والأسعار والملاحظات والصور مع هذا الحساب.',cloudLegacy:'توجد بيانات محلية قديمة. نزّل نسخة منها أو ادمج العناصر المفقودة في السحابة.',cloudMerge:'دمج البيانات المحلية القديمة',cloudDownload:'تنزيل نسخة البيانات المحلية',cloudMergeAsk:'دمج العناصر المحلية المفقودة؟ لن تستبدل البيانات السحابية الموجودة وقد تستعاد عناصر سبق حذفها.',cloudConflict:'لم يتأكد الحفظ. أعد المزامنة وتحقق من البيانات قبل المحاولة مجددا.',cloudMergeOK:'تم فحص البيانات القديمة ودمجها.',cloudBusy:'جار الحفظ في السحابة…',cloudSeed:'جار نقل البيانات المحلية إلى السحابة…',cloudStaleEdit:'تغيرت البيانات منذ فتح النموذج. أعد فتح المعاملة.',cloudLocalCopy:'لا تزال النسخة المحلية القديمة على هذا الجهاز.'}
};
for(const k of Object.keys(CLOUD_TEXT))Object.assign(L[k],CLOUD_TEXT[k]);
const PERF_TEXT={
 id:{moreRows:'Tampilkan lebih banyak',photoLoading:'Memuat foto struk…',photoError:'Foto tidak dapat dimuat. Sinkronkan atau coba lagi.',photoOpen:'Lihat foto struk',backupPreparing:'Menyiapkan backup lengkap…',backupPhotoError:'Backup belum selesai. Foto atau data berubah/gagal dimuat. Coba lagi.'},
 en:{moreRows:'Show more',photoLoading:'Loading receipt…',photoError:'Receipt cannot be loaded. Sync or try again.',photoOpen:'View receipt',backupPreparing:'Preparing full backup…',backupPhotoError:'Backup not completed. Data or receipts changed or failed to load. Try again.'},
 ms:{moreRows:'Tunjukkan lagi',photoLoading:'Memuat foto resit…',photoError:'Foto gagal dimuat. Segerakkan atau cuba lagi.',photoOpen:'Lihat foto resit',backupPreparing:'Menyediakan sandaran lengkap…',backupPhotoError:'Sandaran belum selesai. Data atau foto berubah atau gagal dimuat. Cuba lagi.'},
 ar:{moreRows:'عرض المزيد',photoLoading:'جار تحميل صورة الإيصال…',photoError:'تعذر تحميل الصورة. أعد المزامنة أو حاول مجددا.',photoOpen:'عرض صورة الإيصال',backupPreparing:'جار إعداد النسخة الاحتياطية الكاملة…',backupPhotoError:'لم تكتمل النسخة الاحتياطية. تغيرت البيانات أو تعذر تحميلها. حاول مجددا.'}
};
for(const k of Object.keys(PERF_TEXT))Object.assign(L[k],PERF_TEXT[k]);
let lang=localStorage.getItem('bahasa');
if(!Object.hasOwn(L,lang))lang='id';
const t=k=>(Object.hasOwn(L[lang],k)?L[lang][k]:Object.hasOwn(L.id,k)?L.id[k]:String(k));
const BUD_DEF={'Makan YER':20000,'Belanja Dapur YER':10000,'Transport YER':5000};
let B={},bDb=false,bRows=[];
let R=[],rDb=false,grafCur=null,grafMode='bulanan';
if(!window.supabase){
document.getElementById('authMsg').textContent='Gagal memuat library. Cek koneksi internet lalu muat ulang.';
throw new Error('supabase-js tidak termuat');
}
const db=supabase.createClient(
'https://wqfogkgkrqtnummzoveb.supabase.co',
'sb_publishable_mdU4Ly9j9n16P84dXQTt8A_OWphJJIE');
let D=[],editId=null,user=null,saving=false;
let dataReady=false,loading=false,loadEpoch=0,syncState='syncLoading',newTxId=null,recurringWarning=false;
let cloudRev=null,editRev=null,legacyAvailable=false,legacyPresent=false,legacyChecked=false;
// In-memory, account-scoped receipt flags and a bounded image cache. No image cache on disk.
const RECEIPT_CACHE=new Map();
let photoSeq=0,photoBusy=false,photoInputSeq=0,photoInputBusy=false,searchTimer=null;
const LIST_STEP=50;
let listLimits={},listFilterKey='';
const $=id=>document.getElementById(id);
const cap=s=>String(s||'Lainnya').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
const katTeks=v=>Object.hasOwn(L[lang].kat,cap(v))?L[lang].kat[cap(v)]:cap(v);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tglLokal=v=>{
if(!v)return '';
let d=new Date(v);
if(isNaN(d))return String(v).slice(0,10);
return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
};
const hariIni=()=>tglLokal(new Date());
function tglValid(s){
if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
let [y,m,d]=s.split('-').map(Number),dt=new Date(y,m-1,d);
return dt.getFullYear()==y&&dt.getMonth()==m-1&&dt.getDate()==d;
}
// tampilkan/hapus pesan error inline di bawah input; true kalau tidak ada error
function E(id,msg){
$('e_'+id).textContent=msg||'';
$(id).classList.toggle('bad',!!msg);
return !msg;
}
const TEMA={
gelap:{bg:'#1c2330',card:'#252e3f',item:'#212a39',input:'#2d3749',text:'#e9eef5',border:'#3b4659',muted:'#98a5b8',btn:'#f0a93b',btnt:'#261a05',abu:'#374151',acc2:'#f0a93b',in:'#6fd1a0',out:'#ff8a80',track:'#3b4659',danger:'#ff8a80'},
terang:{bg:'#eef0ee',card:'#ffffff',item:'#ffffff',input:'#ffffff',text:'#17201d',border:'#d4d9d4',muted:'#66726c',btn:'#1d3f8f',btnt:'#ffffff',abu:'#9ca3af',acc2:'#e0a100',in:'#17794c',out:'#c0392f',track:'#d9dfd9',danger:'#c0392f'},
biru:{bg:'#0e2f3d',card:'#15414f',item:'#123846',input:'#1a4a5a',text:'#e6f5f7',border:'#2a6272',muted:'#8fc0c9',btn:'#ffd166',btnt:'#2b2200',abu:'#334155',acc2:'#ffd166',in:'#7be0b3',out:'#ff9b85',track:'#2a6272',danger:'#ff9b85'},
hijau:{bg:'#e9ecdd',card:'#f6f8ee',item:'#f6f8ee',input:'#ffffff',text:'#232814',border:'#cdd3b4',muted:'#6b7352',btn:'#55681c',btnt:'#f6f8ee',abu:'#365314',acc2:'#c68a00',in:'#2f7d32',out:'#b3402a',track:'#d6dcc0',danger:'#b3402a'},
ungu:{bg:'#241a2e',card:'#31233f',item:'#2a1f37',input:'#3a2a4a',text:'#f1e8f7',border:'#4d3963',muted:'#b5a0c7',btn:'#ff9db1',btnt:'#3a0f1d',abu:'#4c1d95',acc2:'#ffcf70',in:'#8fe3b5',out:'#ff7a6b',track:'#4d3963',danger:'#ff7a6b'},
pink:{bg:'#f7e9ee',card:'#fff6f9',item:'#fff6f9',input:'#ffffff',text:'#3a1c27',border:'#e6c4d0',muted:'#8a6372',btn:'#a31d4a',btnt:'#ffffff',abu:'#831843',acc2:'#d98324',in:'#23805a',out:'#b3261e',track:'#eed3dc',danger:'#b3261e'}
};
function gantiTema(){
let nama=$('tema').value;
localStorage.setItem('tema',nama);
let x=TEMA[nama]||TEMA.gelap;
['track','danger','in','out'].forEach(k=>document.documentElement.style.removeProperty('--'+k));
for(let k in x)document.documentElement.style.setProperty('--'+k,x[k]);
let mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.content=x.bg;
}
function gantiBahasa(){
lang=$('bahasa').value;
localStorage.setItem('bahasa',lang);
applyLang();
if(user)render();
}
const BASE_KATS=['Makan','Belanja Dapur','Transport','Tempat Tinggal','Listrik & Air','Internet & Pulsa','Kuliah','Kitab & Buku','Alat Tulis','Visa & Iqomah','Paspor & Dokumen','Tiket & Perjalanan','Kesehatan','Obat','Pakaian','Laundry','Kebersihan & Mandi','Hadiah','Sedekah & Zakat','Hutang','Kiriman Keluarga','Hiburan','Olahraga','Servis & Perbaikan','Lainnya'];
const CURS=['YER','SAR','USD','IDR','OMR','MYR','EGP','JOD'];
const TX_TYPES=['pengeluaran','pemasukan','tukar','nabung','tarik_tabungan','hutang','bayar_hutang','piutang','terima_piutang'];
let privMode=localStorage.getItem('myfulus_priv')==='1';
let CATS=[],WALLETS=[],TXW={},WTR=[],NOTES={},RECEIPTS={},PRESETS=[],RATES={base:'',map:{}};
let hasNoteCol=false,pendingFoto=null,importBuf=null,cfResolve=null,toastTm=null;
const lsKey=p=>user?'myfulus_'+p+':'+user.id:'';
const lsGet=(p,def)=>{if(!user)return def;try{let v=JSON.parse(localStorage.getItem(lsKey(p)));return v==null?def:v;}catch(e){return def;}};
function setSync(state){
 if($('btnTxSync')){$('btnTxSync').hidden=!['syncError','cloudConflict'].includes(state);$('btnTxSync').textContent=t('syncRetry');}
 syncState=state;$('syncStatus').textContent=t(state)+(recurringWarning?' · '+t('recurringError'):'');
 $('syncStatus').className=['syncError','cloudConflict'].includes(state)||recurringWarning?'err':'';
 $('btnSync').textContent=t('syncRetry');$('btnSync').disabled=loading;
 $('localHint').textContent=t('cloudHint');
 if($('legacyHint')){
  $('legacyHint').hidden=!legacyPresent;
  $('legacyMsg').textContent=t(legacyAvailable?'cloudLegacy':'cloudLocalCopy');
  $('btnLegacyMerge').hidden=!legacyAvailable;
  $('btnLegacyMerge').textContent=t('cloudMerge');
  $('btnLegacyDownload').textContent=t('cloudDownload');
 }
}
function canWrite(){if(!user||!dataReady||loading){toast(t('syncWait'),true);return false;}return true;}

const plainObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.getPrototypeOf(v)===Object.prototype;
const validText=(v,max=10000)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
const validAmount=v=>(typeof v==='number'||(typeof v==='string'&&v.trim()!==''))&&Number.isFinite(Number(v))&&Number(v)>0;
const validCurrency=v=>CURS.includes(v);
const validUUID=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const validReceipt=v=>typeof v==='string'&&v.length<=2*1024*1024&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(v);
const validTransfer=v=>plainObj(v)&&typeof v.id==='string'&&/^tr_\d{1,20}$/.test(v.id)&&validText(v.dari,500)&&validText(v.ke,500)&&v.dari!==v.ke&&validAmount(v.amount)&&validCurrency(v.cur)&&typeof v.date==='string'&&tglValid(v.date);
const validPreset=v=>plainObj(v)&&validText(v.nama,10000)&&TX_TYPES.includes(v.type)&&validText(v.kategori,500)&&validAmount(v.amount)&&validCurrency(v.currency)&&(v.dompet===''||validText(v.dompet,500));
const cleanMap=(v,check)=>Object.assign(Object.create(null),Object.fromEntries(Object.entries(plainObj(v)?v:{}).filter(([k,x])=>validUUID(k)&&check(x))));
function cleanRates(v){
 let base=plainObj(v)&&validCurrency(v.base)?v.base:'',map=Object.create(null);
 if(base&&plainObj(v.map))for(const cur of CURS)if(cur!==base&&validAmount(v.map[cur]))map[cur]=Number(v.map[cur]);
 return {base,map};
}
function cleanExtras(value,strict=false){
 const j=plainObj(value)?value:{};
 if(strict&&!plainObj(value))throw new Error('invalid backup');
 const result={};
 const arrays={cats:x=>validText(x,500),wallets:x=>validText(x,500),wtr:validTransfer,presets:validPreset};
 for(const [key,validate] of Object.entries(arrays)){
  const v=j[key];
  if(strict&&v!==undefined&&(!Array.isArray(v)||v.some(x=>!validate(x))))throw new Error('invalid '+key);
  result[key]=Array.isArray(v)?v.filter(validate):[];
 }
 const maps={txw:x=>validText(x,500),notes:x=>typeof x==='string'&&x.length<=10000,receipts:validReceipt};
 for(const [key,validate] of Object.entries(maps)){
  const v=j[key];
  if(strict&&v!==undefined&&(!plainObj(v)||Object.entries(v).some(([k,x])=>!validUUID(k)||!validate(x))))throw new Error('invalid '+key);
  result[key]=cleanMap(v,validate);
 }
 const r=j.rates;
 if(strict&&r!==undefined){
  if(!plainObj(r)||!(r.base===''||validCurrency(r.base))||!plainObj(r.map)||Object.entries(r.map).some(([k,x])=>!validCurrency(k)||k===r.base||!validAmount(x)))throw new Error('invalid rates');
 }
 result.rates=cleanRates(r);
 return result;
}
function normalizeExpense(x){
 if(!plainObj(x))throw new Error('invalid expense');
 const type=x.type||'pengeluaran';
 if(!TX_TYPES.includes(type)||!validCurrency(x.currency)||!validAmount(x.amount))throw new Error('invalid expense fields');
 if(!validText(x.title,10000)||!validText(x.category,500))throw new Error('invalid expense info');
 if(typeof x.created_at!=='string'||!Number.isFinite(Date.parse(x.created_at))||!tglValid(tglLokal(x.created_at)))throw new Error('invalid date');
 const isExchange=type==='tukar';
 if(isExchange?(!validAmount(x.to_amount)||!validCurrency(x.to_currency)||x.to_currency===x.currency):(x.to_amount!=null||x.to_currency!=null))throw new Error('invalid exchange');
 if(x.note!=null&&(typeof x.note!=='string'||x.note.length>10000))throw new Error('invalid note');
 return {title:x.title,category:x.category,type,amount:Number(x.amount),currency:x.currency,to_amount:isExchange?Number(x.to_amount):null,to_currency:isExchange?x.to_currency:null,created_at:x.created_at,note:x.note||''};
}

const EXTRA_KEYS=['cats','wallets','txw','wtr','notes','receipts','presets','rates'];
const legacyKey=()=>lsKey('cloud_legacy_merged_v1');
function legacyExtras(){
 return cleanExtras(Object.fromEntries(EXTRA_KEYS.map(k=>[k,lsGet(k,undefined)])));
}
function legacyHasData(x){
 return x.cats.length||x.wallets.length||x.wtr.length||x.presets.length||Object.keys(x.txw).length||Object.keys(x.notes).length||Object.keys(x.receipts).length||!!x.rates.base;
}
function updateLegacyStatus(){
 if(!legacyChecked){legacyPresent=!!legacyHasData(legacyExtras());legacyChecked=true;}
 legacyAvailable=legacyPresent&&!localStorage.getItem(legacyKey());
}
// Legacy storage is untouched; changes made by another tab invalidate this light status cache.
window.addEventListener?.('storage',event=>{
 if(user&&(event.key===null||EXTRA_KEYS.some(k=>event.key===lsKey(k))||event.key===legacyKey()))legacyChecked=false;
});
function markLegacy(){
 try{localStorage.setItem(legacyKey(),'1');}catch(e){/* Original local data remains untouched; warning may reappear. */}
 legacyAvailable=false;legacyChecked=true;
}
function cloudSnapshot(){
 return {cats:CATS,wallets:WALLETS,txw:TXW,wtr:WTR,notes:NOTES,receipts:RECEIPTS,presets:PRESETS,rates:RATES};
}
function normalCloud(value){
 // Internal receipt state may contain presence flags. Imported/legacy JSON still requires actual JPEG strings.
 const entries=Object.entries(value.receipts||{});
 for(const [k,v] of entries)if(!validUUID(k)||!(v===true||validReceipt(v)))throw Error('invalid receipt state');
 const x=cleanExtras(JSON.parse(JSON.stringify({...value,receipts:{}})),true);
 x.receipts=Object.fromEntries(entries);
 x.wallets=[...new Set([...x.wallets,...Object.values(x.txw),...x.wtr.flatMap(v=>[v.dari,v.ke]),...x.presets.map(v=>v.dompet).filter(Boolean)])];
 if(!x.wallets.length)x.wallets=[t('dompetTunai')];
 return x;
}
function applyCloud(value){
 const x=normalCloud(value);
 CATS=x.cats;WALLETS=x.wallets;TXW=x.txw;WTR=x.wtr;NOTES=x.notes;RECEIPTS=x.receipts;PRESETS=x.presets;RATES=x.rates;
 syncKatDropdowns();syncDompetDropdowns();renderPresetChips();
}
function restrictLocalExtras(x,rows){
 const ids=new Set(rows.map(v=>String(v.id)));
 const keep=m=>Object.fromEntries(Object.entries(m).filter(([k])=>ids.has(k)));
 return {...x,txw:keep(x.txw),notes:keep(x.notes),receipts:keep(x.receipts)};
}
function mergeLegacy(local,rows){
 // Existing cloud values win, with only absent metadata imported explicitly.
 // The original localStorage is never cleared or modified by this migration.
 const x=restrictLocalExtras(local,rows),cloud=cloudSnapshot();
 const tr=new Map(cloud.wtr.map(v=>[v.id,v]));
 for(const v of x.wtr)if(!tr.has(v.id))tr.set(v.id,v);
 const pk=v=>JSON.stringify([v.nama,v.type,v.kategori,Number(v.amount),v.currency,v.dompet]);
 const pr=new Map(cloud.presets.map(v=>[pk(v),v]));
 for(const v of x.presets)if(!pr.has(pk(v)))pr.set(pk(v),v);
 return {cats:[...new Set([...cloud.cats,...x.cats])],wallets:[...new Set([...cloud.wallets,...x.wallets])],
  wtr:[...tr.values()],presets:[...pr.values()],rates:cloud.rates.base?cloud.rates:x.rates,
  notes:{...x.notes,...cloud.notes},txw:{...x.txw,...cloud.txw},receipts:{...x.receipts,...cloud.receipts}};
}
function receiptFlags(value){return Object.fromEntries(Object.keys(value).map(k=>[k,true]));}
function cacheReceipt(id,src){
 if(!validReceipt(src))throw Error('invalid image');
 RECEIPT_CACHE.delete(id);RECEIPT_CACHE.set(id,src);
 while(RECEIPT_CACHE.size>8)RECEIPT_CACHE.delete(RECEIPT_CACHE.keys().next().value);
}
function receiptDiff(before,after){
 const patch=Object.create(null);
 for(const k of new Set([...Object.keys(before),...Object.keys(after)])){
  if(before[k]===after[k])continue;
  if(after[k]===true){if(!Object.hasOwn(before,k))throw Error('cannot create unloaded receipt');continue;}
  patch[k]=Object.hasOwn(after,k)?after[k]:null;
 }
 return patch;
}
async function commitCloud(value,action='none',row=null,seed=false){
 const uid=user?.id,epoch=loadEpoch;if(!uid)return false;
 const active=()=>user?.id===uid&&epoch===loadEpoch;
 const expected=cloudRev??0;
 try{
  if(!seed&&cloudRev===null)throw Error('cloud not loaded');
  const next=normalCloud(value);
  const {receipts,...state}=next;
  const patch=receiptDiff(seed?{}:RECEIPTS,receipts);
  const r=await db.rpc('myfulus_commit_extras',{p_expected:expected,p_state:state,p_receipts:patch,p_action:action,p_expense:row});
  if(!active())return false;
  if(r.error||!Number.isSafeInteger(Number(r.data))||Number(r.data)!==expected+1)throw Error('unconfirmed');
  // A confirmed CAS makes existing flags authoritative; only confirmed new images are cached.
  RECEIPT_CACHE.clear();
  for(const [id,image] of Object.entries(patch))if(image!==null)cacheReceipt(id,image);
  applyCloud({...next,receipts:receiptFlags(receipts)});
  cloudRev=Number(r.data);
  return true;
 }catch(e){
  if(active()){
   dataReady=false;setSync('cloudConflict');toast(t('cloudConflict'),true);
  }
  return false;
 }
}
async function mutateCloud(next){
 if(saving||!canWrite())return false;
 const uid=user.id,epoch=loadEpoch;
 saving=true;setSync('cloudBusy');
 try{
  const ok=await commitCloud(next);
  if(ok&&user?.id===uid&&loadEpoch===epoch)setSync('syncReady');
  return ok;
 }finally{if(user?.id===uid&&loadEpoch===epoch){saving=false;setSync(syncState);}}
}
async function currentRevision(uid){
 const r=await db.from('myfulus_extra_state').select('revision').eq('user_id',uid).maybeSingle();
 if(r.error)throw Error('revision check');
 return r.data?Number(r.data.revision):null;
}
async function fetchCloudExtras(rows,active,initialState){
 const uid=user.id;
 if(!active())return false;
 if(!initialState){
  // Only the first upgraded device seeds its own legacy data.
  setSync('cloudSeed');
  const original=legacyExtras();legacyPresent=!!legacyHasData(original);
  if(!await commitCloud(restrictLocalExtras(original,rows),'none',null,true)||!active())return false;
  markLegacy();return true;
 }
 const version=Number(initialState.revision);
 if(!Number.isSafeInteger(version)||version<1)return false;
 let receipts={};
 if(cloudRev===version)receipts=RECEIPTS;
 else{
  // Get only receipt IDs; a JPEG will be fetched when opened or backed up.
  for(let offset=0;;offset+=500){
   const page=await db.from('myfulus_receipts').select('expense_id').eq('user_id',uid).order('expense_id').range(offset,offset+499);
   if(!active()||page.error)return false;
   const list=page.data||[];
   for(const v of list){if(!validUUID(v.expense_id)||Object.hasOwn(receipts,v.expense_id))return false;receipts[v.expense_id]=true;}
   if(list.length<500)break;
  }
 }
 // Always recheck, even if the revision matched our cache before reading the ledger.
 if(!active()||await currentRevision(uid)!==version||!active())return false;
 const clean=restrictLocalExtras(normalCloud({...initialState.payload,receipts}),rows);
 if(cloudRev!==version)RECEIPT_CACHE.clear();
 else for(const id of RECEIPT_CACHE.keys())if(!Object.hasOwn(clean.receipts,id))RECEIPT_CACHE.delete(id);
 cloudRev=version;applyCloud(clean);
 updateLegacyStatus();
 return true;
}
async function getReceipt(id){
 const uid=user?.id,epoch=loadEpoch,rev=cloudRev;
 const active=()=>user?.id===uid&&loadEpoch===epoch&&cloudRev===rev&&dataReady&&!loading;
 if(!uid||!active()||!validUUID(id)||!Object.hasOwn(RECEIPTS,id))throw Error('receipt unavailable');
 if(RECEIPT_CACHE.has(id)){
  const src=RECEIPT_CACHE.get(id);cacheReceipt(id,src);return src;
 }
 const r=await db.from('myfulus_receipts').select('image_data').eq('user_id',uid).eq('expense_id',id).maybeSingle();
 if(!active()||r.error||!validReceipt(r.data?.image_data))throw Error('receipt unavailable');
 if(await currentRevision(uid)!==rev||!active())throw Error('receipt changed');
 cacheReceipt(id,r.data.image_data);return r.data.image_data;
}
async function openReceipt(id,fromForm=false){
 if(!canWrite()||saving)return;
 const seq=++photoSeq,uid=user.id,epoch=loadEpoch;
 const active=()=>seq===photoSeq&&user?.id===uid&&loadEpoch===epoch&&
  (!fromForm? !$('p-trans').hidden : String(editId)===id&&pendingFoto===null&&!$('sheetTx').hidden);
 photoBusy=true;
 try{
  toast(t('photoLoading'));
  const src=await getReceipt(id);
  if(active())lihatFoto(src);
 }catch(e){if(active())toast(t('photoError'),true);}
 finally{if(seq===photoSeq)photoBusy=false;}
}
async function fetchBackupReceipts(uid,epoch,rev,ids){
 const active=()=>user?.id===uid&&loadEpoch===epoch&&cloudRev===rev&&dataReady&&!loading;
 const images={};
 for(let i=0;i<ids.length;i+=5){
  if(!active())throw Error('account changed');
  const batch=ids.slice(i,i+5);
  const r=await db.from('myfulus_receipts').select('expense_id,image_data').eq('user_id',uid).in('expense_id',batch);
  if(!active()||r.error||!Array.isArray(r.data)||r.data.length!==batch.length)throw Error('backup receipts incomplete');
  for(const v of r.data){
   if(!batch.includes(v.expense_id)||Object.hasOwn(images,v.expense_id)||!validReceipt(v.image_data))throw Error('invalid backup photo');
   images[v.expense_id]=v.image_data;
  }
 }
 if(await currentRevision(uid)!==rev||!active())throw Error('backup changed');
 return images;
}
async function mergeLegacyDevice(){
 if(!legacyAvailable||!canWrite()||saving)return;
 const uid=user.id;
 if(!await tanya(t('cloudMergeAsk'))||user?.id!==uid||saving||!dataReady)return;
 if(await mutateCloud(mergeLegacy(legacyExtras(),D))){
  if(user?.id!==uid)return;
  markLegacy();setSync(syncState);render();toast(t('cloudMergeOK'));
 }
}
function downloadLegacy(){
 if(!user||!legacyPresent||loading||saving||!dataReady)return;
 const x=legacyExtras();
 const payload={app:'MyFulus',version:3,owner_id:user.id,exported_at:new Date().toISOString(),
  expenses:D,targets:[],budgets:{},recurring:[],...x};
 downloadJsonPayload(payload,'myfulus-data-lokal-lama-'+hariIni()+'.json');
}

const allKats=()=>[...new Set([...BASE_KATS,...CATS])];
const fmtNum=(n)=>Number(n||0).toLocaleString();
const fmtAmt=(n,sign='')=>privMode?'••••••':(sign+Number(n||0).toLocaleString());
function fmtPrev(el,outId){
let out=$(outId);if(!out)return;
let v=Number(el.value);
out.textContent=(el.value!==''&&Number.isFinite(v)&&v>0)?('≈ '+v.toLocaleString()):'';
}
function toast(msg,err){
let el=$('toast');el.textContent=msg;el.className='toast'+(err?' err':'');el.hidden=false;
clearTimeout(toastTm);toastTm=setTimeout(()=>{el.hidden=true;},err?4200:2400);
}
function tanya(msg){
if(cfResolve)return Promise.resolve(false);
return new Promise(res=>{
cfResolve=res;
$('cfMsg').textContent=msg;
$('cfJudul').textContent=t('cfJudul');
$('cfBatal').textContent=t('batal');
$('cfOk').textContent=t('cfYa');
buka('sheetConfirm');
});
}
function jawabConfirm(ok){
tutup('sheetConfirm');
if(cfResolve){let fn=cfResolve;cfResolve=null;fn(!!ok);}
}
function updatePrivIcon(){
let ico=$('icoPriv');if(!ico)return;
ico.innerHTML=privMode?
'<path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a21.8 21.8 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>':
'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/>';
$('btnPriv').setAttribute('aria-label',t('privasi'));
}
function togglePriv(){
privMode=!privMode;
localStorage.setItem('myfulus_priv',privMode?'1':'0');
updatePrivIcon();
if(user)render();
}
function syncKatDropdowns(){
let ks=allKats();
['kategori','bKat','rKat','prKat'].forEach(id=>{
let el=$(id);if(!el)return;
let old=el.value;
el.innerHTML=ks.map(k=>'<option value="'+esc(k)+'">'+esc(katTeks(k))+'</option>').join('');
if(old&&ks.includes(old))el.value=old;
});
let fk=$('fKat');if(fk){
let old=fk.value;
fk.innerHTML='<option value="">'+esc(t('fKatAll'))+'</option>'+ks.map(k=>'<option value="'+esc(k)+'">'+esc(katTeks(k))+'</option>').join('');
if(old&&ks.includes(old))fk.value=old;
}
}
function syncDompetDropdowns(){
if(!WALLETS.length)WALLETS=[t('dompetTunai')];
['dompetTx','trDari','trKe'].forEach(id=>{
let el=$(id);if(!el)return;
let old=el.value;
el.innerHTML=WALLETS.map(w=>'<option value="'+esc(w)+'">'+esc(w)+'</option>').join('');
if(old&&WALLETS.includes(old))el.value=old;
else if(id==='trKe'&&WALLETS.length>1)el.value=WALLETS[1];
});
}
function syncFilterDropdowns(){
let fj=$('fJenis');if(fj){
let old=fj.value;
fj.innerHTML='<option value="">'+esc(t('fJenisAll'))+'</option>'+TX_TYPES.map(tp=>'<option value="'+tp+'">'+esc(t(tp))+'</option>').join('');
fj.value=old;
}
let fc=$('fCur');if(fc){
let old=fc.value;
fc.innerHTML='<option value="">'+esc(t('fCurAll'))+'</option>'+CURS.map(c=>'<option value="'+c+'">'+c+'</option>').join('');
fc.value=old;
}
let fu=$('fUrut');if(fu){
let old=fu.value||'baru';
fu.innerHTML=[['baru','uBaru'],['lama','uLama'],['besar','uBesar'],['kecil','uKecil']].map(([v,k])=>'<option value="'+v+'">'+esc(t(k))+'</option>').join('');
fu.value=old;
}
}
function applyLang(){
document.documentElement.lang=lang;
document.documentElement.dir=lang=='ar'?'rtl':'ltr';
$('bahasa').value=lang;
document.querySelectorAll('.judul').forEach(e=>e.textContent=t('judul'));
document.title=t('judul');
$('btnDaftar').textContent=t('daftar');
$('btnLogout').textContent=t('keluarAkun');setSync(syncState);
$('nt-ringkas').textContent=t('tRingkas');
$('nt-trans').textContent=t('tTrans');
$('nt-target').textContent=t('tTarget');
document.querySelectorAll('.addTx').forEach(e=>e.textContent=t('tambahTx'));
$('btnCsv').textContent=t('exportCsv');
$('btnBackup').textContent=t('backupBtn');
$('btnNewT').textContent=t('buatTarget');
$('tJudul').textContent=t('target');
$('tNama').placeholder=t('targetBaru');
$('tJumlah').placeholder=t('jumlahTarget');
$('btnTarget').textContent=t('tambahTarget');
$('btnBatalT').textContent=t('batal');
$('lblBulan').textContent=t('filterBulan');
$('cari').placeholder=t('cari');
[...$('type').options].forEach(o=>o.text=t(o.value));
$('lblBilik').textContent=t('bilik');
$('lblDompetTx').textContent=t('dompet');
$('lblCatatan').textContent=t('catatan');$('catatan').placeholder=t('catatanPh');
$('lblFoto').textContent=t('foto');
$('btnSavePreset').textContent=t('presetBtn');
syncKatDropdowns();syncFilterDropdowns();
$('amount').placeholder=t('jumlah');
$('to_amount').placeholder=t('dapat');
$('lblTgl').textContent=t('tgl');
$('txJudul').textContent=editId?t('judulEdit'):t('judulBaru');
$('btnSimpan').textContent=t('simpan');
$('btnBatal').textContent=t('batal');
$('btnBud').textContent=t('simpan');
$('btnBatalB').textContent=t('tutup');
$('bJudul').textContent=t('aturAnggaran');
$('bJumlah').placeholder=t('batasBulan');
document.querySelectorAll('.addBud').forEach(e=>e.textContent=t('aturAnggaran'));
$('lblJenis').textContent=t('lJenis');$('lblKat').textContent=t('lKat');
$('lblJml').textContent=t('jumlah');$('lblDapat').textContent=t('dapat');
$('lblTNama').textContent=t('targetBaru');$('lblTJml').textContent=t('jumlahTarget');
$('lblBKat').textContent=t('lKat');$('lblBJml').textContent=t('batasBulan');
$('email').placeholder=t('emailPh');$('pass').placeholder=t('passPh');
$('btnLogin').textContent=t('loginBtn');$('btnLupa').textContent=t('lupa');
$('btnSemua').textContent=t('semuaBulan');$('setJudul').textContent=t('pengaturan');
$('lblBahasa').textContent=t('lBahasa');$('lblTema').textContent=t('lTema');
$('mDompet').textContent=t('dompetJudul');$('mKurs').textContent=t('kursJudul');
$('mKat').textContent=t('katJudul');$('mPreset').textContent=t('presetJudul');
$('mBackup').textContent=t('backupJudul');
$('btnBerulang').textContent=t('berulang');$('berJudul').textContent=t('berulang');
$('lblRJenis').textContent=t('lJenis');$('lblRNama').textContent=t('nama');$('lblRKat').textContent=t('lKat');
$('lblRJml').textContent=t('jumlah');$('lblRFreq').textContent=t('ulangi');$('lblRTgl').textContent=t('mulaiTgl');
$('rNama').placeholder=t('nama');$('rJumlah').placeholder=t('jumlah');
$('btnRSimpan').textContent=t('simpan');$('btnTutupR').textContent=t('tutup');
[...$('rJenis').options].forEach(o=>o.text=t(o.value));
[...$('rFreq').options].forEach(o=>o.text=t(o.value=='bulanan'?'tiapBulan':'tiapMinggu'));
$('dJudul').textContent=t('dompetJudul');$('lblDNama').textContent=t('tambahDompet');$('dNama').placeholder=t('dPh');
$('trJudul').textContent=t('trJudul');$('lblTrDari').textContent=t('trDari');$('lblTrKe').textContent=t('trKe');
$('lblTrJml').textContent=t('jumlah');$('trJml').placeholder=t('jumlah');$('btnTrSimpan').textContent=t('trBtn');$('btnTutupD').textContent=t('tutup');
$('kJudul').textContent=t('katJudul');$('lblKNama').textContent=t('tambahKat');$('kNama').placeholder=t('kPh');$('btnTutupK').textContent=t('tutup');
$('kuJudul').textContent=t('kursJudul');$('lblBaseCur').textContent=t('baseCur');$('kursHint').textContent=t('kursHint');
$('btnAutoKurs').textContent=t('autoKurs');$('btnSimpanKurs').textContent=t('simpanKurs');$('btnTutupKu').textContent=t('tutup');
$('prJudul').textContent=t('presetJudul');$('prHint').textContent=t('presetHint');
$('lblPrNama').textContent=t('presetNama');$('prNama').placeholder=t('presetPh');
$('lblPrJenis').textContent=t('lJenis');$('lblPrKat').textContent=t('lKat');$('lblPrJml').textContent=t('jumlah');
$('prJml').placeholder=t('jumlah');$('btnPrSimpan').textContent=t('presetAdd');$('btnTutupPr').textContent=t('tutup');
[...$('prJenis').options].forEach(o=>o.text=t(o.value));
$('bkJudul').textContent=t('backupJudul');$('bkDesc').textContent=t('backupDesc');
$('btnExpJson').textContent=t('expJson');$('btnExpCsv2').textContent=t('exportCsv');
$('lblImpFile').textContent=t('impFile');$('btnDoImp').textContent=t('impBtn');$('btnTutupBk').textContent=t('tutup');
$('btnCloseFoto').textContent=t('tutup');
$('pwJudul').textContent=t('pwBaru');$('btnPw').textContent=t('simpan');$('pw1').placeholder=t('pwBaru');$('pw2').placeholder=t('pwAgain');
updatePrivIcon();toggle();
}
// ---------- navigasi, sheet, sesi ----------
function pindah(n){
['ringkas','trans','target'].forEach(k=>{
$('p-'+k).hidden=k!=n;
$('n-'+k).classList.toggle('on',k==n);
});
$('filterBox').hidden=n=='target';
$('fab').onclick=()=>{if(canWrite()&&!saving)(n=='target'?bukaTarget():bukaTx());};
window.scrollTo(0,0);
}
function buka(id){$(id).hidden=false;}
function tutup(id){
$(id).hidden=true;
if(id=='sheetTx'){photoSeq++;photoBusy=false;resetForm();}
if(id=='sheetFoto'){photoSeq++;photoBusy=false;$('fotoBig').removeAttribute('src');}
if(id==='sheetPw'){$('pw1').value='';$('pw2').value='';if(recoveryUid){recoveryUid=null;logout();}}
}
document.addEventListener('click',e=>{
if(e.target&&e.target.classList&&e.target.classList.contains('sheet')&&!e.target.hidden){
if(e.target.id==='sheetConfirm')jawabConfirm(false);
else if(!saving)tutup(e.target.id);
}
});
document.addEventListener('keydown',e=>{
if(e.key!=='Escape')return;
let open=[...document.querySelectorAll('.sheet:not([hidden]),.lightbox:not([hidden])')];
if(!open.length)return;
let top=open[open.length-1];
if(top.id==='sheetConfirm')jawabConfirm(false);
else if(!saving)tutup(top.id);
});
function tampilAuth(){
$('authBox').style.display='block';
$('app').style.display='none';
$('nav').style.display='none';$('fab').style.display='none';
$('btnPriv').hidden=true;$('setTools').hidden=true;
}
function tampilApp(){
$('authBox').style.display='none';
$('app').style.display='block';
$('nav').style.display='flex';$('fab').style.display='block';
$('btnPriv').hidden=false;$('setTools').hidden=false;
}
// bersihkan SEMUA state di memori & layar (dipakai saat logout / ganti akun)
function resetState(){
loadEpoch++;photoSeq++;photoBusy=false;RECEIPT_CACHE.clear();clearTimeout(searchTimer);searchTimer=null;listLimits={};listFilterKey='';legacyChecked=false;dataReady=false;loading=false;recurringWarning=false;newTxId=null;cloudRev=null;editRev=null;legacyAvailable=false;legacyPresent=false;setSync('syncLoading');
recoveryUid=null;if(cfResolve){const resolve=cfResolve;cfResolve=null;resolve(false);}
$('fotoBig').removeAttribute('src');
D=[];T=[];tDb=false;B={};bDb=false;bRows=[];R=[];rDb=false;grafCur=null;keepOpt=null;editId=null;saving=false;
CATS=[];WALLETS=[];TXW={};WTR=[];NOTES={};RECEIPTS={};PRESETS=[];RATES={base:'',map:{}};hasNoteCol=false;pendingFoto=null;importBuf=null;
['sheetTx','sheetTarget','sheetBudget','sheetBerulang','sheetDompet','sheetKat','sheetKurs','sheetPreset','sheetBackup','sheetConfirm','sheetFoto','sheetPw','sheetSet'].forEach(id=>{if($(id))$(id).hidden=true;});
['email','pass','pw1','pw2','tNama','tJumlah','fbln','cari','catatan','fotoIn','impFile'].forEach(id=>{if($(id))$(id).value='';});
['fJenis','fKat','fCur'].forEach(id=>{if($(id))$(id).value='';});
if($('fUrut'))$('fUrut').value='baru';
['e_email','e_pass','authMsg','e_tNama','e_tJumlah','f_amount','f_to_amount','f_tJumlah','f_bJumlah','f_rJumlah'].forEach(id=>{if($(id))$(id).textContent='';});
['email','pass','tNama','tJumlah'].forEach(id=>$(id).classList.remove('bad'));
$('btnSimpan').disabled=false;$('btnExpJson').disabled=false;$('btnExpJson').textContent=t('expJson');
resetForm();
['alertBox','saldo','dompetBox','estimasiBox','insightBox','tabunganBox','hutangBox','piutangBox','total','ringkas','list','targetBox','grafBox','presetBox'].forEach(id=>{if($(id))$(id).innerHTML='';});
$('siapa').textContent='';
$('pilihTarget').innerHTML='';
pindah('ringkas');
}
// ---------- autentikasi ----------
const MIN_NEW_PASSWORD=12;
const validNewPassword=p=>typeof p==='string'&&[...p].length>=MIN_NEW_PASSWORD&&p.trim().length>0;
function cekAuth(isNew=false){
let em=$('email').value.trim(),pw=$('pass').value,ok=true;
$('authMsg').textContent='';
if(!E('email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)?'':t('eEmail')))ok=false;
if(!E('pass',isNew?(validNewPassword(pw)?'':t('newPassMin')):(pw.length?'':t('ePass'))))ok=false;
return ok;
}
let authBusy=false;
function pesanAuth(m){
m=String(m||'');let l=m.toLowerCase();
if(l.includes('invalid login'))return t('eKred');
if(l.includes('not confirmed'))return t('eBelumKonf');
if(l.includes('already registered')||l.includes('already been registered'))return t('signupNeutral');
if(l.includes('rate limit')||l.includes('too many'))return t('authRate');
if(l.includes('weak password')||l.includes('password should be at least'))return t('newPassMin');
return t('authFail');
}
function authSet(on){authBusy=on;['btnLogin','btnDaftar','btnLupa'].forEach(id=>$(id).disabled=on);}
async function daftar(){
if(authBusy||!cekAuth(true))return;
authSet(true);
try{
let r=await db.auth.signUp({email:$('email').value.trim(),password:$('pass').value,options:{emailRedirectTo:location.origin+location.pathname}});
$('authMsg').className=r.error?'err':'okmsg';
$('authMsg').textContent=r.error?pesanAuth(r.error.message):(r.data&&r.data.session?'':t('signupNeutral'));
}catch(e){$('authMsg').className='err';$('authMsg').textContent=t('authFail');}finally{authSet(false);}
}
async function login(){
if(authBusy||!cekAuth())return;
authSet(true);
try{
let r=await db.auth.signInWithPassword({email:$('email').value.trim(),password:$('pass').value});
$('authMsg').className='err';
if(r.error)$('authMsg').textContent=pesanAuth(r.error.message);
}catch(e){$('authMsg').className='err';$('authMsg').textContent=t('authFail');}finally{authSet(false);}
}
async function lupa(){
if(authBusy)return;
let em=$('email').value.trim();
$('authMsg').textContent='';E('pass','');
if(!E('email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)?'':t('eEmail')))return;
authSet(true);
try{
let r=await db.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});
$('authMsg').className=r.error?'err':'okmsg';
$('authMsg').textContent=r.error?pesanAuth(r.error.message):t('resetNeutral');
}catch(e){$('authMsg').className='err';$('authMsg').textContent=t('authFail');}finally{authSet(false);}
}
let recoveryUid=null;
async function simpanPw(){
 if(authBusy||!user||user.id!==recoveryUid){E('pw1',t('pwExpired'));return;}
 let pw=$('pw1').value;
 let ok=E('pw1',validNewPassword(pw)?'':t('newPassMin'));
 if(!E('pw2',pw===$('pw2').value?'':t('pwMismatch')))ok=false;
 if(!ok)return;
 authSet(true);$('btnPw').disabled=true;
 try{
  let r=await db.auth.updateUser({password:pw});
  if(r.error){E('pw1',pesanAuth(r.error.message));return;}
  recoveryUid=null;$('pw1').value='';$('pw2').value='';tutup('sheetPw');
  await logout();
  if(!user){$('authMsg').className='okmsg';$('authMsg').textContent=t('pwOk');}
 }catch(e){E('pw1',t('authFail'));}
 finally{authSet(false);$('btnPw').disabled=false;}
}
async function logout(){
 if(saving){toast(t('syncWait'),true);return;}
 try{
  let r=await db.auth.signOut();
  if(r.error){toast(t('authFail'),true);return;}
  user=null;resetState();tampilAuth();
 }catch(e){toast(t('authFail'),true);}
}
db.auth.onAuthStateChange((e,session)=>{
let baru=session?session.user:null;
let sama=!!(baru&&user&&baru.id===user.id);
user=baru;
if(!user){resetState();tampilAuth();return;}
if(recoveryUid===user.id&&e!=='PASSWORD_RECOVERY')return;
tampilApp();
$('siapa').textContent=user.email||user.id;
// jangan panggil db langsung di callback auth; tunda, dan jangan muat ulang kalau user sama
if(!sama){resetState();$('siapa').textContent=user.email||user.id;if(e!=='PASSWORD_RECOVERY'){const uid=user.id;setTimeout(()=>{if(user?.id===uid&&!recoveryUid)load(true);},0);}}
if(e==='PASSWORD_RECOVERY'){
 recoveryUid=baru.id;tampilAuth();$('authBox').style.display='none';
 $('pw1').value='';$('pw2').value='';E('pw1','');E('pw2','');buka('sheetPw');
}
});
// ---------- target (disimpan per user di localStorage) ----------
const NS=id=>'myfulus_targets:'+id;
let T=[],tDb=false,keepOpt=null;
function lokalTargets(){
if(!user)return[];
try{
let x=JSON.parse(localStorage.getItem(NS(user.id)));
if(Array.isArray(x))return x;
let lama=JSON.parse(localStorage.getItem('targets_'+user.id));
if(Array.isArray(lama))return lama;
let lama1=JSON.parse(localStorage.getItem('target_'+user.id));
if(lama1&&lama1.nama)return[lama1];
}catch(e){}
return[];
}
function lokalSimpan(x){if(user)localStorage.setItem(NS(user.id),JSON.stringify(x));}
const getTargets=()=>T;
const petaT=v=>({id:v.id,nama:v.nama,jumlah:+v.jumlah,cur:v.cur});
async function loadTargets(){
 const uid=user?.id,epoch=loadEpoch;if(!uid)return false;
 let r=await db.from('targets').select('*').eq('user_id',uid).order('created_at');
 if(user?.id!==uid||loadEpoch!==epoch)return false;
 if(r.error){tDb=false;return false;}
 tDb=true;T=(r.data||[]).map(petaT);
 return true;
}
function bukaTarget(){
['tNama','tJumlah'].forEach(id=>{$(id).value='';E(id=='tNama'?'tNama':'tJumlah','');});
buka('sheetTarget');
}
async function setTarget(){
if(saving||!canWrite()||!tDb)return;
let nama=$('tNama').value.trim(),jml=Number($('tJumlah').value),ok=true;
if(!E('tNama',nama?'':t('eTNama')))ok=false;
if(!E('tJumlah',Number.isFinite(jml)&&jml>0?'':t('eTJml')))ok=false;
if(!ok)return;
let cur=$('tCur').value;
saving=true;
try{
if(tDb){
let ada=T.find(v=>v.nama.toLowerCase()==nama.toLowerCase()&&v.cur==cur);
let r=ada?await db.from('targets').update({jumlah:jml}).eq('id',ada.id).eq('user_id',user.id):
await db.from('targets').insert({user_id:user.id,nama:nama,jumlah:jml,cur:cur});
if(r.error){E('tNama',r.error.message);return;}
if(!await loadTargets()){dataReady=false;setSync('syncError');return;}
}else{
let x=T.slice(),i=x.findIndex(v=>v.nama.toLowerCase()==nama.toLowerCase()&&v.cur==cur);
let baru={nama:nama,jumlah:jml,cur:cur};
if(i>=0)x[i]=baru;else x.push(baru);
T=x;lokalSimpan(x);
}
tutup('sheetTarget');
render();
}finally{saving=false;}
}
async function hapusTarget(i){
if(!(await tanya(t('yakinTarget'))))return;
let tg=T[i];if(!tg)return;
if(tDb){
let r=await db.from('targets').delete().eq('id',tg.id).eq('user_id',user.id);
if(r.error){toast(r.error.message,true);return;}
if(!await loadTargets()){dataReady=false;setSync('syncError');return;}
}else{T.splice(i,1);lokalSimpan(T);}
toast(t('dihapus'));render();
}
// ---------- form transaksi ----------
function toggle(){
let tp=$('type').value;
$('toBox').style.display=tp=='tukar'?'block':'none';
$('nabungBox').style.display=(tp=='nabung'||tp=='tarik_tabungan')?'block':'none';
let peng=tp=='pengeluaran';
$('kategori').style.display=peng?'block':'none';
$('lblKat').style.display=peng?'block':'none';
let nm=(tp=='hutang'||tp=='bayar_hutang'||tp=='piutang'||tp=='terima_piutang');
$('nama').placeholder=nm?t('namaOrang'):t('nama');
$('lblNama').textContent=nm?t('namaOrang'):t('nama');
sinkronTarget();
}
// kalau menabung/menarik dari sebuah target, mata uang ikut target dan dikunci (kelihatan, bukan diganti diam-diam)
function sinkronTarget(){
let tp=$('type').value,pv=$('pilihTarget').value;
let tg=((tp=='nabung'||tp=='tarik_tabungan')&&pv!==''&&pv!=='keep')?getTargets()[+pv]:null;
const kept=(tp==='nabung'||tp==='tarik_tabungan')&&pv==='keep'?keepOpt:null;
if(tg||kept)$('currency').value=(tg||kept).cur;
$('currency').disabled=!!(tg||kept);
}
function kurs(){
let a=+$('amount').value,b=+$('to_amount').value;
$('kursBox').innerHTML=($('type').value=='tukar'&&a>0&&b>0)?
'<small>'+t('kurs')+': 1 '+$('currency').value+' = '+
(b/a).toLocaleString(undefined,{maximumFractionDigits:4})+
' '+$('to_currency').value+'</small>':'';
}
function renderFotoPrev(){
 let box=$('fotoPrev');if(!box)return;
 const src=pendingFoto,id=String(editId||'');
 const remove='<button type="button" class="danger mini-act" data-mf-click="a69">'+esc(t('fotoHapus'))+'</button>';
 if(validReceipt(src)){
  box.innerHTML='<div class="receipt-prev"><img decoding="async" src="'+esc(src)+'" data-mf-click="a68" alt="receipt">'+remove+'</div>';return;
 }
 if(src===null&&editId&&Object.hasOwn(RECEIPTS,id)){
  box.innerHTML='<div class="row"><button type="button" class="secondary" data-mf-click="a92" data-id="'+esc(id)+'">📷 '+esc(t('photoOpen'))+'</button>'+remove+'</div>';return;
 }
 box.innerHTML='';
}
function lihatFoto(src){
if(!validReceipt(src))return;
$('fotoBig').src=src;
buka('sheetFoto');
}
function hapusFotoForm(){
photoSeq++;photoBusy=false;photoInputSeq++;photoInputBusy=false;pendingFoto='';if(!saving)$('btnSimpan').disabled=false;
$('fotoIn').value='';
renderFotoPrev();
}
function compressImage(file){
return new Promise((res,rej)=>{
let rd=new FileReader();
rd.onerror=rej;
rd.onload=()=>{
let img=new Image();
img.onerror=rej;
img.onload=()=>{
let max=800,w=img.width,h=img.height;
if(w>max||h>max){let r=Math.min(max/w,max/h);w=Math.round(w*r);h=Math.round(h*r);}
let c=document.createElement('canvas');c.width=w;c.height=h;
c.getContext('2d').drawImage(img,0,0,w,h);
res(c.toDataURL('image/jpeg',0.65));
};
img.src=rd.result;
};
rd.readAsDataURL(file);
});
}
async function pilihFoto(inp){
 let file=inp.files&&inp.files[0];if(!file)return;
 const seq=++photoInputSeq,uid=user?.id,formId=editId;
 photoInputBusy=false;if(!saving)$('btnSimpan').disabled=false;
 if(file.size>15*1024*1024||!/^image\/(jpeg|png|webp|gif|bmp|heic|heif)$/i.test(file.type)){toast(t('impGagal'),true);inp.value='';return;}
 photoInputBusy=true;$('btnSimpan').disabled=true;
 const active=()=>seq===photoInputSeq&&user?.id===uid&&editId===formId&&!$('sheetTx').hidden;
 try{
  const compressed=await compressImage(file);
  if(!active())return;
  if(!validReceipt(compressed))throw Error('invalid receipt');
  photoSeq++;photoBusy=false;pendingFoto=compressed;
  renderFotoPrev();
 }catch(e){if(active()){toast(t('impGagal'),true);inp.value='';}}
 finally{if(seq===photoInputSeq){photoInputBusy=false;if(!saving)$('btnSimpan').disabled=false;}}
}
function resetForm(){
photoSeq++;photoBusy=false;photoInputSeq++;photoInputBusy=false;if(!saving)$('btnSimpan').disabled=false;newTxId=null;editId=null;editRev=null;keepOpt=null;pendingFoto=null;
$('type').value='pengeluaran';
$('nama').value='';$('amount').value='';$('to_amount').value='';
$('catatan').value='';$('fotoIn').value='';
$('f_amount').textContent='';$('f_to_amount').textContent='';
$('tgl').value=hariIni();
['nama','amount','to_amount','tgl'].forEach(id=>E(id,''));
$('txJudul').textContent=t('judulBaru');
if($('dompetTx').options.length)$('dompetTx').selectedIndex=0;
renderFotoPrev();
toggle();kurs();
}
function bukaTx(){
resetForm();
buka('sheetTx');
}
function bukaTxPreset(p){
resetForm();
$('type').value=p.type||'pengeluaran';
$('nama').value=p.nama||'';
if(p.kategori)$('kategori').value=p.kategori;
$('amount').value=p.amount||'';
if(p.currency)$('currency').value=p.currency;
if(p.dompet&&WALLETS.includes(p.dompet))$('dompetTx').value=p.dompet;
fmtPrev($('amount'),'f_amount');
toggle();kurs();buka('sheetTx');
}
function bayarCepat(nama,cur,sisa){
resetForm();
$('type').value='bayar_hutang';
$('nama').value=nama;
$('currency').value=cur;
$('amount').value=sisa;
fmtPrev($('amount'),'f_amount');
toggle();buka('sheetTx');
}
function terimaCepat(nama,cur,sisa){
resetForm();
$('type').value='terima_piutang';
$('nama').value=nama;
$('currency').value=cur;
$('amount').value=sisa;
fmtPrev($('amount'),'f_amount');
toggle();buka('sheetTx');
}
async function load(full=false){
 const uid=user?.id;if(!uid||loading||recoveryUid)return false;
 const epoch=++loadEpoch,active=()=>user?.id===uid&&epoch===loadEpoch;
 loading=true;dataReady=false;setSync('syncLoading');
 try{
  if(full){
   const results=await Promise.allSettled([loadTargets(),loadBudgets(),loadRecurring()]);
   if(!active()||results.some(r=>r.status!=='fulfilled'||!r.value))throw Error('core tables');
   recurringWarning=!await prosesBerulang();if(!active())return false;
  }
  const startRev=await db.from('myfulus_extra_state').select('revision,payload').eq('user_id',uid).maybeSingle();
  if(!active()||startRev.error)throw Error('cloud metadata revision');
  let all=[],from=0;
  for(;;){
   const r=await db.from('expenses').select('id,user_id,title,category,amount,currency,type,to_amount,to_currency,created_at,note').eq('user_id',uid)
    .order('created_at',{ascending:false}).order('id',{ascending:false}).range(from,from+999);
   if(!active())return false;
   if(r.error)throw Error('expenses');
   all=all.concat(r.data||[]);
   if(!r.data||r.data.length<1000)break;
   from+=1000;
  }
  // The explicit selection above also validates the note column for an empty account.
  hasNoteCol=true;
  if(!await fetchCloudExtras(all,active,startRev.data)||!active())throw Error('cloud metadata');
  D=all;dataReady=true;render();setSync('syncReady');return true;
 }catch(e){
  if(active()){dataReady=false;const msg=syncState==='cloudConflict'?'cloudConflict':'syncError';setSync(msg);toast(t(msg),true);}
  return false;
 }finally{if(active()){loading=false;setSync(syncState);}}
}
async function refreshCloud(){if(!user||loading||saving)return;await load(true);}
function refreshWhenIdle(){
 if(!user||recoveryUid||loading||saving||photoBusy||document.visibilityState==='hidden'||document.querySelector('.sheet:not([hidden]),.lightbox:not([hidden])'))return;
 refreshCloud();
}
document.addEventListener('visibilitychange',refreshWhenIdle);
if(typeof setInterval==='function')setInterval(refreshWhenIdle,60000);
function calcWalletBalances(){
let defW=WALLETS[0]||t('dompetTunai');
let wb=Object.create(null);
WALLETS.forEach(w=>{wb[w]=Object.create(null);});
D.forEach(x=>{
let w=TXW[String(x.id)]||defW;
if(!wb[w])wb[w]=Object.create(null);
let tp=x.type||'pengeluaran';
if(tp=='pemasukan'||tp=='hutang'||tp=='tarik_tabungan'||tp=='terima_piutang')wb[w][x.currency]=(wb[w][x.currency]||0)+ +x.amount;
if(tp=='pengeluaran'||tp=='bayar_hutang'||tp=='nabung'||tp=='piutang')wb[w][x.currency]=(wb[w][x.currency]||0)- +x.amount;
if(tp=='tukar'){
wb[w][x.currency]=(wb[w][x.currency]||0)- +x.amount;
if(x.to_currency)wb[w][x.to_currency]=(wb[w][x.to_currency]||0)+ +x.to_amount;
}
});
WTR.forEach(tr=>{
if(!wb[tr.dari])wb[tr.dari]=Object.create(null);
if(!wb[tr.ke])wb[tr.ke]=Object.create(null);
wb[tr.dari][tr.cur]=(wb[tr.dari][tr.cur]||0)- +tr.amount;
wb[tr.ke][tr.cur]=(wb[tr.ke][tr.cur]||0)+ +tr.amount;
});
return wb;
}
function bulanSebelumnya(ym){
let [y,m]=ym.split('-').map(Number);
m-=1;if(m<1){m=12;y-=1;}
return y+'-'+pad(m);
}
function render(){
let s={},tab={};
D.forEach(x=>{
let tp=x.type||'pengeluaran';
if(tp=='pemasukan'||tp=='hutang'||tp=='terima_piutang')s[x.currency]=(s[x.currency]||0)+ +x.amount;
if(tp=='pengeluaran'||tp=='bayar_hutang'||tp=='piutang')s[x.currency]=(s[x.currency]||0)- +x.amount;
if(tp=='nabung'){
s[x.currency]=(s[x.currency]||0)- +x.amount;
tab[x.currency]=(tab[x.currency]||0)+ +x.amount;
}
if(tp=='tarik_tabungan'){
s[x.currency]=(s[x.currency]||0)+ +x.amount;
tab[x.currency]=(tab[x.currency]||0)- +x.amount;
}
if(tp=='tukar'){
s[x.currency]=(s[x.currency]||0)- +x.amount;
if(x.to_currency)s[x.to_currency]=(s[x.to_currency]||0)+ +x.to_amount;
}
});
let semuaCur=[...new Set([...Object.keys(s),...Object.keys(tab)])];
$('saldo').innerHTML='<div class="notes"><div class="hd">'+t('saldo')+'</div>'+
(semuaCur.length?semuaCur.map(c=>'<div class="note" style="--c:'+warnaCur(c)+'"><span class="nc">'+esc(c)+'</span><span class="amt'+((s[c]||0)<0?' neg':'')+'">'+fmtAmt(s[c]||0)+'</span></div>').join(''):'<small>'+t('belum')+'</small>')+'</div>';
// saldo per dompet (ditampilkan bila lebih dari 1 dompet atau ada transfer)
if(WALLETS.length>1||WTR.length){
let wb=calcWalletBalances();
$('dompetBox').innerHTML='<div class="card"><div class="head"><b>'+esc(t('saldoDompet'))+'</b><button class="quiet mini-act" data-mf-click="a70">'+esc(t('trBtn'))+'</button></div>'+
Object.keys(wb).map(w=>{
let cs=Object.entries(wb[w]).filter(([c,v])=>Math.abs(v)>0.000001);
return '<div class="line" style="margin-top:6px"><b>'+esc(w)+'</b><span class="amt">'+
(cs.length?cs.map(([c,v])=>esc(c)+' '+fmtAmt(v)).join(' • '):'<small>0</small>')+'</span></div>';
}).join('')+'</div>';
}else $('dompetBox').innerHTML='';
// estimasi total kekayaan (kurs manual)
if(RATES.base&&semuaCur.length){
let totEst=0,missing=[];
semuaCur.forEach(c=>{
let net=(s[c]||0)+(tab[c]||0)+D.filter(x=>x.currency===c).reduce((v,x)=>v+(x.type==='piutang'||x.type==='bayar_hutang'?+x.amount:x.type==='hutang'||x.type==='terima_piutang'?-x.amount:0),0);
if(c===RATES.base)totEst+=net;
else if(RATES.map[c]>0)totEst+=net*RATES.map[c];
else if(Math.abs(net)>0.000001)missing.push(c);
});
$('estimasiBox').innerHTML='<div class="card"><div class="head"><b>'+esc(t('estimasi'))+'</b><button class="quiet mini-act" data-mf-click="a71">'+esc(t('edit'))+'</button></div>'+
'<div class="line"><span class="cur" style="--c:'+warnaCur(RATES.base)+'">'+esc(RATES.base)+'</span><span class="amt" style="font-size:22px">'+(privMode?'••••••':Math.round(totEst).toLocaleString())+'</span></div>'+
(missing.length?'<small>'+esc(t('belumKurs'))+': '+missing.map(esc).join(', ')+'</small>':'')+'</div>';
}else $('estimasiBox').innerHTML='';
$('tabunganBox').innerHTML='<div class="card"><b>'+t('tabungan')+'</b>'+
(semuaCur.length?semuaCur.map(c=>'<div class="line">'+curTag(c)+'<span><span class="amt">'+fmtAmt(tab[c]||0)+
'</span> <small>'+t('total')+' '+fmtAmt((s[c]||0)+(tab[c]||0))+'</small></span></div>').join(''):'<small>'+t('belum')+'</small>')+'</div>';
let targets=getTargets(),pilihLama=$('pilihTarget').value;
let opsi=targets.length?
targets.map((tg,i)=>'<option value="'+i+'">'+esc(tg.nama)+' ('+esc(tg.cur)+')</option>').join(''):
'<option value="">'+t('belumTarget')+'</option>';
if(keepOpt)opsi+='<option value="keep">'+esc(keepOpt.nama)+' ('+esc(keepOpt.cur)+')</option>';
$('pilihTarget').innerHTML=opsi;
if(pilihLama)$('pilihTarget').value=pilihLama;
sinkronTarget();
$('btnNewT').hidden=!targets.length;
$('targetBox').innerHTML=targets.length?targets.map((tg,i)=>{
let kumpul=Math.max(0,tersedia(tg.nama,tg.cur));
let pct=tg.jumlah>0?Math.min(100,Math.round(kumpul/tg.jumlah*100)):0;
return '<div class="card"><div class="tname">'+esc(tg.nama)+'</div>'+
fmtAmt(kumpul)+' / '+fmtAmt(tg.jumlah)+' '+esc(tg.cur)+' ('+pct+'%)'+
'<div style="background:var(--track);height:10px;border-radius:5px;margin:6px 0">'+
'<div style="background:var(--acc2);height:10px;border-radius:5px;width:'+pct+'%"></div></div>'+
'<small>'+t('sisa')+' '+fmtAmt(Math.max(0,tg.jumlah-kumpul))+' '+esc(tg.cur)+'</small>'+
'<br><button class="danger" style="width:auto;padding:6px 10px;font-size:14px" data-mf-click="a72" data-index="'+i+'">'+
t('hapusTarget')+'</button></div>';
}).join(''):
'<div class="card empty"><p>'+t('kosongTarget')+'</p><button data-mf-click="a14">'+t('buatTarget')+'</button></div>';
// sisa hutang & tombol bayar cepat
let h={},hn={},hMeta={};
D.forEach(x=>{
if(x.type=='hutang'||x.type=='bayar_hutang'){
let nm=(x.title||x.name||'-').trim();
let key=nm.toLowerCase()+'|'+x.currency;
if(!hn[key]){hn[key]=nm+' '+x.currency;hMeta[key]={nm,cur:x.currency};}
h[key]=(h[key]||0)+(x.type=='hutang'?+x.amount:-x.amount);
}
});
let hEnt=Object.entries(h).filter(([a,b])=>Math.abs(b)>0.000001);
$('hutangBox').innerHTML='<div class="card"><b>'+t('sisaHutang')+'</b>'+
(hEnt.length?hEnt.map(([a,b])=>'<div class="line" style="margin-top:6px;align-items:center"><span>'+esc(hn[a])+'</span><span style="display:flex;gap:8px;align-items:center"><span class="amt neg">'+fmtAmt(b)+'</span>'+(b>0?'<button class="secondary mini-act" data-nm="'+esc(hMeta[a].nm)+'" data-cur="'+esc(hMeta[a].cur)+'" data-val="'+b+'" data-mf-click="a73">'+esc(t('bayarCepat'))+'</button>':'')+'</span></div>').join(''):'<br>'+t('gakHutang'))+'</div>';
// sisa piutang & tombol terima cepat
let p={},pn={},pMeta={};
D.forEach(x=>{
if(x.type=='piutang'||x.type=='terima_piutang'){
let nm=(x.title||x.name||'-').trim();
let key=nm.toLowerCase()+'|'+x.currency;
if(!pn[key]){pn[key]=nm+' '+x.currency;pMeta[key]={nm,cur:x.currency};}
p[key]=(p[key]||0)+(x.type=='piutang'?+x.amount:-x.amount);
}
});
let pEnt=Object.entries(p).filter(([a,b])=>Math.abs(b)>0.000001);
$('piutangBox').innerHTML='<div class="card"><b>'+t('sisaPiutang')+'</b>'+
(pEnt.length?pEnt.map(([a,b])=>'<div class="line" style="margin-top:6px;align-items:center"><span>'+esc(pn[a])+'</span><span style="display:flex;gap:8px;align-items:center"><span class="amt pos">'+fmtAmt(b)+'</span>'+(b>0?'<button class="secondary mini-act" data-nm="'+esc(pMeta[a].nm)+'" data-cur="'+esc(pMeta[a].cur)+'" data-val="'+b+'" data-mf-click="a74">'+esc(t('terimaCepat'))+'</button>':'')+'</span></div>').join(''):'<br>'+t('gakPiutang'))+'</div>';
let f=$('fbln').value;
let bulanData=f?D.filter(x=>tglLokal(x.created_at).startsWith(f)):D;
let masuk={},keluar={};
bulanData.forEach(x=>{
let tp=x.type||'pengeluaran';
if(tp=='pemasukan'||tp=='hutang'||tp=='tarik_tabungan'||tp=='terima_piutang')masuk[x.currency]=(masuk[x.currency]||0)+ +x.amount;
if(tp=='pengeluaran'||tp=='nabung'||tp=='bayar_hutang'||tp=='piutang')keluar[x.currency]=(keluar[x.currency]||0)+ +x.amount;
});
bulanData.filter(x=>x.type==='tukar').forEach(x=>{keluar[x.currency]=(keluar[x.currency]||0)+ +x.amount;masuk[x.to_currency]=(masuk[x.to_currency]||0)+ +x.to_amount;});
let curs=[...new Set([...Object.keys(masuk),...Object.keys(keluar)])];
$('total').innerHTML='<div class="card"><b>'+t('totalJudul')+' '+(f||t('semuaBulan'))+'</b>'+
(curs.length?curs.map(c=>{
let m=masuk[c]||0,k=keluar[c]||0,n=m-k;
return '<div style="margin-top:10px">'+curTag(c)+
'<div class="line"><span class="pos">▲ '+t('masuk')+'</span><span class="amt pos">'+fmtAmt(m)+'</span></div>'+
'<div class="line"><span class="neg">▼ '+t('keluar')+'</span><span class="amt neg">'+fmtAmt(k)+'</span></div>'+
'<div class="line" style="border-top:1px solid var(--border);margin-top:3px;padding-top:3px"><span>'+t('selisih')+'</span>'+
'<span class="amt'+(n<0?' neg':n>0?' pos':'')+'">'+fmtAmt(n,n>0?'+':'')+'</span></div></div>';
}).join(''):'<br>'+t('belum'))+'</div>';
// insight bulanan (rata-rata pengeluaran/hari & perbandingan vs bulan lalu)
let targetYm=f||hariIni().slice(0,7);
let curExp={},prevExp={},prevYm=bulanSebelumnya(targetYm);
D.forEach(x=>{
if((x.type||'pengeluaran')!=='pengeluaran')return;
let ym=tglLokal(x.created_at).slice(0,7);
if(ym===targetYm)curExp[x.currency]=(curExp[x.currency]||0)+ +x.amount;
else if(ym===prevYm)prevExp[x.currency]=(prevExp[x.currency]||0)+ +x.amount;
});
let [iy,im]=targetYm.split('-').map(Number);
let daysInMonth=new Date(iy,im,0).getDate();
let daysElapsed=targetYm===hariIni().slice(0,7)?new Date().getDate():daysInMonth;
let iCurs=[...new Set([...Object.keys(curExp),...Object.keys(prevExp)])];
if(iCurs.length){
$('insightBox').innerHTML='<div class="card"><b>'+esc(t('insightJudul'))+' ('+esc(targetYm)+')</b>'+
iCurs.map(c=>{
let ce=curExp[c]||0,pe=prevExp[c]||0,avg=ce/Math.max(1,daysElapsed);
let diffTxt='';
if(pe>0){
let pct=Math.round((ce-pe)/pe*100);
diffTxt='<span class="'+(pct>0?'tag-up':'tag-dn')+'">'+(pct>0?'▲ +':'▼ ')+pct+'% '+esc(t('vsLalu'))+'</span>';
}
return '<div class="line" style="margin-top:6px"><span>'+curTag(c)+' <small>'+esc(t('rataHari'))+'</small></span><span class="amt">'+fmtAmt(Math.round(avg))+'</span></div>'+
(diffTxt?'<div style="text-align:end;font-size:12px">'+diffTxt+'</div>':'');
}).join('')+'</div>';
}else $('insightBox').innerHTML='';
// filter & sortir transaksi
let k={};
bulanData.forEach(x=>{
if((x.type||'pengeluaran')=='pengeluaran'){
let key=cap(x.category)+' '+x.currency;
k[key]=(k[key]||0)+ +x.amount;
}
});
let ent=Object.entries(k).sort((a,b)=>b[1]-a[1]),mx={};
ent.forEach(([a,b])=>{let cur=a.split(' ').pop();if(!mx[cur]||b>mx[cur])mx[cur]=b;});
// peringatan anggaran (>=80% & >=100%)
let alerts=[];
if(f){
ent.forEach(([a,b])=>{
let bud=B[a];if(!bud)return;
let cur=a.split(' ').pop(),nm=a.slice(0,a.length-cur.length-1),pct=Math.round(b/bud*100);
if(b>=bud)alerts.push({bad:true,txt:katTeks(nm)+' '+cur+': '+pct+'% ('+fmtAmt(b)+' / '+fmtAmt(bud)+') — '+t('alertOver')});
else if(b>=bud*0.8)alerts.push({bad:false,txt:katTeks(nm)+' '+cur+': '+pct+'% ('+fmtAmt(b)+' / '+fmtAmt(bud)+') — '+t('alertWarn')});
});
}
$('alertBox').innerHTML=alerts.length?alerts.map(al=>'<div class="alertbar'+(al.bad?' bad':'')+'"><b>'+(al.bad?'⚠ ':'!')+esc(t('alertJudul'))+'</b>'+esc(al.txt)+'</div>').join(''):'';
$('ringkas').innerHTML='<div class="card"><b>'+t('perKategori')+'</b><br>'+
(ent.length?ent.map(([a,b])=>{
let cur=a.split(' ').pop(),bud=f?B[a]:0;
let pct=bud?Math.min(100,Math.round(b/bud*100)):Math.round(b/mx[cur]*100);
let warna=bud&&b>=bud?'var(--out)':bud&&b>=bud*0.8?'var(--acc2)':warnaKat(a.slice(0,a.length-cur.length-1));
let namaKat=a.slice(0,a.length-cur.length-1);
return esc(katTeks(namaKat))+' '+cur+': <span class="amt neg">'+fmtAmt(b)+'</span>'+(bud?' / '+fmtAmt(bud):'')+
'<div style="background:var(--track);height:8px;border-radius:4px;margin:3px 0 9px">'+
'<div style="background:'+warna+';height:8px;border-radius:4px;width:'+pct+'%"></div></div>';
}).join(''):t('belum'))+(!f&&Object.keys(B).length?'<small>'+t('pilihBulanBud')+'</small>':'')+'</div>';
renderGrafik();
renderPresetChips();
$('btnAddTx1').hidden=!D.length;
renderDaftar(filterTransactions(bulanData));
}
function filterTransactions(bulanData){
let q=$('cari').value.toLowerCase();
let fj=$('fJenis').value,fk=$('fKat').value,fc=$('fCur').value,fu=$('fUrut').value||'baru';
let tampil=bulanData.filter(x=>{
if(q&&!((x.title||x.name||'')+' '+(x.category||'')+' '+(x.note??NOTES[String(x.id)]??'')).toLowerCase().includes(q))return false;
if(fj&&(x.type||'pengeluaran')!==fj)return false;
if(fk&&cap(x.category)!==cap(fk))return false;
if(fc&&x.currency!==fc)return false;
return true;
}).slice();
if(fu==='lama')tampil.sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
else if(fu==='besar'||fu==='kecil')tampil.sort((a,b)=>a.currency.localeCompare(b.currency)||(fu==='besar'?+b.amount-+a.amount:+a.amount-+b.amount));
return tampil;
}
function renderListOnly(){
 const month=$('fbln').value;
 renderDaftar(filterTransactions(month?D.filter(x=>tglLokal(x.created_at).startsWith(month)):D));
}
function scheduleSearch(){
 clearTimeout(searchTimer);
 const uid=user?.id;
 searchTimer=setTimeout(()=>{searchTimer=null;if(uid&&user?.id===uid)renderListOnly();},180);
}
function itemHtml(x){
let tp=x.type||'pengeluaran';
let cls=(tp=='pemasukan'||tp=='hutang'||tp=='tarik_tabungan'||tp=='terima_piutang')?'pos':(tp=='pengeluaran'||tp=='nabung'||tp=='bayar_hutang'||tp=='piutang')?'neg':'';
let tanda=cls=='pos'?'+':cls=='neg'?'−':'';
let idStr=String(x.id),note=x.note??NOTES[idStr]??'',w=TXW[idStr]||'';
let rc=RECEIPTS[idStr]||'';
return '<div class="item"><div><b>'+(tp=='pengeluaran'?'<i class="dot" style="background:'+warnaKat(cap(x.category))+'"></i>':'')+esc(judulTampil(x))+'</b><br>'+
'<small class="meta"><span>'+t(tp)+'</span>'+(tp=='pengeluaran'?'<span>'+esc(katTeks(x.category||'Lainnya'))+'</span>':'')+
'<span>'+tglLokal(x.created_at)+'</span>'+
(w&&WALLETS.length>1?'<span class="badge">'+esc(w)+'</span>':'')+
(rc?'<button type="button" class="receipt-btn" data-id="'+esc(idStr)+'" data-mf-click="a75">📷 '+esc(t('fotoLihat'))+'</button>':'')+
'</small>'+(note?'<span class="note-snip">'+esc(note)+'</span>':'')+'</div>'+
'<div style="text-align:end"><span class="amt '+cls+'">'+fmtAmt(x.amount,tanda)+' '+esc(x.currency)+'</span>'+
(x.to_amount?'<br>→ '+fmtAmt(x.to_amount)+' '+esc(x.to_currency)+
'<br><small>1 '+esc(x.currency)+' = '+(x.to_amount/x.amount).toLocaleString(undefined,{maximumFractionDigits:4})+
' '+esc(x.to_currency)+'</small>':'')+
'<div class="acts"><button class="secondary" data-mf-click="a76" data-id="'+esc(x.id)+'">'+t('edit')+'</button>'+
'<button class="danger" data-mf-click="a77" data-id="'+esc(x.id)+'">'+t('hapus')+'</button></div></div></div>';
}
function renderDaftar(tampil){
 const filterKey=JSON.stringify(['fbln','cari','fJenis','fKat','fCur','fUrut'].map(id=>$(id).value));
 if(filterKey!==listFilterKey){listFilterKey=filterKey;listLimits={};}
 if(!D.length){
$('list').innerHTML='<div class="card empty"><p>'+t('kosongTx')+'</p><button data-mf-click="a10">'+t('tambahTxPertama')+'</button></div>';
return;
}
if(!tampil.length){$('list').innerHTML='<div class="card empty"><p>'+t('belumData')+'</p></div>';return;}
let g={in:[],out:[],piu:[],lain:[]};
tampil.forEach(x=>{
let tp=x.type||'pengeluaran';
(tp=='pemasukan'?g.in:tp=='pengeluaran'?g.out:(tp=='piutang'||tp=='terima_piutang')?g.piu:g.lain).push(x);
});
let sec=(cls,judul,arr)=>{
if(cls==='piu'&&!arr.length)return '';
let tot={};
arr.forEach(x=>{tot[x.currency]=(tot[x.currency]||0)+ +x.amount;});
let ring=(cls=='lain'||cls=='piu')?'':Object.entries(tot).map(([c,v])=>c+' '+fmtAmt(v)).join(' • ');
return '<div class="sec s-'+cls+'"><div class="sech"><b>'+judul+' ('+arr.length+')</b>'+(ring?'<span>'+esc(ring)+'</span>':'')+'</div>'+
(arr.length?arr.slice(0,listLimits[cls]||LIST_STEP).map(itemHtml).join(''):'<small>'+t('belumData')+'</small>')+
(arr.length>(listLimits[cls]||LIST_STEP)?'<button type="button" class="secondary more-rows" data-mf-click="a93" data-group="'+cls+'">'+esc(t('moreRows'))+' ('+Math.min(LIST_STEP,arr.length-(listLimits[cls]||LIST_STEP))+')</button>':'')+'</div>';
};
$('list').innerHTML=sec('in',t('pemasukan'),g.in)+sec('out',t('pengeluaran'),g.out)+sec('piu',t('secPiu'),g.piu)+sec('lain',t('secLain'),g.lain);
}
function showMore(group){
 if(!['in','out','piu','lain'].includes(group))return;
 listLimits[group]=(listLimits[group]||LIST_STEP)+LIST_STEP;
 renderListOnly();
}
async function save(){
if(saving||photoInputBusy||!canWrite())return;
if(editId&&editRev!==cloudRev){E('amount',t('cloudStaleEdit'));return;}
let tp=$('type').value,ok=true;
let amt=Number($('amount').value),judulIn=$('nama').value.trim(),tgl=$('tgl').value;
if(!E('amount',Number.isFinite(amt)&&amt>0?'':t('isiJumlah')))ok=false;
if(tp=='tukar'){
let ta=Number($('to_amount').value);
let m=!(Number.isFinite(ta)&&ta>0)?t('isiDapat'):$('currency').value==$('to_currency').value?t('curSama'):'';
if(!E('to_amount',m))ok=false;
}else E('to_amount','');
let isPerson=(tp=='hutang'||tp=='bayar_hutang'||tp=='piutang'||tp=='terima_piutang');
if(!E('nama',isPerson&&!judulIn?t('isiOrang'):''))ok=false;
if(!E('tgl',tglValid(tgl)?'':t('eTgl')))ok=false;
if(!ok||!user)return;
let judul=judulIn||(tp=='tukar'?'Tukar Uang':tp=='nabung'?'Nabung':tp=='tarik_tabungan'?'Tarik Tabungan':tp=='pemasukan'?'Pemasukan':$('kategori').value);
if(tp=='nabung'||tp=='tarik_tabungan'){
let pv=$('pilihTarget').value;
if(pv==='keep'&&keepOpt){judul=keepOpt.nama;}
else if(pv!==''){let tg=getTargets()[+pv];if(tg){judul=tg.nama;$('currency').value=tg.cur;}}
}
if(tp=='tarik_tabungan'){
let pv=$('pilihTarget').value,tg=(pv!==''&&pv!=='keep')?getTargets()[+pv]:null;
let av=tersedia(tg?tg.nama:(pv==='keep'&&keepOpt?keepOpt.nama:judul),$('currency').value,editId);
if(!E('amount',amt<=av+1e-9?'':t('eTarik')+' ('+av.toLocaleString()+')'))return;
}
if(tp=='bayar_hutang'){
let sisa=sisaHutang(judulIn,$('currency').value,editId);
if(!E('amount',amt<=sisa+1e-9?'':t('eBayar')+' ('+sisa.toLocaleString()+')'))return;
}
if(tp=='terima_piutang'){
let sisa=sisaPiutang(judulIn,$('currency').value,editId);
if(!E('amount',amt<=sisa+1e-9?'':t('eTerima')+' ('+sisa.toLocaleString()+')'))return;
}
let [y,m,d]=tgl.split('-').map(Number);
let noteVal=$('catatan').value.trim();
let row={
user_id:user.id,
title:judul,
category:tp=='pengeluaran'?$('kategori').value:(tp=='hutang'||tp=='bayar_hutang')?'Hutang':(tp=='piutang'||tp=='terima_piutang')?'Piutang':'Lainnya',
amount:amt,
currency:$('currency').value,
type:tp,
to_amount:tp=='tukar'?Number($('to_amount').value):null,
to_currency:tp=='tukar'?$('to_currency').value:null,
created_at:new Date(y,m-1,d,12).toISOString()
};
if(hasNoteCol)row.note=noteVal;
if(editId){
let ori=D.find(v=>String(v.id)==String(editId));
if(ori&&tglLokal(ori.created_at)===tgl)delete row.created_at;
}
const uid=user.id,originalId=editId,walletSnapshot=$('dompetTx').value,photoSnapshot=pendingFoto;
if(!originalId){newTxId=newTxId||crypto.randomUUID();row.id=newTxId;}
saving=true;$('btnSimpan').disabled=true;
try{
 const savedId=String(originalId||row.id);row.id=savedId;
 const next=cloudSnapshot();
 next.txw={...TXW};if(walletSnapshot)next.txw[savedId]=walletSnapshot;
 next.notes={...NOTES};if(noteVal)next.notes[savedId]=noteVal;else delete next.notes[savedId];
 next.receipts={...RECEIPTS};
 if(photoSnapshot==='')delete next.receipts[savedId];else if(validReceipt(photoSnapshot))next.receipts[savedId]=photoSnapshot;
 if(!await commitCloud(next,originalId?'update':'insert',row)){
  if(user?.id===uid)E('amount',t('cloudConflict'));return;
 }
 if(user?.id!==uid)return;
 tutup('sheetTx');toast(t('tersimpan'));
 await load();
}catch(e){if(user?.id===uid){dataReady=false;setSync('syncError');E('amount',t('retrySame'));}}finally{
if(user?.id===uid){saving=false;$('btnSimpan').disabled=false;setSync(syncState);}
}
}
function editData(id){
let x=D.find(v=>String(v.id)==String(id));if(!x)return;
resetForm();
editId=x.id;editRev=cloudRev;
$('type').value=x.type||'pengeluaran';
$('nama').value=x.title||x.name||'';
let kc=cap(x.category);
if(![...$('kategori').options].some(o=>o.value===kc)){CATS.push(kc);syncKatDropdowns();}
$('kategori').value=kc;
$('amount').value=x.amount;
$('currency').value=x.currency;
$('to_amount').value=x.to_amount||'';
if(x.to_currency)$('to_currency').value=x.to_currency;
$('tgl').value=tglLokal(x.created_at)||hariIni();
let idStr=String(x.id);
if(TXW[idStr]&&WALLETS.includes(TXW[idStr]))$('dompetTx').value=TXW[idStr];
$('catatan').value=x.note??NOTES[idStr]??'';
fmtPrev($('amount'),'f_amount');
fmtPrev($('to_amount'),'f_to_amount');
let i=getTargets().findIndex(tg=>
tg.nama.toLowerCase()==(x.title||'').toLowerCase()&&tg.cur==x.currency);
if(x.type=='nabung'||x.type=='tarik_tabungan'){
if(i>=0)$('pilihTarget').value=i;
else{keepOpt={nama:x.title||'',cur:x.currency};render();$('pilihTarget').value='keep';}
}
$('txJudul').textContent=t('judulEdit');
renderFotoPrev();toggle();kurs();buka('sheetTx');
}
async function hapus(id){
 if(saving||!canWrite())return;
 const uid=user.id;
 if(!(await tanya(t('yakinHapus')))||user?.id!==uid||saving||!dataReady)return;
 saving=true;
 try{
  const idStr=String(id),next=cloudSnapshot();
  next.txw={...TXW};next.notes={...NOTES};next.receipts={...RECEIPTS};
  delete next.txw[idStr];delete next.notes[idStr];delete next.receipts[idStr];
  if(!await commitCloud(next,'delete',{id:idStr})||user?.id!==uid)return;
  toast(t('dihapus'));await load();
 }catch(e){if(user?.id===uid){dataReady=false;setSync('syncError');}}
 finally{if(user?.id===uid){saving=false;setSync(syncState);}}
}
const pad=n=>String(n).padStart(2,'0');
const fmt=(y,m,d)=>y+'-'+pad(m)+'-'+pad(d);
function tglBerikut(tgl,freq,anchor){
let [y,m,d]=tgl.split('-').map(Number);
if(freq=='mingguan'){let dt=new Date(y,m-1,d+7);return fmt(dt.getFullYear(),dt.getMonth()+1,dt.getDate());}
m+=1;if(m>12){m=1;y+=1;}
return fmt(y,m,Math.min(anchor,new Date(y,m,0).getDate()));
}
// ---------- grafik pengeluaran 6 bulan terakhir (per mata uang, tidak dijumlah lintas mata uang) ----------
const CURC={YER:'#d9a441',SAR:'#2a9d8f',USD:'#6aa84f',IDR:'#e0524d',OMR:'#4f86d9',MYR:'#d1668f',EGP:'#b07d4f',JOD:'#8b6fd6'};
const warnaCur=c=>Object.hasOwn(CURC,c)?CURC[c]:'#888888';
const curTag=c=>'<span class="cur" style="--c:'+warnaCur(c)+'">'+esc(c)+'</span>';
const PAL=['#e07a3f','#e9b44c','#3f9b8f','#8aa24a','#b4577a','#5b7fbf','#c96f5a','#7a6bb0','#4aa3c7','#a8863f'];
function warnaKat(k){let h=0;String(k).split('').forEach(c=>{h=(h*31+c.charCodeAt(0))>>>0;});return PAL[h%PAL.length];}
function awalMinggu(ds){
let [y,m,d]=ds.split('-').map(Number),dt=new Date(y,m-1,d);
dt.setDate(d-((dt.getDay()+6)%7));
return fmt(dt.getFullYear(),dt.getMonth()+1,dt.getDate());
}
function renderGrafik(){
let now=new Date(),bk=[],kunci;
if(grafMode=='harian'){
for(let i=13;i>=0;i--){let d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);bk.push({k:fmt(d.getFullYear(),d.getMonth()+1,d.getDate()),l:String(d.getDate())});}
kunci=ds=>ds;
}else if(grafMode=='mingguan'){
for(let i=7;i>=0;i--){
let d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i*7);
let k=awalMinggu(fmt(d.getFullYear(),d.getMonth()+1,d.getDate()));
bk.push({k:k,l:(+k.slice(8))+'/'+(+k.slice(5,7))});
}
kunci=awalMinggu;
}else{
for(let i=5;i>=0;i--){let d=new Date(now.getFullYear(),now.getMonth()-i,1);bk.push({k:d.getFullYear()+'-'+pad(d.getMonth()+1),l:d.toLocaleDateString(lang,{month:'short'})});}
kunci=ds=>ds.slice(0,7);
}
let idx={};bk.forEach((b,i)=>{idx[b.k]=i;});
let per={},tot={};
D.forEach(x=>{
let tp=x.type||'pengeluaran';
if(tp!='pemasukan'&&tp!='pengeluaran')return;
let c=x.currency;tot[c]=(tot[c]||0)+1;
let i=idx[kunci(tglLokal(x.created_at))];
if(i===undefined)return;
per[c]=per[c]||bk.map(()=>({m:0,k:0}));
per[c][i][tp=='pemasukan'?'m':'k']+= +x.amount;
});
let curs=Object.keys(tot).sort((a,b)=>tot[b]-tot[a]);
if(!curs.length){
$('grafBox').innerHTML='<div class="card"><b>'+t('grafJudul')+'</b><br><small>'+t('grafKosong')+'</small></div>';
return;
}
if(!curs.includes(grafCur))grafCur=curs[0];
let v=per[grafCur]||bk.map(()=>({m:0,k:0}));
let mx=Math.max(1,...v.map(b=>Math.max(b.m,b.k)));
let nf=new Intl.NumberFormat(lang,{notation:'compact',maximumFractionDigits:1});
let showVal=grafMode!='harian'&&!privMode,H=90;
let bar=(n,cls)=>'<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center">'+
'<small style="font-size:9px;max-width:100%;overflow:hidden">'+(showVal&&n?nf.format(n):'')+'</small>'+
'<div style="width:100%;background:var(--'+cls+');border-radius:3px 3px 0 0;height:'+Math.max(Math.round(n/mx*H),n?2:0)+'px"></div></div>';
let totM=v.reduce((a,b)=>a+b.m,0),totK=v.reduce((a,b)=>a+b.k,0);
let modes=['harian','mingguan','bulanan'].map(m=>'<button class="secondary seg'+(m==grafMode?' on':'')+'" data-mf-click="a78" data-mode="'+esc(m)+'">'+
t(m=='harian'?'gHarian':m=='mingguan'?'gMingguan':'gBulanan')+'</button>').join('');
$('grafBox').innerHTML='<div class="card"><b>'+t('grafJudul')+'</b>'+
'<div class="row">'+modes+'</div>'+
'<select data-mf-change="a79" style="width:auto;padding:6px;margin:4px 0 8px;font-size:14px">'+
curs.map(c=>'<option'+(c==grafCur?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select>'+
'<div style="display:flex;gap:4px;align-items:flex-end;height:'+(H+16)+'px">'+
bk.map((b,i)=>'<div style="flex:1;min-width:0;display:flex;gap:1px;align-items:flex-end;height:100%">'+bar(v[i].m,'in')+bar(v[i].k,'out')+'</div>').join('')+'</div>'+
'<div style="display:flex;gap:4px">'+bk.map(b=>'<small style="flex:1;text-align:center;font-size:10px;overflow:hidden">'+esc(b.l)+'</small>').join('')+'</div>'+
'<div class="line" style="margin-top:8px"><span class="pos">▲ '+t('pemasukan')+'</span><span class="amt pos">'+fmtAmt(totM)+'</span></div>'+
'<div class="line"><span class="neg">▼ '+t('pengeluaran')+'</span><span class="amt neg">'+fmtAmt(totK)+'</span></div></div>';
}
// ---------- transaksi berulang (disimpan di database, dibuat otomatis saat aplikasi dibuka) ----------
async function loadRecurring(){
 const uid=user?.id,epoch=loadEpoch;if(!uid)return false;
 let r=await db.from('recurring').select('*').eq('user_id',uid).order('next_date');
 if(user?.id!==uid||loadEpoch!==epoch)return false;
 if(r.error){rDb=false;return false;}
 rDb=true;R=r.data||[];return true;
}
async function prosesBerulang(){
 const uid=user?.id;if(!rDb||!uid)return false;
 if(!R.some(r=>r.next_date<=hariIni()))return true;
 try{
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
  const r=await db.rpc('myfulus_process_recurring',{p_timezone:zone});
  if(user?.id!==uid||r.error)return false;
  return await loadRecurring()&&!R.some(r=>r.next_date<=hariIni());
 }catch(e){return false;}
}
function rToggle(){
let peng=$('rJenis').value=='pengeluaran';
$('rKat').style.display=peng?'block':'none';
$('lblRKat').style.display=peng?'block':'none';
}
function renderBerulang(){
$('rNoDb').hidden=rDb;$('rNoDb').textContent=rDb?'':t('noDbBerulang');
$('rForm').hidden=!rDb;
$('rList').innerHTML=!rDb?'':R.length?R.map(r=>
'<div class="item"><div><b>'+esc(judulTampil({title:r.title,category:r.category,type:r.type}))+'</b><br>'+
'<small class="meta"><span>'+t(r.type)+'</span><span>'+fmtAmt(r.amount)+' '+esc(r.currency)+'</span><span>'+t(r.freq=='bulanan'?'tiapBulan':'tiapMinggu')+'</span></small>'+
'<small>'+t('berikutnya')+': '+esc(r.next_date)+'</small></div>'+
'<div><button class="danger" style="width:auto;padding:6px 10px;font-size:14px;margin:0" data-id="'+esc(r.id)+
'" data-mf-click="a80">'+t('hapus')+'</button></div></div>').join(''):
'<small>'+t('kosongBerulang')+'</small>';
}
function bukaBerulang(){
$('rTgl').value=hariIni();$('rJumlah').value='';$('rNama').value='';$('f_rJumlah').textContent='';
E('rJumlah','');E('rTgl','');
rToggle();renderBerulang();buka('sheetBerulang');
}
async function simpanBerulang(){
if(saving||!rDb)return;
let tp=$('rJenis').value,jml=Number($('rJumlah').value),tgl=$('rTgl').value,ok=true;
if(!E('rJumlah',Number.isFinite(jml)&&jml>0?'':t('isiJumlah')))ok=false;
if(!E('rTgl',tglValid(tgl)?'':t('eTgl')))ok=false;
if(!ok)return;
let nama=$('rNama').value.trim()||(tp=='pemasukan'?'Pemasukan':$('rKat').value);
saving=true;
try{
let r=await db.from('recurring').insert({user_id:user.id,title:nama,
category:tp=='pengeluaran'?$('rKat').value:'Lainnya',amount:jml,currency:$('rCur').value,
type:tp,freq:$('rFreq').value,anchor_day:Number(tgl.split('-')[2]),next_date:tgl});
if(r.error){E('rJumlah',r.error.message);return;}
$('rNama').value='';$('rJumlah').value='';$('f_rJumlah').textContent='';
await loadRecurring();
recurringWarning=!await prosesBerulang();
await load(false);
toast(t('tersimpan'));
renderBerulang();
}finally{saving=false;}
}
async function hapusBerulang(id){
if(saving)return;
if(!(await tanya(t('yakinHapus'))))return;
saving=true;
try{
let r=await db.from('recurring').delete().eq('id',id).eq('user_id',user.id);
if(r.error){toast(r.error.message,true);return;}
await loadRecurring();toast(t('dihapus'));renderBerulang();
}finally{saving=false;}
}
function sisaHutang(nama,cur,excl){
let n=nama.trim().toLowerCase();
return D.filter(x=>(x.type=='hutang'||x.type=='bayar_hutang')&&x.currency==cur&&
(x.title||x.name||'-').trim().toLowerCase()==n&&(excl==null||String(x.id)!==String(excl)))
.reduce((a,x)=>a+(x.type=='hutang'?+x.amount:-x.amount),0);
}
function sisaPiutang(nama,cur,excl){
let n=nama.trim().toLowerCase();
return D.filter(x=>(x.type=='piutang'||x.type=='terima_piutang')&&x.currency==cur&&
(x.title||x.name||'-').trim().toLowerCase()==n&&(excl==null||String(x.id)!==String(excl)))
.reduce((a,x)=>a+(x.type=='piutang'?+x.amount:-x.amount),0);
}
function judulTampil(x){
let v=x.title||x.name||'-',tp=x.type||'pengeluaran';
let m={'Tukar Uang':'tukar','Nabung':'nabung','Tarik Tabungan':'tarik_tabungan','Pemasukan':'pemasukan'};
if(m[v]&&tp==m[v])return t(m[v]);
if(tp=='pengeluaran'&&L.id.kat[v]&&cap(x.category)==v)return katTeks(v);
return v;
}
// tabungan tersedia = total nabung - total tarik (per target, atau per mata uang kalau nama null)
function tersedia(nama,cur,excl){
return D.filter(x=>(x.type=='nabung'||x.type=='tarik_tabungan')&&x.currency==cur&&
(nama===null||(x.title||'').toLowerCase()==nama.toLowerCase())&&
(excl==null||String(x.id)!==String(excl)))
.reduce((a,x)=>a+(x.type=='nabung'?+x.amount:-x.amount),0);
}
// ---------- dompet & transfer antar dompet ----------
function renderDompetSheet(){
let wb=calcWalletBalances();
$('dList').innerHTML=WALLETS.map((w,i)=>{
let cs=Object.entries(wb[w]||{}).filter(([c,v])=>Math.abs(v)>0.000001);
return '<div class="item"><div><b>'+esc(w)+'</b><br><small>'+(cs.length?cs.map(([c,v])=>esc(c)+' '+fmtAmt(v)).join(' • '):'0')+'</small></div>'+
'<div><button class="danger mini-act" data-mf-click="a81" data-index="'+i+'">'+esc(t('hapus'))+'</button></div></div>';
}).join('');
$('trList').innerHTML=WTR.length?'<div style="margin-top:8px"><small><b>'+esc(t('trRiwayat'))+'</b></small>'+
WTR.slice().reverse().slice(0,10).map((tr,idx)=>'<div class="item"><div>'+esc(tr.dari)+' → '+esc(tr.ke)+'<br><small>'+esc(tr.date)+'</small></div>'+
'<div style="text-align:end"><span class="amt">'+fmtAmt(tr.amount)+' '+esc(tr.cur)+'</span><br>'+
'<button class="danger mini-act" style="margin-top:4px" data-mf-click="a82" data-id="'+esc(tr.id)+'">'+esc(t('hapus'))+'</button></div></div>').join('')+'</div>':'';
}
function bukaDompet(){
$('dNama').value='';$('trJml').value='';$('f_trJml').textContent='';
E('dNama','');E('trJml','');
syncDompetDropdowns();renderDompetSheet();buka('sheetDompet');
}
async function tambahDompet(){
let nm=$('dNama').value.trim();
if(!E('dNama',nm?(WALLETS.some(w=>w.toLowerCase()===nm.toLowerCase())?t('dAda'):''):t('isiTarget')))return;
let next=[...WALLETS,nm];if(!await mutateCloud({...cloudSnapshot(),wallets:next}))return;
$('dNama').value='';syncDompetDropdowns();renderDompetSheet();render();toast(t('tersimpan'));
}
async function hapusDompet(i){
 const uid=user?.id,w=WALLETS[i];if(!uid||!w||!canWrite())return;
 if(WALLETS.length<=1){toast(t('dMin'),true);return;}
 const used=()=>D.some(x=>(TXW[String(x.id)]||WALLETS[0])===w)||WTR.some(tr=>tr.dari===w||tr.ke===w)||PRESETS.some(p=>p.dompet===w);
 if(used()){toast(t('walletUsed'),true);return;}
 if(!(await tanya(t('dHapusOk')))||user?.id!==uid||saving||!dataReady||used())return;
 const next=WALLETS.filter(x=>x!==w);
 if(!await mutateCloud({...cloudSnapshot(),wallets:next}))return;
 syncDompetDropdowns();renderDompetSheet();render();toast(t('dihapus'));
}
async function simpanTransfer(){
let dari=$('trDari').value,ke=$('trKe').value,jml=Number($('trJml').value);
if(!E('trJml',!(Number.isFinite(jml)&&jml>0)?t('isiJumlah'):dari===ke?t('trSama'):''))return;
let next=[...WTR,{id:'tr_'+Date.now()+String(Math.floor(Math.random()*1000000)).padStart(6,'0'),dari,ke,amount:jml,cur:$('trCur').value,date:hariIni()}];
if(!await mutateCloud({...cloudSnapshot(),wtr:next}))return;
$('trJml').value='';$('f_trJml').textContent='';
renderDompetSheet();render();toast(t('trOk'));
}
async function hapusTransfer(id){
let next=WTR.filter(tr=>tr.id!==id);if(!await mutateCloud({...cloudSnapshot(),wtr:next}))return;
renderDompetSheet();render();toast(t('dihapus'));
}
// ---------- kategori kustom ----------
function renderKatSheet(){
$('kList').innerHTML=CATS.length?CATS.map((k,i)=>
'<div class="item"><div>'+esc(k)+'</div><div><button class="danger mini-act" data-mf-click="a83" data-index="'+i+'">'+esc(t('hapus'))+'</button></div></div>').join(''):
'<small>'+esc(t('kKosong'))+'</small>';
}
function bukaKat(){
$('kNama').value='';E('kNama','');
renderKatSheet();buka('sheetKat');
}
async function tambahKat(){
let nm=cap($('kNama').value.trim());
if(!E('kNama',nm?(allKats().some(k=>k.toLowerCase()===nm.toLowerCase())?t('kAda'):''):t('isiTarget')))return;
let next=[...CATS,nm];if(!await mutateCloud({...cloudSnapshot(),cats:next}))return;
$('kNama').value='';syncKatDropdowns();renderKatSheet();toast(t('tersimpan'));
}
async function hapusKat(i){
const uid=user?.id,kat=CATS[i];if(!uid||!kat||saving||!canWrite())return;
if(!(await tanya(t('yakinHapus')))||user?.id!==uid||saving||!dataReady)return;
let next=CATS.filter(v=>v!==kat);if(!await mutateCloud({...cloudSnapshot(),cats:next}))return;
syncKatDropdowns();renderKatSheet();toast(t('dihapus'));
}
// ---------- estimasi total & kurs manual ----------
function renderKursFields(){
let base=$('baseCur').value;
if(!base){$('kursFields').innerHTML='';return;}
$('kursFields').innerHTML=CURS.filter(c=>c!==base).map(c=>
'<label for="kr_'+c+'">1 '+c+' = ? '+base+'</label>'+
'<input id="kr_'+c+'" type="number" inputmode="decimal" step="any" min="0" value="'+esc(validAmount(RATES.map[c])?Number(RATES.map[c]):'')+'" placeholder="0">').join('');
}
function bukaKurs(){
$('baseCur').value=RATES.base||'';
renderKursFields();buka('sheetKurs');
}
function isiKursOtomatis(){
let base=$('baseCur').value;if(!base){toast(t('baseCur'),true);return;}
let found=0;
CURS.filter(c=>c!==base).forEach(c=>{
let tx=D.find(x=>x.type==='tukar'&&((x.currency===c&&x.to_currency===base)||(x.currency===base&&x.to_currency===c))&&+x.amount>0&&+x.to_amount>0);
if(!tx)return;
let rate=tx.currency===c?(+tx.to_amount/+tx.amount):(+tx.amount/+tx.to_amount);
let el=$('kr_'+c);if(el){el.value=+rate.toFixed(6);found++;}
});
toast(found?t('autoKursOk'):t('autoKursNo'),!found);
}
async function simpanKurs(){
let base=$('baseCur').value,map={};
if(base){
CURS.filter(c=>c!==base).forEach(c=>{
let el=$('kr_'+c),v=el?Number(el.value):0;
if(Number.isFinite(v)&&v>0)map[c]=v;
});
}
let next={base,map};if(!await mutateCloud({...cloudSnapshot(),rates:next}))return;
tutup('sheetKurs');render();toast(t('kursOk'));
}
// ---------- preset transaksi cepat ----------
function renderPresetChips(){
let box=$('presetBox');if(!box)return;
box.innerHTML=PRESETS.map((p,i)=>
'<button type="button" class="chip" data-i="'+i+'" data-mf-click="a84">'+
esc(p.nama)+' · '+fmtAmt(p.amount)+' '+esc(p.currency)+'</button>').join('')+
'<button type="button" class="chip add" data-mf-click="a85">'+esc(t('presetChip'))+'</button>';
}
function prToggle(){
let peng=$('prJenis').value==='pengeluaran';
$('prKat').style.display=peng?'block':'none';
$('lblPrKat').style.display=peng?'block':'none';
}
function renderPresetList(){
$('prList').innerHTML=PRESETS.length?PRESETS.map((p,i)=>
'<div class="item"><div><b>'+esc(p.nama)+'</b><br><small class="meta"><span>'+esc(t(p.type))+'</span>'+(p.type==='pengeluaran'?'<span>'+esc(katTeks(p.kategori||'Lainnya'))+'</span>':'')+'<span>'+fmtAmt(p.amount)+' '+esc(p.currency)+'</span></small></div>'+
'<div><button class="danger mini-act" data-mf-click="a86" data-index="'+i+'">'+esc(t('hapus'))+'</button></div></div>').join(''):
'<small>'+esc(t('presetKosong'))+'</small>';
}
function bukaPreset(){
$('prNama').value='';$('prJml').value='';$('f_prJml').textContent='';E('prJml','');
prToggle();renderPresetList();buka('sheetPreset');
}
async function simpanPreset(){
let tp=$('prJenis').value,jml=Number($('prJml').value);
if(!E('prJml',Number.isFinite(jml)&&jml>0?'':t('isiJumlah')))return;
let nama=$('prNama').value.trim()||(tp==='pemasukan'?t('pemasukan'):katTeks($('prKat').value));
let next=[...PRESETS,{nama,type:tp,kategori:$('prKat').value,amount:jml,currency:$('prCur').value,dompet:WALLETS[0]||''}];
if(!await mutateCloud({...cloudSnapshot(),presets:next}))return;
$('prNama').value='';$('prJml').value='';$('f_prJml').textContent='';
renderPresetList();renderPresetChips();toast(t('presetOk'));
}
async function simpanFormJadiPreset(){
let tp=$('type').value,jml=Number($('amount').value);
if(!E('amount',Number.isFinite(jml)&&jml>0?'':t('isiJumlah')))return;
let nama=$('nama').value.trim()||(tp==='pemasukan'?t('pemasukan'):katTeks($('kategori').value));
let next=[...PRESETS,{nama,type:tp,kategori:$('kategori').value,amount:jml,currency:$('currency').value,dompet:$('dompetTx').value}];
if(!await mutateCloud({...cloudSnapshot(),presets:next}))return;renderPresetChips();toast(t('presetOk'));
}
async function hapusPreset(i){
let next=PRESETS.filter((_,idx)=>idx!==i);if(!await mutateCloud({...cloudSnapshot(),presets:next}))return;
renderPresetList();renderPresetChips();toast(t('dihapus'));
}
// ---------- backup JSON & import JSON/CSV ----------
function bukaBackup(){
importBuf=null;$('impFile').value='';$('impPreview').innerHTML='';$('btnDoImp').hidden=true;
buka('sheetBackup');
}
async function exportJSON(){
 if(!user||!dataReady||loading||saving){toast(t('backupIncomplete'),true);return;}
 const uid=user.id;
 saving=true;
 $('btnExpJson').disabled=true;$('btnExpJson').textContent=t('backupPreparing');
 try{
  if(!await load(true)||user?.id!==uid)throw Error('backup sync');
  const epoch=loadEpoch,rev=cloudRev;
  const payload={
   app:'MyFulus',version:3,owner_id:uid,exported_at:new Date().toISOString(),
   expenses:D,targets:T,budgets:B,recurring:R,legacy_local:{targets:lokalTargets(),budgets:lsGet('budgets',{})},
   cats:CATS,wallets:WALLETS,txw:TXW,wtr:WTR,notes:NOTES,presets:PRESETS,rates:RATES
  };
  payload.receipts=await fetchBackupReceipts(uid,epoch,rev,Object.keys(RECEIPTS));
  if(user?.id!==uid||loadEpoch!==epoch||cloudRev!==rev||!dataReady)return;
  downloadJsonPayload(payload,'myfulus-backup-'+hariIni()+'.json');
 }catch(e){if(user?.id===uid)toast(t('backupPhotoError'),true);}
 finally{if(user?.id===uid){saving=false;$('btnExpJson').disabled=false;$('btnExpJson').textContent=t('expJson');setSync(syncState);}}
}
function downloadJsonPayload(payload,filename){
let a=document.createElement('a');
a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
a.download=filename;
a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
// CSV parser accepts quoted commas, quotes and multiline memo fields.
function parseCSV(text){
 let records=[],row=[],field='',quoted=false,closed=false;
 const push=()=>{row.push(field);field='';closed=false;};
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(quoted){if(c==='"'&&text[i+1]==='"'){field+='"';i++;}else if(c==='"'){quoted=false;closed=true;}else field+=c;continue;}
  if(c===','){push();continue;}
  if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;push();if(row.some(x=>x!==''))records.push(row);row=[];continue;}
  if(closed)throw Error('invalid CSV');
  if(c==='"'){if(field!=='')throw Error('invalid CSV');quoted=true;}else field+=c;
 }
 if(quoted)throw Error('invalid CSV');
 push();if(row.some(x=>x!==''))records.push(row);return records;
}
function unescCsv(s){
 s=String(s??'');
 if(/^'([\t\r]|\s*[=+\-@])/.test(s))s=s.slice(1);
 return s;
}
function expenseKey(x){
 return JSON.stringify([tglLokal(x.created_at),String(x.title||'').trim(),cap(x.category),x.type||'pengeluaran',Number(x.amount),x.currency, x.to_amount==null?null:Number(x.to_amount),x.to_currency||null]);
}
async function stableUUID(seed){
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(seed)));
 hash[6]=(hash[6]&15)|0x50;hash[8]=(hash[8]&63)|0x80;
 const h=Array.from(hash.slice(0,16),b=>b.toString(16).padStart(2,'0')).join('');
 return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
}
function parseBackupCore(j){
 const targets=j.targets??[],budgets=j.budgets??{};
 if(!Array.isArray(targets)||!plainObj(budgets))throw Error('invalid targets or budgets');
 const ts=targets.map(v=>{
  if(!plainObj(v)||!validText(v.nama,500)||!validCurrency(v.cur)||!validAmount(v.jumlah))throw Error('invalid target');
  return {nama:v.nama.trim(),cur:v.cur,jumlah:Number(v.jumlah)};
 });
 const bs=Object.entries(budgets).map(([k,v])=>{
  const c=k.split(' ').pop(),kategori=k.slice(0,k.length-c.length-1).trim();
  if(!validCurrency(c)||!validText(kategori,500)||!validAmount(v))throw Error('invalid budget');
  return {kategori:cap(kategori),cur:c,jumlah:Number(v)};
 });
 return {targets:ts,budgets:bs};
}
async function restoreBackupCore(core,uid){
 if(!core)return true;
 if(!await loadTargets()||user?.id!==uid||!await loadBudgets()||user?.id!==uid)return false;
 const targetKey=x=>JSON.stringify([x.nama.trim().toLowerCase(),x.cur]);
 const known=new Set(T.map(targetKey)),missing=[];
 for(const x of core.targets){const key=targetKey(x);if(known.has(key))continue;known.add(key);missing.push({id:await stableUUID(JSON.stringify([uid,'target',key])),user_id:uid,...x});}
 if(user?.id!==uid)return false;
 for(let i=0;i<missing.length;i+=100){
  if(user?.id!==uid)return false;
  const r=await db.from('targets').upsert(missing.slice(i,i+100),{onConflict:'id',ignoreDuplicates:true});
  if(r.error)return false;
 }
 const seen=new Set(bRows.map(x=>keyBud(x.kategori,x.cur))),budgets=[];
 for(const x of core.budgets){const k=keyBud(x.kategori,x.cur);if(seen.has(k))continue;seen.add(k);budgets.push({user_id:uid,...x});}
 for(let i=0;i<budgets.length;i+=100){
  if(user?.id!==uid)return false;
  const r=await db.from('budgets').upsert(budgets.slice(i,i+100),{onConflict:'user_id,kategori,cur',ignoreDuplicates:true});
  if(r.error)return false;
 }
 return user?.id===uid&&await loadTargets()&&user?.id===uid&&await loadBudgets();
}
function importRow(x,sourceOwner='',wallet=''){
 const row=normalizeExpense(x);
 return {...row,sourceId:validUUID(x.id)?x.id:null,sourceOwner:validUUID(x.user_id)?x.user_id:(validUUID(sourceOwner)?sourceOwner:null),wallet:validText(wallet,500)?wallet:''};
}
async function bacaImport(inp){
 const uid=user?.id,file=inp.files&&inp.files[0];if(!uid||!file)return;
 importBuf=null;$('btnDoImp').hidden=true;
 try{
  if(file.size>50*1024*1024)throw Error('file too large');
  const txt=(await file.text()).replace(/^\ufeff/,'');if(user?.id!==uid||inp.files?.[0]!==file)return;
  if(file.name.toLowerCase().endsWith('.json')||txt.trim().startsWith('{')){
   const j=JSON.parse(txt);
   if(!plainObj(j)||j.app!=='MyFulus'||!Array.isArray(j.expenses)||![1,2,3].includes(j.version))throw Error('invalid backup');
   const extras=cleanExtras(j,true);
   importBuf={kind:'json',data:extras,core:parseBackupCore(j),rows:j.expenses.map(x=>importRow({...x,note:x.note??extras.notes[x.id]??''},j.owner_id,extras.txw[x.id]))};
  }else{
   const lines=parseCSV(txt);
   if(lines.length<2)throw Error('empty CSV');
   const hdr=lines[0].map(h=>h.trim().toLowerCase()),col=n=>hdr.indexOf(n),rows=[];
   for(const n of ['tanggal','jumlah','mata_uang'])if(col(n)<0)throw Error('missing CSV column');
   for(const c of lines.slice(1)){
    if(c.length!==hdr.length)throw Error('invalid CSV row');
    const get=n=>unescCsv(c[col(n)]),tgl=get('tanggal'),amt=Number(get('jumlah')),cur=get('mata_uang');
    if(!tglValid(tgl)||!validAmount(amt)||!validCurrency(cur))throw Error('invalid CSV row');
    const [y,m,d]=tgl.split('-').map(Number);
    rows.push(importRow({id:get('id'),title:get('nama')||'Imported',category:get('kategori')||'Lainnya',type:get('type')||'pengeluaran',amount:amt,currency:cur,to_amount:get('dapat')?Number(get('dapat')):null,to_currency:get('mata_uang_tujuan')||null,created_at:get('created_at')||new Date(y,m-1,d,12).toISOString(),note:get('catatan')},get('owner_id'),get('dompet')));
   }
   importBuf={kind:'csv',rows};
  }
  $('impPreview').innerHTML='<div class="okmsg">'+esc(t('impSiap'))+': '+importBuf.rows.length+' '+esc(t('impTx'))+'</div><small>'+esc(t('importScope'))+'</small>';
  $('btnDoImp').hidden=!importBuf.rows.length&&importBuf.kind!=='json';
 }catch(e){if(user?.id===uid){importBuf=null;$('btnDoImp').hidden=true;$('impPreview').textContent=t('importInvalid');}}
}
async function planImport(rows,existing,uid){
 const byId=new Map(existing.map(x=>[String(x.id),x])),byKey=new Map(),used=new Set(),seenSource=new Set(),counts=new Map(),plan=[];
 for(const x of existing){const k=expenseKey(x);if(!byKey.has(k))byKey.set(k,[]);byKey.get(k).push(String(x.id));}
 // Reserve direct IDs first, so legacy rows cannot claim them.
 for(const x of rows){
  if(!x.sourceId)continue;
  const id=x.sourceOwner===uid||(!x.sourceOwner&&byId.has(x.sourceId))?x.sourceId:await stableUUID(JSON.stringify([uid,'backup',x.sourceId]));
  if(seenSource.has(id))continue;seenSource.add(id);used.add(id);plan.push({id,x,exists:byId.has(id)});
 }
 for(const x of rows){
  if(x.sourceId)continue;
  const key=expenseKey(x),n=(counts.get(key)||0)+1;counts.set(key,n);
  const stable=await stableUUID(JSON.stringify([uid,'legacy',key,n]));
  const matched=byId.has(stable)&&!used.has(stable)?stable:(byKey.get(key)||[]).find(id=>!used.has(id));
  const id=matched||stable;used.add(id);plan.push({id,x,exists:byId.has(id)});
 }
 return plan;
}
function mergeImportedExtras(buffer,plan){
 const j=buffer.data||{},next={cats:[...new Set([...CATS,...(j.cats||[])])],wallets:[...new Set([...WALLETS,...(j.wallets||[])])],
  wtr:[...WTR],presets:[...PRESETS],rates:RATES,notes:{...NOTES},txw:{...TXW},receipts:{...RECEIPTS}};
 const trIds=new Set(next.wtr.map(x=>x.id));for(const tr of j.wtr||[])if(!trIds.has(tr.id)){trIds.add(tr.id);next.wtr.push(tr);}
 const presetKey=x=>JSON.stringify([x.nama,x.type,x.kategori,Number(x.amount),x.currency,x.dompet]);
 const prIds=new Set(next.presets.map(presetKey));for(const pr of j.presets||[])if(!prIds.has(presetKey(pr))){prIds.add(presetKey(pr));next.presets.push(pr);}
 if(!RATES.base&&j.rates?.base)next.rates=j.rates;
 for(const {id,x} of plan){
  if(x.wallet&&!Object.hasOwn(next.txw,id))next.txw[id]=x.wallet;
  if(x.note&&!Object.hasOwn(next.notes,id))next.notes[id]=x.note;
  const rc=j.receipts?.[x.sourceId];if(rc&&!Object.hasOwn(next.receipts,id))next.receipts[id]=rc;
 }
 next.wallets=[...new Set([...next.wallets,...Object.values(next.txw),...next.wtr.flatMap(tr=>[tr.dari,tr.ke])])];
 return next;
}
async function jalankanImport(){
 if(!importBuf||!user||saving||!canWrite())return;
 const uid=user.id,buffer=importBuf;
 saving=true;$('btnDoImp').disabled=true;
 let inserted=0,confirmed=[];
 try{
  // Refresh before matching, otherwise a stale snapshot can reimport existing rows.
  if(!await load(false)||user?.id!==uid)throw Error('sync');
  const plan=await planImport(buffer.rows,D,uid);
  if(user?.id!==uid)return;
  confirmed=plan.filter(v=>v.exists);
  const missing=plan.filter(v=>!v.exists);
  for(let i=0;i<missing.length;i+=100){
   if(user?.id!==uid)return;
   const chunk=missing.slice(i,i+100);
   const rows=chunk.map(({id,x})=>{
    const {sourceId,sourceOwner,wallet,note,...rest}=x;
    return {id,user_id:uid,...rest,...(hasNoteCol?{note}: {})};
   });
   // Stable IDs + ignore existing rows: safely repeat after lost response.
   const r=await db.from('expenses').upsert(rows,{onConflict:'id',ignoreDuplicates:true}).select('id');
   if(user?.id!==uid)return;
   if(r.error)throw Error('insert');
   const verified=await db.from('expenses').select('id').eq('user_id',uid).in('id',chunk.map(v=>v.id));
   if(user?.id!==uid)return;
   const ids=new Set((verified.data||[]).map(v=>String(v.id)));
   if(verified.error)throw Error('verify');
   confirmed.push(...chunk.filter(v=>ids.has(v.id)));inserted+=(r.data||[]).length;
   if(ids.size!==chunk.length)throw Error('incomplete');
  }
  if(!await saveImportedExtras(buffer,confirmed))throw Error('cloud metadata');
  if(!await restoreBackupCore(buffer.core,uid))throw Error('core restore');
  if(!await load(false)||user?.id!==uid)throw Error('sync');
  tutup('sheetBackup');importBuf=null;
  toast(t('importDone')+' ('+inserted+' '+t('impTx')+')');
 }catch(e){
  if(user?.id!==uid)return;
  // Already confirmed transactions may be safely linked to their old metadata.
  // Keep the source file and retry after refresh; do not overwrite a newer cloud revision.
  dataReady=false;setSync('syncError');$('impPreview').textContent=t('importPartial2');toast(t('importPartial2'),true);
 }finally{if(user?.id===uid){saving=false;$('btnDoImp').disabled=false;setSync(syncState);}}
}
async function saveImportedExtras(buffer,plan){
 const uid=user?.id,target=mergeImportedExtras(buffer,plan);
 const entries=Object.entries(receiptDiff(RECEIPTS,target.receipts));
 const {receipts:ignored,...meta}=target;
 if(!entries.length)return await commitCloud(target);
 // Keep each request comfortably below the database receipt-patch limit.
 let batch=[],size=0;
 const flush=async()=>{
  if(user?.id!==uid)return false;
  const receipts={...RECEIPTS};
  for(const [k,v] of batch){if(v===null)delete receipts[k];else receipts[k]=v;}
  return await commitCloud({...meta,receipts});
 };
 for(const entry of entries){
  const bytes=entry[0].length+(entry[1]?.length||4)+16;
  if(size+bytes>8*1024*1024&&batch.length){
   if(!await flush())return false;batch=[];size=0;
  }
  batch.push(entry);size+=bytes;
 }
 return !batch.length||await flush();
}
// ---------- anggaran per kategori (database, fallback ke HP kalau tabel belum ada) ----------
const keyBud=(k,c)=>cap(k)+' '+c;
function simpanLokalBud(){localStorage.setItem('myfulus_budgets:'+user.id,JSON.stringify(B));}
async function loadBudgets(){
 const uid=user?.id,epoch=loadEpoch;if(!uid)return false;
 let r=await db.from('budgets').select('*').eq('user_id',uid);
 if(user?.id!==uid||loadEpoch!==epoch)return false;
 if(r.error){bDb=false;return false;}
 bDb=true;bRows=r.data||[];B={};
 bRows.forEach(v=>{B[v.kategori+' '+v.cur]=+v.jumlah;});
 return true;
}
function renderBudgetList(){
let ent=Object.entries(B).sort((a,b)=>a[0].localeCompare(b[0]));
$('bList').innerHTML=ent.length?ent.map(([k,v])=>{
let c=k.split(' ').pop(),n=k.slice(0,k.length-c.length-1);
return '<div class="item"><div>'+esc(katTeks(n))+' '+esc(c)+': '+fmtAmt(v)+'</div>'+
'<div><button class="danger" style="width:auto;padding:6px 10px;font-size:14px;margin:0" data-k="'+esc(k)+
'" data-mf-click="a87">'+t('hapus')+'</button></div></div>';
}).join(''):'<small>'+t('kosongBud')+'</small>';
}
function bukaBudget(){
$('bJumlah').value='';$('f_bJumlah').textContent='';E('bJumlah','');
renderBudgetList();buka('sheetBudget');
}
async function simpanBudget(){
if(saving||!canWrite()||!bDb)return;
let kat=cap($('bKat').value),cur=$('bCur').value,jml=Number($('bJumlah').value);
if(!E('bJumlah',Number.isFinite(jml)&&jml>0?'':t('isiJumlah')))return;
saving=true;
try{
if(bDb){
let r=await db.from('budgets').upsert({user_id:user.id,kategori:kat,cur:cur,jumlah:jml},{onConflict:'user_id,kategori,cur'});
if(r.error){E('bJumlah',r.error.message);return;}
if(!await loadBudgets()){dataReady=false;setSync('syncError');return;}
}else{B[keyBud(kat,cur)]=jml;simpanLokalBud();}
$('bJumlah').value='';$('f_bJumlah').textContent='';
render();renderBudgetList();toast(t('tersimpan'));
}finally{saving=false;}
}
async function hapusBudget(key){
if(saving||!canWrite()||!bDb)return;
saving=true;
try{
if(bDb){
let row=bRows.find(v=>(v.kategori+' '+v.cur)==key);
if(row){
let r=await db.from('budgets').delete().eq('id',row.id).eq('user_id',user.id);
if(r.error){toast(r.error.message,true);return;}
}
if(!await loadBudgets()){dataReady=false;setSync('syncError');return;}
}else{delete B[key];simpanLokalBud();}
render();renderBudgetList();toast(t('dihapus'));
}finally{saving=false;}
}
// ---------- export CSV aman ----------
function csvCell(v){
let s=String(v==null?'':v);
// cegah formula injection: sel yang diawali = + - @ (atau tab/CR) dijadikan teks
if(/^[\t\r]|^\s*[=+\-@]/.test(s))s="'"+s;
return '"'+s.replace(/"/g,'""')+'"';
}
function exportCSV(){
if(!dataReady||loading||saving){toast(t('backupIncomplete'),true);return;}
let rows=[['tanggal','nama','kategori','type','jumlah','mata_uang','dapat','mata_uang_tujuan','dompet','catatan','id','created_at','owner_id']];
let fb=$('fbln').value,qc=$('cari').value.toLowerCase();
let fj=$('fJenis').value,fk=$('fKat').value,fc=$('fCur').value;
let dataCsv=D.filter(x=>(!fb||tglLokal(x.created_at).startsWith(fb))&&(!qc||((x.title||x.name||'')+' '+(x.category||'')+' '+(x.note??NOTES[String(x.id)]??'')).toLowerCase().includes(qc))&&(!fj||x.type===fj)&&(!fk||cap(x.category)===cap(fk))&&(!fc||x.currency===fc));
dataCsv.forEach(x=>{
let idStr=String(x.id);
rows.push([tglLokal(x.created_at),x.title||x.name||'',x.category||'',
x.type||'pengeluaran',x.amount,x.currency,x.to_amount||'',x.to_currency||'',TXW[idStr]||'',x.note??NOTES[idStr]??'',idStr,x.created_at,user.id]);
});
let csv='\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\n')+'\n';
let a=document.createElement('a');
a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
a.download='myfulus'+(fb?'-'+fb:'')+'.csv';
a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
['email','pass'].forEach(id=>$(id).addEventListener('keydown',e=>{if(e.key==='Enter')login();}));
$('tema').value=localStorage.getItem('tema')||'gelap';
gantiTema();
applyLang();
if(!user){resetState();tampilAuth();}

// Static, allowlisted event handlers. No executable HTML attributes or eval.
const MF_ACTIONS = Object.freeze({
  a1: function(event){togglePriv();},
  a2: function(event){buka('sheetSet');},
  a3: function(event){login();},
  a4: function(event){daftar();},
  a5: function(event){lupa();},
  a6: function(event){logout();},
  a7: function(event){render();},
  a8: function(event){$('fbln').value='';render();},
  a9: function(event){bukaBudget();},
  a10: function(event){bukaTx();},
  a11: function(event){exportCSV();},
  a12: function(event){bukaBerulang();},
  a13: function(event){bukaBackup();},
  a14: function(event){bukaTarget();},
  a15: function(event){pindah('ringkas');},
  a16: function(event){pindah('trans');},
  a17: function(event){pindah('target');},
  a18: function(event){tutup('sheetTx');},
  a19: function(event){toggle();kurs();},
  a20: function(event){sinkronTarget();kurs();},
  a21: function(event){kurs();fmtPrev(this,'f_amount');},
  a22: function(event){kurs();},
  a23: function(event){kurs();fmtPrev(this,'f_to_amount');},
  a24: function(event){pilihFoto(this);},
  a25: function(event){save();},
  a26: function(event){simpanFormJadiPreset();},
  a27: function(event){tutup('sheetTarget');},
  a28: function(event){fmtPrev(this,'f_tJumlah');},
  a29: function(event){setTarget();},
  a30: function(event){tutup('sheetBudget');},
  a31: function(event){fmtPrev(this,'f_bJumlah');},
  a32: function(event){simpanBudget();},
  a33: function(event){tutup('sheetSet');},
  a34: function(event){gantiBahasa();},
  a35: function(event){gantiTema();},
  a36: function(event){tutup('sheetSet');bukaDompet();},
  a37: function(event){tutup('sheetSet');bukaKurs();},
  a38: function(event){tutup('sheetSet');bukaKat();},
  a39: function(event){tutup('sheetSet');bukaPreset();},
  a40: function(event){tutup('sheetSet');bukaBackup();},
  a41: function(event){tutup('sheetPw');},
  a42: function(event){simpanPw();},
  a43: function(event){tutup('sheetBerulang');},
  a44: function(event){rToggle();},
  a45: function(event){fmtPrev(this,'f_rJumlah');},
  a46: function(event){simpanBerulang();},
  a47: function(event){tutup('sheetDompet');},
  a48: function(event){tambahDompet();},
  a49: function(event){fmtPrev(this,'f_trJml');},
  a50: function(event){simpanTransfer();},
  a51: function(event){tutup('sheetKat');},
  a52: function(event){tambahKat();},
  a53: function(event){tutup('sheetKurs');},
  a54: function(event){renderKursFields();},
  a55: function(event){isiKursOtomatis();},
  a56: function(event){simpanKurs();},
  a57: function(event){tutup('sheetPreset');},
  a58: function(event){prToggle();},
  a59: function(event){fmtPrev(this,'f_prJml');},
  a60: function(event){simpanPreset();},
  a61: function(event){tutup('sheetBackup');},
  a62: function(event){exportJSON();},
  a63: function(event){bacaImport(this);},
  a64: function(event){jalankanImport();},
  a65: function(event){jawabConfirm(false);},
  a66: function(event){jawabConfirm(true);},
  a67: function(event){if(event.target===this||event.target.id==='btnCloseFoto')tutup('sheetFoto');},
  a68: function(event){lihatFoto(this.src);},
  a69: function(event){hapusFotoForm();},
  a70: function(event){bukaDompet();},
  a71: function(event){bukaKurs();},
  a72: function(event){hapusTarget(+this.dataset.index);},
  a73: function(event){bayarCepat(this.dataset.nm,this.dataset.cur,+this.dataset.val);},
  a74: function(event){terimaCepat(this.dataset.nm,this.dataset.cur,+this.dataset.val);},
  a75: function(event){openReceipt(this.dataset.id);},
  a76: function(event){editData(this.dataset.id);},
  a77: function(event){hapus(this.dataset.id);},
  a78: function(event){grafMode=this.dataset.mode;render();},
  a79: function(event){grafCur=this.value;render();},
  a80: function(event){hapusBerulang(this.dataset.id);},
  a81: function(event){hapusDompet(+this.dataset.index);},
  a82: function(event){hapusTransfer(this.dataset.id);},
  a83: function(event){hapusKat(+this.dataset.index);},
  a84: function(event){bukaTxPreset(PRESETS[+this.dataset.i]);},
  a85: function(event){bukaPreset();},
  a86: function(event){hapusPreset(+this.dataset.index);},
  a87: function(event){hapusBudget(this.dataset.k);},
  a88: function(event){refreshCloud();},
  a89: function(event){mergeLegacyDevice();},
  a90: function(event){downloadLegacy();},
  a91: function(event){scheduleSearch();},
  a92: function(event){openReceipt(this.dataset.id,true);},
  a93: function(event){showMore(this.dataset.group);},
  a94: function(event){renderListOnly();}
});
for (const eventName of ['click','input','change']) {
  document.addEventListener(eventName,event=>{
    const el=event.target instanceof Element
      ? event.target.closest('[data-mf-'+eventName+']') : null;
    if(!el || el.disabled) return;
    const name=el.getAttribute('data-mf-'+eventName);
    const guarded=['a9','a10','a12','a13','a14','a25','a26','a29','a32','a36','a37','a38','a39','a40','a46','a48','a50','a52','a56','a60','a62','a63','a64','a70','a71','a72','a73','a74','a76','a77','a80','a81','a82','a83','a84','a85','a86','a87','a11','a75','a89','a90','a92'];
    if(guarded.includes(name)&&(saving||!canWrite()))return;
    if(saving&&['a6','a18','a27','a30','a33','a41','a43','a47','a51','a53','a57','a61'].includes(name))return;
    const action=MF_ACTIONS[name];
    if(typeof action==='function' && Object.hasOwn(MF_ACTIONS,el.getAttribute('data-mf-'+eventName))) {
      action.call(el,event);
    }
  });
}

