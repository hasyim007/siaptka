// Menyusun contoh/isi-contoh.sql: contoh soal, survei, dan materi LMS untuk demo dan pengujian (tidak dipasang ke situs). Jalankan: node tools/seed.mjs
import { writeFileSync } from 'node:fs';
const R = String.raw;
let seed = 7; const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const shuf = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let bag = []; const slot = () => (bag.length || (bag = shuf([0, 1, 2, 3])), bag.pop()); // kunci tersebar merata di A-D
const P = (stem, opts, el, lv, ex) => { const o = shuf(opts.slice(1)); o.splice(slot(), 0, opts[0]); return { type: 'pg', stem, options: o, answer: o.indexOf(opts[0]), element: el, level: lv, explain: ex }; };
const M = (stem, t, f, el, lv, ex) => { const o = shuf([...t, ...f]); return { type: 'mcma', stem: stem + '\n\n*Pilihlah semua jawaban yang benar!*', options: o, answer: t.map((x) => o.indexOf(x)).sort(), element: el, level: lv, explain: ex }; };
const K = (stem, rows, el, lv, ex, cols = ['Benar', 'Salah']) => ({ type: 'kategori', stem: stem + `\n\n*Tentukan ${cols[0]} atau ${cols[1]} untuk setiap pernyataan berikut!*`, options: { cols, rows: rows.map((r) => r[0]) }, answer: rows.map((r) => r[1]), element: el, level: lv, explain: ex });
const G = (grp, stimulus, list) => list.map((q) => ({ ...q, grp, stimulus }));
const S = (q, stimulus) => ({ ...q, stimulus });
const SK = (stem, rows, cols) => ({ type: 'skala', stem, options: { cols, rows }, answer: null, element: 'Survei' });
const BIL = 'Bilangan', GEO = 'Geometri dan Pengukuran', DAT = 'Data', PH = 'Pemahaman', PN = 'Penerapan', PL = 'Penalaran';

