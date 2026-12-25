// Paket bawaan ujian TKA: 30 soal per mapel. Urutan, bentuk soal, dan kompetensinya mengikuti contoh soal pada kerangka asesmen TKA SD.
// Kalimat, angka, bacaan, dan puisinya ditulis sendiri. Dipanggil oleh tools/seed.mjs.
export default ({ R, P, M, K: K0, G, S, BIL, GEO, DAT, PH, PN, PL, TI, TS, L1, L2, L3 }) => {
let kn = 0; const URUT = [[2, 0, 1], [0, 2, 1], [1, 0, 2], [0, 1, 2], [2, 1, 0], [1, 2, 0]], K = (st, rows, ...x) => K0(st, URUT[kn++ % 6].map((i) => rows[i]), ...x); // urutan pernyataan diacak tetap supaya pola kunci tidak tertebak
const T = (q, topic) => { q.topic = topic; return q; }, SS = ['Sesuai', 'Tidak Sesuai'];
const OP = 'Operasi pecahan dan desimal', OC = 'Operasi bilangan cacah', BD = 'Membandingkan dan mengurutkan pecahan', SN = 'Pecahan senilai', PD = 'Persen dan diskon', FK = 'FPB dan KPK', WB = 'Satuan waktu dan berat', SP = 'Satuan panjang', SV = 'Satuan volume', LK = 'Luas dan keliling', VO = 'Volume bangun ruang';
const mtk = [
/* 1 */ T(P(R`Hasil dari $\frac{2}{3} \times 6 - 1\frac{1}{4}$ adalah ....`, [R`$2\frac{3}{4}$`, R`$3\frac{1}{4}$`, R`$2\frac{1}{4}$`, R`$5\frac{1}{4}$`], BIL, PH, R`Kerjakan perkalian dulu: $\frac{2}{3} \times 6 = 4$. Lalu $4 - 1\frac{1}{4} = 2\frac{3}{4}$.`), OP),
/* 2 */ T(P(R`Kantin sekolah menyiapkan 3 jeriken es teh. Setiap jeriken berisi $2\frac{1}{2}$ liter. Setelah dipakai $1\frac{1}{2}$ liter, sisanya dituang sama banyak ke dalam 4 teko. Isi setiap teko adalah ....`, [R`$1\frac{1}{2}$ liter`, R`$1\frac{7}{8}$ liter`, R`$2$ liter`, R`$1\frac{1}{4}$ liter`], BIL, PL, R`Seluruhnya $3 \times 2\frac{1}{2} = 7\frac{1}{2}$ liter. Sisanya $7\frac{1}{2} - 1\frac{1}{2} = 6$ liter. Setiap teko $6 \div 4 = 1\frac{1}{2}$ liter.`), OP),
/* 3 */ T(K(R`Bu Rina memakai $\frac{3}{4}$ kg gula untuk membuat 3 loyang kue. Setiap loyang memerlukan gula yang sama banyak.`, [[R`Satu loyang kue memerlukan $\frac{1}{4}$ kg gula.`, 0], ['Delapan loyang kue memerlukan 2 kg gula.', 0], ['Lima loyang kue memerlukan 1 kg gula.', 1]], BIL, PN, R`Satu loyang $\frac{3}{4} \div 3 = \frac{1}{4}$ kg. Delapan loyang $8 \times \frac{1}{4} = 2$ kg. Lima loyang $5 \times \frac{1}{4} = 1\frac{1}{4}$ kg.`), OP),
/* 4 */ T(S(P('Balok kayu berbentuk kubus disusun seperti gambar. Jika susunan itu dilihat dari atas, banyak persegi yang tampak adalah ....', ['5 persegi', '8 persegi', '6 persegi', '3 persegi'], GEO, PN, 'Dari atas, setiap tumpukan tampak sebagai satu persegi. Ada 3 tumpukan di belakang dan 2 tumpukan di depan, jadi tampak 5 persegi.'), '[[kubus: 3,2,1;1,1,0]]'), 'Tampilan bangun ruang'),
/* 5 */ T(M('Satu karung kecil beras beratnya 2,5 kg. Berat yang sama dengan karung tersebut adalah ....', ['2.500 gram', '25 ons'], ['250 gram', '2 kg 50 gram'], GEO, PH, R`$2,5 \times 1.000 = 2.500$ gram dan $2,5 \times 10 = 25$ ons. Berat 2 kg 50 gram hanya 2.050 gram.`), WB),
/* 6 */ T(S(K('Diagram menunjukkan cara siswa kelas VI berangkat ke sekolah.', [['Banyak siswa kelas VI adalah 40 orang.', 0], ['Siswa yang bersepeda 3 orang lebih banyak daripada yang berjalan kaki.', 0], ['Siswa yang naik motor dan mobil lebih banyak daripada yang bersepeda.', 1]], DAT, PN, 'Jumlahnya 12 + 15 + 8 + 5 = 40. Selisih sepeda dan jalan kaki 15 - 12 = 3. Motor dan mobil berjumlah 13, lebih sedikit daripada 15.'), '[[batang: Cara berangkat ke sekolah (orang) | Jalan kaki=12, Sepeda=15, Motor=8, Mobil=5]]'), 'Diagram batang'),
/* 7 */ T(S(K('Piktogram menunjukkan telur yang terjual di warung Bu Wati selama tiga hari.', [['Telur yang terjual pada hari Selasa 35 butir.', 0], ['Penjualan hari Rabu 10 butir lebih banyak daripada hari Senin.', 0], ['Jumlah telur yang terjual selama tiga hari 120 butir.', 1]], DAT, PN, 'Senin 40 butir, Selasa 35 butir (setengah gambar berarti 5 butir), dan Rabu 50 butir. Jumlahnya 125 butir.'), '[[piktogram: Telur yang terjual | 10 butir | Senin=4, Selasa=3.5, Rabu=5]]'), 'Piktogram'),
/* 8 */ T(P(R`Aula sekolah berbentuk persegi panjang dengan panjang $19\frac{4}{5}$ m dan lebar $10\frac{1}{8}$ m. Taksiran luas aula yang paling dekat adalah ....`, [R`$200$ m$^{2}$`, R`$180$ m$^{2}$`, R`$220$ m$^{2}$`, R`$190$ m$^{2}$`], GEO, PN, R`Bulatkan $19\frac{4}{5}$ menjadi 20 dan $10\frac{1}{8}$ menjadi 10. Taksirannya $20 \times 10 = 200$ m$^{2}$.`), LK),
/* 9 */ T(S(P('Sebuah bak berbentuk kubus dengan panjang rusuk 60 cm terisi penuh air. Air itu dituang ke akuarium kosong seperti gambar sampai akuarium penuh. Sisa air di dalam bak adalah ....', ['56 liter', '160 liter', '66 liter', '46 liter'], GEO, PL, R`Volume bak $60 \times 60 \times 60 = 216.000$ cm$^{3}$ $= 216$ liter. Volume akuarium $80 \times 50 \times 40 = 160.000$ cm$^{3}$ $= 160$ liter. Sisanya $216 - 160 = 56$ liter.`), '[[balok: 80 cm | 50 cm | 40 cm]]'), VO),
/* 10 */ T(P('Rina bersepeda dari rumah ke sanggar tari dengan kecepatan rata-rata 12 km/jam. Ia tiba setelah 45 menit. Jarak rumah Rina ke sanggar tari adalah ....', ['9 km', '16 km', '8 km', '12 km'], GEO, PN, R`45 menit $= \frac{3}{4}$ jam. Jarak $= 12 \times \frac{3}{4} = 9$ km.`), 'Kecepatan'),
/* 11 */ T(K('Perkemahan pramuka dimulai hari Jumat, 12 Juni, pukul 14.00. Kegiatan itu berlangsung selama 2 hari 3 jam.', [['Perkemahan selesai pada hari Minggu, 14 Juni.', 0], ['Perkemahan selesai pada pukul 16.00.', 1], ['Lama perkemahan adalah 51 jam.', 0]], GEO, PN, R`Dua hari setelah Jumat, 12 Juni, adalah Minggu, 14 Juni. Tiga jam setelah pukul 14.00 adalah pukul 17.00. Lamanya $2 \times 24 + 3 = 51$ jam.`), WB),
/* 12 */ T(P('Paman membeli 5 buah melon yang beratnya sama. Melon itu ditimbang bersama keranjangnya dan beratnya 8 kg. Berat keranjang kosong 500 gram. Berat satu buah melon adalah ....', ['1,5 kg', '1,6 kg', '1,7 kg', '7,5 kg'], GEO, PN, R`Berat lima melon $8 - 0,5 = 7,5$ kg. Berat satu melon $7,5 \div 5 = 1,5$ kg.`), WB),
/* 13 */ T(K('Tangki air di sekolah berisi 1.200 liter air.', [['Isi tangki sama dengan 1,2 kiloliter.', 0], ['Isi tangki sama dengan 120 desiliter.', 1], ['Isi tangki sama dengan 120.000 mililiter.', 1]], GEO, PH, R`$1.200 \div 1.000 = 1,2$ kl. $1.200 \times 10 = 12.000$ dl. $1.200 \times 1.000 = 1.200.000$ ml.`), SV),
/* 14 */ T(S(M(R`Kotak pada gambar akan diisi kubus satuan yang panjang rusuknya 1 dm. Pernyataan yang benar adalah ....`, ['Lapisan paling bawah memuat 12 kubus satuan.', 'Kotak itu penuh jika diisi 24 kubus satuan.'], [R`Volume kotak adalah $9$ dm$^{3}$.`, 'Kubus satuan tersusun menjadi 3 lapis.'], GEO, PN, R`Lapisan bawah $4 \times 3 = 12$ kubus. Tinggi kotak 2 dm, jadi ada 2 lapis. Seluruhnya $12 \times 2 = 24$ kubus atau $24$ dm$^{3}$.`), '[[balok: 4 dm | 3 dm | 2 dm]]'), VO),
/* 15 */ T(S(K('Papan petunjuk di sebuah pertigaan memuat jarak ke tiga tempat.', [['Jarak ke stasiun sama dengan 1.200 meter.', 0], ['Pasar lebih dekat daripada perpustakaan.', 1], ['Selisih jarak stasiun dan pasar adalah 4 hektometer.', 0]], GEO, PH, 'Stasiun 1,2 km = 1.200 m. Perpustakaan 250 m, lebih dekat daripada pasar 800 m. Selisih stasiun dan pasar 1.200 - 800 = 400 m = 4 hm.'), '| Tempat | Jarak |\n| Perpustakaan | 250 m |\n| Pasar | 800 m |\n| Stasiun | 1,2 km |'), SP),
/* 16 */ T(P('Pak Joko mempunyai sebatang bambu sepanjang 6 meter. Bambu itu dipotong menjadi 4 bagian untuk tiang jemuran. Panjang setiap tiang 1 meter 25 sentimeter. Panjang sisa bambu adalah ....', ['100 cm', '125 cm', '75 cm', '50 cm'], GEO, PN, R`Panjang satu tiang 125 cm. Empat tiang $4 \times 125 = 500$ cm. Sisanya $600 - 500 = 100$ cm.`), SP),
/* 17 */ T(P('Kapal A berlabuh di pelabuhan setiap 12 hari. Kapal B berlabuh setiap 15 hari. Pada tanggal 1 Maret kedua kapal berlabuh bersama. Kedua kapal akan berlabuh bersama lagi pada tanggal ....', ['30 April', '30 Maret', '27 Maret', '1 Mei'], BIL, PL, 'KPK dari 12 dan 15 adalah 60. Maret mempunyai 31 hari, jadi 30 hari setelah 1 Maret adalah 31 Maret. Tiga puluh hari berikutnya adalah 30 April.'), FK),
/* 18 */ T(P(R`Diketahui $A = 1\frac{1}{2}$ dan $B = \frac{3}{4}$. Nilai $2 \times A - B$ adalah ....`, [R`$2\frac{1}{4}$`, R`$\frac{3}{4}$`, R`$1\frac{1}{2}$`, R`$3\frac{3}{4}$`], BIL, PH, R`$2 \times 1\frac{1}{2} = 3$. Lalu $3 - \frac{3}{4} = 2\frac{1}{4}$.`), OP),
/* 19 */ T(P(R`Gambar yang bagian diarsirnya lebih dari $\frac{2}{3}$ adalah ....`, ['[[pecahan: 3/4]]', '[[pecahan: 3/5]]', '[[pecahan: 5/8]]', '[[pecahan: 1/2]]'], BIL, PN, R`Samakan penyebut $\frac{3}{4} = \frac{9}{12}$ dan $\frac{2}{3} = \frac{8}{12}$. Jadi $\frac{3}{4}$ lebih dari $\frac{2}{3}$. Pecahan $\frac{3}{5}$, $\frac{5}{8}$, dan $\frac{1}{2}$ kurang dari $\frac{2}{3}$.`), BD),
/* 20 */ T(S(P('Kebun sekolah berbentuk persegi panjang seperti gambar. Sekeliling kebun dipasangi pagar, kecuali pintu masuk selebar 2 m. Panjang pagar yang diperlukan adalah ....', ['46 m', '48 m', '22 m', '50 m'], GEO, PN, R`Keliling $2 \times (15 + 9) = 48$ m. Pintu tidak dipagari, jadi $48 - 2 = 46$ m.`), '[[persegipanjang: 15 m | 9 m]]'), LK),
/* 21 */ T(P('Pak Danu akan mengemas 250 butir telur ke dalam kotak. Setiap kotak hanya muat 12 butir telur. Agar semua telur masuk ke kotak, paling sedikit kotak yang diperlukan adalah ....', ['21 kotak', '20 kotak', '22 kotak', '25 kotak'], BIL, PL, R`$250 \div 12 = 20$ sisa $10$. Sisa 10 butir tetap memerlukan satu kotak, jadi 21 kotak.`), OC),
/* 22 */ T(S(P('Gambar menunjukkan bagian dinding yang sudah dicat Tim Merah. Dinding Tim Biru dibagi menjadi 15 bagian yang sama. Agar kemajuannya sama dengan Tim Merah, bagian yang harus sudah dicat Tim Biru adalah ....', ['10 bagian', '9 bagian', '6 bagian', '12 bagian'], BIL, PN, R`Tim Merah mengecat $\frac{6}{9} = \frac{2}{3}$ bagian. Pecahan yang senilai dengan penyebut 15 adalah $\frac{10}{15}$.`), '[[pecahan: 6/9]]'), SN),
/* 23 */ T(P('Sebuah segi empat mempunyai ciri berikut.\n\n1. Keempat sisinya sama panjang.\n2. Sisi yang berhadapan sejajar.\n3. Sudutnya tidak ada yang siku-siku.\n\nBangun tersebut adalah ....', ['belah ketupat', 'persegi', 'jajar genjang', 'layang-layang'], GEO, PH, 'Segi empat dengan empat sisi sama panjang tanpa sudut siku-siku adalah belah ketupat. Persegi mempunyai sudut siku-siku.'), 'Sifat bangun datar'),
/* 24 */ T(P('Pertandingan persahabatan dimulai pukul 15.40. Pertandingan terdiri atas 3 babak, masing-masing 25 menit. Di antara dua babak ada istirahat 5 menit. Pertandingan selesai pada pukul ....', ['17.05', '17.10', '16.55', '17.00'], GEO, PL, R`Tiga babak $3 \times 25 = 75$ menit. Ada 2 kali istirahat, yaitu 10 menit. Jumlahnya 85 menit = 1 jam 25 menit. Pukul 15.40 ditambah 1 jam 25 menit adalah pukul 17.05.`), WB),
/* 25 */ T(S(P('Gambar menunjukkan lahan parkir mobil di depan balai desa. Mobil diparkir berjajar satu baris di sepanjang sisi 30 m. Setiap mobil memerlukan tempat selebar 250 cm. Paling banyak mobil yang dapat diparkir adalah ....', ['12 mobil', '15 mobil', '10 mobil', '6 mobil'], GEO, PN, R`$30$ m $= 3.000$ cm. $3.000 \div 250 = 12$ mobil.`), '[[persegipanjang: 30 m | 5 m]]'), SP),
/* 26 */ T(S(K('Lahan pada gambar dipakai untuk parkir motor. Setiap motor memerlukan tempat berukuran 2 m x 1 m.', [['Keliling lahan parkir adalah 32 m.', 0], [R`Luas lahan parkir adalah $60$ m$^{2}$.`, 0], ['Lahan itu cukup untuk 40 motor yang diparkir berdampingan.', 1]], GEO, PL, R`Keliling $2 \times (10 + 6) = 32$ m. Luas $10 \times 6 = 60$ m$^{2}$. Satu motor memerlukan $2$ m$^{2}$, jadi paling banyak $60 \div 2 = 30$ motor.`), '[[persegipanjang: 10 m | 6 m]]'), LK),
/* 27 */ T(S(P('Persentase bagian yang diarsir pada gambar adalah ....', [R`$35\%$`, R`$7\%$`, R`$65\%$`, R`$70\%$`], BIL, PH, R`Bagian yang diarsir $\frac{7}{20} = \frac{35}{100} = 35\%$.`), '[[pecahan: 7/20]]'), PD),
/* 28 */ T(K(R`Tio membaca buku cerita setebal 120 halaman. Hari pertama ia membaca $\frac{1}{4}$ bagian buku. Hari kedua ia membaca $\frac{1}{3}$ bagian buku.`, [['Hari pertama Tio membaca 30 halaman.', 0], ['Hari kedua Tio membaca lebih sedikit halaman daripada hari pertama.', 1], ['Halaman yang belum dibaca Tio adalah 40 halaman.', 1]], BIL, PN, R`Hari pertama $\frac{1}{4} \times 120 = 30$. Hari kedua $\frac{1}{3} \times 120 = 40$. Sisanya $120 - 30 - 40 = 50$ halaman.`), OP),
/* 29 */ T(S(M('Pernyataan yang sesuai dengan data tersebut adalah ....', ['Pertambahan tinggi terbesar terjadi dari minggu ke-2 ke minggu ke-3.', 'Dari minggu ke-1 sampai minggu ke-4, tinggi bibit bertambah 9 cm.'], ['Tinggi bibit bertambah sama banyak setiap minggu.', 'Tinggi pada minggu ke-3 dua kali tinggi pada minggu ke-2.'], DAT, PL, 'Pertambahannya 3 cm, 4 cm, lalu 2 cm. Dari 5 cm menjadi 14 cm berarti bertambah 9 cm. Dua kali 8 adalah 16, bukan 12.'), 'Kelompok Mawar mencatat tinggi bibit cabai setiap minggu.\n\n| Minggu ke- | Tinggi (cm) |\n| 1 | 5 |\n| 2 | 8 |\n| 3 | 12 |\n| 4 | 14 |'), 'Tabel data'),
/* 30 */ T(S(K('Berdasarkan tabel tersebut, perhatikan pernyataan berikut.', [['Tempe mengandung protein paling banyak.', 0], ['Satu porsi nasi dan satu porsi telur mengandung 270 kkal.', 0], ['Satu porsi telur dan satu porsi sayur mengandung energi lebih besar daripada satu porsi tempe.', 1]], DAT, PL, 'Protein tempe 14 g, paling banyak. Nasi dan telur 180 + 90 = 270 kkal. Telur dan sayur 90 + 40 = 130 kkal, lebih kecil daripada tempe 150 kkal.'), 'Tabel berikut dipakai kelas VI untuk menyusun menu bekal. Angkanya hanya contoh.\n\n| Makanan (1 porsi) | Energi (kkal) | Protein (g) |\n| Nasi | 180 | 3 |\n| Telur | 90 | 7 |\n| Tempe | 150 | 14 |\n| Sayur | 40 | 2 |'), 'Tabel data'),
];

const bin = [
/* 1-3 fabel */ ...G('k-landak', `**Landak yang Kesepian**

Lani si landak tinggal di tepi hutan jati. Ia rajin dan pandai menyimpan makanan. Namun, ia tidak mempunyai teman. Setiap hewan yang mendekat selalu pergi.

"Durimu tajam. Aku takut terluka," kata Kelinci suatu pagi.

Lani pulang dengan **kecil hati**. Seharian ia tidak keluar dari liangnya.

Malam harinya angin bertiup sangat dingin. Lani mendengar suara menggigil dari luar. Ternyata Kelinci tersesat. Bulunya basah terkena embun.

"Masuklah. Liangku hangat," kata Lani.

Kelinci ragu-ragu. Ia memandang duri di punggung Lani. Lani mengerti. Ia menidurkan durinya rapat ke badan. Setelah itu ia duduk di sudut agar Kelinci merasa aman. Ia juga membagikan ubi simpanannya.

"Durimu ternyata bisa tidur," kata Kelinci sambil tertawa.

"Duriku hanya bangun saat ada bahaya," jawab Lani.

Pagi harinya Kelinci pulang dengan selamat. Ia menceritakan kebaikan Lani kepada semua hewan. Sejak itu liang Lani selalu ramai. Kelinci datang paling awal. Ia membawa wortel segar untuk dimakan bersama. Lani pun tidak lagi makan sendirian di tepi hutan.`, [
    T(P('Hal yang dilakukan Lani agar Kelinci merasa aman adalah ....', ['menidurkan durinya dan duduk di sudut', 'keluar dari liang sampai pagi', 'mengantar Kelinci pulang malam itu juga', 'meminta hewan lain datang menemani'], TS, L1, 'Teks menyebutkan Lani menidurkan durinya rapat ke badan, lalu duduk di sudut.'), 'Informasi tersurat'),
    T(P('Makna ungkapan *kecil hati* dalam cerita tersebut adalah ....', ['merasa sedih dan kecewa', 'merasa sangat marah', 'mempunyai hati yang sempit', 'tidak suka berbagi'], TS, L2, 'Lani dijauhi Kelinci, lalu tidak keluar seharian. Hal itu menunjukkan ia sedih dan kecewa.'), 'Makna ungkapan'),
    T(K('Tentukan apakah kejadian sehari-hari berikut mirip dengan sikap Lani kepada Kelinci.', [['Dewi meminjamkan jas hujan kepada teman yang pernah mengejeknya.', 0], ['Rudi menolong adiknya setelah dijanjikan hadiah.', 1], ['Sinta menemani teman yang tersesat walaupun belum akrab.', 0]], TS, L3, 'Lani menolong hewan yang pernah menjauhinya dan tidak meminta balasan. Rudi menolong karena mengharapkan hadiah.', ['Mirip', 'Tidak Mirip']), 'Menghubungkan dengan pengalaman'),
  ]),
/* 4-6 informasi */ ...G('k-tempe', `**Dari Kedelai Menjadi Tempe**

Tempe adalah makanan asli Indonesia. Bahan utamanya kedelai. Tempe digemari karena murah, lezat, dan bergizi. Pembuatannya memerlukan kesabaran.

Mula-mula kedelai dicuci sampai bersih. Kedelai lalu direbus dan direndam semalam. Keesokan harinya kulit kedelai dikupas. Kedelai dikukus sampai empuk, kemudian didinginkan di atas tampah.

Setelah dingin, kedelai ditaburi ragi tempe. Ragi mengandung jamur yang baik. Kedelai dan ragi diaduk sampai rata. Campuran itu dibungkus daun pisang atau plastik. Bungkusnya diberi lubang kecil agar udara bisa masuk.

Bungkusan disimpan di tempat yang hangat. Jamur tumbuh menjadi benang putih yang halus. Benang itu mengikat butir kedelai sampai menyatu. Setelah kira-kira dua hari, tempe siap dimasak.

Kebersihan sangat penting dalam pembuatan tempe. Tangan dan alat harus bersih dan kering. Alat yang kotor dapat membuat tempe berbau busuk. Kedelai yang masih panas juga tidak boleh diberi ragi. Panas dapat mematikan jamurnya. Karena itu, pembuat tempe selalu bekerja dengan teliti dan sabar setiap hari.`, [
    T(M('Menurut teks, hal yang dapat menggagalkan pembuatan tempe adalah ....', ['menggunakan alat yang kotor', 'memberi ragi saat kedelai masih panas'], ['memberi lubang kecil pada bungkusnya', 'merendam kedelai selama satu malam'], TI, L1, 'Paragraf terakhir menyebut alat kotor membuat tempe busuk dan panas dapat mematikan jamur. Lubang kecil dan perendaman justru bagian dari caranya.'), 'Informasi tersurat'),
    T(P('Perhatikan bagan pembuatan tempe berikut.\n\n| Urutan | Kegiatan |\n| 1 | dicuci |\n| 2 | direbus dan direndam |\n| 3 | dikupas kulitnya |\n| 4 | .... |\n| 5 | ditaburi ragi |\n\nIsi yang tepat untuk urutan ke-4 adalah ....', ['dikukus dan didinginkan', 'dibungkus daun pisang', 'disimpan di tempat hangat', 'diaduk sampai rata'], TI, L1, 'Setelah kulitnya dikupas, kedelai dikukus sampai empuk, lalu didinginkan sebelum diberi ragi.'), 'Menyajikan kembali informasi'),
    T(P('Ide pokok paragraf keempat adalah ....', ['jamur menyatukan kedelai menjadi tempe', 'tempat penyimpanan harus luas', 'benang jamur berwarna putih', 'tempe dapat dimasak kapan saja'], TI, L2, 'Paragraf keempat menjelaskan tumbuhnya jamur yang mengikat butir kedelai sampai tempe siap dimasak.'), 'Ide pokok'),
  ]),
/* 7-9 cerita */ ...G('k-panggung', `**Giliranku di Panggung**

Namaku Damar. Besok aku membaca puisi pada acara perpisahan kakak kelas. Aku sudah hafal semua baitnya. Namun, perutku terasa mulas sejak sore.

"Bagaimana kalau aku lupa?" tanyaku kepada Ibu.

Ibu mengambil sebuah kotak dari lemari. Di dalamnya ada foto anak perempuan memegang mikrofon. Mata anak itu berkaca-kaca.

"Itu Ibu, kelas lima," kata Ibu. "Ibu lupa satu bait. Penonton diam. Lalu Bu Guru bertepuk tangan. Ibu menarik napas dan mulai lagi."

Aku memandang foto itu lama sekali.

Keesokan harinya namaku dipanggil. Kakiku gemetar menaiki tangga. Bait pertama lancar. Bait kedua juga lancar. Tiba-tiba kepalaku kosong. Semua mata menatapku.

Aku melihat Ibu di barisan belakang. Ibu menarik napas panjang sambil tersenyum. Aku ikut menarik napas. Bait ketiga pun kembali ke ingatanku.

Tepuk tangan terdengar ketika aku selesai. Aku turun dengan langkah ringan. Lututku tidak gemetar lagi.

Di rumah, Ibu menaruh fotoku di dalam kotak yang sama. Letaknya tepat di samping foto Ibu.`, [
    T(M('Hal yang terjadi ketika Damar berada di panggung adalah ....', ['Ia lupa sebentar setelah bait kedua.', 'Ia melihat Ibu di barisan belakang.'], ['Ibu naik ke panggung membantunya.', 'Bu Guru membacakan bait ketiga untuknya.'], TS, L1, 'Setelah bait kedua, kepala Damar kosong. Ia lalu melihat Ibu di barisan belakang dan ingat bait ketiga.'), 'Informasi tersurat'),
    T(P('Alasan Ibu menunjukkan foto lamanya kepada Damar adalah ....', ['agar Damar tahu bahwa lupa bisa diatasi', 'agar Damar meniru pakaian Ibu', 'karena Ibu ingin tampil lagi', 'karena Damar meminta melihat foto'], TS, L2, 'Ibu bercerita bahwa ia pernah lupa, lalu mencoba lagi. Cerita itu menenangkan Damar.'), 'Menyimpulkan isi cerita'),
    T(K('Tentukan kesesuaian perasaan Damar dengan peristiwa dalam cerita.', [['Damar cemas pada sore hari sebelum acara.', 0], ['Damar kecewa ketika turun dari panggung.', 1], ['Damar kesal melihat Ibu di antara penonton.', 1]], TS, L3, 'Perut mulas menunjukkan cemas. Langkah ringan menunjukkan lega. Senyum Ibu justru membantu Damar.', SS), 'Perasaan dan watak tokoh'),
  ]),
/* 10-12 surat */ ...G('k-surat', `Solo, 9 Februari 2026

Untuk sahabatku, Wulan

Hai, Wulan! Bagaimana kabarmu di Makassar? Semoga kamu sehat dan sudah kerasan di sekolah baru.

Aku punya kabar gembira. Kelas kita sekarang mempunyai pojok baca. Awalnya sudut kelas itu hanya berisi kursi rusak. Pak Guru mengajak kami membersihkannya. Dinding yang kusam kami cat biru. Kami lalu **menghimpun** buku bekas dari rumah. Dalam seminggu terkumpul delapan puluh buku.

Setiap istirahat ada petugas yang mencatat peminjam. Minggu ini giliranku. Ternyata pekerjaan itu tidak mudah. Ada buku yang terlambat kembali. Ada pula buku yang sampulnya sobek. Aku belajar menegur teman dengan sopan. Kami lalu menyampul semua buku bersama-sama.

Buku kesukaanmu, cerita tentang pelaut, paling sering dipinjam. Setiap kali melihatnya, aku teringat kamu. Dahulu kamu selalu membacakannya dengan suara lucu.

Apakah di sekolahmu juga ada pojok baca? Ceritakan kepadaku, ya. Kalau ada buku bagus dari Makassar, beri tahu aku judulnya. Nanti aku usulkan kepada Pak Guru.

Balas suratku segera. Salam untuk ayah dan ibumu.

Sahabatmu,

Laras`, [
    T(P('Kata *menghimpun* dalam surat tersebut dapat diganti dengan kata ....', ['mengumpulkan', 'menjual', 'membagikan', 'memperbaiki'], TI, L1, 'Buku bekas dari rumah dihimpun sehingga terkumpul delapan puluh buku. Jadi, menghimpun berarti mengumpulkan.'), 'Kosakata'),
    T(P('Isi utama surat Laras adalah ....', ['menceritakan pojok baca baru di kelasnya', 'meminta Wulan mengirim buku ke Solo', 'mengeluhkan teman yang merusak buku', 'mengajak Wulan pindah sekolah lagi'], TI, L2, 'Sebagian besar isi surat menceritakan pembuatan dan kegiatan pojok baca.'), 'Menyimpulkan isi teks'),
    T(K('Tentukan apakah tindakan berikut sesuai dengan sikap Laras saat menjadi petugas pojok baca.', [['Mengingatkan teman yang terlambat mengembalikan buku dengan kata yang baik.', 0], ['Memarahi teman di depan kelas karena buku sobek.', 1], ['Mengajak teman merawat barang milik bersama.', 0]], TI, L3, 'Laras belajar menegur dengan sopan dan menyampul buku bersama teman-temannya.', SS), 'Menghubungkan dengan pengalaman'),
  ]),
/* 13-15 informasi */ ...G('k-kali', `**Kampung di Tepi Sungai**

Sepuluh tahun lalu, sungai di Kampung Tirto dipenuhi sampah. Airnya hitam dan berbau. Warga membangun rumah **membelakangi** sungai. Tidak ada orang yang mau duduk di tepinya.

Pada suatu musim hujan, sungai itu meluap. Sampah menyumbat aliran air di bawah jembatan. Puluhan rumah terendam selama tiga hari. Sejak itu warga sadar bahwa mereka harus berubah.

Setiap Minggu pagi warga mengangkat sampah dari sungai. Anak-anak memasang papan larangan. Setiap gang kini mempunyai tempat sampah terpilah. Warga yang membuang sampah ke sungai wajib ikut membersihkan tepian selama sebulan.

Perubahannya terasa setelah dua tahun. Air sungai mulai jernih. Ikan kecil terlihat lagi di sela batu. Beberapa warga memindahkan pintu rumahnya agar menghadap sungai. Mereka menanam bunga di sepanjang tepian.

Sekarang tepi sungai menjadi tempat bermain dan berolahraga. Pada hari libur, banyak pengunjung datang untuk berfoto. Warga menjual makanan dan minuman kepada mereka. Banjir pun tidak pernah lagi masuk ke rumah. Sungai yang dahulu dihindari kini menjadi kebanggaan kampung.`, [
    T(P('Kata *membelakangi* dalam teks tersebut berarti ....', ['menempatkan bagian belakang ke arah', 'pindah menjauh dari', 'berjalan mundur ke arah', 'membangun di atas'], TI, L1, 'Rumah yang membelakangi sungai berarti bagian belakangnya menghadap ke sungai.'), 'Kosakata'),
    T(M('Simpulan yang sesuai dengan isi teks adalah ....', ['Kebiasaan warga memengaruhi keadaan sungai.', 'Sungai yang bersih menambah penghasilan warga.'], ['Banjir selalu terjadi setiap musim hujan.', 'Pengunjung membantu membersihkan sungai.'], TI, L2, 'Sungai membaik setelah kebiasaan warga berubah. Warga juga dapat berjualan kepada pengunjung.'), 'Menyimpulkan isi teks'),
    T(P('Pintu rumah beberapa warga dipindahkan menghadap sungai. Hal itu menunjukkan bahwa ....', ['sungai kini menjadi tempat yang disukai', 'jalan kampung sudah ditutup', 'rumah lama rusak terendam banjir', 'warga ingin mengawasi pengunjung'], TI, L2, 'Dahulu warga menghindari sungai. Setelah bersih, mereka ingin menghadap ke sungai.'), 'Perubahan tokoh dan latar'),
  ]),
/* 16-18 informasi dengan gambar */ ...G('k-tidur', `**Mengapa Kita Perlu Tidur Cukup?**

Setelah belajar dan bermain seharian, tubuh kita lelah. Tidur membuat tubuh beristirahat. Saat kita tidur, otak menyimpan pelajaran yang diterima pada siang hari. Karena itu, anak yang cukup tidur lebih mudah mengingat pelajaran.

Tidur juga membantu tubuh tumbuh. Luka kecil lebih cepat pulih. Tubuh pun lebih kuat melawan penyakit. Sebaliknya, anak yang kurang tidur mudah mengantuk dan sulit memusatkan perhatian.

Siswa kelas VI SD Melati ingin mengetahui kebiasaan tidurnya. Mereka mencatat lama tidur selama seminggu. Hasil catatan itu disajikan dalam diagram berikut.

[[batang: Lama tidur siswa kelas VI (orang) | 7 jam=4, 8 jam=8, 9 jam=14, 10 jam=6]]

Setelah membaca diagram itu, mereka membuat kesepakatan. Semua gawai disimpan satu jam sebelum tidur. Lampu kamar juga diredupkan. Buku pelajaran disiapkan sebelum malam agar pagi hari tidak terburu-buru.

Dua minggu kemudian mereka mencatat lagi. Anak yang tidur hanya tujuh jam tinggal satu orang. Guru mereka juga melihat perubahan. Kelas menjadi lebih bersemangat pada jam pertama. Tidak ada lagi siswa yang menguap sambil menulis.`, [
    T(P('Hal yang dilakukan otak saat kita tidur menurut teks adalah ....', ['menyimpan pelajaran', 'menyembuhkan luka', 'melawan penyakit', 'meredupkan cahaya'], TI, L1, 'Paragraf pertama menyebutkan bahwa otak menyimpan pelajaran yang diterima pada siang hari.'), 'Informasi tersurat'),
    T(P('Tujuan siswa menyimpan gawai satu jam sebelum tidur adalah agar ....', ['mereka dapat tidur lebih lama', 'gawai tidak cepat rusak', 'mereka sempat membuat diagram', 'guru tidak memarahi mereka'], TI, L2, 'Kesepakatan dibuat setelah mereka melihat data lama tidur. Hasilnya, siswa yang kurang tidur berkurang.'), 'Menyimpulkan isi teks'),
    T(K('Tentukan kesesuaian pernyataan berikut dengan diagram dan teks.', [['Diagram mendukung isi paragraf ketiga.', 0], ['Menurut diagram, paling banyak siswa tidur selama 9 jam.', 0], ['Diagram menunjukkan lama tidur setelah kesepakatan dibuat.', 1]], TI, L3, 'Diagram memuat catatan minggu pertama, sebelum kesepakatan. Batang tertinggi adalah 9 jam dengan 14 siswa.', SS), 'Menilai isi teks'),
  ]),
/* 19-21 cerita */ ...G('k-dompet', `**Dompet di Bangku Bus**

Aku dan Arga pulang naik bus kota. Bus itu hampir kosong. Di bangku depanku tergeletak sebuah dompet cokelat.

Arga membukanya. Matanya membesar. "Uangnya banyak! Cukup untuk membeli dua bola baru," bisiknya.

Aku melihat kartu di dalamnya. Ada foto seorang nenek. Di belakang foto terselip resep obat.

"Mungkin uang ini untuk menebus obat," kataku.

Arga terdiam. Ia menutup dompet itu perlahan. Kami lalu menyerahkannya kepada Pak Sopir. Pak Sopir mengenali foto itu.

"Beliau turun di halte pasar. Kita putar balik, ya," katanya. Penumpang lain mengangguk setuju.

Seorang nenek duduk di halte sambil menunduk. Tangannya mengaduk isi tas berkali-kali. Ketika melihat dompetnya, Nenek menangis. Ia menyodorkan selembar uang kepada kami.

"Tidak usah, Nek," kata Arga cepat. "Belikan obat saja."

Aku menoleh dan tersenyum. Di dalam bus, Arga duduk diam memandang ke luar jendela.

"Bola lama kita masih bisa ditambal," katanya kemudian.

Kami tertawa bersama. Sore itu kami tiba di rumah lebih lambat. Anehnya, aku tidak merasa lelah sedikit pun.`, [
    T(P('Benda yang membuat tokoh aku menduga uang itu untuk membeli obat adalah ....', ['resep di belakang foto', 'kartu nama sopir', 'botol obat di bangku', 'surat dari dokter hewan'], TS, L1, 'Di belakang foto nenek terselip resep obat.'), 'Informasi tersurat'),
    T(M('Watak Arga pada akhir cerita adalah ....', ['tidak mengharapkan imbalan', 'peduli kepada orang lain'], ['suka menyalahkan teman', 'mudah berputus asa'], TS, L2, 'Arga menolak uang dari Nenek dan memintanya dipakai membeli obat.'), 'Perasaan dan watak tokoh'),
    T(K('Tentukan apakah kejadian berikut mirip dengan peristiwa dalam cerita.', [['Beni menemukan jam tangan di kamar mandi sekolah, lalu menyerahkannya kepada guru.', 0], ['Tika menyimpan uang temuan sambil menunggu ada yang bertanya.', 1], ['Yoga mengejar pembeli yang meninggalkan uang kembalian.', 0]], TS, L3, 'Tokoh dalam cerita segera mengusahakan barang temuan kembali kepada pemiliknya. Tika hanya menyimpannya.', ['Mirip', 'Tidak Mirip']), 'Menghubungkan dengan pengalaman'),
  ]),
/* 22-24 informasi */ ...G('k-penyu', `**Pulang ke Pantai Kelahiran**

Penyu menghabiskan hampir seluruh hidupnya di laut. Namun, penyu betina selalu naik ke darat untuk bertelur. Banyak penyu kembali ke pantai tempat mereka menetas dahulu.

Penyu bertelur pada malam hari. Dengan sirip belakangnya, ia menggali lubang di pasir. Sekali bertelur, seekor penyu dapat mengeluarkan sekitar seratus butir telur. Lubang itu ditutup lagi dengan pasir. Setelah itu penyu kembali ke laut.

Kira-kira dua bulan kemudian telur menetas. Bayi penyu disebut tukik. Tukik merangkak menuju laut dengan mengikuti cahaya di atas air. Perjalanan itu berbahaya. Kepiting dan burung sudah menunggu. Lampu yang terang di pantai juga dapat membuat tukik salah arah.

Dahulu telur penyu di Pantai Sukamaju sering diambil untuk dijual. Penyu yang datang makin sedikit. Kini warga mengubah kebiasaan itu. Mereka memindahkan telur ke tempat yang aman. Lampu di tepi pantai dimatikan pada musim bertelur.

Tukik yang menetas dilepas bersama anak-anak sekolah. Setiap tahun jumlah sarang penyu bertambah. Warga yang dahulu mencari telur sekarang menjadi penjaganya.`, [
    T(P('Alat yang digunakan penyu untuk menggali lubang adalah ....', ['sirip belakang', 'sirip depan', 'mulut', 'tempurung'], TI, L1, 'Paragraf kedua menyebutkan penyu menggali lubang dengan sirip belakangnya.'), 'Informasi tersurat'),
    T(M('Perubahan yang terjadi di Pantai Sukamaju adalah ....', ['Pencari telur menjadi penjaga penyu.', 'Jumlah sarang penyu bertambah.'], ['Lampu pantai dibuat makin terang.', 'Penyu tidak lagi bertelur di pasir.'], TI, L2, 'Paragraf terakhir menyebut jumlah sarang bertambah dan pencari telur kini menjadi penjaga.'), 'Perubahan tokoh dan latar'),
    T(K('Tentukan kesesuaian antarbagian teks berikut.', [['Judul teks tidak cocok karena penyu tidak pernah naik ke darat.', 1], ['Mematikan lampu pantai sesuai dengan bahaya yang dijelaskan pada paragraf ketiga.', 0], ['Paragraf keempat bertentangan dengan paragraf kelima.', 1]], TI, L3, 'Paragraf keempat menjelaskan perubahan kebiasaan warga dan paragraf kelima menjelaskan hasilnya. Keduanya saling melengkapi.', SS), 'Menilai isi teks'),
  ]),
/* 25-27 puisi */ ...G('k-puisi', `**Sawah Bapak**

Pagi menyisir rambut padi
embun duduk di ujung daun
Bapak datang memanggul cangkul
bersiul kepada burung pipit

Matahari naik ke pundaknya
keringat jatuh, tanah meminumnya
aku membawa kendi dan nasi
menyusuri pematang yang licin

Kata Bapak, padi itu guru
makin berisi makin menunduk
kupandang tangannya yang retak
di sana tumbuh sepiring nasiku`, [
    T(M('Benda yang dibawa tokoh dalam puisi tersebut adalah ....', ['cangkul', 'kendi'], ['tikar', 'keranjang'], TS, L1, 'Bapak memanggul cangkul dan tokoh aku membawa kendi serta nasi.'), 'Kosakata'),
    T(P('Larik *matahari naik ke pundaknya* berarti ....', ['hari makin siang dan panas saat Bapak bekerja', 'Bapak menggendong lampu yang terang', 'matahari terbenam di belakang Bapak', 'Bapak beristirahat di tempat teduh'], TS, L2, 'Matahari yang naik menunjukkan hari makin siang. Panasnya terasa di pundak Bapak, lalu keringatnya jatuh.'), 'Makna dan suasana puisi'),
    T(P('Pesan yang disampaikan Bapak melalui *padi itu guru* adalah ....', ['orang yang berilmu sebaiknya rendah hati', 'setiap anak harus menjadi petani', 'padi perlu disiram setiap pagi', 'orang yang lelah boleh menunduk'], TS, L2, 'Padi yang makin berisi makin menunduk. Itu menggambarkan orang yang makin pandai, tetapi tetap rendah hati.'), 'Amanat'),
  ]),
/* 28-30 informasi dengan gambar */ ...G('k-air', `**Menampung Air Hujan**

Setiap musim kemarau, SD Harapan kekurangan air. Bak kamar mandi sering kosong. Tanaman di halaman pun layu. Padahal, pada musim hujan air melimpah dan terbuang ke selokan.

Pak Guru mengajak siswa menampung air hujan. Mereka memasang talang di tepi atap. Air mengalir dari talang ke pipa. Pipa itu diberi saringan agar daun tidak ikut masuk. Air lalu disimpan di dalam tangki besar yang tertutup. Tutup itu mencegah nyamuk bertelur.

Air hujan dari tangki tidak untuk diminum. Siswa memakainya untuk menyiram tanaman, mengepel lantai, dan membersihkan kamar mandi. Pemakaiannya dicatat setiap bulan seperti pada diagram berikut.

[[batang: Pemakaian air hujan dalam sebulan (tangki) | Kamar mandi=6, Tanaman=4, Lantai=2]]

Sekarang tagihan air sekolah berkurang. Halaman tetap hijau sampai akhir kemarau. Siswa juga mendapat tugas baru. Setiap Jumat mereka membersihkan talang dan saringan. Jika kotor, aliran air dapat tersumbat.

Warga di sekitar sekolah mulai meniru cara ini. Beberapa rumah sudah memasang tangki kecil di samping dapur. Mereka belajar langsung dari para siswa.`, [
    T(P('Kegunaan saringan pada pipa adalah ....', ['menahan daun agar tidak masuk', 'mencegah nyamuk bertelur', 'membuat air dapat diminum', 'mempercepat aliran air'], TI, L1, 'Paragraf kedua menyebutkan pipa diberi saringan agar daun tidak ikut masuk.'), 'Informasi tersurat'),
    T(K('Tentukan apakah kalimat berikut mendukung gagasan bahwa menampung air hujan bermanfaat bagi sekolah.', [['Tagihan air sekolah berkurang.', 0], ['Halaman tetap hijau sampai akhir kemarau.', 0], ['Air hujan mengalir dari talang ke pipa.', 1]], TI, L2, 'Kalimat tentang talang dan pipa menjelaskan cara kerja alat, bukan manfaatnya.', ['Mendukung', 'Tidak Mendukung']), 'Menyimpulkan isi teks'),
    T(K('Tentukan kesesuaian pernyataan berikut dengan diagram dan teks.', [['Kegiatan pada diagram sama dengan kegiatan yang disebut dalam teks.', 0], ['Menurut diagram, air paling banyak dipakai untuk menyiram tanaman.', 1], ['Diagram tidak memuat air minum karena air tangki tidak untuk diminum.', 0]], TI, L3, 'Diagram memuat kamar mandi, tanaman, dan lantai, sama dengan teks. Pemakaian terbanyak adalah kamar mandi, yaitu 6 tangki.', SS), 'Menilai isi teks'),
  ]),
];
// panjang bacaan menurut kerangka: 150-200 kata, kecuali puisi
for (const s of new Set(bin.map((q) => q.stimulus))) { const n = s.replace(/\[\[.*?\]\]/g, '').split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length, t = s.slice(0, 40).replace(/\n/g, ' '); if (process.env.KATA) console.log(n, t); if (!/Sawah Bapak/.test(s) && (n < 150 || n > 200)) console.log('PERIKSA panjang bacaan', n, t); }
return [mtk, bin];
};
