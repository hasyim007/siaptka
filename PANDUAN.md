# Panduan memasang SIAP TKA

Yang dibutuhkan: akun Cloudflare, akun Google, dan Node.js 22 atau lebih baru di laptop.

## 1. Pasang aplikasi lewat GitHub dan dasbor Cloudflare

Tidak perlu terminal, npm, atau menjalankan file SQL. Database diisi sendiri oleh aplikasi saat pertama dibuka.

### A. Unggah file ke GitHub

1. Ekstrak `SIAP-TKA.zip` di laptop. Hasilnya folder `siap-tka`.
2. Di GitHub, buat repository baru bernama `siap-tka`. Pilih **Private**, jangan centang "Add a README".
3. GitHub hanya menerima 100 file sekali unggah, sedangkan folder `public` berisi 106 file. Karena itu unggah dalam tiga kali:
   - **Unggahan 1.** Di halaman repository, klik **uploading an existing file** (atau **Add file > Upload files**). Buka folder `siap-tka` di laptop, lalu seret ke GitHub: file `package.json`, `wrangler.toml`, `schema.sql`, `seed.sql`, `PANDUAN.md`, dan folder `src`, `tools`, `google-apps-script`. Klik **Commit changes**.
   - **Unggahan 2.** Di laptop, pindahkan dulu folder `siap-tka/public/js` ke Desktop untuk sementara. Lalu seret folder `public` ke halaman utama repository. Klik **Commit changes**.
   - **Unggahan 3.** Di GitHub, buka folder `public`, klik **Add file > Upload files**, lalu seret folder `js` dari Desktop. Klik **Commit changes**.
4. Pastikan di GitHub ada `public/js/umum/inti.js` dan `src/index.js`.

### B. Buat database di Cloudflare

1. Di dasbor Cloudflare, buka **Storage & Databases > D1 SQL Database > Create Database**.
2. Beri nama `siap-tka`, lalu klik **Create**. Biarkan kosong, jangan diisi apa pun.
3. Salin **Database ID** yang tampil (deretan huruf dan angka panjang).
4. Kembali ke GitHub, buka file `wrangler.toml`, klik ikon pensil (Edit). Ganti tulisan `GANTI_DENGAN_DATABASE_ID` dengan Database ID tadi, lalu klik **Commit changes**.

### C. Hubungkan GitHub ke Cloudflare

1. Di dasbor Cloudflare, buka **Workers & Pages > Create > Import a repository**. Hubungkan akun GitHub bila diminta, lalu pilih repository `siap-tka`.
2. Nama proyek harus **siap-tka** (sama dengan `name` di `wrangler.toml`). Build command dibiarkan kosong. Deploy command: `npx wrangler deploy`.
3. Klik **Deploy** dan tunggu sampai berhasil.

### D. Pasang APP_SECRET

1. Buka Worker **siap-tka > Settings > Variables and Secrets > Add**.
2. Pilih tipe **Secret**, nama `APP_SECRET`, isi dengan kata acak yang panjang (minimal 20 karakter, campuran huruf, angka, dan tanda). Catat dan simpan di tempat aman.
3. Klik **Deploy** atau **Save**.

`APP_SECRET` jangan diganti setelah aplikasi dipakai, karena kunci API dan kata sandi di kartu login dienkripsi dengannya. Secret yang dipasang di dasbor tidak hilang saat aplikasi diperbarui dari GitHub.

### E. Buka pertama kali

1. Buka `https://siap-tka.<akun>.workers.dev/admin/`.
2. Pertama kali akan muncul layar **Menyiapkan aplikasi** dengan persentase. Database sedang diisi soal, materi, dan simulasi awal. Tunggu sampai 100% (biasanya kurang dari setengah menit). Ini hanya terjadi sekali.
3. Isi **Kode instalasi** (sama dengan `APP_SECRET`) untuk membuat akun super admin pertama. Kata sandinya minimal 12 karakter, campuran huruf dan angka atau simbol, dan tidak boleh memuat kata umum (admin, password, sekolah, nama sekolah) atau username. Pola yang mudah diingat: tiga kata acak dan angka, misalnya `Kopi-Sawah-Merah-27` (jangan pakai contoh ini).

### Cara lain: lewat terminal

Bila suatu saat memakai terminal: `npm install`, `npx wrangler login`, `npm run db:create` (salin ID ke `wrangler.toml`), `npx wrangler secret put APP_SECRET`, lalu `npm run deploy`. Perintah `db:schema` dan `db:isi` tidak wajib, karena aplikasi mengisi database sendiri.

### Alamat halaman

Halaman siswa dan admin terpisah, login keduanya juga terpisah. Bagikan alamat siswa saja kepada siswa.

| Alamat | Untuk |
|---|---|
| `/` | Login siswa |
| `/siswa/...` | Bab Belajar, Ujian, Hasil, dan Akun |
| `/siswa/ujian` | Mengerjakan ujian, di dalam halaman siswa |
| `/skor` | Skor live, hanya lewat link dari admin |
| `/admin/` | Login admin |
| `/admin/...` | Satu alamat untuk tiap menu, misalnya `/admin/akun-siswa` |

## 2. Sambungkan Google Drive (tanpa R2)

Sambungan ini dibuat sekali saja:

1. Masuk ke akun Google sekolah, buka https://script.google.com, lalu buat proyek baru.
2. Salin isi `google-apps-script/Code.gs`. Ganti `KUNCI_RAHASIA` dengan kata acak yang panjang.
3. Pilih fungsi `izinkanAkses`, klik **Run**, lalu setujui izinnya.
4. Klik **Deploy > New deployment > Web app**. Pilih *Execute as: Me* dan *Who has access: Anyone*.
5. Salin **Deployment ID** (diawali `AKfy`).
6. Di aplikasi, buka **Sistem > Pengaturan > Google Drive**, tempel ID dan kunci rahasia, simpan, lalu klik **Uji**.

### Memilih folder

Di halaman yang sama, tekan **Tambah folder**. Tempel ID folder (tulisan setelah `/folders/` di alamatnya), pilih kegunaannya, dan beri keterangan. Folder bisa lebih dari satu:

- Foto profil siswa
- Foto resmi untuk kartu peserta
- Gambar soal dan materi
- Lampiran materi
- Logo, tanda tangan, dan lainnya

Jika satu kegunaan punya beberapa folder, yang teratas dipakai dulu dan sisanya menjadi cadangan. Kegunaan yang belum punya folder memakai folder bawaan "SIAP TKA - File Aplikasi". Folder milik akun Google lain harus dibagikan ke akun sekolah sebagai **Editor**.

File tidak dibuka untuk umum; aplikasi menampilkannya lewat tautan khusus. Service Account tidak dipakai karena tidak punya kuota penyimpanan di Drive pribadi.

### Memperbarui Code.gs lama

Salin isi `Code.gs` yang baru, pertahankan `KUNCI_RAHASIA`, dan jalankan `izinkanAkses` sekali lagi. Lalu **Deploy > Manage deployments > ikon pensil > Version: New version > Deploy**. ID-nya tidak berubah.

## 3. Sambungkan Gemini