// ---------------- MATEMATIKA (30 soal) ----------------
const mtk = [
  P(R`$2\frac{1}{2} - 0,75 + \frac{1}{4} = ....$`, ['$2$', R`$1\frac{1}{2}$`, R`$1\frac{3}{4}$`, R`$2\frac{1}{4}$`], BIL, PH, R`Ubah ke desimal: $2,5 - 0,75 + 0,25 = 2$.`),
  P(R`Urutan bilangan $\frac{3}{5}$; $0,55$; $65\%$; $\frac{1}{2}$ dari yang terkecil adalah ....`, [R`$\frac{1}{2}$; $0,55$; $\frac{3}{5}$; $65\%$`, R`$0,55$; $\frac{1}{2}$; $\frac{3}{5}$; $65\%$`, R`$\frac{1}{2}$; $\frac{3}{5}$; $0,55$; $65\%$`, R`$65\%$; $\frac{3}{5}$; $0,55$; $\frac{1}{2}$`], BIL, PN, R`Samakan ke desimal: $\frac{1}{2}=0,50$; $0,55$; $\frac{3}{5}=0,60$; $65\%=0,65$.`),
  P(R`Rani mempunyai pita sepanjang $3\frac{1}{2}$ meter. Sebanyak $1\frac{3}{4}$ meter dipakai untuk membungkus kado. Sisa pita dipotong-potong, masing-masing sepanjang $\frac{1}{4}$ meter. Banyak potongan pita yang diperoleh Rani adalah ....`, ['7 potong', '6 potong', '8 potong', '14 potong'], BIL, PL, R`Sisa pita $3\frac{1}{2} - 1\frac{3}{4} = 1\frac{3}{4}$ meter. Banyak potongan $= \frac{7}{4} \div \frac{1}{4} = 7$.`),
  M(R`Bilangan yang senilai dengan $\frac{6}{8}$ adalah ....`, [R`$\frac{3}{4}$`, R`$75\%$`, R`$\frac{9}{12}$`], [R`$0,68$`, R`$\frac{5}{7}$`], BIL, PH, R`$\frac{6}{8}$ disederhanakan menjadi $\frac{3}{4} = 0,75 = 75\%$. Pecahan $\frac{9}{12}$ juga sama dengan $\frac{3}{4}$.`),
  K(R`Kebun Pak Karto ditanami 120 pohon. Sebanyak $\frac{1}{3}$ bagian adalah pohon mangga, $25\%$ pohon jambu, dan sisanya pohon rambutan.`, [['Pohon mangga berjumlah 40 batang.', 0], ['Pohon jambu lebih banyak daripada pohon mangga.', 1], ['Pohon rambutan berjumlah 50 batang.', 0]], BIL, PN, R`Mangga $\frac{1}{3} \times 120 = 40$. Jambu $25\% \times 120 = 30$. Rambutan $120 - 40 - 30 = 50$.`),
  P('Bu Sari memiliki 48 pensil, 36 buku, dan 60 penghapus. Semua barang akan dimasukkan ke dalam paket hadiah dengan isi yang sama setiap paketnya. Paling banyak paket yang dapat dibuat Bu Sari adalah ....', ['12 paket', '6 paket', '4 paket', '24 paket'], BIL, PN, 'Banyak paket terbanyak adalah FPB dari 48, 36, dan 60, yaitu 12.'),
  P('Tiga lampu hias menyala bersama pada awal pertunjukan. Lampu merah menyala setiap 12 detik, lampu hijau setiap 18 detik, dan lampu kuning setiap 24 detik. Ketiga lampu akan menyala bersama lagi setelah ....', ['72 detik', '36 detik', '48 detik', '144 detik'], BIL, PN, 'KPK dari 12, 18, dan 24 adalah 72.'),
  P(R`Suhu di puncak gunung pada pagi hari $-3^{\circ}$C. Pada siang hari suhu naik $8^{\circ}$C, lalu pada malam hari turun $6^{\circ}$C. Suhu pada malam hari adalah ....`, [R`$-1^{\circ}$C`, R`$1^{\circ}$C`, R`$-5^{\circ}$C`, R`$11^{\circ}$C`], BIL, PH, R`$-3 + 8 - 6 = -1$. Jadi suhunya $-1^{\circ}$C.`),
  P('Jarak dua kota pada peta adalah 4,5 cm. Peta tersebut berskala 1 : 2.000.000. Jarak sebenarnya kedua kota adalah ....', ['90 km', '9 km', '45 km', '900 km'], BIL, PN, R`$4,5 \times 2.000.000 = 9.000.000$ cm $= 90$ km.`),
  P('Perbandingan banyak kelereng Ali dan Bima adalah 3 : 5. Kelereng Bima 12 butir lebih banyak daripada kelereng Ali. Jumlah kelereng mereka adalah ....', ['48 butir', '30 butir', '36 butir', '60 butir'], BIL, PL, R`Selisih $5 - 3 = 2$ bagian $= 12$ butir, jadi 1 bagian $= 6$ butir. Jumlah $8 \times 6 = 48$ butir.`),
  ...G('koperasi', 'Perhatikan daftar harga di koperasi sekolah berikut!\n\n| Barang | Harga satuan |\n| Buku tulis | Rp4.000 |\n| Pensil | Rp2.500 |\n| Penghapus | Rp1.500 |\n| Penggaris | Rp3.500 |\n\nKhusus pembelian paling sedikit 5 buku tulis, harga buku tulis mendapat potongan 10%.', [
    P('Dina membeli 5 buku tulis dan 2 pensil. Uang yang harus dibayar Dina adalah ....', ['Rp23.000', 'Rp25.000', 'Rp22.500', 'Rp20.000'], BIL, PL, R`Buku tulis $5 \times 4.000 = 20.000$, dipotong $10\%$ menjadi $18.000$. Pensil $2 \times 2.500 = 5.000$. Jumlahnya Rp23.000. Potongan hanya berlaku untuk buku tulis.`),
    M('Eko membawa uang Rp10.000. Barang yang dapat dibeli Eko dengan uang tersebut adalah ....', ['2 buku tulis dan 1 penghapus', '1 buku tulis, 1 pensil, dan 1 penggaris'], ['3 pensil dan 1 penggaris', '2 penggaris, 1 pensil, dan 1 penghapus'], BIL, PL, 'Dua buku tulis dan satu penghapus Rp9.500. Satu buku tulis, satu pensil, dan satu penggaris Rp10.000. Dua pilihan lainnya masing-masing Rp11.000 sehingga uang Eko kurang.'),
  ]),
  K('Perhatikan hasil hitung berikut.', [[R`$0,4 \times 0,5 = 0,2$`, 0], [R`$1,2 \div 0,3 = 0,4$`, 1], [R`$2,5 \times 4 = 10$`, 0]], BIL, PH, R`$1,2 \div 0,3 = 12 \div 3 = 4$, bukan $0,4$. Dua hasil lainnya benar.`),
  P('Sebuah bus menempuh jarak 150 km dalam waktu 2 jam 30 menit. Kecepatan rata-rata bus tersebut adalah ....', ['60 km/jam', '50 km/jam', '75 km/jam', '65 km/jam'], GEO, PN, R`$150 \div 2,5 = 60$ km/jam.`),
  S(P('Kebun Pak Tono berbentuk persegi panjang seperti gambar. Di dalam kebun dibuat kolam ikan berbentuk persegi dengan panjang sisi 4 m. Luas kebun yang tidak menjadi kolam adalah ....', [R`$80$ m$^{2}$`, R`$96$ m$^{2}$`, R`$112$ m$^{2}$`, R`$92$ m$^{2}$`], GEO, PN, R`Luas kebun $12 \times 8 = 96$. Luas kolam $4 \times 4 = 16$. Sisanya $96 - 16 = 80$ m$^{2}$.`), '[[persegipanjang: 12 m | 8 m]]'),
  S(P('Luas segitiga pada gambar adalah ....', [R`$30$ cm$^{2}$`, R`$60$ cm$^{2}$`, R`$16$ cm$^{2}$`, R`$32$ cm$^{2}$`], GEO, PH, R`Luas $= \frac{1}{2} \times 10 \times 6 = 30$ cm$^{2}$.`), '[[segitiga: 10 cm | 6 cm]]'),
  S(P(R`Akuarium berbentuk balok seperti gambar diisi air sebanyak $\frac{3}{4}$ bagian. Volume air di dalam akuarium adalah ....`, ['45 liter', '60 liter', '15 liter', '450 liter'], GEO, PL, R`Volume $50 \times 30 \times 40 = 60.000$ cm$^{3}$ $= 60$ liter. Air $\frac{3}{4} \times 60 = 45$ liter.`), '[[balok: 50 cm | 30 cm | 40 cm]]'),
  M('Pernyataan yang benar tentang jajar genjang adalah ....', ['Sisi yang berhadapan sama panjang.', 'Sudut yang berhadapan sama besar.'], ['Semua sudutnya pasti siku-siku.', 'Memiliki empat sumbu simetri lipat.'], GEO, PH, 'Jajar genjang memiliki dua pasang sisi sejajar yang sama panjang dan sudut berhadapan yang sama besar. Sudutnya tidak harus siku-siku.'),
  K('Perhatikan sudut terkecil yang dibentuk jarum panjang dan jarum pendek jam.', [['Pukul 03.00 membentuk sudut siku-siku.', 0], ['Pukul 02.00 membentuk sudut lancip.', 0], [R`Pukul 05.00 membentuk sudut $120^{\circ}$.`, 1]], GEO, PN, R`Setiap angka berjarak $30^{\circ}$. Pukul 03.00 = $90^{\circ}$, pukul 02.00 = $60^{\circ}$, dan pukul 05.00 = $150^{\circ}$.`),
  P('Lapangan sekolah berbentuk persegi panjang dengan panjang 40 m dan lebar 25 m. Budi berlari mengelilingi lapangan sebanyak 3 putaran. Jarak yang ditempuh Budi adalah ....', ['390 m', '195 m', '130 m', '3.000 m'], GEO, PN, R`Keliling $2 \times (40 + 25) = 130$ m. Tiga putaran $= 390$ m.`),
  P('Kotak berbentuk kubus dengan panjang rusuk 6 cm akan diisi penuh dengan kubus kecil berusuk 2 cm. Banyak kubus kecil yang diperlukan adalah ....', ['27 buah', '9 buah', '18 buah', '36 buah'], GEO, PL, R`Setiap rusuk memuat $6 \div 2 = 3$ kubus kecil, sehingga $3 \times 3 \times 3 = 27$.`),
  P('Kereta berangkat dari Solo pukul 07.45 dan tiba di tujuan pukul 10.20. Lama perjalanan kereta tersebut adalah ....', ['2 jam 35 menit', '3 jam 35 menit', '2 jam 25 menit', '2 jam 45 menit'], GEO, PH, 'Dari 07.45 ke 09.45 adalah 2 jam, lalu ke 10.20 adalah 35 menit.'),
  M('Berat yang sama dengan 2,5 kg adalah ....', ['2.500 gram', '25 hektogram'], ['250 gram', '0,25 kuintal'], GEO, PH, '1 kg = 1.000 gram = 10 hektogram, jadi 2,5 kg = 2.500 gram = 25 hektogram. Adapun 0,25 kuintal = 25 kg.'),
  P('Papan nama sekolah tersusun dari persegi panjang berukuran 10 dm × 6 dm dan segitiga di atasnya. Alas segitiga sama dengan panjang papan dan tingginya 4 dm. Luas papan nama tersebut adalah ....', [R`$80$ dm$^{2}$`, R`$60$ dm$^{2}$`, R`$100$ dm$^{2}$`, R`$70$ dm$^{2}$`], GEO, PL, R`Persegi panjang $10 \times 6 = 60$. Segitiga $\frac{1}{2} \times 10 \times 4 = 20$. Jumlahnya $80$ dm$^{2}$.`),
  K('Perhatikan ciri-ciri bangun ruang berikut.', [['Kubus memiliki 12 rusuk.', 0], ['Balok memiliki 8 sisi.', 1], ['Prisma segitiga memiliki 6 titik sudut.', 0]], GEO, PH, 'Balok memiliki 6 sisi, 12 rusuk, dan 8 titik sudut. Pernyataan lainnya benar.'),
  ...G('perpus', 'Diagram berikut menunjukkan banyak pengunjung perpustakaan sekolah selama lima hari.\n\n[[batang: Pengunjung perpustakaan (orang) | Senin=35, Selasa=20, Rabu=45, Kamis=30, Jumat=40]]', [
    P('Selisih pengunjung terbanyak dan pengunjung tersedikit adalah ....', ['25 orang', '20 orang', '15 orang', '10 orang'], DAT, PH, 'Terbanyak 45 orang (Rabu), tersedikit 20 orang (Selasa). Selisihnya 25 orang.'),
    P('Rata-rata pengunjung perpustakaan setiap hari adalah ....', ['34 orang', '35 orang', '30 orang', '40 orang'], DAT, PN, R`$(35 + 20 + 45 + 30 + 40) \div 5 = 170 \div 5 = 34$.`),
    M('Pernyataan yang sesuai dengan diagram tersebut adalah ....', ['Pengunjung terbanyak datang pada hari Rabu.', 'Jumlah pengunjung Senin dan Kamis lebih banyak daripada pengunjung Rabu.'], ['Banyak pengunjung selalu naik setiap hari.', 'Jumlah seluruh pengunjung lebih dari 175 orang.'], DAT, PL, 'Senin dan Kamis berjumlah 65 orang, lebih banyak dari 45. Jumlah seluruhnya 170 orang. Pengunjung turun pada hari Selasa dan Kamis.'),
  ]),
  S(K('Berdasarkan piktogram tersebut, perhatikan pernyataan berikut.', [['Panen mangga Pak Budi 20 kg.', 0], ['Panen Pak Catur dua kali panen Pak Budi.', 0], ['Jumlah panen ketiganya 85 kg.', 1]], DAT, PN, 'Pak Adi 30 kg, Pak Budi 20 kg, dan Pak Catur 40 kg. Jumlahnya 90 kg.'), '[[piktogram: Hasil panen mangga | 5 kg | Pak Adi=6, Pak Budi=4, Pak Catur=8]]'),
  S(P('Banyak siswa yang memperoleh nilai lebih dari 80 adalah ....', ['11 siswa', '21 siswa', '6 siswa', '5 siswa'], DAT, PH, 'Nilai 90 diperoleh 6 siswa dan nilai 100 diperoleh 5 siswa, sehingga 6 + 5 = 11 siswa.'), 'Hasil ulangan Matematika kelas VI disajikan pada tabel berikut.\n\n| Nilai | Banyak siswa |\n| 70 | 4 |\n| 80 | 10 |\n| 90 | 6 |\n| 100 | 5 |'),
];

// ---------------- BAHASA INDONESIA (30 soal) ----------------
const TI = 'Teks Informasi', TS = 'Teks Sastra', L1 = 'Memahami tersurat', L2 = 'Memahami tersirat', L3 = 'Evaluasi dan apresiasi';
const bin = [
  ...G('bakau', '**Benteng Hijau di Tepi Laut**\n\nHutan bakau tumbuh di daerah pantai yang berlumpur. Akarnya mencuat di atas tanah dan saling bersilangan. Akar itu menahan lumpur sehingga pantai tidak mudah terkikis ombak.\n\nHutan bakau juga menjadi rumah bagi banyak hewan. Ikan kecil, udang, dan kepiting berlindung di sela-sela akarnya. Burung bangau membuat sarang di dahan yang tinggi. Karena itu, nelayan di sekitar hutan bakau biasanya mendapat tangkapan yang baik.\n\nSayangnya, sebagian hutan bakau ditebang untuk dijadikan tambak. Di beberapa desa, air laut mulai masuk ke permukiman setelah hutan bakaunya hilang. Kini warga desa bersama para pelajar menanam kembali bibit bakau setiap awal musim hujan.', [
    P('Fungsi akar bakau menurut teks tersebut adalah ....', ['menahan lumpur agar pantai tidak terkikis', 'menyerap garam dari air laut', 'menjadi bahan bangunan tambak', 'menghalangi ikan masuk ke pantai'], TI, L1, 'Paragraf pertama menyebutkan bahwa akar bakau menahan lumpur sehingga pantai tidak mudah terkikis.'),
    P('Ide pokok paragraf kedua adalah ....', ['hutan bakau menjadi tempat hidup banyak hewan', 'burung bangau bersarang di dahan tinggi', 'nelayan menangkap ikan di hutan bakau', 'kepiting berlindung di sela akar bakau'], TI, L1, 'Kalimat pertama paragraf kedua memuat gagasan utama. Kalimat lain menjelaskannya.'),
    P('Mengapa air laut masuk ke permukiman di beberapa desa?', ['Tidak ada lagi hutan bakau yang menahan ombak.', 'Nelayan terlalu banyak menangkap ikan.', 'Warga menanam bakau pada musim hujan.', 'Lumpur di pantai semakin tebal.'], TI, L2, 'Air laut masuk setelah hutan bakau hilang. Artinya, pelindung pantai sudah tidak ada.'),
    K('Perhatikan pernyataan berikut berdasarkan isi teks.', [['Nelayan mendapat manfaat dari hutan bakau.', 0], ['Semua hutan bakau sudah menjadi tambak.', 1], ['Pelajar ikut memulihkan hutan bakau.', 0]], TI, L1, 'Teks menyebut hanya sebagian hutan bakau yang ditebang, bukan semuanya.', ['Sesuai', 'Tidak Sesuai']),
    P('Judul "Benteng Hijau di Tepi Laut" tepat untuk teks tersebut karena ....', ['hutan bakau melindungi pantai seperti benteng', 'hutan bakau dibangun oleh para prajurit', 'pantai dipagari tembok berwarna hijau', 'hutan bakau sulit dimasuki manusia'], TI, L3, 'Kata benteng menggambarkan pelindung, dan hijau menggambarkan tumbuhan bakau.'),
  ]),
  ...G('payung', '**Payung Kakek**\n\nHujan turun deras saat bel pulang berbunyi. Teman-teman Nara sudah dijemput. Nara berdiri di teras sekolah sambil memandangi jalan.\n\nDari kejauhan tampak Kakek berjalan pelan. Tangannya menggenggam payung hitam yang sudah tua. Salah satu rusuknya bengkok dan kainnya bertambal.\n\n"Kek, payungnya sudah jelek. Nanti diejek teman," bisik Nara.\n\nKakek tersenyum. "Payung ini dulu memayungi ibumu setiap pulang sekolah. Rusuknya bengkok karena menahan angin, supaya ibumu tetap kering."\n\nNara terdiam. Ia melihat bahu kiri Kakek basah kuyup, sedangkan tubuhnya sendiri tidak terkena setetes air pun. Perlahan Nara menggeser gagang payung ke arah Kakek, lalu memeluk lengannya.\n\n"Besok Nara saja yang membawa payungnya, ya, Kek."', [
    P('Tokoh yang menjemput Nara adalah ....', ['Kakek', 'Ibu', 'Teman', 'Ayah'], TS, L1, 'Pada paragraf kedua, Kakek datang membawa payung untuk menjemput Nara.'),
    P('Mengapa bahu kiri Kakek basah kuyup?', ['Kakek mengarahkan payung lebih banyak kepada Nara.', 'Kakek lupa membuka payungnya.', 'Payung Kakek terbang tertiup angin.', 'Kakek menunggu Nara di jalan sejak pagi.'], TS, L2, 'Nara tetap kering, sedangkan bahu Kakek basah. Artinya, payung lebih banyak menaungi Nara.'),
    P('Perubahan perasaan Nara dalam cerita tersebut adalah dari ....', ['malu menjadi sayang dan menghargai', 'gembira menjadi marah', 'takut menjadi berani', 'sedih menjadi kecewa'], TS, L2, 'Awalnya Nara malu dengan payung tua. Setelah mendengar cerita Kakek, ia memeluk lengan Kakek.'),
    M('Sikap Kakek yang terlihat dalam cerita adalah ....', ['menyayangi keluarganya', 'sabar menghadapi ucapan Nara'], ['mudah tersinggung', 'suka menyombongkan barangnya'], TS, L2, 'Kakek tersenyum saat payungnya disebut jelek dan rela bahunya basah demi Nara.'),
    P('Amanat yang paling sesuai dengan cerita tersebut adalah ....', ['Hargailah pengorbanan orang yang menyayangi kita.', 'Belilah payung baru sebelum musim hujan.', 'Jangan pulang sekolah ketika hujan turun.', 'Pilihlah teman yang tidak suka mengejek.'], TS, L3, 'Payung tua melambangkan pengorbanan Kakek. Nara belajar menghargainya.'),
  ]),
  ...G('banksampah', '**Menabung Sampah di Sekolah**\n\nSetiap Jumat pagi, halaman SD Tunas Harapan ramai oleh siswa yang membawa kantong berisi sampah kering. Sampah itu ditimbang, dicatat, lalu disimpan sebagai tabungan.\n\n| Jenis sampah | Harga per kg |\n| Botol plastik | Rp3.000 |\n| Kertas | Rp2.000 |\n| Kaleng | Rp8.000 |\n\nBank sampah ini dimulai dua tahun lalu. Saat itu tempat pembuangan di belakang sekolah selalu penuh. Setelah ada bank sampah, sampah yang dibuang berkurang separuhnya.\n\nUang tabungan dibagikan pada akhir semester. Sebagian siswa memakainya untuk membeli alat tulis. Sampah basah, seperti sisa makanan dan daun, tidak diterima. Sampah tersebut dimasukkan ke lubang kompos di kebun sekolah.', [
    P('Kegiatan bank sampah di SD Tunas Harapan dilaksanakan setiap ....', ['Jumat pagi', 'Senin pagi', 'akhir semester', 'awal bulan'], TI, L1, 'Kalimat pertama menyebutkan setiap Jumat pagi.'),
    P('Alasan utama sekolah memulai bank sampah adalah ....', ['tempat pembuangan sekolah selalu penuh', 'siswa kekurangan alat tulis', 'kebun sekolah memerlukan kompos', 'harga kaleng sedang naik'], TI, L2, 'Teks menghubungkan awal bank sampah dengan tempat pembuangan yang selalu penuh.'),
    P('Dito menabung 2 kg botol plastik dan 1 kg kaleng. Tabungan Dito bertambah sebesar ....', ['Rp14.000', 'Rp11.000', 'Rp13.000', 'Rp19.000'], TI, L2, 'Botol plastik 2 × Rp3.000 = Rp6.000, ditambah kaleng Rp8.000, menjadi Rp14.000.'),
    K('Perhatikan pernyataan berikut berdasarkan isi teks.', [['Sisa makanan dapat ditabung di bank sampah.', 1], ['Harga kertas per kilogram paling rendah.', 0], ['Sampah yang dibuang berkurang setelah ada bank sampah.', 0]], TI, L1, 'Sisa makanan termasuk sampah basah sehingga tidak diterima.'),
    P('Kalimat yang paling tepat untuk mengajak siswa mengikuti kegiatan tersebut adalah ....', ['Ayo, pilah sampah keringmu dan tabung setiap Jumat!', 'Sampah selalu membuat halaman sekolah kotor.', 'Buanglah semua sampahmu ke belakang sekolah!', 'Kaleng lebih mahal daripada kertas dan botol.'], TI, L3, 'Kalimat ajakan memuat kata "ayo" dan sesuai dengan kegiatan bank sampah.'),
  ]),
  ...G('telaga', '**Kura-Kura Penjaga Telaga**\n\nMusim kemarau membuat air telaga tinggal sedikit. Para hewan mulai berebut. Kancil mengusulkan agar yang paling cepat boleh minum lebih dulu.\n\n"Kalau begitu, siput dan aku tidak akan pernah minum," kata Kura-Kura tenang. "Bagaimana kalau kita bergiliran? Hewan kecil minum pagi, hewan besar minum sore."\n\nKerbau mendengus. "Mengapa aku harus menunggu?"\n\n"Karena injakan kakimu membuat air keruh. Jika kau minum sore, lumpurnya sempat mengendap pada malam hari," jawab Kura-Kura.\n\nKerbau berpikir sebentar, lalu mengangguk. Sejak hari itu, tidak ada lagi keributan di telaga. Bahkan, Kancil membantu mencatat giliran dengan goresan pada batang pohon.\n\nKetika hujan pertama turun, air telaga masih tersisa. Semua hewan bersorak.', [
    P('Masalah yang dihadapi para hewan pada awal cerita adalah ....', ['air telaga tinggal sedikit', 'telaga dipenuhi lumpur', 'hujan turun terus-menerus', 'kura-kura tidak mau berbagi'], TS, L1, 'Kalimat pertama menyebutkan musim kemarau membuat air telaga tinggal sedikit.'),
    P('Kura-Kura menolak usul Kancil karena usul tersebut ....', ['merugikan hewan yang bergerak lambat', 'membuat air telaga cepat keruh', 'menyulitkan hewan yang bertubuh besar', 'sudah pernah dicoba sebelumnya'], TS, L2, 'Hewan yang lambat, seperti siput dan kura-kura, tidak akan mendapat giliran.'),
    M('Bukti bahwa usul Kura-Kura berhasil adalah ....', ['Tidak ada lagi keributan di telaga.', 'Air telaga masih tersisa saat hujan turun.'], ['Kerbau mendengus kepada Kura-Kura.', 'Musim kemarau berakhir lebih cepat.'], TS, L2, 'Hasil dari usul itu adalah keadaan yang tertib dan air yang cukup hingga hujan turun.'),
    P('Watak Kura-Kura dalam cerita tersebut adalah ....', ['bijaksana', 'penakut', 'pemarah', 'licik'], TS, L2, 'Kura-Kura memberi usul yang adil dan menjelaskan alasannya dengan tenang.'),
    P('Tindakan sehari-hari yang sesuai dengan amanat cerita tersebut adalah ....', ['mengantre dengan tertib saat mengambil air wudu', 'berlari paling cepat agar mendapat tempat duduk', 'menyimpan mainan supaya tidak dipinjam teman', 'membiarkan teman bertengkar sampai selesai'], TS, L3, 'Cerita mengajarkan keadilan dan bergiliran, sama seperti mengantre.'),
  ]),
  ...G('kompos', '**Membuat Kompos dari Daun Kering**\n\nBahan: daun kering, tanah, air, dan sisa sayuran.\n\nLangkah-langkah:\n1. Potong daun kering dan sisa sayuran menjadi kecil-kecil.\n2. Masukkan tanah setebal 5 cm ke dalam ember berlubang.\n3. Tambahkan potongan daun dan sayuran, lalu tutup lagi dengan tanah.\n4. Siram dengan sedikit air sampai lembap, jangan sampai becek.\n5. Tutup ember dan letakkan di tempat teduh.\n6. Aduk isi ember setiap satu minggu.\n\nKompos siap dipakai setelah enam sampai delapan minggu. Kompos yang jadi berwarna hitam, gembur, dan tidak berbau busuk. Jika berbau busuk, biasanya kompos terlalu basah. Tambahkan daun kering, lalu aduk kembali.', [
    P('Tujuan teks tersebut adalah ....', ['menjelaskan cara membuat kompos', 'menceritakan pengalaman berkebun', 'mengajak pembaca membeli kompos', 'membandingkan jenis-jenis tanah'], TI, L1, 'Teks berisi bahan dan langkah-langkah, jadi tujuannya menjelaskan cara membuat sesuatu.'),
    P('Kegiatan yang dilakukan setelah menyiram campuran dengan sedikit air adalah ....', ['menutup ember dan meletakkannya di tempat teduh', 'memotong daun kering menjadi kecil-kecil', 'memasukkan tanah setebal 5 cm', 'menjemur ember di bawah matahari'], TI, L1, 'Menyiram adalah langkah 4, sedangkan langkah 5 adalah menutup ember dan meletakkannya di tempat teduh.'),
    P('Kompos Lala berbau busuk setelah tiga minggu. Penyebab yang paling mungkin adalah ....', ['Lala menyiram terlalu banyak air', 'Lala memotong daun terlalu kecil', 'Lala mengaduk kompos setiap minggu', 'Lala meletakkan ember di tempat teduh'], TI, L2, 'Teks menyebut bahwa bau busuk biasanya muncul karena kompos terlalu basah.'),
    K('Perhatikan pernyataan berikut.', [['Kompos yang hitam, gembur, dan tidak busuk sudah jadi.', 0], ['Kompos selalu siap dipakai setelah dua minggu.', 1], ['Bau busuk dapat diatasi dengan menambah daun kering.', 0]], TI, L1, 'Kompos memerlukan enam sampai delapan minggu.'),
    M('Alasan teks tersebut mudah diikuti pembaca adalah ....', ['Langkah-langkahnya ditulis berurutan.', 'Bahannya disebutkan sebelum langkah kerja.'], ['Setiap langkah disertai dialog tokoh.', 'Harga setiap bahan dicantumkan.'], TI, L3, 'Teks petunjuk yang baik memuat bahan dan langkah yang runtut. Teks ini tidak memuat dialog atau harga.'),
  ]),
  ...G('puisi', '**Lumbung Nenek**\n\nDi sudut dapur lumbung kecil berdiri,\nkayunya tua, pintunya berderit sendiri.\nNenek menakar beras dengan jemari,\nsegenggam untuk kami, segenggam untuk nanti.\n\n"Padi tak pernah tumbuh terburu-buru,"\nkatanya sambil menyapu debu.\nAku mengangguk, belum tahu,\nbahwa sabar pun perlu waktu.\n\nKini lumbung itu sudah sepi,\nnamun setiap pagi, saat menanak nasi,\nkusisihkan segenggam di dalam peti,\nsuara Nenek pulang ke sini.', [
    P('Benda yang digambarkan pada bait pertama puisi tersebut adalah ....', ['lumbung kecil dari kayu tua', 'peti berisi pakaian Nenek', 'sawah yang luas di tepi desa', 'sapu untuk membersihkan debu'], TS, L1, 'Larik pertama dan kedua menyebut lumbung kecil dengan kayu yang tua.'),
    P('Makna larik "segenggam untuk kami, segenggam untuk nanti" adalah ....', ['Nenek membiasakan diri menabung untuk masa depan.', 'Nenek kekurangan beras untuk dimasak.', 'Nenek memberikan beras kepada tetangga.', 'Nenek lupa jumlah beras yang ditakar.'], TS, L2, 'Kata "untuk nanti" menunjukkan sebagian beras disimpan untuk keperluan di kemudian hari.'),
    P('Larik "suara Nenek pulang ke sini" menggambarkan bahwa tokoh aku ....', ['mengingat kembali nasihat Nenek', 'mendengar Nenek mengetuk pintu', 'menjemput Nenek dari kampung', 'takut mendengar suara pada pagi hari'], TS, L2, 'Kebiasaan menyisihkan beras membuat tokoh aku teringat pada Nenek.'),
    K('Perhatikan pernyataan berikut berdasarkan isi puisi.', [['Tokoh aku meneruskan kebiasaan Nenek.', 0], ['Sejak kecil tokoh aku langsung memahami nasihat Nenek.', 1], ['Nenek mengajarkan kesabaran melalui padi.', 0]], TS, L2, 'Pada bait kedua, tokoh aku mengangguk tetapi belum tahu maknanya.', ['Sesuai', 'Tidak Sesuai']),
    P('Suasana yang paling terasa pada bait terakhir puisi tersebut adalah ....', ['rindu', 'marah', 'lucu', 'tegang'], TS, L3, 'Lumbung yang sepi dan suara Nenek yang kembali dalam ingatan menimbulkan rasa rindu.'),
  ]),
];