1. Buat kunci API di https://aistudio.google.com/apikey.
2. Di aplikasi, buka **Sistem > Pengaturan > API Gemini**, tekan **Tambah kunci**, isi keterangan dan kuncinya. Kunci langsung diuji setelah disimpan.
3. Buka salah satu menu soal di kelompok **Ujian** (misalnya **Soal TKA**), pilih paket, lalu klik **Buat dengan Gemini**.

Kunci bisa sampai 10. Yang teratas dipakai dulu; jika kuotanya habis, ditolak, atau tidak merespons, sistem langsung pindah ke kunci berikutnya. Kunci yang kuotanya habis diistirahatkan paling lama 1 jam, lalu dicoba lagi. Kuota Gemini dihitung per proyek Google, jadi kunci dari proyek yang sama akan habis bersamaan. Ketentuan Google melarang mengakali batas kuota; untuk pemakaian banyak, pakai proyek berbayar.

Untuk paket TKA, pilih dasar pembuatan soal:

- **Kerangka TKA, satu paket lengkap:** 30 soal. Bentuk soal, kemampuan, dan jenis bacaan tiap nomor mengikuti susunan contoh resmi. Kalau paket yang dibuka sudah berisi soal, hasilnya disimpan sebagai paket baru.
- **Kerangka TKA, pilih kemampuan:** centang kemampuan dari matriks asesmen, lalu tentukan jumlah, bentuk soal, dan tingkatnya.
- **Topik bebas:** tulis topik sendiri.

Soal yang bentuknya menyimpang dari kisi-kisi dibuang dan diminta ulang satu kali. Bacaan yang jauh dari 150 sampai 200 kata diberi peringatan. Saat menulis soal sendiri, kolom **Kisi-kisi kerangka TKA** mengisi materi, submateri, dan tingkat. Daftar kisi-kisinya ada di `public/js/admin/kisi.js`, sedangkan promptnya di `src/index.js` (`kisiPrompt`).

Gemini hanya membuat draf. Periksa hitungan dan kunci setiap soal sebelum disimpan. Jangan memasukkan data pribadi siswa ke kolom bahan sumber.

## 4. Mulai dipakai

1. **Data sekolah > Manajemen siswa > Kelas.** Pilih tingkat (misalnya Kelas 6), centang rombel A, B, C, D, lalu *Tambah kelas*. Nama kelas ditulis 6A, 6B, dan seterusnya; tulisan "VI A" saat impor otomatis dianggap 6A.
2. **Manajemen siswa > Impor.** Unduh contoh Excel, isi kolom Nama dan Kelas (kolom lain boleh kosong), lalu seret filenya ke kotak impor. Username dan kata sandi dibuat otomatis jika kosong. Siswa yang NISN atau username-nya sudah ada akan diperbarui, bukan dibuat ganda.
3. **Manajemen siswa > Ekspor.** Mengunduh Excel per kelas, per tingkat, semua siswa, atau siswa yang dicentang, dengan satu lembar untuk tiap kelas. File ini bisa diubah di Excel lalu diimpor lagi. Kata sandi tidak ikut diekspor.
4. Centang beberapa siswa untuk **Pindah kelas** (termasuk naik kelas di tahun ajaran baru), **Aktifkan/Nonaktifkan**, ekspor, cetak kartu, atau hapus.
5. **Ujian > Kartu peserta.** Klik *Isi nomor otomatis*, lengkapi *Atur kartu* (kota, tanggal, kepala sekolah, tanda tangan), lalu cetak di kertas A4. Tersedia juga *Kartu login* yang lebih ringkas di menu Manajemen siswa > Cetak kartu.
6. **Ujian > Jadwal, token, dan nilai > Simulasi TKA dan AN 1.** Atur kelas peserta. Tes hari ke-2 terkunci dan terbuka otomatis pukul 00.00 WIB setelah siswa menyelesaikan hari ke-1. Untuk membukanya lebih awal, matikan **Kunci hari berikutnya sampai besok** di bagian Urutan tes. Untuk jam tertentu, isi "Dibuka mulai" pada tes pertama di hari ke-2.
7. Agar latihan mirip pelaksanaan, matikan "Tampilkan token di layar siswa" lalu bagikan token secara lisan.

## Isi LMS