// ---------------- LATIHAN PENGENALAN, SURVEI, AKM ----------------
const kenal = [
  P('Soal latihan **pilihan ganda**. Pilih satu jawaban.\n\nWarna bendera Indonesia adalah ....', ['merah dan putih', 'merah dan biru', 'putih dan hijau', 'kuning dan merah'], 'Latihan', PH, 'Klik lingkaran di sebelah kiri jawaban.'),
  M('Soal latihan **pilihan ganda kompleks**. Jawaban benar bisa lebih dari satu.\n\nHewan yang dapat terbang adalah ....', ['merpati', 'kelelawar'], ['kucing', 'ikan mas'], 'Latihan', PH, 'Klik kotak untuk memilih. Klik sekali lagi untuk membatalkan.'),
  K('Soal latihan **kategori**.', [['Matahari terbit dari timur.', 0], ['Satu minggu terdiri atas delapan hari.', 1]], 'Latihan', PH, 'Pilih satu kolom untuk setiap baris.'),
  S(P('Bacaan berada di sebelah kiri (atau di atas pada HP).\n\nSiapa yang menanam cabai?', ['Rara', 'Ayah', 'Guru', 'Tetangga'], 'Latihan', PH, 'Jawabannya ada pada kalimat pertama bacaan.'), 'Rara menanam cabai di halaman rumah. Setiap sore ia menyiramnya bersama Ayah.'),
];
const SS = ['Sangat Tidak Setuju', 'Tidak Setuju', 'Setuju', 'Sangat Setuju'], FR = ['Tidak Pernah', 'Jarang', 'Sering', 'Selalu'];
const karakter = [
  SK('Seberapa sering kamu melakukan hal berikut?', ['Berdoa sebelum memulai kegiatan.', 'Mengucapkan terima kasih kepada orang yang membantu.', 'Mengakui kesalahan meskipun tidak ada yang melihat.'], FR),
  SK('Seberapa sering kamu melakukan hal berikut di sekolah?', ['Membantu teman yang kesulitan belajar.', 'Mengerjakan bagian tugasku dalam kerja kelompok.', 'Mendengarkan pendapat teman sampai selesai.'], FR),
  SK('Seberapa setuju kamu dengan pernyataan berikut?', ['Aku senang berteman dengan siapa saja, termasuk yang berbeda agama.', 'Aku ingin mengenal budaya dari daerah lain.', 'Pendapat yang berbeda perlu dihargai.'], SS),
  SK('Seberapa sering kamu melakukan hal berikut?', ['Mengatur sendiri waktu belajarku.', 'Berusaha menyelesaikan tugas yang sulit sebelum meminta bantuan.', 'Memeriksa kembali pekerjaanku sebelum dikumpulkan.'], FR),
  SK('Seberapa sering kamu melakukan hal berikut?', ['Bertanya jika ada hal yang belum kupahami.', 'Mencari cara lain ketika cara pertama tidak berhasil.', 'Memeriksa apakah sebuah kabar benar sebelum menceritakannya.'], FR),
  SK('Seberapa setuju kamu dengan pernyataan berikut?', ['Aku suka membuat karya dengan caraku sendiri.', 'Menjaga kebersihan sekolah adalah tugas semua orang.', 'Aku merasa bangga menjadi anak Indonesia.'], SS),
];
const lingkungan = [
  SK('Bagaimana suasana belajar di kelasmu? Pilih yang paling sesuai.', ['Guru menjelaskan pelajaran dengan cara yang mudah dipahami.', 'Guru memberi kesempatan kepada siswa untuk bertanya.', 'Suasana kelas tenang ketika guru menjelaskan.'], FR),
  SK('Seberapa setuju kamu dengan pernyataan berikut?', ['Aku merasa aman berada di sekolah.', 'Aku merasa diterima oleh teman-teman di kelas.', 'Ada guru yang dapat kuajak bicara ketika aku punya masalah.'], SS),
  SK('Seberapa sering hal berikut terjadi di sekolahmu?', ['Guru memberi tahu bagian pelajaran yang perlu kuperbaiki.', 'Kami berdiskusi dalam kelompok.', 'Kami membaca buku selain buku pelajaran.'], FR),
  SK('Seberapa setuju kamu dengan pernyataan berikut?', ['Semua siswa diperlakukan adil di sekolahku.', 'Siswa yang membutuhkan bantuan khusus mendapat dukungan.', 'Siswa boleh menyampaikan pendapat dengan sopan.'], SS),
  SK('Seberapa sering hal berikut kamu alami di rumah?', ['Keluarga menanyakan kegiatanku di sekolah.', 'Ada tempat yang nyaman untuk belajar.', 'Keluarga mengingatkanku untuk belajar.'], FR),
];
const akm = [
  ...G('pasar', 'Pasar Minggu Ceria dibuka setiap pukul 06.00 sampai 10.00. Pengunjung mendapat kupon sesuai jumlah belanjanya.\n\n| Belanja | Kupon |\n| Rp10.000 - Rp24.900 | 1 |\n| Rp25.000 - Rp49.900 | 3 |\n| Rp50.000 atau lebih | 7 |\n\nSebanyak 5 kupon dapat ditukar dengan satu tanaman hias.', [
    { type: 'isian', stem: 'Pasar Minggu Ceria dibuka selama ... jam.\n\n*Tuliskan jawabanmu dengan angka!*', options: null, answer: ['4', 'empat', '4 jam'], element: 'Numerasi', level: PH, explain: 'Dari pukul 06.00 sampai 10.00 adalah 4 jam.' },
    { type: 'jodoh', stem: 'Pasangkan jumlah belanja dengan banyak kupon yang diperoleh!', options: { left: ['Rp12.000', 'Rp30.000', 'Rp75.000'], right: ['3 kupon', '7 kupon', '1 kupon', '5 kupon'] }, answer: [2, 0, 1], element: 'Numerasi', level: PN, explain: 'Rp12.000 mendapat 1 kupon, Rp30.000 mendapat 3 kupon, dan Rp75.000 mendapat 7 kupon.' },
    M('Bu Wati ingin memperoleh satu tanaman hias. Cara belanja yang dapat dilakukan Bu Wati adalah ....', ['sekali belanja Rp50.000', 'dua kali belanja, masing-masing Rp25.000'], ['tiga kali belanja, masing-masing Rp15.000', 'sekali belanja Rp45.000'], 'Numerasi', PL, 'Diperlukan paling sedikit 5 kupon. Belanja Rp50.000 mendapat 7 kupon dan dua kali Rp25.000 mendapat 6 kupon. Dua cara lainnya hanya mendapat 3 kupon.'),
    { type: 'uraian', stem: 'Pak Heru mempunyai uang Rp50.000. Ia ingin mendapat kupon sebanyak mungkin. Apakah lebih baik belanja sekaligus Rp50.000 atau lima kali belanja masing-masing Rp10.000? Jelaskan alasanmu!', options: null, answer: 'Belanja sekaligus Rp50.000 karena mendapat 7 kupon, sedangkan lima kali Rp10.000 hanya mendapat 5 kupon. Nilai penuh jika pilihan dan alasan hitungnya benar. Setengah nilai jika pilihan benar tetapi alasannya belum lengkap.', element: 'Numerasi', level: PL, explain: 'Belanja sekaligus mendapat 7 kupon. Lima kali belanja Rp10.000 mendapat 5 × 1 = 5 kupon.' },
  ]),
  ...G('angklung', '**Suara Bambu yang Mendunia**\n\nAngklung adalah alat musik dari bambu yang berasal dari Jawa Barat. Angklung dimainkan dengan cara digoyangkan. Setiap angklung hanya menghasilkan satu nada. Karena itu, sebuah lagu harus dimainkan oleh banyak orang yang bekerja sama.\n\nPada tahun 2010, UNESCO mengakui angklung sebagai warisan budaya takbenda dunia.', [
    { type: 'isian', stem: 'Angklung berasal dari provinsi ....\n\n*Tuliskan jawaban singkat!*', options: null, answer: ['Jawa Barat', 'Provinsi Jawa Barat', 'jabar'], element: 'Literasi', level: L1, explain: 'Kalimat pertama menyebutkan Jawa Barat.' },
    P('Mengapa satu lagu harus dimainkan oleh banyak orang?', ['Setiap angklung hanya menghasilkan satu nada.', 'Angklung terlalu berat dibawa sendiri.', 'UNESCO mewajibkan pemain berkelompok.', 'Bambu mudah pecah jika sering digoyangkan.'], 'Literasi', L2, 'Karena satu angklung hanya memiliki satu nada, diperlukan banyak angklung dan pemain.'),
    K('Perhatikan pernyataan berikut.', [['Angklung dibunyikan dengan digoyangkan.', 0], ['Angklung diakui UNESCO pada tahun 2001.', 1], ['Bermain angklung melatih kerja sama.', 0]], 'Literasi', L1, 'UNESCO mengakui angklung pada tahun 2010.'),
    { type: 'uraian', stem: 'Setujukah kamu jika angklung diajarkan di semua sekolah? Tuliskan satu alasan berdasarkan bacaan!', options: null, answer: 'Nilai penuh jika pendapat disertai alasan yang berhubungan dengan bacaan, misalnya melatih kerja sama atau melestarikan warisan budaya.', element: 'Literasi', level: L3, explain: 'Contoh jawaban: Setuju, karena bermain angklung melatih kerja sama dan melestarikan warisan budaya.' },
  ]),
];

// ---------------- LMS ----------------
const lms = [
  { title: 'Matematika Kelas VI', subject: 'Matematika', grade: 'Kelas VI', icon: 'calculator', descr: 'Bilangan, bangun, dan data untuk persiapan TKA.', chapters: [
    { title: 'Pecahan, desimal, dan persen', materi: ['Satu nilai, tiga cara menulis', R`Pernah melihat diskon **50%**? Itu sama dengan **setengah harga**. Pecahan, desimal, dan persen hanyalah tiga cara menulis nilai yang sama.

[[pecahan: 3/4]]

Gambar di atas menunjukkan 3 dari 4 bagian yang diarsir. Nilainya dapat ditulis:

| Bentuk | Penulisan |
| Pecahan | $\frac{3}{4}$ |
| Desimal | $0,75$ |
| Persen | $75\%$ |

## Mengubah pecahan ke persen

Kalikan pecahan dengan $100\%$.

$\frac{3}{4} \times 100\% = 75\%$

## Membandingkan nilai

Samakan bentuknya terlebih dahulu, baru dibandingkan. Desimal biasanya paling mudah.

> Ingat: jangan membandingkan $\frac{1}{2}$ dan $0,45$ hanya dari besarnya angka. Ubah dulu $\frac{1}{2}$ menjadi $0,50$.`], contoh: ['Contoh: diskon di toko', R`**Soal.** Sepatu seharga Rp200.000 mendapat diskon $15\%$. Berapa harga setelah diskon?

**Langkah 1.** Hitung besar diskon.

$\frac{15}{100} \times 200.000 = 30.000$

**Langkah 2.** Kurangkan dari harga awal.

$200.000 - 30.000 = 170.000$

Jadi, harga sepatu setelah diskon adalah **Rp170.000**.

> Cara cepat: diskon $15\%$ berarti kita membayar $85\%$. Hitung $85\% \times 200.000 = 170.000$.`],
      latihan: [P(R`Bentuk persen dari $\frac{2}{5}$ adalah ....`, [R`$40\%$`, R`$25\%$`, R`$20\%$`, R`$52\%$`], BIL, PH, R`$\frac{2}{5} \times 100\% = 40\%$.`), P(R`Bilangan yang paling besar adalah ....`, [R`$0,8$`, R`$\frac{3}{4}$`, R`$72\%$`, R`$\frac{7}{10}$`], BIL, PN, R`Dalam desimal: $0,80$; $0,75$; $0,72$; $0,70$.`), K('Perhatikan pernyataan berikut.', [[R`$\frac{1}{4} = 25\%$`, 0], [R`$0,6 = 6\%$`, 1]], BIL, PH, R`$0,6 = \frac{60}{100} = 60\%$.`)],
      kuis: [P(R`Hasil dari $\frac{1}{2} + 0,25$ adalah ....`, [R`$75\%$`, R`$50\%$`, R`$27\%$`, R`$65\%$`], BIL, PH, R`$0,5 + 0,25 = 0,75 = 75\%$.`), P(R`Tas seharga Rp120.000 mendapat diskon $25\%$. Harga tas setelah diskon adalah ....`, ['Rp90.000', 'Rp95.000', 'Rp30.000', 'Rp100.000'], BIL, PN, R`Diskon $\frac{1}{4} \times 120.000 = 30.000$. Harga menjadi Rp90.000.`), M(R`Bilangan yang nilainya kurang dari $\frac{1}{2}$ adalah ....`, [R`$45\%$`, R`$\frac{2}{5}$`], [R`$0,55$`, R`$\frac{3}{5}$`], BIL, PN, R`$45\% = 0,45$ dan $\frac{2}{5} = 0,40$. Keduanya kurang dari $0,50$.`), P(R`Dari 40 siswa, $60\%$ menyukai olahraga. Banyak siswa yang **tidak** menyukai olahraga adalah ....`, ['16 siswa', '24 siswa', '20 siswa', '14 siswa'], BIL, PL, R`Yang tidak menyukai $40\% \times 40 = 16$ siswa.`)] },
    { title: 'Luas dan volume bangun', materi: ['Menghitung bidang dan ruang', R`**Luas** mengukur bidang, misalnya lantai. **Volume** mengukur isi ruang, misalnya bak air.

## Bangun datar

[[persegipanjang: panjang | lebar]]

Luas persegi panjang = panjang × lebar

[[segitiga: alas | tinggi]]

Luas segitiga = $\frac{1}{2}$ × alas × tinggi

## Bangun ruang

[[balok: panjang | lebar | tinggi]]

Volume balok = panjang × lebar × tinggi

> Hafalkan satu hal ini: $1$ liter $= 1$ dm$^{3}$ $= 1.000$ cm$^{3}$.`], contoh: ['Contoh: bangun gabungan', R`**Soal.** Dinding samping rumah terdiri atas persegi panjang 6 m × 3 m dan segitiga di atasnya setinggi 2 m. Berapa luas dinding itu?

**Langkah 1.** Pisahkan menjadi dua bangun.

**Langkah 2.** Luas persegi panjang: $6 \times 3 = 18$ m$^{2}$.

**Langkah 3.** Luas segitiga: $\frac{1}{2} \times 6 \times 2 = 6$ m$^{2}$.

**Langkah 4.** Jumlahkan: $18 + 6 = 24$ m$^{2}$.`],
      latihan: [S(P('Luas bangun pada gambar adalah ....', [R`$45$ cm$^{2}$`, R`$28$ cm$^{2}$`, R`$14$ cm$^{2}$`, R`$90$ cm$^{2}$`], GEO, PH, R`$9 \times 5 = 45$ cm$^{2}$.`), '[[persegipanjang: 9 cm | 5 cm]]'), P('Volume kubus dengan panjang rusuk 5 cm adalah ....', [R`$125$ cm$^{3}$`, R`$25$ cm$^{3}$`, R`$15$ cm$^{3}$`, R`$150$ cm$^{3}$`], GEO, PH, R`$5 \times 5 \times 5 = 125$ cm$^{3}$.`), K('Perhatikan pernyataan berikut.', [['1 liter sama dengan 1.000 cm³.', 0], ['Luas dinyatakan dalam satuan cm³.', 1]], GEO, PH, 'Luas memakai satuan persegi, misalnya cm². Satuan cm³ dipakai untuk volume.')],
      kuis: [S(P('Luas segitiga pada gambar adalah ....', [R`$24$ cm$^{2}$`, R`$48$ cm$^{2}$`, R`$14$ cm$^{2}$`, R`$28$ cm$^{2}$`], GEO, PH, R`$\frac{1}{2} \times 8 \times 6 = 24$ cm$^{2}$.`), '[[segitiga: 8 cm | 6 cm]]'), P('Bak mandi berukuran 10 dm × 6 dm × 5 dm terisi setengahnya. Volume air di dalam bak adalah ....', ['150 liter', '300 liter', '21 liter', '75 liter'], GEO, PN, R`$10 \times 6 \times 5 = 300$ dm$^{3}$. Setengahnya 150 liter.`), P('Keliling sebuah persegi 36 cm. Luas persegi tersebut adalah ....', [R`$81$ cm$^{2}$`, R`$36$ cm$^{2}$`, R`$72$ cm$^{2}$`, R`$144$ cm$^{2}$`], GEO, PL, R`Sisi $36 \div 4 = 9$ cm. Luas $9 \times 9 = 81$ cm$^{2}$.`), K('Sebuah balok berukuran 4 cm × 3 cm × 2 cm.', [['Volumenya 24 cm³.', 0], ['Jika tingginya dijadikan dua kali, volumenya menjadi 36 cm³.', 1]], GEO, PL, R`$4 \times 3 \times 2 = 24$. Tinggi dua kali lipat membuat volume dua kali lipat, yaitu 48 cm³.`)] },
    { title: 'Membaca dan mengolah data', materi: ['Data bercerita', R`Data bisa disajikan dalam tabel, piktogram, atau diagram batang. Kuncinya adalah membaca **judul**, **satuan**, dan **keterangan**.

[[batang: Buku yang dibaca kelas VI | Jan=12, Feb=18, Mar=9, Apr=15]]

## Tiga ukuran penting

| Istilah | Artinya |
| Rata-rata | Jumlah semua data dibagi banyak data |
| Modus | Data yang paling sering muncul |
| Median | Data yang berada di tengah setelah diurutkan |

> Saat membaca piktogram, periksa dulu nilai satu gambar. Satu gambar tidak selalu berarti satu benda.`], contoh: ['Contoh: menghitung rata-rata', R`**Soal.** Nilai lima ulangan Tio adalah 80, 75, 90, 85, dan 70. Berapa rata-ratanya?

**Langkah 1.** Jumlahkan: $80 + 75 + 90 + 85 + 70 = 400$.

**Langkah 2.** Bagi dengan banyak data: $400 \div 5 = 80$.

Jadi, rata-rata nilai Tio adalah **80**.`],
      latihan: [P('Modus dari data 7, 8, 8, 9, 8, 7, 10 adalah ....', ['8', '7', '9', '10'], DAT, PH, 'Angka 8 muncul paling sering, yaitu 3 kali.'), P('Rata-rata dari 6, 8, dan 10 adalah ....', ['8', '7', '9', '24'], DAT, PH, R`$(6 + 8 + 10) \div 3 = 8$.`), S(P('Buku yang dibaca Rina sebanyak ....', ['20 buku', '4 buku', '9 buku', '25 buku'], DAT, PN, R`$4 \times 5 = 20$ buku.`), '[[piktogram: Buku yang dibaca | 5 buku | Rina=4, Dika=6]]')],
      kuis: G('kuisdata', '[[batang: Peminjam buku (orang) | Senin=10, Selasa=25, Rabu=15, Kamis=30]]', [P('Peminjam buku paling banyak terjadi pada hari ....', ['Kamis', 'Selasa', 'Senin', 'Rabu'], DAT, PH, 'Batang tertinggi adalah Kamis, 30 orang.'), P('Rata-rata peminjam setiap hari adalah ....', ['20 orang', '25 orang', '15 orang', '80 orang'], DAT, PN, R`$(10 + 25 + 15 + 30) \div 4 = 20$.`), P('Selisih peminjam hari Selasa dan Rabu adalah ....', ['10 orang', '5 orang', '15 orang', '40 orang'], DAT, PH, R`$25 - 15 = 10$.`), K('Perhatikan pernyataan berikut.', [['Peminjam hari Kamis tiga kali peminjam hari Senin.', 0], ['Jumlah semua peminjam 90 orang.', 1]], DAT, PL, 'Kamis 30 orang dan Senin 10 orang. Jumlah seluruhnya 80 orang.')]) },
  ] },
  { title: 'Bahasa Indonesia Kelas VI', subject: 'Bahasa Indonesia', grade: 'Kelas VI', icon: 'book-open', descr: 'Memahami teks informasi dan teks sastra untuk persiapan TKA.', chapters: [
    { title: 'Menemukan informasi dan ide pokok', materi: ['Apa yang dibicarakan teks ini?', `**Informasi tersurat** tertulis langsung di dalam teks. Kamu cukup menemukannya.

**Ide pokok** adalah hal utama yang dibicarakan sebuah paragraf.

## Cara menemukan ide pokok

1. Baca seluruh paragraf.
2. Tanyakan: "Paragraf ini membicarakan apa?"
3. Periksa kalimat pertama dan kalimat terakhir. Kalimat utama sering ada di sana.
4. Pastikan kalimat lainnya menjelaskan kalimat tersebut.

> Kalimat yang hanya memuat contoh atau rincian adalah kalimat penjelas, bukan ide pokok.`], contoh: ['Contoh: ide pokok paragraf', `Bacalah paragraf berikut.

> Bersepeda bermanfaat bagi kesehatan. Jantung menjadi lebih kuat. Otot kaki terlatih. Pikiran pun terasa lebih segar.

**Paragraf ini membicarakan apa?** Manfaat bersepeda bagi kesehatan.

**Periksa.** Kalimat kedua, ketiga, dan keempat berisi contoh manfaatnya. Jadi, kalimat pertama adalah kalimat utama.

**Ide pokok:** manfaat bersepeda bagi kesehatan.`],
      latihan: G('lat-ide', 'Kunang-kunang dapat mengeluarkan cahaya dari tubuhnya. Cahaya itu dipakai untuk menarik perhatian pasangannya. Cahaya itu juga menjadi tanda bagi pemangsa bahwa rasa kunang-kunang tidak enak.', [P('Dari mana kunang-kunang mengeluarkan cahaya?', ['Dari tubuhnya', 'Dari sayap pasangannya', 'Dari pantulan bulan', 'Dari daun yang dihinggapi'], TI, L1, 'Kalimat pertama menyebutkan "dari tubuhnya".'), P('Ide pokok paragraf tersebut adalah ....', ['cahaya kunang-kunang dan kegunaannya', 'pemangsa kunang-kunang', 'cara kunang-kunang terbang', 'tempat hidup kunang-kunang'], TI, L1, 'Semua kalimat membicarakan cahaya kunang-kunang serta kegunaannya.'), K('Perhatikan pernyataan berikut.', [['Cahaya kunang-kunang menarik pasangannya.', 0], ['Pemangsa menyukai rasa kunang-kunang.', 1]], TI, L1, 'Cahaya itu justru menandakan rasanya tidak enak.')]),
      kuis: G('kuis-ide', 'Sungai di Desa Sumberejo kini kembali jernih. Dua tahun lalu, warga sepakat tidak membuang sampah ke sungai. Mereka juga bergantian membersihkan tepi sungai setiap hari Minggu. Anak-anak pun dapat bermain air lagi, dan ikan wader mulai terlihat.', [P('Ide pokok paragraf tersebut adalah ....', ['sungai di Desa Sumberejo kembali jernih', 'anak-anak bermain air di sungai', 'warga libur setiap hari Minggu', 'ikan wader hidup di sungai'], TI, L1, 'Kalimat pertama adalah kalimat utama. Kalimat lain menjelaskan sebab dan akibatnya.'), P('Warga membersihkan tepi sungai setiap ....', ['hari Minggu', 'dua tahun', 'hari Jumat', 'awal bulan'], TI, L1, 'Kalimat ketiga menyebutkan setiap hari Minggu.'), M('Tanda bahwa sungai sudah bersih menurut teks adalah ....', ['Anak-anak dapat bermain air lagi.', 'Ikan wader mulai terlihat.'], ['Warga membuang sampah ke sungai.', 'Sungai menjadi lebih lebar.'], TI, L2, 'Kalimat terakhir menyebutkan kedua tanda tersebut.'), P('Penyebab sungai menjadi jernih adalah ....', ['warga menjaga dan membersihkan sungai bersama', 'hujan turun selama dua tahun', 'ikan wader memakan sampah', 'anak-anak dilarang mendekati sungai'], TI, L2, 'Warga berhenti membuang sampah dan rutin membersihkan sungai.')]) },
    { title: 'Menyimpulkan dan memahami tokoh', materi: ['Membaca yang tidak tertulis', `Penulis tidak selalu mengatakan semuanya. **Informasi tersirat** harus kamu simpulkan dari petunjuk di dalam teks.

## Rumus menyimpulkan

**Petunjuk di teks + pengetahuanmu = simpulan**

| Petunjuk | Simpulan |
| Dimas menguap dan matanya merah. | Dimas mengantuk. |
| Lantai basah, payung terbuka di teras. | Baru saja hujan. |

## Mengenali watak tokoh

Perhatikan **ucapan**, **tindakan**, dan **tanggapan tokoh lain**.

> Simpulan yang baik selalu punya bukti di dalam teks. Jika tidak ada buktinya, itu hanya tebakan.`], contoh: ['Contoh: watak tokoh', `Bacalah kutipan berikut.

> Sinta menemukan dompet di depan kelas. Isinya banyak uang. Tanpa membukanya lebih jauh, ia langsung berlari ke ruang guru.

**Apa tindakan Sinta?** Membawa dompet ke ruang guru.

**Apa artinya?** Ia tidak mengambil barang yang bukan miliknya.

**Simpulan:** Sinta anak yang **jujur**. Buktinya, ia langsung menyerahkan dompet itu.`],
      latihan: G('lat-simpul', 'Bagas melihat jam dinding, lalu melompat dari tempat tidur. Ia memakai seragam sambil mengunyah roti. Sepatunya bahkan belum diikat ketika ia berlari ke jalan.', [P('Keadaan yang dialami Bagas adalah ....', ['ia bangun kesiangan', 'ia sedang berolahraga', 'ia hendak pergi berlibur', 'ia baru pulang sekolah'], TS, L2, 'Bagas tergesa-gesa memakai seragam setelah melihat jam.'), P('Bukti bahwa Bagas tergesa-gesa adalah ....', ['sepatunya belum diikat ketika ia berlari', 'ia mempunyai jam dinding', 'ia menyukai roti', 'ia memiliki seragam'], TS, L2, 'Berlari dengan sepatu yang belum diikat menunjukkan ia terburu-buru.'), K('Perhatikan simpulan berikut.', [['Bagas akan berangkat ke sekolah.', 0], ['Bagas sarapan dengan santai.', 1]], TS, L2, 'Ia memakai seragam dan makan sambil berpakaian, jadi tidak santai.')]),
      kuis: G('kuis-tokoh', 'Lomba lari hampir selesai. Yoga berada di urutan pertama ketika ia mendengar suara jatuh. Raka terduduk sambil memegangi lututnya.\n\nYoga menoleh ke garis akhir yang tinggal beberapa langkah, lalu berbalik. Ia mengulurkan tangan kepada Raka. Keduanya berjalan bersama melewati garis akhir di urutan terakhir.\n\nPenonton berdiri dan bertepuk tangan paling keras untuk mereka.', [P('Watak Yoga dalam cerita tersebut adalah ....', ['peduli kepada teman', 'mudah menyerah', 'suka pamer', 'takut kalah'], TS, L2, 'Yoga meninggalkan kesempatan menang untuk menolong Raka.'), P('Mengapa penonton bertepuk tangan paling keras?', ['Mereka kagum pada kebaikan Yoga.', 'Raka memecahkan rekor lari.', 'Lomba akhirnya selesai.', 'Yoga menjadi juara pertama.'], TS, L2, 'Yoga dan Raka tiba terakhir, tetapi sikap Yoga membuat penonton kagum.'), M('Bukti bahwa Yoga mengutamakan temannya adalah ....', ['Ia berbalik meskipun garis akhir sudah dekat.', 'Ia mengulurkan tangan kepada Raka.'], ['Ia berada di urutan pertama.', 'Ia mendengar suara jatuh.'], TS, L2, 'Dua tindakan itu menunjukkan pilihan Yoga untuk menolong.'), P('Amanat cerita tersebut adalah ....', ['Menolong teman lebih berharga daripada menang.', 'Berlarilah lebih pelan agar tidak jatuh.', 'Juara hanya ditentukan oleh penonton.', 'Hindari lomba yang berbahaya.'], TS, L3, 'Yoga mengorbankan kemenangan demi menolong Raka.')]) },
  ] },
];