Susunan bab mengikuti sub-elemen dan subkompetensi pada kerangka asesmen TKA SD dari Pusmendik (https://pusmendik.kemendikdasmen.go.id/tka/kerangka/sd/). Matematika 10 bab, Bahasa Indonesia 7 bab. Tiap bab berisi materi, contoh, latihan, dan kuis. Materi, bacaan, dan soalnya ditulis sendiri, bukan salinan contoh soal resmi. Sumbernya ada di `tools/seed.mjs` dan `tools/bab-baru.mjs`.

## Materi dari YouTube atau Google Drive

**Banyak video sekaligus:** buka **LMS > Kursus dan materi**, pilih kursus, lalu tekan **Tambah dari link video** pada bab yang dituju. Tempel satu link per baris (paling banyak 30) dan tekan **Periksa link**. Judulnya diambil dari YouTube dan bisa diubah. Boleh juga menulis judul di depan link. Setiap video menjadi satu langkah materi dan ditaruh sebelum latihan.

**Satu video:** buka atau tambah langkah Materi, lalu tempel linknya di kolom video paling atas. Satu langkah boleh berisi beberapa video.

Yang tidak bisa: playlist, folder Drive, video pribadi, dan video yang dilarang pemiliknya diputar di web lain. Video Drive harus dibuka aksesnya untuk siapa saja yang memiliki link.

## Kerangka TKA dan paket bawaan

Menu admin **Kerangka TKA** berisi Matematika dan Bahasa Indonesia, masing-masing dengan Definisi, Muatan, Kompetensi, Matriks Asesmen, dan Contoh Soal. Isinya ringkasan; tombol **Naskah resmi** membuka halaman Pusmendik.

Contoh Soal menampilkan paket bawaan ujian TKA, 30 soal per mapel. Bentuk soal dan kemampuan tiap nomor mengikuti contoh resmi, sedangkan kalimat, angka, dan bacaannya dibuat baru (`tools/paket-kerangka.mjs`). Ujian TKA baru otomatis memakai paket bawaan. Untuk mengganti, buka paket lain di **Soal TKA**, lalu tekan tanda bintang.

## Penyemangat belajar

Semuanya berjalan otomatis di bab **Belajar** pada halaman siswa:

- **Pohon ilmu** tumbuh tiap satu langkah selesai. Satu bab tuntas menjadi satu buah.
- **Bintang kuis**: 1 jika lulus, 2 jika nilai minimal 85, 3 jika nilai 100. Kuis yang sudah lulus boleh diulang, dan nilai tertinggi yang dipakai.
- **Lencana** diberikan untuk usaha, misalnya lulus setelah mencoba lagi atau belajar di 10 hari berbeda.
- **Target mingguan** dipilih siswa sendiri, 2 sampai 5 hari.

Tidak ada peringkat antarsiswa, dan pohon tidak pernah menyusut. Bab yang pendek (3 sampai 5 langkah) membuat siswa lebih sering merasakan "panen".

## Foto siswa

- **Foto profil** diunggah siswa sendiri di menu Profil dan tampil di berandanya. Admin bisa mengganti atau menghapusnya di Manajemen siswa.
- **Foto resmi TKA** diunggah admin di **Ujian > Kartu peserta > Foto resmi**, lalu tercetak di kartu. Siswa tidak bisa mengubahnya. Untuk mengunggah banyak foto sekaligus, beri nama file sesuai username, NISN, atau nomor peserta. Foto dipotong otomatis menjadi 3 x 4.

Foto lama yang diganti masuk ke Sampah Google Drive.

## Halaman login

Logo sekolah bawaan ada di `public/img/logo-sekolah.webp` dan dipakai juga di menu, halaman ujian, dan kartu peserta. Menggantinya cukup lewat **Sistem > Pengaturan > Identitas**. Kalimat di bawah nama sekolah diatur di tempat yang sama.

Video siswa ada di `public/img/login-siswa.webm`, `.mp4`, dan gambar diamnya `login-siswa.webp`. Untuk menggantinya, siapkan video berukuran 864 x 1040 tanpa suara dengan nama yang sama. Jika perangkat memakai mode hemat data atau mengurangi gerakan, yang tampil gambar diamnya.

## Akun admin

Buka **Sistem > Akun admin** (hanya terlihat oleh super admin) untuk mengatur siapa yang bisa masuk ke halaman admin.

| Hak akses | Yang bisa dilakukan |
|---|---|
| Super admin | Semua menu, termasuk Akun admin dan Pengaturan |
| Admin | Siswa, materi, soal, ujian, nilai, dan pesan semangat |

Mengganti kata sandi atau menonaktifkan akun langsung mengeluarkan orang itu dari semua perangkat. Super admin tidak bisa menghapus atau menurunkan akunnya sendiri. Kata sandi disimpan dalam bentuk acak, jadi yang lupa harus dibuatkan kata sandi baru.

**Kelas yang dipegang.** Saat membuat atau mengubah akun Admin, centang kelas yang dipegangnya (misalnya wali kelas 6A hanya mencentang 6A). Admin itu lalu hanya melihat dan mengelola siswa, kartu login, kemajuan belajar, evaluasi, dan nilai ujian kelas tersebut. Ia juga tidak bisa menambah atau menghapus kelas, dan tidak bisa membuat nomor peserta (karena nomor dibuat untuk seluruh sekolah). Jika tidak ada yang dicentang, Admin melihat semua kelas seperti biasa.

### Lupa kata sandi super admin

Siapkan sekali saja, sebelum ada yang lupa:

1. Buka dash.cloudflare.com, lalu **Workers & Pages > siap-tka > Settings > Variables and Secrets**.
2. Klik **Add**, pilih jenis **Secret**, isi nama `RECOVERY_CODE` dan nilainya kode panjang buatan sendiri (minimal 12 karakter, misalnya gabungan kata dan angka). Simpan kode ini di tempat aman, misalnya buku catatan kepala sekolah. Jangan kirim lewat chat.
3. Klik **Deploy**.

Jika suatu saat super admin lupa kata sandi: di halaman masuk admin klik **Lupa Password? > Pakai kode pemulihan**, isi username super admin, kode tadi, dan kata sandi baru. Percobaan dibatasi 5 kali per jam. Semua perangkat yang masih masuk dengan akun itu langsung keluar, dan verifikasi dua langkah akun itu ikut dimatikan (nyalakan lagi setelah masuk).

Dasbor menampilkan peringatan kuning bila hanya ada satu super admin aktif. Cara paling mudah: buat satu akun super admin cadangan untuk kepala sekolah.

### Catatan aktivitas

**Sistem > Catatan aktivitas** (khusus super admin) mencatat siapa mengubah apa dan kapan: akun dibuat atau dihapus, impor siswa, kata sandi siswa dibuat ulang, soal dan materi diubah, tes diulang atau waktu ditambah, pengaturan diubah, cadangan diunduh atau dipulihkan. Kata sandi tidak pernah ikut dicatat. Catatan lebih dari 1 tahun dihapus otomatis.

### Pemakaian kuota Cloudflare

Menu **Sistem > Pemakaian Cloudflare** (khusus super admin) menampilkan pemakaian hari ini dan 7 hari terakhir: permintaan ke server, baris database dibaca, dan baris ditulis, dibandingkan batas paket gratis. Hitungan diatur ulang pukul 07.00 WIB. Angkanya perkiraan; angka pastinya ada di dasbor Cloudflare (Workers & Pages dan D1).

Hasil uji beban di server uji untuk 120 siswa (4 kelas x 30) dalam satu hari penuh, masing-masing mengerjakan satu tes TKA 30 soal dan belajar di LMS: sekitar 12.500 permintaan, 575.000 baris dibaca, dan 11.400 baris ditulis. Itu kira-kira 12 persen dari batas gratis harian, jadi masih sangat longgar.

## Pesan semangat

Buka **Data sekolah > Pesan semangat**. Tiap siswa aktif di Manajemen siswa mendapat satu pesan acak per hari di berandanya, dan siswa baru otomatis ikut. Tersedia 30 pesan awal yang bisa diubah, dimatikan, dihapus, atau ditambah. Tulis `{nama}` untuk menyebut nama depan siswa. Matikan sakelar *Pesan aktif* untuk menyembunyikan semuanya.

## Mengerjakan ujian

Siswa cukup login satu kali. Alurnya: **Ujian > Kerjakan ujian**, konfirmasi data dan token, konfirmasi tes, mengerjakan soal, lalu selesai. Selama mengerjakan soal, menu disembunyikan supaya tampilannya sama seperti ujian.

Kode QR di kartu peserta membuka login ujian dengan username yang sudah terisi. Alamat lama `/ujian` otomatis dialihkan.

## Skor live

Buka **Ujian > Skor live**, lalu nyalakan sakelarnya. Link, tombol salin, dan kode QR langsung muncul. Link bisa dibuka tanpa login, jadi nama siswa bisa dipilih: nama depan, nama lengkap, atau nomor peserta. Matikan sakelar untuk menutup skor, atau pilih *Ganti link* agar link lama tidak berlaku.

## Cara penilaian

| Jenis paket | Cara menilai |
|---|---|
| TKA | Jumlah soal benar dibagi jumlah soal, dikali 100, dua angka di belakang koma. Kategori: Kurang, Memadai, Baik, Istimewa. |
| ANBK (AKM) | Tingkat kompetensi: Perlu Intervensi Khusus, Dasar, Cakap, Mahir. |
| Ujian lainnya | Dipilih guru saat membuat atau mengubah paket: KKM, seperti TKA, seperti ANBK, berbobot, atau pengurangan untuk jawaban salah. |

Batas kategori diatur di **Sistem > Pengaturan > Batas kategori nilai**. Jika cara penilaian paket diubah, nilai lama dihitung ulang otomatis saat halaman ujian atau dasbor dibuka.

## Evaluasi siswa

Buka **Ujian > Evaluasi siswa**. Tampilan *Per siswa* menunjukkan submateri yang lemah pada tiap siswa, sedangkan *Per materi* menunjukkan siapa saja yang perlu didampingi. Klik nama siswa untuk melihat laporan lengkap, saran bab LMS, dan mencetaknya.

Agar hasilnya rinci, isi kolom **Submateri** saat menambah soal. Soal dari Gemini mengisinya otomatis.

## Video di LMS

Di **LMS > Kursus dan materi**, buka langkahnya, lalu tempel link YouTube atau Google Drive. Untuk video Drive, atur aksesnya ke **Siapa saja yang memiliki link**, kalau tidak siswa tidak bisa memutarnya. Untuk lebih dari satu video, tekan tombol *Video* di editor isi materi.

### Rapor per siswa

Di **Evaluasi siswa** ada tombol **Cetak rapor**. Pilih satu kelas (atau buka laporan seorang siswa lalu tekan *Cetak rapor* di sana), isi nama guru kelas dan catatan bila perlu, lalu cetak atau simpan sebagai PDF. Tiap siswa satu halaman A4: ringkasan, rata-rata nilai, kemajuan LMS, nilai ujian, materi yang sudah dikuasai dan yang perlu diperkuat, serta tanda tangan orang tua, guru kelas, dan kepala sekolah. Nama, NIP, dan tanda tangan kepala sekolah diambil dari pengaturan kartu peserta.

## Menulis soal dan materi

| Tulisan | Hasil |
|---|---|
| `**tebal**` | huruf tebal |
| `$\frac{1}{2}$` | pecahan |
| `$3 \times 4 \div 2$` | tanda kali dan bagi |
| `$5$ cm$^{2}$` | pangkat |
| `[[batang: Judul \| Senin=10, Selasa=20]]` | diagram batang |
| `[[piktogram: Judul \| 5 buku \| Rina=4, Dika=6]]` | piktogram |
| `[[persegipanjang: 12 cm \| 8 cm]]`, `[[segitiga: 10 cm \| 6 cm]]`, `[[balok: 10 cm \| 5 cm \| 4 cm]]` | bangun |
| `[[sudut: 60]]`, `[[bangun: trapesium]]`, `[[kubus: 3,1,2]]` | sudut, bangun datar, dan tumpukan kubus (titik koma untuk baris di depannya) |

Sebagian tersedia sebagai tombol di editor; yang lain bisa diketik langsung.

### Impor soal dari Excel

Buka sebuah paket soal, tekan **Impor Excel**, lalu **Unduh template**. Template berisi contoh setiap jenis soal (PG, PG Kompleks, Benar-Salah, Isian, Uraian, Skala) dan lembar *Petunjuk*. Isi satu baris untuk satu soal, simpan, lalu pilih file itu. Aplikasi menampilkan pratinjau dan menandai baris yang salah sebelum soal disimpan. Soal berurutan dengan isi kolom *Bacaan* yang sama dijadikan satu kelompok bacaan.

## Memperbarui aplikasi nanti

1. Cadangkan data (lihat bagian berikutnya).
2. Di GitHub, unggah file yang berubah ke folder yang sama (timpa file lama). Jangan menimpa `wrangler.toml`, karena di situ ada Database ID.
3. Cloudflare memasang versi baru secara otomatis setiap kali ada **Commit changes**. Kemajuannya terlihat di Worker **siap-tka > Deployments**.

Kolom dan tabel baru dibuat otomatis oleh aplikasi, jadi data lama tetap aman dan tidak perlu menjalankan file SQL apa pun.

## Cadangan data

**Dari aplikasi (tanpa terminal).** Buka **Sistem > Pengaturan > Cadangan data**:

- **Unduh cadangan sekarang** menyimpan semua data (siswa, kelas, akun admin, materi, soal, jadwal, nilai, kemajuan, pengaturan) ke satu file `.json`. Simpan di Google Drive sekolah, jangan dibagikan karena berisi data pribadi siswa. Sebaiknya seminggu sekali dan sebelum ujian besar.
- **Pilih file cadangan** mengganti semua data dengan isi file. Aplikasi mengunduh cadangan data saat ini lebih dulu, lalu meminta Anda mengetik PULIHKAN. Setelah selesai, semua orang masuk lagi dengan akun yang ada di cadangan. Jika pemulihan terputus, pilih file yang sama dan ulangi.
- Kunci API Gemini dan Google Drive di dalam cadangan hanya terbaca jika `APP_SECRET` di Cloudflare tidak berubah.

**Cadangan otomatis ke Google Drive.** Di halaman yang sama ada bagian **Cadangan otomatis ke Google Drive**. Aplikasi menyimpan file cadangan ke folder *SIAP TKA - File Aplikasi/Cadangan Otomatis* di Drive sekolah sesuai jadwal, dan menghapus file lama sehingga hanya beberapa file terbaru yang tersimpan.

1. Perbarui Apps Script ke **Code.gs versi 4** (lihat *Memperbarui Code.gs lama*): salin isi baru, pertahankan `KUNCI_RAHASIA`, jalankan `izinkanAkses` dan izinkan semua akses yang diminta, lalu **Deploy > Manage deployments > ikon pensil > Version: New version > Deploy**.
2. Kembali ke aplikasi, pilih hari (setiap hari atau hari tertentu), jam, dan jumlah file yang disimpan, lalu **Simpan jadwal**.
3. Tekan **Cadangkan sekarang** sekali untuk mencoba. File baru muncul di Drive dalam satu atau dua menit, dan statusnya tampil di halaman ini.

Jika muncul pesan bahwa Code.gs masih versi lama, ulangi langkah 1.

Isi file cadangan otomatis **dikunci** oleh aplikasi memakai `APP_SECRET`: orang yang mendapat akses ke folder Drive itu tidak bisa membaca nama, nilai, atau kata sandi siswa. File ini tetap bisa dipulihkan lewat **Pilih file cadangan**, asalkan `APP_SECRET` di Cloudflare tidak diganti. Simpan `APP_SECRET` di tempat aman; tanpa itu, cadangan otomatis tidak bisa dibuka.

**Riwayat otomatis Cloudflare.** Cloudflare D1 otomatis menyimpan riwayat database (Time Travel): 7 hari di paket gratis, 30 hari di paket berbayar. Bila data rusak, database bisa dikembalikan ke waktu tertentu dalam rentang itu.

Untuk cadangan berupa file (perlu terminal):

    npx wrangler d1 export siap-tka --remote --output=cadangan.sql

## Struktur folder

    public/index.html     login siswa
    public/siswa/         halaman siswa, satu file per menu
    public/admin/         halaman admin, satu file per menu
    public/js/umum/       kode yang dipakai bersama
    public/js/siswa/      kode halaman siswa, termasuk ujian (ujian.js) dan susunan menu (menu.js)
    public/js/admin/      kode halaman admin, satu file per menu
    src/index.js          server API
    src/data-awal.js      struktur dan isi awal database, dipakai aplikasi untuk mengisi database baru
    schema.sql, seed.sql  sumber src/data-awal.js
    google-apps-script/   jembatan Google Drive
    tools/halaman.mjs     daftar halaman dan pembuat file HTML
    tools/cek.mjs         memeriksa skrip yang kurang di tiap halaman
    tools/seed.mjs        sumber soal awal (untuk menyusun ulang seed.sql)
    tools/data-awal.mjs   menyusun src/data-awal.js dari schema.sql dan seed.sql

File HTML dibuat oleh `tools/halaman.mjs`, jadi jangan diubah langsung. Untuk menambah atau mengubah halaman, sunting daftar `PAGES` di file itu. Setiap kali file JS atau CSS berubah, naikkan angka `V`, lalu jalankan `node tools/halaman.mjs` dan `node tools/cek.mjs` sebelum `npm run deploy`.

## Pengaman ujian

Diatur per rangkaian di **Ujian > Jadwal, token, dan nilai > Ubah rangkaian > Pengaman ujian**. Ketiganya menyala otomatis untuk rangkaian baru.

- **Acak urutan pilihan jawaban.** Urutan A sampai D berbeda di tiap siswa. Pilihan seperti "semua benar" atau "tidak ada" tidak diacak. Penilaian tetap memakai kunci asli.
- **Satu akun satu perangkat.** Tes yang sudah dimulai di satu HP tidak bisa dibuka di HP lain. Jika HP siswa rusak atau habis baterai, tekan *Reset login* di menu Pantau ujian; jawaban yang tersimpan tetap ada.
- **Batas keluar layar.** Saat mulai, tes dibuka layar penuh. Membuka aplikasi lain, pindah tab, atau keluar dari layar penuh dicatat dan siswa mendapat peringatan. Setelah mencapai batas (bawaan 3 kali), tes terkunci sampai pengawas menekan *Buka kunci*. Waktu tetap berjalan selama terkunci. Di iPhone, layar penuh tidak didukung browser, tetapi pindah aplikasi tetap tercatat.
- **Token berganti otomatis** tiap 30 menit (bisa 15, 60, atau tidak berganti). Hitung mundurnya terlihat di halaman ujian dan di Pantau ujian. Siswa yang sedang mengerjakan tidak terganggu, tetapi siswa yang keluar lalu masuk lagi (misalnya karena internet putus) harus mengetik token terbaru. Token lama masih diterima 1 menit setelah berganti.
- **Salin, tempel, klik kanan, pilih teks, dan cetak dimatikan** selama mengerjakan soal.
- **Ujian > Pantau ujian** menampilkan status tiap siswa (belum mulai, mengerjakan, terkunci, terputus, selesai), jumlah soal terjawab, sisa waktu, dan jumlah keluar layar, diperbarui tiap 10 detik. Tombolnya: *Buka kunci*, *Reset login*, *Tambah waktu*, dan *Selesaikan*.

Screenshot dan memotret layar dengan HP lain tidak bisa dicegah aplikasi web. Tetap gunakan pengawas di ruangan dan kumpulkan HP kedua siswa.

## Gambar soal dari AI

Saat membuat soal dengan Gemini, centang **Buat gambar ilustrasi dengan AI**. Gemini akan memberi gambar pada soal yang membutuhkannya, seperti benda, tokoh, atau suasana. Gambar disimpan ke folder Drive "Gambar Soal dan Materi".

- Grafik, tabel, pecahan, sudut, dan bangun datar atau ruang tetap digambar otomatis oleh aplikasi. Cara ini gratis dan ukurannya selalu tepat.
- Pembuatan gambar memakai model gambar Gemini (bawaan `gemini-2.5-flash-image`, bisa diganti di Pengaturan > API Gemini). Model ini hanya bisa dipakai pada proyek Google AI Studio yang sudah diaktifkan penagihannya. Biayanya sekitar 0,039 dolar AS per gambar.
- Di layar Periksa draf soal, setiap gambar punya tombol **Buat ulang** dan **Hapus gambar**. Periksa gambar sebelum menyimpan, karena gambar AI kadang salah jumlah benda.

## Pemeriksa kunci otomatis

Setiap soal buatan Gemini diperiksa dua kali sebelum muncul di layar Periksa draf soal:

1. **Hitungan oleh aplikasi.** Untuk soal matematika pilihan ganda dan isian, Gemini menulis rumus jawabannya. Aplikasi menghitung rumus itu dengan pecahan yang tepat, lalu mencocokkannya dengan kunci. Contohnya: 2/8 + 4/8 = 3/4, dan pilihan bernilai 3/4 harus menjadi kunci.
2. **Gemini pemeriksa.** Soal dikirim ulang ke Gemini tanpa kunci untuk dikerjakan dari awal. Jawabannya dibandingkan dengan kunci. Gemini pemeriksa juga mencatat soal yang punya dua jawaban benar atau datanya kurang.

Hasilnya:

- **Lolos cek** (hijau): soal tercentang otomatis.
- **Perlu dicek** (kuning): soal tidak tercentang dan alasannya ditulis. Jika kunci yang benar jelas, ada tombol **Pakai kunci ...**. Setelah diubah, soal diperiksa ulang otomatis.

Pemeriksaan memakai kuota Gemini kira-kira dua kali lipat. Kesalahan menjadi jauh lebih jarang, tetapi tidak dijamin nol, jadi tetap baca sekilas soal yang lolos.

## Sekolah 3D (menu LMS)

Halaman **LMS > Sekolah 3D** menampilkan gedung sekolah 3D. Halaman ini hanya bisa dibuka admin dan guru. Isinya:

- **Ruang tunggu**: siswa yang baru masuk dan masih di Beranda (atau halaman lain seperti Nilai, Profil, atau konfirmasi token sebelum ujian dimulai) duduk di bangku ruang tunggu.
- **Lab komputer, satu untuk tiap kelas**:
  - Siswa yang membuka menu Belajar duduk di depan komputer, layarnya berwarna sesuai mapel.
  - Siswa yang **sedang mengerjakan ujian** juga duduk di lab kelasnya. Layarnya merah, dan labelnya menunjukkan jumlah soal yang sudah dijawab atau tulisan "terkunci".
  - Siswa yang tadi belajar hari ini tampil pudar.
- **Ruang pengawas**: guru (akun Admin) yang sedang masuk duduk di meja rapat. Bila ujian kelas yang diawasinya sedang berjalan, pengawas masuk ke lab kelas itu dan **berjalan berkeliling**.
- **Ruang operator**: super admin yang sedang masuk tampil sebagai operator laki-laki di depan komputer.

Ujian kelas dianggap berjalan bila ada siswa kelas itu yang sedang mengerjakan ujian, atau ada rangkaian ujian berjadwal (punya waktu mulai dan selesai) yang sedang berlangsung untuk kelas itu.

**Tampilan tokoh mengikuti data:**
- Siswa laki-laki dan perempuan mengikuti jenis kelamin di Manajemen siswa.
- Siswa perempuan beragama Islam memakai jilbab. Siswa perempuan yang non-Islam tidak memakai jilbab.
- Agama diisi di form siswa, kolom **Agama** di templat impor, atau berkas ekspor.
- Siswa perempuan yang agamanya belum diisi mengikuti pilihan **Siswi tanpa data agama** di atas gedung.
- Untuk guru, jenis kelamin, agama, dan **Pengawas kelas** diisi di **Akun admin**.
- Semua tokoh (siswa, pengawas, operator) bergaya kartun: garis tepi hitam tebal dan warna rata. Wajah tanpa garis supaya tetap rapi. Gedung tetap bergaya modern halus.

**Tanda hadir:**
- Halaman siswa dan halaman admin mengirim tanda setiap 30 detik selama terbuka dan terlihat.
- Tanpa tanda selama 2 menit, tokohnya dianggap pergi.
- Saat keluar akun, tokohnya langsung pindah atau hilang.

**Lainnya:**
- Satu lab memuat 24 komputer, ruang tunggu 30 tempat duduk, ruang pengawas 8 kursi, dan ruang operator 2 kursi. Yang lebih dari itu ditulis "+N" dan tetap terlihat di **Tampilan daftar**.
- **Tampilan daftar** adalah cadangan untuk HP atau laptop yang tidak kuat menampilkan 3D.

File pendukung:
- `public/vendor/three-sekolah.js`: Three.js, lisensi MIT.
- `public/3d/sekolah.glb`: model gedung, ruang, dan tokoh.

Model dibuat di Blender dengan skrip `tools/model-sekolah-blender.py`. Tokoh dibuat dengan modifier Skin dan Subdivision, dan sendinya (panggul, lutut, bahu, siku, kepala) bisa digerakkan, sehingga tokoh bisa duduk, berdiri, dan berjalan. Untuk membuat ulang model: jalankan skrip itu dengan modul bpy (Blender 5.3).

Tabel `presence` serta kolom `users.avatar` dan `users.religion` sudah ada di `schema.sql`, dan dibuat otomatis bila belum ada.


### Gedung depan, halaman tengah, dan gapura

Bagian depan Sekolah 3D dibuat mengikuti foto SDN 01 Papahan: gedung depan beratap genteng dengan dinding keramik putih dan pintu kuning-krem, halaman paving dengan tugu "Selamat Datang", bola dunia, pot tanaman, dan tiang bendera, lalu gapura bertegel hijau beratap joglo dengan pagar tembok kuning, kisi hijau, papan Pramuka, dan trotoar kotak-kotak. Tulisan di tugu dan gapura diambil dari nama sekolah di Pengaturan > Identitas ("SDN 01 Papahan" ditulis "SD NEGERI 01 PAPAHAN"). Lambang di puncak tugu sengaja dibuat polos. Tombol **Halaman depan** di deretan ruang membawa kamera ke bagian ini.

### Tanaman

Tanaman di halaman, lab, ruang tunggu, ruang pengawas, ruang operator, dan bak tanaman lobi memakai model asli dari Poly Haven (CC0): Potted Plant 02 (tanaman pot tanah liat) dan Pachira Aquatica 01 (pohon kecil dalam pot hitam). Teksturnya disimpan dalam format WebP supaya ringan. Daunnya tembus pandang dengan potongan tegas (alpha clip).

### Model gedung yang lebih nyata

`public/3d/sekolah.glb` sekarang memakai tekstur Poly Haven (CC0): keramik lantai, dinding plester, dan kayu oak, ditambah tirai, poster, AC, dan tempat sampah di lab. Sumbernya adalah file Blender `Sekolah3D-nyata.blend` di komputer admin (folder Documents\SIAP-TKA), bukan lagi `tools/model-sekolah-blender.py`. Untuk mengubah gedung lagi, buka file Blender itu, lalu ekspor ulang dengan pengaturan di tutorial Blender MCP.

### Kompleks sekolah lengkap

Di sekeliling gedung yang sudah ada kini berdiri kompleks sekolah utuh:

- deret utara: Kepala Sekolah, Ruang Guru, Kelas I, II, III, lalu kantin sehat dan toilet bertandon air;
- deret selatan: Kelas IV, V, VI, Perpustakaan, UKS, lalu musala dengan tempat wudu;
- di belakang: lapangan upacara dan olahraga dengan gawang futsal dan ring basket;
- di halaman depan: parkiran motor dan sepeda;
- di sekeliling: pohon peneduh, pagar tembok berteralis, dan tiang listrik di tepi jalan.
- halaman di dalam pagar berlapis paving block zig-zag abu-abu (tekstur foto Poly Haven, CC0), dengan taman rumput berbingkai kanstin di bawah tiap pohon dan sepanjang pagar. Paving halaman depan dekat tugu ikut diganti dengan motif yang sama.

Tiap ruang punya isi sendiri: meja-kursi dan papan tulis di kelas, komputer dan lemari arsip di kantor, rak buku di perpustakaan, serta tempat tidur di UKS. Papan nama ruang digambar oleh aplikasi.

**Tokoh anak.** Siswa laki-laki dan perempuan memakai model “Putu - Sad Ripu” dan “Ayu - Sad Ripu” karya DewaMartika di Sketchfab (lisensi CC BY 4.0, wajib mencantumkan nama pembuat; keterangan ini juga tampil kecil di bawah gambar Sekolah 3D). Untuk siswi berjilbab, rambut Ayu diganti jilbab putih. Model diberi kerangka tulang dengan kulit lentur (skinning), jadi celana dan rok ikut melentur saat duduk atau berjalan, tidak terbelah. Tokoh guru, pengawas, dan operator masih memakai model lama.

**Tokoh guru.** Ibu guru memakai model “IBU - Sad Ripu” karya DewaMartika (CC BY 4.0): celemek dibuang, baju diganti seragam, ada versi berjilbab. Bapak guru dibentuk dari model Putu yang sama: dibuat lebih tinggi dan dewasa, kemeja seragam, celana panjang, dasi dan lambang sekolah dibuang. Warna kemeja guru tetap berbeda-beda seperti sebelumnya. Ketiganya bertulang lentur seperti tokoh anak, jadi bisa duduk dan berjalan tanpa robek.

**Mode ringan.** Tombol **Mode ringan** di atas gambar 3D mematikan bayangan dan memakai resolusi lebih rendah, untuk laptop atau HP yang terasa lambat atau panas. Pilihan ini diingat di perangkat itu.

**Hak akses.** Menu Sekolah 3D dan Pantau ujian khusus akun super admin. Akun guru tidak melihat kedua menu itu, dan server menolak permintaannya (403), supaya hanya satu-dua layar yang memantau dan kuota baca database Cloudflare gratis tetap hemat. Guru tetap bisa membuka jadwal, token, nilai, dan skor live.

**Atap ruang ujian.** Deret ruang tunggu, lab, ruang pengawas, dan ruang operator kini beratap genteng pelana dengan teritis yang menaungi lorong. Tombol **Atap aktif / Atap nonaktif** di bawah pilihan ruang menampilkan atau menyembunyikan atap; saat atap aktif, nama siswa disembunyikan, dan saat nonaktif isi ruangan terlihat dari atas seperti biasa. Pilihan ini diingat di browser masing-masing.

**Bayangan sudut dan langit foto.** Setiap gedung punya bayangan sudut (ambient occlusion) yang dipanggang di Blender dengan Cycles: sudut dinding, kaki tembok, bawah atap, dan sela meja tampak lebih gelap seperti aslinya. Langitnya foto langit asli dari Poly Haven (Suburban Field 02, CC0) di `public/3d/langit.jpg`, sekaligus dipakai sebagai cahaya lingkungan, dan arah mataharinya disamakan dengan matahari di foto.

Kalau gedung diekspor ulang dari Blender, kecilkan dulu gambar bayangan sudutnya dengan `python3 tools/glb-ao-kecil.py sekolah.glb kecil.glb`, lalu kompres dengan `npx gltfpack -i kecil.glb -o sekolah.glb -cc -kn -km -ke -noq`. Langkah ini opsional; tanpa itu file tetap jalan, hanya lebih besar.

Supaya ringan di HP, file `sekolah.glb` dikompres (meshopt) menjadi sekitar 6,7 MB termasuk bayangan sudut, dan bangunan yang tidak bergerak digabung saat halaman dibuka. File ekspor biasa dari Blender yang tidak dikompres tetap bisa dipakai, hanya ukurannya lebih besar.

## Keamanan data siswa

- **Kunci jawaban tidak bocor saat ujian berjalan.** Siswa yang sudah selesai langsung melihat nilainya, tetapi kunci jawaban dan pembahasan baru terbuka setelah ujian ditutup (dinonaktifkan) atau waktu selesainya lewat. Dengan begitu kunci tidak bisa dibagikan ke teman yang belum mengerjakan. Paket jenis latihan tetap langsung terbuka.
- **Paket ujian yang juga dipasang di LMS ikut terkunci.** Bila sebuah paket sedang dipakai ujian yang masih aktif, langkah latihan atau kuis LMS yang memakai paket itu menampilkan pesan "sedang dipakai untuk ujian" dan soalnya tidak dikirim ke siswa.
- **Batas percobaan masuk.** Satu akun dikunci 5 menit setelah 8 kali salah kata sandi. Hitungan per jaringan dipisah: tebakan ke akun admin, guru, atau username yang tidak ada ditahan setelah 30 kali salah dalam 10 menit, sedangkan akun siswa baru ditahan setelah 400 kali. Jadi satu sekolah di Wi-Fi yang sama tidak ikut terblokir karena beberapa siswa salah ketik. Di hari ujian, tombol **Buka blokir salah masuk** (Jadwal, token, dan nilai > Menu di halaman siswa) membuka semua akun siswa yang terkunci sekaligus.
- **Kata sandi** disimpan teracak (PBKDF2). Kata sandi siswa juga disimpan terkunci (AES) supaya bisa dicetak di kartu login; hanya akun guru dan admin yang bisa membukanya.
- **Komputer lab bergantian.** Jawaban ujian cadangan di komputer dihapus saat ujian selesai dan saat siswa menekan Keluar. "Ingat Saya" sebaiknya tidak dicentang di komputer lab.
- **File Drive** hanya bisa dibuka lewat tautan bertanda tangan dari aplikasi. Selain gambar, PDF, audio, dan video, file diunduh, tidak dibuka di browser.
- **Akun dikunci teman iseng.** Bila ada siswa yang sengaja salah memasukkan kata sandi temannya sampai terkunci, tekan **Reset login** pada siswa itu di Pantau ujian. Kuncinya langsung terbuka.
- **Token ujian tidak bisa ditebak.** Setelah 12 kali salah token atau tanggal lahir dalam 5 menit, siswa harus menunggu atau meminta bantuan pengawas.
- **Kata sandi guru dan admin** minimal 12 karakter, harus campuran huruf dan angka atau simbol, dan tidak boleh memuat kata umum (admin, password, sekolah, guru, papahan, 123456, dan sejenisnya) atau username. Akun lama yang kata sandinya belum memenuhi aturan ini tetap bisa masuk, tetapi langsung diminta menggantinya.
- **Guru yang dibatasi kelas** hanya bisa membuat, mengubah, mengganti token, membuka skor live, dan menghapus ujian yang pesertanya kelas dia saja. Ujian untuk semua kelas atau kelas lain hanya bisa diubah super admin atau guru tanpa batasan kelas.
- **Siswa keluar otomatis setelah ujian.** Begitu tes terakhir dalam rangkaian hari itu dikumpulkan, siswa dikeluarkan dari semua perangkat (HP, laptop, komputer lab). Layar akhir dan nilainya tampil 20 detik, lalu kembali ke halaman masuk. Jika masih ada tes lanjutan di hari yang sama (misalnya TKA lalu survei), siswa tidak dikeluarkan sampai tes terakhir selesai. Nilai dan pembahasan bisa dilihat setelah masuk lagi. Paket bertipe **latihan** tidak membuat siswa keluar, supaya mereka bisa berlatih berkali-kali.
- **Latihan dan simulasi tetap memakai token**, sama seperti ujian sungguhan: siswa harus mengetiknya sebelum mulai. Pilihan *Tampilkan token di layar siswa* menyala secara bawaan: saat **pertama masuk**, token terlihat di layar siswa, baik latihan maupun ujian sungguhan. Jika siswa harus masuk lagi di tengah tes (HP mati, pindah perangkat, terputus), token **tidak tampil**; layar meminta siswa menghubungi pengawas, dan pengawas membacakan token dari halaman Jadwal di admin. Matikan pilihan itu jika token selalu ingin dibacakan pengawas.
- **Sesi admin dan guru 12 jam.** Setelah 12 jam, admin dan guru harus masuk lagi. Siswa tetap 14 hari. Di menu akun (klik nama di kanan atas) ada **Keluar dari semua perangkat** bila lupa keluar di komputer sekolah atau warnet.
- **Serangan banjir permintaan** ditahan: kiriman tanpa login maksimal 16 KB, halaman skor publik maksimal 120 permintaan per menit per jaringan, dan foto siswa maksimal 6 kali ganti per 10 menit. Untuk perlindungan tambahan, nyalakan aturan Rate limiting di dasbor Cloudflare untuk alamat /api/auth.login.
- **Jangan bagikan** file .dev.vars, APP_SECRET, KUNCI_RAHASIA di Code.gs, atau kunci Gemini ke siapa pun.

## Membuka dan menutup menu Ujian dan Hasil siswa

Di **Ujian > Jadwal, token, dan nilai** ada kotak **Menu di halaman siswa** berisi dua saklar: Menu Ujian dan Menu Hasil. Menu Belajar selalu tampil.

**Menu Hasil nonaktif**: menu Hasil (Nilai ujian dan Kemajuan belajar) hilang dari halaman siswa, pembahasan tidak bisa dibuka, dan nilai tidak ditampilkan di akhir tes. Nilai tetap tersimpan dan tetap terlihat oleh guru dan admin.

Menu Ujian:

- **Aktif**: siswa melihat menu Ujian dan bisa mengerjakan tes yang sudah dibuka.
- **Nonaktif**: menu Ujian hilang dari halaman siswa, kotak simulasi di Beranda diganti ajakan belajar, dan tes baru tidak bisa dimulai (server juga menolaknya). Siswa hanya melihat menu Belajar dan Hasil, jadi bisa fokus di LMS. Siswa yang sedang mengerjakan tes tetap bisa menyelesaikannya, dan nilai yang sudah ada tetap tampil di menu Hasil.

Setiap kali saklar diubah, tercatat di Catatan aktivitas. Admin yang dibatasi ke kelas tertentu tidak bisa mengubah saklar ini karena berlaku untuk seluruh sekolah.

**Layar penuh saat ujian.** Begitu siswa menekan **Kerjakan**, browser masuk layar penuh dan menu siswa disembunyikan sejak tahap konfirmasi data sampai selesai. Lembar soal memenuhi layar. Di iPhone, Safari tidak mengizinkan layar penuh untuk halaman web, jadi tampilan tetap memenuhi layar tanpa menu tetapi bilah alamat browser masih terlihat.


## Panduan singkat untuk siswa

Saat pertama kali masuk, siswa melihat panduan singkat (4–5 langkah): menu Belajar, menu Ujian, menu Hasil, dan apa yang dilakukan bila ada masalah. Langkah Ujian dan Hasil tidak ditampilkan jika menunya sedang ditutup. Panduan hanya muncul sekali di tiap perangkat; siswa bisa membukanya lagi dari **Profil > Lihat panduan lagi**.

## Uji coba satu kelas sebelum ujian sungguhan

Hasil uji di komputer pengembang: 35 siswa masuk dan memulai ujian pada detik yang sama, semuanya berhasil (masuk sekitar 0,2 detik, membuka soal 0,4 detik, menyimpan jawaban 0,15 detik). Pada HP murah tiruan (prosesor 6 kali lebih lambat, internet 3G), halaman masuk terbuka 1,6 detik, soal pertama tampil 0,9 detik, pindah soal terasa langsung, dan jawaban yang diisi saat internet putus tetap terkirim setelah tersambung lagi. Uji coba nyata tetap perlu karena Wi-Fi dan HP di sekolah berbeda-beda.

**Sehari sebelumnya**
- Buat jadwal uji coba memakai paket *Latihan Pengenalan Aplikasi* atau paket pendek, untuk satu kelas.
- Cetak kartu peserta (username dan password) dan pastikan tanggal lahir siswa benar, karena dipakai saat konfirmasi.
- Buka menu Ujian untuk siswa (Jadwal > Menu di halaman siswa).
- Unduh cadangan data.
- Coba satu akun siswa di HP sekolah dan satu HP siswa.

**Saat uji coba**
- Bacakan token dari halaman jadwal. Minta siswa menutup aplikasi lain dan mengisi daya HP.
- Pantau di **Skor live** dan halaman jadwal: siapa yang belum masuk, siapa yang terkunci karena keluar layar.
- Buka kunci siswa yang tidak sengaja keluar; catat jenis HP yang bermasalah.
- Minta 2–3 siswa mematikan data sebentar di tengah ujian, lalu menyalakannya lagi, untuk melihat jawaban tetap tersimpan.

**Sesudahnya**
- Periksa semua siswa berstatus selesai dan nilainya muncul.
- Lihat **Pemakaian Cloudflare**: satu kelas biasanya hanya memakai sebagian kecil kuota harian.
- Tanyakan kepada siswa bagian yang membingungkan, lalu tutup lagi menu Ujian bila belum dipakai.

## Verifikasi dua langkah untuk admin dan guru

Setelah dinyalakan, masuk ke halaman admin butuh dua hal: kata sandi dan kode 6 angka dari HP. Orang yang mengetahui kata sandi Anda tetap tidak bisa masuk tanpa HP itu.

1. Pasang **Google Authenticator** atau **Microsoft Authenticator** dari Play Store atau App Store.
2. Di halaman admin, klik nama Anda di kanan atas, lalu **Verifikasi dua langkah**.
3. Ketik kata sandi, lalu pindai kode QR dengan aplikasi tadi. Ketik kode 6 angka yang tampil.
4. Aplikasi memberi **8 kode cadangan**. Cetak atau unduh, simpan di tempat aman yang bukan HP yang sama. Tiap kode hanya bisa dipakai sekali, untuk masuk saat HP hilang.

Jika guru kehilangan HP dan kode cadangannya: super admin membuka **Akun admin**, memilih akun guru itu, lalu **Matikan dua langkah**. Jika super admin sendiri yang kehilangan HP, pakai kode pemulihan (lihat *Lupa kata sandi super admin*); verifikasi dua langkah ikut dimatikan. Akun yang sudah menyalakannya ditandai **Dua langkah** di daftar Akun admin. Siswa tidak memakai fitur ini.

Pastikan jam di HP diatur otomatis. Jika jam HP meleset lebih dari satu menit, kodenya ditolak.

## Pintu Cloudflare Access untuk halaman admin (disarankan)

Dengan Cloudflare Access, halaman admin terkunci sebelum formulir masuk muncul. Hanya email yang Anda daftarkan yang bisa lewat: Cloudflare mengirim kode ke email itu, baru halaman admin terbuka. Orang lain bahkan tidak bisa mencoba menebak kata sandi. Halaman siswa dan skor live tidak terpengaruh. Gratis sampai 50 orang.

**Syarat:** aplikasi harus memakai domain sendiri yang dikelola Cloudflare, misalnya `siaptka.sekolah.sch.id` atau domain `.my.id`. Di alamat `...workers.dev`, Access hanya bisa mengunci seluruh alamat sehingga siswa ikut terkunci. Selama masih memakai workers.dev, lewati bagian ini; aplikasi tetap aman dengan kata sandi kuat dan verifikasi dua langkah.

1. Buka dash.cloudflare.com > **Zero Trust**. Saat pertama kali, pilih nama tim (misalnya `sdnpapahan`) dan paket **Free**. Catat nama tim ini.
2. **Access > Applications > Add an application > Self-hosted**.
   - Application name: `SIAP TKA Admin`.
   - Domain: domain aplikasi Anda, Path: `admin`. Tambahkan juga baris kedua dengan Path `admin/*`.
   - Session duration: 24 hours.
3. Buat policy: Action **Allow**, Include **Emails**, isi email semua admin dan guru (satu per baris). Simpan.
4. Di tab **Settings** (atau *Cookie settings*), biarkan **Cookie Path Attribute** mati.
5. Di halaman aplikasi Access itu, salin **Application Audience (AUD) Tag**.
6. Buka **Workers & Pages > siap-tka > Settings > Variables and Secrets**, tambahkan dua variabel:
   - `CF_ACCESS_TEAM`: nama tim dari langkah 1 (contoh `sdnpapahan`).
   - `CF_ACCESS_AUD`: AUD Tag dari langkah 5.
7. Klik **Deploy**. Buka `https://domain-anda/admin/` di jendela penyamaran: harus muncul halaman Cloudflare yang meminta email.

Setelah kedua variabel dipasang, server menolak semua permintaan admin dan guru yang tidak lolos Access, termasuk yang dikirim langsung tanpa membuka halaman. Kode pemulihan super admin juga hanya bisa dipakai setelah lolos Access.

**Jika terkunci** (misalnya salah mengetik email di policy): perbaiki daftar email di policy, atau hapus sementara variabel `CF_ACCESS_AUD` di Cloudflare lalu Deploy. Aplikasi kembali seperti biasa tanpa pintu Access.

## Akun lain yang perlu diamankan

Celah terbesar sering bukan di aplikasi, tetapi di akun yang mengelolanya:

- Nyalakan verifikasi dua langkah di akun **Cloudflare**, **GitHub**, dan **Google** sekolah (yang memegang Apps Script dan Drive).
- Atur repositori GitHub menjadi **Private** (Settings > General > Danger Zone > Change visibility).
- Jangan pernah mengunggah file `.dev.vars` ke GitHub. File ZIP dari Claude sudah tidak memuatnya.