// ---------------- submateri tiap soal (dipakai di Evaluasi siswa) ----------------
const OP = 'Operasi pecahan dan desimal', BD = 'Membandingkan dan mengurutkan pecahan', SN = 'Pecahan senilai', PD = 'Persen dan diskon', FK = 'FPB dan KPK', UG = 'Soal cerita uang', LK = 'Luas dan keliling', VO = 'Volume bangun ruang', SW = 'Satuan waktu dan berat', DB = 'Diagram batang', RT = 'Rata-rata dan modus', PK = 'Piktogram', TB = 'Tabel data';
const IT = 'Informasi tersurat', IP = 'Ide pokok', MS = 'Menyimpulkan isi teks', MC = 'Menyimpulkan isi cerita', WT = 'Perasaan dan watak tokoh', AM = 'Amanat', NI = 'Menilai isi teks', PU = 'Makna dan suasana puisi';
const topics = (qs, t) => { if (qs.length !== t.length) throw new Error('jumlah submateri ' + qs.length + '/' + t.length); qs.forEach((q, i) => { q.topic = t[i]; }); };
topics(mtk, [OP, BD, OP, SN, PD, FK, FK, 'Bilangan bulat', 'Skala', 'Perbandingan', PD, UG, OP, 'Kecepatan', LK, LK, VO, 'Sifat bangun datar', 'Sudut', LK, VO, SW, SW, LK, 'Sifat bangun ruang', DB, RT, DB, PK, TB]);
topics(bin, [IT, IP, MS, IT, NI, IT, MC, WT, WT, AM, IT, MS, 'Membaca tabel dalam teks', IT, NI, 'Unsur cerita', MC, MC, WT, AM, 'Tujuan teks', 'Urutan petunjuk', MS, IT, NI, IT, PU, PU, MC, PU]);
topics(akm, [SW, TB, UG, UG, IT, MS, IT, NI]);
[[[PD, BD, SN], [OP, PD, BD, PD]], [[LK, VO, VO], [LK, VO, LK, VO]], [[RT, RT, PK], [DB, RT, DB, DB]], [[IT, IP, IT], [IP, IT, MS, MS]], [[MC, MC, MC], [WT, MC, WT, AM]]].forEach(([a, b], i) => { const c = lms.flatMap((k) => k.chapters)[i]; topics(c.latihan, a); topics(c.kuis, b); });

// ---------------- bab tambahan sesuai kerangka asesmen TKA SD ----------------
const baru = []; (await import('./bab-baru.mjs')).default({ R, P, M, K, G, S, BIL, GEO, PH, PN, PL, TI, TS, L1, L2, L3 }).forEach((list, ci) => list.forEach(({ sebelum, ...b }) => {
  const C = lms[ci].chapters, i = sebelum ? C.findIndex((c) => c.title === sebelum) : C.length; if (i < 0) throw new Error('bab tidak ada: ' + sebelum); if (b.latihan.length < 3 || b.kuis.length < 4) throw new Error('soal kurang: ' + b.title);
  [...b.latihan, ...b.kuis].forEach((q) => { q.baru = true; if (!q.topic) throw new Error('submateri kosong: ' + q.stem); }); C.splice(i, 0, b); baru.push([ci, b]);
}));

// ---------------- paket bawaan ujian TKA (mengikuti susunan contoh soal pada kerangka) ----------------
const [kmtk, kbin] = (await import('./paket-kerangka.mjs')).default({ R, P, M, K, G, S, BIL, GEO, DAT, PH, PN, PL, TI, TS, L1, L2, L3 });
if (kmtk.length !== 30 || kbin.length !== 30 || [...kmtk, ...kbin].some((q) => !q.topic)) throw new Error('paket kerangka: ' + kmtk.length + '/' + kbin.length);

// ---------------- tulis SQL ----------------
const e = (v) => v == null ? 'NULL' : typeof v === 'number' ? v : "'" + String(v).replace(/'/g, "''") + "'";
const out = ['-- Isi awal SIAP TKA. Dibuat otomatis oleh tools/seed.mjs. Jalankan SEKALI saja.']; let pid = 0, qn = 0;
const packet = (title, subject, kind, duration, qs) => {
  pid++; out.push(`INSERT INTO packets(id,title,subject,kind,duration) VALUES(${pid},${e(title)},${e(subject)},${e(kind)},${duration});`);
  qs.forEach((q, i) => {
    qn++; if (q.type === 'pg' && (q.answer < 0 || new Set(q.options).size !== q.options.length)) throw new Error('cek ' + q.stem);
    out.push(`INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(${pid},${i + 1},${[q.type, q.grp, q.stimulus, q.stem, JSON.stringify(q.options), JSON.stringify(q.answer), q.explain, q.element, q.level, q.topic].map(e).join(',')});`);
  });
  return pid;
};
if (mtk.length !== 30 || bin.length !== 30) throw new Error(`jumlah soal ${mtk.length}/${bin.length}`);
const pk = packet('Latihan Pengenalan Aplikasi', 'Latihan', 'latihan', 10, kenal);
packet('Matematika - SD Sederajat (Paket 1)', 'Matematika', 'tka', 75, mtk);
const pc = packet('Survei Karakter', 'Survei Karakter', 'survei', 20, karakter);
packet('Bahasa Indonesia - SD Sederajat (Paket 1)', 'Bahasa Indonesia', 'tka', 75, bin);
const pl = packet('Survei Lingkungan Belajar', 'Survei Lingkungan Belajar', 'survei', 20, lingkungan);
packet('Literasi dan Numerasi - Bentuk Soal AKM', 'Literasi dan Numerasi', 'akm', 30, akm);
const JK = ['TKA Matematika SD - Sesuai Kerangka', 'TKA Bahasa Indonesia SD - Sesuai Kerangka'], km = packet(JK[0], 'Matematika', 'tka', 75, kmtk), kb = packet(JK[1], 'Bahasa Indonesia', 'tka', 75, kbin);
out.push(`INSERT INTO settings(key,value) VALUES('tka_mtk','${km}'),('tka_bin','${kb}');`); // paket bawaan ujian TKA
out.push(`INSERT INTO events(id,title,token,active,show_token,show_result) VALUES(1,'Simulasi TKA dan AN 1','SIAP27',1,1,1);`);
[[pk, 1], [km, 1], [pc, 1], [pk, 2], [kb, 2], [pl, 2]].forEach(([p, d], i) => out.push(`INSERT INTO event_sessions(event_id,packet_id,day,sort) VALUES(1,${p},${d},${i + 1});`));
let ch = 0;
lms.forEach((c, ci) => {
  out.push(`INSERT INTO courses(id,title,subject,grade,descr,icon,sort) VALUES(${ci + 1},${[c.title, c.subject, c.grade, c.descr, c.icon].map(e).join(',')},${ci + 1});`);
  c.chapters.forEach((b, bi) => {
    ch++; out.push(`INSERT INTO chapters(id,course_id,title,sort) VALUES(${ch},${ci + 1},${e(b.title)},${bi + 1});`);
    const st = (type, title, body, p, min, s) => out.push(`INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(${ch},${[type, title, body, p, min, s].map(e).join(',')});`);
    st('materi', b.materi[0], b.materi[1], null, 30, 1); st('contoh', b.contoh[0], b.contoh[1], null, 20, 2);
    st('latihan', 'Latihan', null, packet('Latihan - ' + b.title, c.subject, 'lms', 10, b.latihan), 0, 3);
    st('kuis', 'Kuis', null, packet('Kuis - ' + b.title, c.subject, 'lms', 10, b.kuis), 0, 4);
  });
});
writeFileSync(new URL('../contoh/isi-contoh.sql', import.meta.url), out.join('\n') + '\n');
const cnt = (a) => a.reduce((o, q) => (o[q.type] = (o[q.type] || 0) + 1, o), {}); const pos = (a) => a.filter((q) => q.type === 'pg').reduce((o, q) => (o[q.answer]++, o), [0, 0, 0, 0]);
console.log(qn, 'soal', cnt(mtk), pos(mtk), cnt(bin), pos(bin)); console.log('paket bawaan', cnt(kmtk), pos(kmtk), cnt(kbin), pos(kbin));
