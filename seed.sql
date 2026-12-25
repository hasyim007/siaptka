-- Isi awal SIAP TKA. Dibuat otomatis oleh tools/seed.mjs. Jalankan SEKALI saja.
INSERT INTO packets(id,title,subject,kind,duration) VALUES(1,'Latihan Pengenalan Aplikasi','Latihan','latihan',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(1,1,'pg',NULL,NULL,'Soal latihan **pilihan ganda**. Pilih satu jawaban.

Warna bendera Indonesia adalah ....','["merah dan biru","putih dan hijau","merah dan putih","kuning dan merah"]','2','Klik lingkaran di sebelah kiri jawaban.','Latihan','Pemahaman',NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(1,2,'mcma',NULL,NULL,'Soal latihan **pilihan ganda kompleks**. Jawaban benar bisa lebih dari satu.

Hewan yang dapat terbang adalah ....

*Pilihlah semua jawaban yang benar!*','["merpati","kelelawar","kucing","ikan mas"]','[0,1]','Klik kotak untuk memilih. Klik sekali lagi untuk membatalkan.','Latihan','Pemahaman',NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(1,3,'kategori',NULL,NULL,'Soal latihan **kategori**.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Matahari terbit dari timur.","Satu minggu terdiri atas delapan hari."]}','[0,1]','Pilih satu kolom untuk setiap baris.','Latihan','Pemahaman',NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(1,4,'pg',NULL,'Rara menanam cabai di halaman rumah. Setiap sore ia menyiramnya bersama Ayah.','Bacaan berada di sebelah kiri (atau di atas pada HP).

Siapa yang menanam cabai?','["Tetangga","Ayah","Rara","Guru"]','2','Jawabannya ada pada kalimat pertama bacaan.','Latihan','Pemahaman',NULL);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(2,'Matematika - SD Sederajat (Paket 1)','Matematika','tka',75);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,1,'pg',NULL,NULL,'$2\frac{1}{2} - 0,75 + \frac{1}{4} = ....$','["$2\\frac{1}{4}$","$2$","$1\\frac{3}{4}$","$1\\frac{1}{2}$"]','1','Ubah ke desimal: $2,5 - 0,75 + 0,25 = 2$.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,2,'pg',NULL,NULL,'Urutan bilangan $\frac{3}{5}$; $0,55$; $65\%$; $\frac{1}{2}$ dari yang terkecil adalah ....','["$\\frac{1}{2}$; $0,55$; $\\frac{3}{5}$; $65\\%$","$65\\%$; $\\frac{3}{5}$; $0,55$; $\\frac{1}{2}$","$0,55$; $\\frac{1}{2}$; $\\frac{3}{5}$; $65\\%$","$\\frac{1}{2}$; $\\frac{3}{5}$; $0,55$; $65\\%$"]','0','Samakan ke desimal: $\frac{1}{2}=0,50$; $0,55$; $\frac{3}{5}=0,60$; $65\%=0,65$.','Bilangan','Penerapan','Membandingkan dan mengurutkan pecahan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,3,'pg',NULL,NULL,'Rani mempunyai pita sepanjang $3\frac{1}{2}$ meter. Sebanyak $1\frac{3}{4}$ meter dipakai untuk membungkus kado. Sisa pita dipotong-potong, masing-masing sepanjang $\frac{1}{4}$ meter. Banyak potongan pita yang diperoleh Rani adalah ....','["6 potong","8 potong","14 potong","7 potong"]','3','Sisa pita $3\frac{1}{2} - 1\frac{3}{4} = 1\frac{3}{4}$ meter. Banyak potongan $= \frac{7}{4} \div \frac{1}{4} = 7$.','Bilangan','Penalaran','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,4,'mcma',NULL,NULL,'Bilangan yang senilai dengan $\frac{6}{8}$ adalah ....

*Pilihlah semua jawaban yang benar!*','["$\\frac{3}{4}$","$0,68$","$75\\%$","$\\frac{5}{7}$","$\\frac{9}{12}$"]','[0,2,4]','$\frac{6}{8}$ disederhanakan menjadi $\frac{3}{4} = 0,75 = 75\%$. Pecahan $\frac{9}{12}$ juga sama dengan $\frac{3}{4}$.','Bilangan','Pemahaman','Pecahan senilai');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,5,'kategori',NULL,NULL,'Kebun Pak Karto ditanami 120 pohon. Sebanyak $\frac{1}{3}$ bagian adalah pohon mangga, $25\%$ pohon jambu, dan sisanya pohon rambutan.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Pohon mangga berjumlah 40 batang.","Pohon jambu lebih banyak daripada pohon mangga.","Pohon rambutan berjumlah 50 batang."]}','[0,1,0]','Mangga $\frac{1}{3} \times 120 = 40$. Jambu $25\% \times 120 = 30$. Rambutan $120 - 40 - 30 = 50$.','Bilangan','Penerapan','Persen dan diskon');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,6,'pg',NULL,NULL,'Bu Sari memiliki 48 pensil, 36 buku, dan 60 penghapus. Semua barang akan dimasukkan ke dalam paket hadiah dengan isi yang sama setiap paketnya. Paling banyak paket yang dapat dibuat Bu Sari adalah ....','["4 paket","24 paket","12 paket","6 paket"]','2','Banyak paket terbanyak adalah FPB dari 48, 36, dan 60, yaitu 12.','Bilangan','Penerapan','FPB dan KPK');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,7,'pg',NULL,NULL,'Tiga lampu hias menyala bersama pada awal pertunjukan. Lampu merah menyala setiap 12 detik, lampu hijau setiap 18 detik, dan lampu kuning setiap 24 detik. Ketiga lampu akan menyala bersama lagi setelah ....','["72 detik","36 detik","48 detik","144 detik"]','0','KPK dari 12, 18, dan 24 adalah 72.','Bilangan','Penerapan','FPB dan KPK');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,8,'pg',NULL,NULL,'Suhu di puncak gunung pada pagi hari $-3^{\circ}$C. Pada siang hari suhu naik $8^{\circ}$C, lalu pada malam hari turun $6^{\circ}$C. Suhu pada malam hari adalah ....','["$1^{\\circ}$C","$-5^{\\circ}$C","$-1^{\\circ}$C","$11^{\\circ}$C"]','2','$-3 + 8 - 6 = -1$. Jadi suhunya $-1^{\circ}$C.','Bilangan','Pemahaman','Bilangan bulat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,9,'pg',NULL,NULL,'Jarak dua kota pada peta adalah 4,5 cm. Peta tersebut berskala 1 : 2.000.000. Jarak sebenarnya kedua kota adalah ....','["900 km","45 km","9 km","90 km"]','3','$4,5 \times 2.000.000 = 9.000.000$ cm $= 90$ km.','Bilangan','Penerapan','Skala');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,10,'pg',NULL,NULL,'Perbandingan banyak kelereng Ali dan Bima adalah 3 : 5. Kelereng Bima 12 butir lebih banyak daripada kelereng Ali. Jumlah kelereng mereka adalah ....','["30 butir","48 butir","36 butir","60 butir"]','1','Selisih $5 - 3 = 2$ bagian $= 12$ butir, jadi 1 bagian $= 6$ butir. Jumlah $8 \times 6 = 48$ butir.','Bilangan','Penalaran','Perbandingan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,11,'pg','koperasi','Perhatikan daftar harga di koperasi sekolah berikut!

| Barang | Harga satuan |
| Buku tulis | Rp4.000 |
| Pensil | Rp2.500 |
| Penghapus | Rp1.500 |
| Penggaris | Rp3.500 |

Khusus pembelian paling sedikit 5 buku tulis, harga buku tulis mendapat potongan 10%.','Dina membeli 5 buku tulis dan 2 pensil. Uang yang harus dibayar Dina adalah ....','["Rp25.000","Rp20.000","Rp22.500","Rp23.000"]','3','Buku tulis $5 \times 4.000 = 20.000$, dipotong $10\%$ menjadi $18.000$. Pensil $2 \times 2.500 = 5.000$. Jumlahnya Rp23.000. Potongan hanya berlaku untuk buku tulis.','Bilangan','Penalaran','Persen dan diskon');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,12,'mcma','koperasi','Perhatikan daftar harga di koperasi sekolah berikut!

| Barang | Harga satuan |
| Buku tulis | Rp4.000 |
| Pensil | Rp2.500 |
| Penghapus | Rp1.500 |
| Penggaris | Rp3.500 |

Khusus pembelian paling sedikit 5 buku tulis, harga buku tulis mendapat potongan 10%.','Eko membawa uang Rp10.000. Barang yang dapat dibeli Eko dengan uang tersebut adalah ....

*Pilihlah semua jawaban yang benar!*','["2 penggaris, 1 pensil, dan 1 penghapus","2 buku tulis dan 1 penghapus","3 pensil dan 1 penggaris","1 buku tulis, 1 pensil, dan 1 penggaris"]','[1,3]','Dua buku tulis dan satu penghapus Rp9.500. Satu buku tulis, satu pensil, dan satu penggaris Rp10.000. Dua pilihan lainnya masing-masing Rp11.000 sehingga uang Eko kurang.','Bilangan','Penalaran','Soal cerita uang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,13,'kategori',NULL,NULL,'Perhatikan hasil hitung berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["$0,4 \\times 0,5 = 0,2$","$1,2 \\div 0,3 = 0,4$","$2,5 \\times 4 = 10$"]}','[0,1,0]','$1,2 \div 0,3 = 12 \div 3 = 4$, bukan $0,4$. Dua hasil lainnya benar.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,14,'pg',NULL,NULL,'Sebuah bus menempuh jarak 150 km dalam waktu 2 jam 30 menit. Kecepatan rata-rata bus tersebut adalah ....','["75 km/jam","65 km/jam","60 km/jam","50 km/jam"]','2','$150 \div 2,5 = 60$ km/jam.','Geometri dan Pengukuran','Penerapan','Kecepatan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,15,'pg',NULL,'[[persegipanjang: 12 m | 8 m]]','Kebun Pak Tono berbentuk persegi panjang seperti gambar. Di dalam kebun dibuat kolam ikan berbentuk persegi dengan panjang sisi 4 m. Luas kebun yang tidak menjadi kolam adalah ....','["$80$ m$^{2}$","$92$ m$^{2}$","$96$ m$^{2}$","$112$ m$^{2}$"]','0','Luas kebun $12 \times 8 = 96$. Luas kolam $4 \times 4 = 16$. Sisanya $96 - 16 = 80$ m$^{2}$.','Geometri dan Pengukuran','Penerapan','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,16,'pg',NULL,'[[segitiga: 10 cm | 6 cm]]','Luas segitiga pada gambar adalah ....','["$60$ cm$^{2}$","$30$ cm$^{2}$","$16$ cm$^{2}$","$32$ cm$^{2}$"]','1','Luas $= \frac{1}{2} \times 10 \times 6 = 30$ cm$^{2}$.','Geometri dan Pengukuran','Pemahaman','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,17,'pg',NULL,'[[balok: 50 cm | 30 cm | 40 cm]]','Akuarium berbentuk balok seperti gambar diisi air sebanyak $\frac{3}{4}$ bagian. Volume air di dalam akuarium adalah ....','["45 liter","60 liter","15 liter","450 liter"]','0','Volume $50 \times 30 \times 40 = 60.000$ cm$^{3}$ $= 60$ liter. Air $\frac{3}{4} \times 60 = 45$ liter.','Geometri dan Pengukuran','Penalaran','Volume bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,18,'mcma',NULL,NULL,'Pernyataan yang benar tentang jajar genjang adalah ....

*Pilihlah semua jawaban yang benar!*','["Memiliki empat sumbu simetri lipat.","Sisi yang berhadapan sama panjang.","Sudut yang berhadapan sama besar.","Semua sudutnya pasti siku-siku."]','[1,2]','Jajar genjang memiliki dua pasang sisi sejajar yang sama panjang dan sudut berhadapan yang sama besar. Sudutnya tidak harus siku-siku.','Geometri dan Pengukuran','Pemahaman','Sifat bangun datar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,19,'kategori',NULL,NULL,'Perhatikan sudut terkecil yang dibentuk jarum panjang dan jarum pendek jam.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Pukul 03.00 membentuk sudut siku-siku.","Pukul 02.00 membentuk sudut lancip.","Pukul 05.00 membentuk sudut $120^{\\circ}$."]}','[0,0,1]','Setiap angka berjarak $30^{\circ}$. Pukul 03.00 = $90^{\circ}$, pukul 02.00 = $60^{\circ}$, dan pukul 05.00 = $150^{\circ}$.','Geometri dan Pengukuran','Penerapan','Sudut');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,20,'pg',NULL,NULL,'Lapangan sekolah berbentuk persegi panjang dengan panjang 40 m dan lebar 25 m. Budi berlari mengelilingi lapangan sebanyak 3 putaran. Jarak yang ditempuh Budi adalah ....','["130 m","195 m","3.000 m","390 m"]','3','Keliling $2 \times (40 + 25) = 130$ m. Tiga putaran $= 390$ m.','Geometri dan Pengukuran','Penerapan','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,21,'pg',NULL,NULL,'Kotak berbentuk kubus dengan panjang rusuk 6 cm akan diisi penuh dengan kubus kecil berusuk 2 cm. Banyak kubus kecil yang diperlukan adalah ....','["36 buah","27 buah","9 buah","18 buah"]','1','Setiap rusuk memuat $6 \div 2 = 3$ kubus kecil, sehingga $3 \times 3 \times 3 = 27$.','Geometri dan Pengukuran','Penalaran','Volume bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,22,'pg',NULL,NULL,'Kereta berangkat dari Solo pukul 07.45 dan tiba di tujuan pukul 10.20. Lama perjalanan kereta tersebut adalah ....','["3 jam 35 menit","2 jam 45 menit","2 jam 35 menit","2 jam 25 menit"]','2','Dari 07.45 ke 09.45 adalah 2 jam, lalu ke 10.20 adalah 35 menit.','Geometri dan Pengukuran','Pemahaman','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,23,'mcma',NULL,NULL,'Berat yang sama dengan 2,5 kg adalah ....

*Pilihlah semua jawaban yang benar!*','["25 hektogram","0,25 kuintal","2.500 gram","250 gram"]','[0,2]','1 kg = 1.000 gram = 10 hektogram, jadi 2,5 kg = 2.500 gram = 25 hektogram. Adapun 0,25 kuintal = 25 kg.','Geometri dan Pengukuran','Pemahaman','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,24,'pg',NULL,NULL,'Papan nama sekolah tersusun dari persegi panjang berukuran 10 dm × 6 dm dan segitiga di atasnya. Alas segitiga sama dengan panjang papan dan tingginya 4 dm. Luas papan nama tersebut adalah ....','["$100$ dm$^{2}$","$80$ dm$^{2}$","$70$ dm$^{2}$","$60$ dm$^{2}$"]','1','Persegi panjang $10 \times 6 = 60$. Segitiga $\frac{1}{2} \times 10 \times 4 = 20$. Jumlahnya $80$ dm$^{2}$.','Geometri dan Pengukuran','Penalaran','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,25,'kategori',NULL,NULL,'Perhatikan ciri-ciri bangun ruang berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Kubus memiliki 12 rusuk.","Balok memiliki 8 sisi.","Prisma segitiga memiliki 6 titik sudut."]}','[0,1,0]','Balok memiliki 6 sisi, 12 rusuk, dan 8 titik sudut. Pernyataan lainnya benar.','Geometri dan Pengukuran','Pemahaman','Sifat bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,26,'pg','perpus','Diagram berikut menunjukkan banyak pengunjung perpustakaan sekolah selama lima hari.

[[batang: Pengunjung perpustakaan (orang) | Senin=35, Selasa=20, Rabu=45, Kamis=30, Jumat=40]]','Selisih pengunjung terbanyak dan pengunjung tersedikit adalah ....','["25 orang","10 orang","20 orang","15 orang"]','0','Terbanyak 45 orang (Rabu), tersedikit 20 orang (Selasa). Selisihnya 25 orang.','Data','Pemahaman','Diagram batang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,27,'pg','perpus','Diagram berikut menunjukkan banyak pengunjung perpustakaan sekolah selama lima hari.

[[batang: Pengunjung perpustakaan (orang) | Senin=35, Selasa=20, Rabu=45, Kamis=30, Jumat=40]]','Rata-rata pengunjung perpustakaan setiap hari adalah ....','["30 orang","35 orang","40 orang","34 orang"]','3','$(35 + 20 + 45 + 30 + 40) \div 5 = 170 \div 5 = 34$.','Data','Penerapan','Rata-rata dan modus');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,28,'mcma','perpus','Diagram berikut menunjukkan banyak pengunjung perpustakaan sekolah selama lima hari.

[[batang: Pengunjung perpustakaan (orang) | Senin=35, Selasa=20, Rabu=45, Kamis=30, Jumat=40]]','Pernyataan yang sesuai dengan diagram tersebut adalah ....

*Pilihlah semua jawaban yang benar!*','["Pengunjung terbanyak datang pada hari Rabu.","Banyak pengunjung selalu naik setiap hari.","Jumlah pengunjung Senin dan Kamis lebih banyak daripada pengunjung Rabu.","Jumlah seluruh pengunjung lebih dari 175 orang."]','[0,2]','Senin dan Kamis berjumlah 65 orang, lebih banyak dari 45. Jumlah seluruhnya 170 orang. Pengunjung turun pada hari Selasa dan Kamis.','Data','Penalaran','Diagram batang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,29,'kategori',NULL,'[[piktogram: Hasil panen mangga | 5 kg | Pak Adi=6, Pak Budi=4, Pak Catur=8]]','Berdasarkan piktogram tersebut, perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Panen mangga Pak Budi 20 kg.","Panen Pak Catur dua kali panen Pak Budi.","Jumlah panen ketiganya 85 kg."]}','[0,0,1]','Pak Adi 30 kg, Pak Budi 20 kg, dan Pak Catur 40 kg. Jumlahnya 90 kg.','Data','Penerapan','Piktogram');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(2,30,'pg',NULL,'Hasil ulangan Matematika kelas VI disajikan pada tabel berikut.

| Nilai | Banyak siswa |
| 70 | 4 |
| 80 | 10 |
| 90 | 6 |
| 100 | 5 |','Banyak siswa yang memperoleh nilai lebih dari 80 adalah ....','["21 siswa","5 siswa","11 siswa","6 siswa"]','2','Nilai 90 diperoleh 6 siswa dan nilai 100 diperoleh 5 siswa, sehingga 6 + 5 = 11 siswa.','Data','Pemahaman','Tabel data');
INSERT INTO packets(id,title,subject,kind,duration) VALUES(3,'Survei Karakter','Survei Karakter','survei',20);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(3,1,'skala',NULL,NULL,'Seberapa sering kamu melakukan hal berikut?','{"cols":["Tidak Pernah","Jarang","Sering","Selalu"],"rows":["Berdoa sebelum memulai kegiatan.","Mengucapkan terima kasih kepada orang yang membantu.","Mengakui kesalahan meskipun tidak ada yang melihat."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(3,2,'skala',NULL,NULL,'Seberapa sering kamu melakukan hal berikut di sekolah?','{"cols":["Tidak Pernah","Jarang","Sering","Selalu"],"rows":["Membantu teman yang kesulitan belajar.","Mengerjakan bagian tugasku dalam kerja kelompok.","Mendengarkan pendapat teman sampai selesai."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(3,3,'skala',NULL,NULL,'Seberapa setuju kamu dengan pernyataan berikut?','{"cols":["Sangat Tidak Setuju","Tidak Setuju","Setuju","Sangat Setuju"],"rows":["Aku senang berteman dengan siapa saja, termasuk yang berbeda agama.","Aku ingin mengenal budaya dari daerah lain.","Pendapat yang berbeda perlu dihargai."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(3,4,'skala',NULL,NULL,'Seberapa sering kamu melakukan hal berikut?','{"cols":["Tidak Pernah","Jarang","Sering","Selalu"],"rows":["Mengatur sendiri waktu belajarku.","Berusaha menyelesaikan tugas yang sulit sebelum meminta bantuan.","Memeriksa kembali pekerjaanku sebelum dikumpulkan."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(3,5,'skala',NULL,NULL,'Seberapa sering kamu melakukan hal berikut?','{"cols":["Tidak Pernah","Jarang","Sering","Selalu"],"rows":["Bertanya jika ada hal yang belum kupahami.","Mencari cara lain ketika cara pertama tidak berhasil.","Memeriksa apakah sebuah kabar benar sebelum menceritakannya."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(3,6,'skala',NULL,NULL,'Seberapa setuju kamu dengan pernyataan berikut?','{"cols":["Sangat Tidak Setuju","Tidak Setuju","Setuju","Sangat Setuju"],"rows":["Aku suka membuat karya dengan caraku sendiri.","Menjaga kebersihan sekolah adalah tugas semua orang.","Aku merasa bangga menjadi anak Indonesia."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(4,'Bahasa Indonesia - SD Sederajat (Paket 1)','Bahasa Indonesia','tka',75);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,1,'pg','bakau','**Benteng Hijau di Tepi Laut**

Hutan bakau tumbuh di daerah pantai yang berlumpur. Akarnya mencuat di atas tanah dan saling bersilangan. Akar itu menahan lumpur sehingga pantai tidak mudah terkikis ombak.

Hutan bakau juga menjadi rumah bagi banyak hewan. Ikan kecil, udang, dan kepiting berlindung di sela-sela akarnya. Burung bangau membuat sarang di dahan yang tinggi. Karena itu, nelayan di sekitar hutan bakau biasanya mendapat tangkapan yang baik.

Sayangnya, sebagian hutan bakau ditebang untuk dijadikan tambak. Di beberapa desa, air laut mulai masuk ke permukiman setelah hutan bakaunya hilang. Kini warga desa bersama para pelajar menanam kembali bibit bakau setiap awal musim hujan.','Fungsi akar bakau menurut teks tersebut adalah ....','["menyerap garam dari air laut","menahan lumpur agar pantai tidak terkikis","menjadi bahan bangunan tambak","menghalangi ikan masuk ke pantai"]','1','Paragraf pertama menyebutkan bahwa akar bakau menahan lumpur sehingga pantai tidak mudah terkikis.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,2,'pg','bakau','**Benteng Hijau di Tepi Laut**

Hutan bakau tumbuh di daerah pantai yang berlumpur. Akarnya mencuat di atas tanah dan saling bersilangan. Akar itu menahan lumpur sehingga pantai tidak mudah terkikis ombak.

Hutan bakau juga menjadi rumah bagi banyak hewan. Ikan kecil, udang, dan kepiting berlindung di sela-sela akarnya. Burung bangau membuat sarang di dahan yang tinggi. Karena itu, nelayan di sekitar hutan bakau biasanya mendapat tangkapan yang baik.

Sayangnya, sebagian hutan bakau ditebang untuk dijadikan tambak. Di beberapa desa, air laut mulai masuk ke permukiman setelah hutan bakaunya hilang. Kini warga desa bersama para pelajar menanam kembali bibit bakau setiap awal musim hujan.','Ide pokok paragraf kedua adalah ....','["kepiting berlindung di sela akar bakau","burung bangau bersarang di dahan tinggi","hutan bakau menjadi tempat hidup banyak hewan","nelayan menangkap ikan di hutan bakau"]','2','Kalimat pertama paragraf kedua memuat gagasan utama. Kalimat lain menjelaskannya.','Teks Informasi','Memahami tersurat','Ide pokok');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,3,'pg','bakau','**Benteng Hijau di Tepi Laut**

Hutan bakau tumbuh di daerah pantai yang berlumpur. Akarnya mencuat di atas tanah dan saling bersilangan. Akar itu menahan lumpur sehingga pantai tidak mudah terkikis ombak.

Hutan bakau juga menjadi rumah bagi banyak hewan. Ikan kecil, udang, dan kepiting berlindung di sela-sela akarnya. Burung bangau membuat sarang di dahan yang tinggi. Karena itu, nelayan di sekitar hutan bakau biasanya mendapat tangkapan yang baik.

Sayangnya, sebagian hutan bakau ditebang untuk dijadikan tambak. Di beberapa desa, air laut mulai masuk ke permukiman setelah hutan bakaunya hilang. Kini warga desa bersama para pelajar menanam kembali bibit bakau setiap awal musim hujan.','Mengapa air laut masuk ke permukiman di beberapa desa?','["Tidak ada lagi hutan bakau yang menahan ombak.","Warga menanam bakau pada musim hujan.","Lumpur di pantai semakin tebal.","Nelayan terlalu banyak menangkap ikan."]','0','Air laut masuk setelah hutan bakau hilang. Artinya, pelindung pantai sudah tidak ada.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,4,'kategori','bakau','**Benteng Hijau di Tepi Laut**

Hutan bakau tumbuh di daerah pantai yang berlumpur. Akarnya mencuat di atas tanah dan saling bersilangan. Akar itu menahan lumpur sehingga pantai tidak mudah terkikis ombak.

Hutan bakau juga menjadi rumah bagi banyak hewan. Ikan kecil, udang, dan kepiting berlindung di sela-sela akarnya. Burung bangau membuat sarang di dahan yang tinggi. Karena itu, nelayan di sekitar hutan bakau biasanya mendapat tangkapan yang baik.

Sayangnya, sebagian hutan bakau ditebang untuk dijadikan tambak. Di beberapa desa, air laut mulai masuk ke permukiman setelah hutan bakaunya hilang. Kini warga desa bersama para pelajar menanam kembali bibit bakau setiap awal musim hujan.','Perhatikan pernyataan berikut berdasarkan isi teks.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Nelayan mendapat manfaat dari hutan bakau.","Semua hutan bakau sudah menjadi tambak.","Pelajar ikut memulihkan hutan bakau."]}','[0,1,0]','Teks menyebut hanya sebagian hutan bakau yang ditebang, bukan semuanya.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,5,'pg','bakau','**Benteng Hijau di Tepi Laut**

Hutan bakau tumbuh di daerah pantai yang berlumpur. Akarnya mencuat di atas tanah dan saling bersilangan. Akar itu menahan lumpur sehingga pantai tidak mudah terkikis ombak.

Hutan bakau juga menjadi rumah bagi banyak hewan. Ikan kecil, udang, dan kepiting berlindung di sela-sela akarnya. Burung bangau membuat sarang di dahan yang tinggi. Karena itu, nelayan di sekitar hutan bakau biasanya mendapat tangkapan yang baik.

Sayangnya, sebagian hutan bakau ditebang untuk dijadikan tambak. Di beberapa desa, air laut mulai masuk ke permukiman setelah hutan bakaunya hilang. Kini warga desa bersama para pelajar menanam kembali bibit bakau setiap awal musim hujan.','Judul "Benteng Hijau di Tepi Laut" tepat untuk teks tersebut karena ....','["hutan bakau dibangun oleh para prajurit","pantai dipagari tembok berwarna hijau","hutan bakau sulit dimasuki manusia","hutan bakau melindungi pantai seperti benteng"]','3','Kata benteng menggambarkan pelindung, dan hijau menggambarkan tumbuhan bakau.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,6,'pg','payung','**Payung Kakek**

Hujan turun deras saat bel pulang berbunyi. Teman-teman Nara sudah dijemput. Nara berdiri di teras sekolah sambil memandangi jalan.

Dari kejauhan tampak Kakek berjalan pelan. Tangannya menggenggam payung hitam yang sudah tua. Salah satu rusuknya bengkok dan kainnya bertambal.

"Kek, payungnya sudah jelek. Nanti diejek teman," bisik Nara.

Kakek tersenyum. "Payung ini dulu memayungi ibumu setiap pulang sekolah. Rusuknya bengkok karena menahan angin, supaya ibumu tetap kering."

Nara terdiam. Ia melihat bahu kiri Kakek basah kuyup, sedangkan tubuhnya sendiri tidak terkena setetes air pun. Perlahan Nara menggeser gagang payung ke arah Kakek, lalu memeluk lengannya.

"Besok Nara saja yang membawa payungnya, ya, Kek."','Tokoh yang menjemput Nara adalah ....','["Kakek","Ayah","Teman","Ibu"]','0','Pada paragraf kedua, Kakek datang membawa payung untuk menjemput Nara.','Teks Sastra','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,7,'pg','payung','**Payung Kakek**

Hujan turun deras saat bel pulang berbunyi. Teman-teman Nara sudah dijemput. Nara berdiri di teras sekolah sambil memandangi jalan.

Dari kejauhan tampak Kakek berjalan pelan. Tangannya menggenggam payung hitam yang sudah tua. Salah satu rusuknya bengkok dan kainnya bertambal.

"Kek, payungnya sudah jelek. Nanti diejek teman," bisik Nara.

Kakek tersenyum. "Payung ini dulu memayungi ibumu setiap pulang sekolah. Rusuknya bengkok karena menahan angin, supaya ibumu tetap kering."

Nara terdiam. Ia melihat bahu kiri Kakek basah kuyup, sedangkan tubuhnya sendiri tidak terkena setetes air pun. Perlahan Nara menggeser gagang payung ke arah Kakek, lalu memeluk lengannya.

"Besok Nara saja yang membawa payungnya, ya, Kek."','Mengapa bahu kiri Kakek basah kuyup?','["Kakek menunggu Nara di jalan sejak pagi.","Kakek mengarahkan payung lebih banyak kepada Nara.","Payung Kakek terbang tertiup angin.","Kakek lupa membuka payungnya."]','1','Nara tetap kering, sedangkan bahu Kakek basah. Artinya, payung lebih banyak menaungi Nara.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,8,'pg','payung','**Payung Kakek**

Hujan turun deras saat bel pulang berbunyi. Teman-teman Nara sudah dijemput. Nara berdiri di teras sekolah sambil memandangi jalan.

Dari kejauhan tampak Kakek berjalan pelan. Tangannya menggenggam payung hitam yang sudah tua. Salah satu rusuknya bengkok dan kainnya bertambal.

"Kek, payungnya sudah jelek. Nanti diejek teman," bisik Nara.

Kakek tersenyum. "Payung ini dulu memayungi ibumu setiap pulang sekolah. Rusuknya bengkok karena menahan angin, supaya ibumu tetap kering."

Nara terdiam. Ia melihat bahu kiri Kakek basah kuyup, sedangkan tubuhnya sendiri tidak terkena setetes air pun. Perlahan Nara menggeser gagang payung ke arah Kakek, lalu memeluk lengannya.

"Besok Nara saja yang membawa payungnya, ya, Kek."','Perubahan perasaan Nara dalam cerita tersebut adalah dari ....','["sedih menjadi kecewa","takut menjadi berani","gembira menjadi marah","malu menjadi sayang dan menghargai"]','3','Awalnya Nara malu dengan payung tua. Setelah mendengar cerita Kakek, ia memeluk lengan Kakek.','Teks Sastra','Memahami tersirat','Perasaan dan watak tokoh');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,9,'mcma','payung','**Payung Kakek**

Hujan turun deras saat bel pulang berbunyi. Teman-teman Nara sudah dijemput. Nara berdiri di teras sekolah sambil memandangi jalan.

Dari kejauhan tampak Kakek berjalan pelan. Tangannya menggenggam payung hitam yang sudah tua. Salah satu rusuknya bengkok dan kainnya bertambal.

"Kek, payungnya sudah jelek. Nanti diejek teman," bisik Nara.

Kakek tersenyum. "Payung ini dulu memayungi ibumu setiap pulang sekolah. Rusuknya bengkok karena menahan angin, supaya ibumu tetap kering."

Nara terdiam. Ia melihat bahu kiri Kakek basah kuyup, sedangkan tubuhnya sendiri tidak terkena setetes air pun. Perlahan Nara menggeser gagang payung ke arah Kakek, lalu memeluk lengannya.

"Besok Nara saja yang membawa payungnya, ya, Kek."','Sikap Kakek yang terlihat dalam cerita adalah ....

*Pilihlah semua jawaban yang benar!*','["suka menyombongkan barangnya","mudah tersinggung","sabar menghadapi ucapan Nara","menyayangi keluarganya"]','[2,3]','Kakek tersenyum saat payungnya disebut jelek dan rela bahunya basah demi Nara.','Teks Sastra','Memahami tersirat','Perasaan dan watak tokoh');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,10,'pg','payung','**Payung Kakek**

Hujan turun deras saat bel pulang berbunyi. Teman-teman Nara sudah dijemput. Nara berdiri di teras sekolah sambil memandangi jalan.

Dari kejauhan tampak Kakek berjalan pelan. Tangannya menggenggam payung hitam yang sudah tua. Salah satu rusuknya bengkok dan kainnya bertambal.

"Kek, payungnya sudah jelek. Nanti diejek teman," bisik Nara.

Kakek tersenyum. "Payung ini dulu memayungi ibumu setiap pulang sekolah. Rusuknya bengkok karena menahan angin, supaya ibumu tetap kering."

Nara terdiam. Ia melihat bahu kiri Kakek basah kuyup, sedangkan tubuhnya sendiri tidak terkena setetes air pun. Perlahan Nara menggeser gagang payung ke arah Kakek, lalu memeluk lengannya.

"Besok Nara saja yang membawa payungnya, ya, Kek."','Amanat yang paling sesuai dengan cerita tersebut adalah ....','["Pilihlah teman yang tidak suka mengejek.","Jangan pulang sekolah ketika hujan turun.","Hargailah pengorbanan orang yang menyayangi kita.","Belilah payung baru sebelum musim hujan."]','2','Payung tua melambangkan pengorbanan Kakek. Nara belajar menghargainya.','Teks Sastra','Evaluasi dan apresiasi','Amanat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,11,'pg','banksampah','**Menabung Sampah di Sekolah**

Setiap Jumat pagi, halaman SD Tunas Harapan ramai oleh siswa yang membawa kantong berisi sampah kering. Sampah itu ditimbang, dicatat, lalu disimpan sebagai tabungan.

| Jenis sampah | Harga per kg |
| Botol plastik | Rp3.000 |
| Kertas | Rp2.000 |
| Kaleng | Rp8.000 |

Bank sampah ini dimulai dua tahun lalu. Saat itu tempat pembuangan di belakang sekolah selalu penuh. Setelah ada bank sampah, sampah yang dibuang berkurang separuhnya.

Uang tabungan dibagikan pada akhir semester. Sebagian siswa memakainya untuk membeli alat tulis. Sampah basah, seperti sisa makanan dan daun, tidak diterima. Sampah tersebut dimasukkan ke lubang kompos di kebun sekolah.','Kegiatan bank sampah di SD Tunas Harapan dilaksanakan setiap ....','["Senin pagi","akhir semester","awal bulan","Jumat pagi"]','3','Kalimat pertama menyebutkan setiap Jumat pagi.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,12,'pg','banksampah','**Menabung Sampah di Sekolah**

Setiap Jumat pagi, halaman SD Tunas Harapan ramai oleh siswa yang membawa kantong berisi sampah kering. Sampah itu ditimbang, dicatat, lalu disimpan sebagai tabungan.

| Jenis sampah | Harga per kg |
| Botol plastik | Rp3.000 |
| Kertas | Rp2.000 |
| Kaleng | Rp8.000 |

Bank sampah ini dimulai dua tahun lalu. Saat itu tempat pembuangan di belakang sekolah selalu penuh. Setelah ada bank sampah, sampah yang dibuang berkurang separuhnya.

Uang tabungan dibagikan pada akhir semester. Sebagian siswa memakainya untuk membeli alat tulis. Sampah basah, seperti sisa makanan dan daun, tidak diterima. Sampah tersebut dimasukkan ke lubang kompos di kebun sekolah.','Alasan utama sekolah memulai bank sampah adalah ....','["kebun sekolah memerlukan kompos","harga kaleng sedang naik","tempat pembuangan sekolah selalu penuh","siswa kekurangan alat tulis"]','2','Teks menghubungkan awal bank sampah dengan tempat pembuangan yang selalu penuh.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,13,'pg','banksampah','**Menabung Sampah di Sekolah**

Setiap Jumat pagi, halaman SD Tunas Harapan ramai oleh siswa yang membawa kantong berisi sampah kering. Sampah itu ditimbang, dicatat, lalu disimpan sebagai tabungan.

| Jenis sampah | Harga per kg |
| Botol plastik | Rp3.000 |
| Kertas | Rp2.000 |
| Kaleng | Rp8.000 |

Bank sampah ini dimulai dua tahun lalu. Saat itu tempat pembuangan di belakang sekolah selalu penuh. Setelah ada bank sampah, sampah yang dibuang berkurang separuhnya.

Uang tabungan dibagikan pada akhir semester. Sebagian siswa memakainya untuk membeli alat tulis. Sampah basah, seperti sisa makanan dan daun, tidak diterima. Sampah tersebut dimasukkan ke lubang kompos di kebun sekolah.','Dito menabung 2 kg botol plastik dan 1 kg kaleng. Tabungan Dito bertambah sebesar ....','["Rp13.000","Rp14.000","Rp19.000","Rp11.000"]','1','Botol plastik 2 × Rp3.000 = Rp6.000, ditambah kaleng Rp8.000, menjadi Rp14.000.','Teks Informasi','Memahami tersirat','Membaca tabel dalam teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,14,'kategori','banksampah','**Menabung Sampah di Sekolah**

Setiap Jumat pagi, halaman SD Tunas Harapan ramai oleh siswa yang membawa kantong berisi sampah kering. Sampah itu ditimbang, dicatat, lalu disimpan sebagai tabungan.

| Jenis sampah | Harga per kg |
| Botol plastik | Rp3.000 |
| Kertas | Rp2.000 |
| Kaleng | Rp8.000 |

Bank sampah ini dimulai dua tahun lalu. Saat itu tempat pembuangan di belakang sekolah selalu penuh. Setelah ada bank sampah, sampah yang dibuang berkurang separuhnya.

Uang tabungan dibagikan pada akhir semester. Sebagian siswa memakainya untuk membeli alat tulis. Sampah basah, seperti sisa makanan dan daun, tidak diterima. Sampah tersebut dimasukkan ke lubang kompos di kebun sekolah.','Perhatikan pernyataan berikut berdasarkan isi teks.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Sisa makanan dapat ditabung di bank sampah.","Harga kertas per kilogram paling rendah.","Sampah yang dibuang berkurang setelah ada bank sampah."]}','[1,0,0]','Sisa makanan termasuk sampah basah sehingga tidak diterima.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,15,'pg','banksampah','**Menabung Sampah di Sekolah**

Setiap Jumat pagi, halaman SD Tunas Harapan ramai oleh siswa yang membawa kantong berisi sampah kering. Sampah itu ditimbang, dicatat, lalu disimpan sebagai tabungan.

| Jenis sampah | Harga per kg |
| Botol plastik | Rp3.000 |
| Kertas | Rp2.000 |
| Kaleng | Rp8.000 |

Bank sampah ini dimulai dua tahun lalu. Saat itu tempat pembuangan di belakang sekolah selalu penuh. Setelah ada bank sampah, sampah yang dibuang berkurang separuhnya.

Uang tabungan dibagikan pada akhir semester. Sebagian siswa memakainya untuk membeli alat tulis. Sampah basah, seperti sisa makanan dan daun, tidak diterima. Sampah tersebut dimasukkan ke lubang kompos di kebun sekolah.','Kalimat yang paling tepat untuk mengajak siswa mengikuti kegiatan tersebut adalah ....','["Ayo, pilah sampah keringmu dan tabung setiap Jumat!","Kaleng lebih mahal daripada kertas dan botol.","Buanglah semua sampahmu ke belakang sekolah!","Sampah selalu membuat halaman sekolah kotor."]','0','Kalimat ajakan memuat kata "ayo" dan sesuai dengan kegiatan bank sampah.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,16,'pg','telaga','**Kura-Kura Penjaga Telaga**

Musim kemarau membuat air telaga tinggal sedikit. Para hewan mulai berebut. Kancil mengusulkan agar yang paling cepat boleh minum lebih dulu.

"Kalau begitu, siput dan aku tidak akan pernah minum," kata Kura-Kura tenang. "Bagaimana kalau kita bergiliran? Hewan kecil minum pagi, hewan besar minum sore."

Kerbau mendengus. "Mengapa aku harus menunggu?"

"Karena injakan kakimu membuat air keruh. Jika kau minum sore, lumpurnya sempat mengendap pada malam hari," jawab Kura-Kura.

Kerbau berpikir sebentar, lalu mengangguk. Sejak hari itu, tidak ada lagi keributan di telaga. Bahkan, Kancil membantu mencatat giliran dengan goresan pada batang pohon.

Ketika hujan pertama turun, air telaga masih tersisa. Semua hewan bersorak.','Masalah yang dihadapi para hewan pada awal cerita adalah ....','["kura-kura tidak mau berbagi","air telaga tinggal sedikit","hujan turun terus-menerus","telaga dipenuhi lumpur"]','1','Kalimat pertama menyebutkan musim kemarau membuat air telaga tinggal sedikit.','Teks Sastra','Memahami tersurat','Unsur cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,17,'pg','telaga','**Kura-Kura Penjaga Telaga**

Musim kemarau membuat air telaga tinggal sedikit. Para hewan mulai berebut. Kancil mengusulkan agar yang paling cepat boleh minum lebih dulu.

"Kalau begitu, siput dan aku tidak akan pernah minum," kata Kura-Kura tenang. "Bagaimana kalau kita bergiliran? Hewan kecil minum pagi, hewan besar minum sore."

Kerbau mendengus. "Mengapa aku harus menunggu?"

"Karena injakan kakimu membuat air keruh. Jika kau minum sore, lumpurnya sempat mengendap pada malam hari," jawab Kura-Kura.

Kerbau berpikir sebentar, lalu mengangguk. Sejak hari itu, tidak ada lagi keributan di telaga. Bahkan, Kancil membantu mencatat giliran dengan goresan pada batang pohon.

Ketika hujan pertama turun, air telaga masih tersisa. Semua hewan bersorak.','Kura-Kura menolak usul Kancil karena usul tersebut ....','["menyulitkan hewan yang bertubuh besar","membuat air telaga cepat keruh","merugikan hewan yang bergerak lambat","sudah pernah dicoba sebelumnya"]','2','Hewan yang lambat, seperti siput dan kura-kura, tidak akan mendapat giliran.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,18,'mcma','telaga','**Kura-Kura Penjaga Telaga**

Musim kemarau membuat air telaga tinggal sedikit. Para hewan mulai berebut. Kancil mengusulkan agar yang paling cepat boleh minum lebih dulu.

"Kalau begitu, siput dan aku tidak akan pernah minum," kata Kura-Kura tenang. "Bagaimana kalau kita bergiliran? Hewan kecil minum pagi, hewan besar minum sore."

Kerbau mendengus. "Mengapa aku harus menunggu?"

"Karena injakan kakimu membuat air keruh. Jika kau minum sore, lumpurnya sempat mengendap pada malam hari," jawab Kura-Kura.

Kerbau berpikir sebentar, lalu mengangguk. Sejak hari itu, tidak ada lagi keributan di telaga. Bahkan, Kancil membantu mencatat giliran dengan goresan pada batang pohon.

Ketika hujan pertama turun, air telaga masih tersisa. Semua hewan bersorak.','Bukti bahwa usul Kura-Kura berhasil adalah ....

*Pilihlah semua jawaban yang benar!*','["Musim kemarau berakhir lebih cepat.","Tidak ada lagi keributan di telaga.","Kerbau mendengus kepada Kura-Kura.","Air telaga masih tersisa saat hujan turun."]','[1,3]','Hasil dari usul itu adalah keadaan yang tertib dan air yang cukup hingga hujan turun.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,19,'pg','telaga','**Kura-Kura Penjaga Telaga**

Musim kemarau membuat air telaga tinggal sedikit. Para hewan mulai berebut. Kancil mengusulkan agar yang paling cepat boleh minum lebih dulu.

"Kalau begitu, siput dan aku tidak akan pernah minum," kata Kura-Kura tenang. "Bagaimana kalau kita bergiliran? Hewan kecil minum pagi, hewan besar minum sore."

Kerbau mendengus. "Mengapa aku harus menunggu?"

"Karena injakan kakimu membuat air keruh. Jika kau minum sore, lumpurnya sempat mengendap pada malam hari," jawab Kura-Kura.

Kerbau berpikir sebentar, lalu mengangguk. Sejak hari itu, tidak ada lagi keributan di telaga. Bahkan, Kancil membantu mencatat giliran dengan goresan pada batang pohon.

Ketika hujan pertama turun, air telaga masih tersisa. Semua hewan bersorak.','Watak Kura-Kura dalam cerita tersebut adalah ....','["bijaksana","licik","penakut","pemarah"]','0','Kura-Kura memberi usul yang adil dan menjelaskan alasannya dengan tenang.','Teks Sastra','Memahami tersirat','Perasaan dan watak tokoh');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,20,'pg','telaga','**Kura-Kura Penjaga Telaga**

Musim kemarau membuat air telaga tinggal sedikit. Para hewan mulai berebut. Kancil mengusulkan agar yang paling cepat boleh minum lebih dulu.

"Kalau begitu, siput dan aku tidak akan pernah minum," kata Kura-Kura tenang. "Bagaimana kalau kita bergiliran? Hewan kecil minum pagi, hewan besar minum sore."

Kerbau mendengus. "Mengapa aku harus menunggu?"

"Karena injakan kakimu membuat air keruh. Jika kau minum sore, lumpurnya sempat mengendap pada malam hari," jawab Kura-Kura.

Kerbau berpikir sebentar, lalu mengangguk. Sejak hari itu, tidak ada lagi keributan di telaga. Bahkan, Kancil membantu mencatat giliran dengan goresan pada batang pohon.

Ketika hujan pertama turun, air telaga masih tersisa. Semua hewan bersorak.','Tindakan sehari-hari yang sesuai dengan amanat cerita tersebut adalah ....','["berlari paling cepat agar mendapat tempat duduk","menyimpan mainan supaya tidak dipinjam teman","membiarkan teman bertengkar sampai selesai","mengantre dengan tertib saat mengambil air wudu"]','3','Cerita mengajarkan keadilan dan bergiliran, sama seperti mengantre.','Teks Sastra','Evaluasi dan apresiasi','Amanat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,21,'pg','kompos','**Membuat Kompos dari Daun Kering**

Bahan: daun kering, tanah, air, dan sisa sayuran.

Langkah-langkah:
1. Potong daun kering dan sisa sayuran menjadi kecil-kecil.
2. Masukkan tanah setebal 5 cm ke dalam ember berlubang.
3. Tambahkan potongan daun dan sayuran, lalu tutup lagi dengan tanah.
4. Siram dengan sedikit air sampai lembap, jangan sampai becek.
5. Tutup ember dan letakkan di tempat teduh.
6. Aduk isi ember setiap satu minggu.

Kompos siap dipakai setelah enam sampai delapan minggu. Kompos yang jadi berwarna hitam, gembur, dan tidak berbau busuk. Jika berbau busuk, biasanya kompos terlalu basah. Tambahkan daun kering, lalu aduk kembali.','Tujuan teks tersebut adalah ....','["mengajak pembaca membeli kompos","menceritakan pengalaman berkebun","membandingkan jenis-jenis tanah","menjelaskan cara membuat kompos"]','3','Teks berisi bahan dan langkah-langkah, jadi tujuannya menjelaskan cara membuat sesuatu.','Teks Informasi','Memahami tersurat','Tujuan teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,22,'pg','kompos','**Membuat Kompos dari Daun Kering**

Bahan: daun kering, tanah, air, dan sisa sayuran.

Langkah-langkah:
1. Potong daun kering dan sisa sayuran menjadi kecil-kecil.
2. Masukkan tanah setebal 5 cm ke dalam ember berlubang.
3. Tambahkan potongan daun dan sayuran, lalu tutup lagi dengan tanah.
4. Siram dengan sedikit air sampai lembap, jangan sampai becek.
5. Tutup ember dan letakkan di tempat teduh.
6. Aduk isi ember setiap satu minggu.

Kompos siap dipakai setelah enam sampai delapan minggu. Kompos yang jadi berwarna hitam, gembur, dan tidak berbau busuk. Jika berbau busuk, biasanya kompos terlalu basah. Tambahkan daun kering, lalu aduk kembali.','Kegiatan yang dilakukan setelah menyiram campuran dengan sedikit air adalah ....','["menutup ember dan meletakkannya di tempat teduh","memotong daun kering menjadi kecil-kecil","menjemur ember di bawah matahari","memasukkan tanah setebal 5 cm"]','0','Menyiram adalah langkah 4, sedangkan langkah 5 adalah menutup ember dan meletakkannya di tempat teduh.','Teks Informasi','Memahami tersurat','Urutan petunjuk');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,23,'pg','kompos','**Membuat Kompos dari Daun Kering**

Bahan: daun kering, tanah, air, dan sisa sayuran.

Langkah-langkah:
1. Potong daun kering dan sisa sayuran menjadi kecil-kecil.
2. Masukkan tanah setebal 5 cm ke dalam ember berlubang.
3. Tambahkan potongan daun dan sayuran, lalu tutup lagi dengan tanah.
4. Siram dengan sedikit air sampai lembap, jangan sampai becek.
5. Tutup ember dan letakkan di tempat teduh.
6. Aduk isi ember setiap satu minggu.

Kompos siap dipakai setelah enam sampai delapan minggu. Kompos yang jadi berwarna hitam, gembur, dan tidak berbau busuk. Jika berbau busuk, biasanya kompos terlalu basah. Tambahkan daun kering, lalu aduk kembali.','Kompos Lala berbau busuk setelah tiga minggu. Penyebab yang paling mungkin adalah ....','["Lala mengaduk kompos setiap minggu","Lala menyiram terlalu banyak air","Lala meletakkan ember di tempat teduh","Lala memotong daun terlalu kecil"]','1','Teks menyebut bahwa bau busuk biasanya muncul karena kompos terlalu basah.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,24,'kategori','kompos','**Membuat Kompos dari Daun Kering**

Bahan: daun kering, tanah, air, dan sisa sayuran.

Langkah-langkah:
1. Potong daun kering dan sisa sayuran menjadi kecil-kecil.
2. Masukkan tanah setebal 5 cm ke dalam ember berlubang.
3. Tambahkan potongan daun dan sayuran, lalu tutup lagi dengan tanah.
4. Siram dengan sedikit air sampai lembap, jangan sampai becek.
5. Tutup ember dan letakkan di tempat teduh.
6. Aduk isi ember setiap satu minggu.

Kompos siap dipakai setelah enam sampai delapan minggu. Kompos yang jadi berwarna hitam, gembur, dan tidak berbau busuk. Jika berbau busuk, biasanya kompos terlalu basah. Tambahkan daun kering, lalu aduk kembali.','Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Kompos yang hitam, gembur, dan tidak busuk sudah jadi.","Kompos selalu siap dipakai setelah dua minggu.","Bau busuk dapat diatasi dengan menambah daun kering."]}','[0,1,0]','Kompos memerlukan enam sampai delapan minggu.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,25,'mcma','kompos','**Membuat Kompos dari Daun Kering**

Bahan: daun kering, tanah, air, dan sisa sayuran.

Langkah-langkah:
1. Potong daun kering dan sisa sayuran menjadi kecil-kecil.
2. Masukkan tanah setebal 5 cm ke dalam ember berlubang.
3. Tambahkan potongan daun dan sayuran, lalu tutup lagi dengan tanah.
4. Siram dengan sedikit air sampai lembap, jangan sampai becek.
5. Tutup ember dan letakkan di tempat teduh.
6. Aduk isi ember setiap satu minggu.

Kompos siap dipakai setelah enam sampai delapan minggu. Kompos yang jadi berwarna hitam, gembur, dan tidak berbau busuk. Jika berbau busuk, biasanya kompos terlalu basah. Tambahkan daun kering, lalu aduk kembali.','Alasan teks tersebut mudah diikuti pembaca adalah ....

*Pilihlah semua jawaban yang benar!*','["Setiap langkah disertai dialog tokoh.","Harga setiap bahan dicantumkan.","Bahannya disebutkan sebelum langkah kerja.","Langkah-langkahnya ditulis berurutan."]','[2,3]','Teks petunjuk yang baik memuat bahan dan langkah yang runtut. Teks ini tidak memuat dialog atau harga.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,26,'pg','puisi','**Lumbung Nenek**

Di sudut dapur lumbung kecil berdiri,
kayunya tua, pintunya berderit sendiri.
Nenek menakar beras dengan jemari,
segenggam untuk kami, segenggam untuk nanti.

"Padi tak pernah tumbuh terburu-buru,"
katanya sambil menyapu debu.
Aku mengangguk, belum tahu,
bahwa sabar pun perlu waktu.

Kini lumbung itu sudah sepi,
namun setiap pagi, saat menanak nasi,
kusisihkan segenggam di dalam peti,
suara Nenek pulang ke sini.','Benda yang digambarkan pada bait pertama puisi tersebut adalah ....','["peti berisi pakaian Nenek","sawah yang luas di tepi desa","lumbung kecil dari kayu tua","sapu untuk membersihkan debu"]','2','Larik pertama dan kedua menyebut lumbung kecil dengan kayu yang tua.','Teks Sastra','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,27,'pg','puisi','**Lumbung Nenek**

Di sudut dapur lumbung kecil berdiri,
kayunya tua, pintunya berderit sendiri.
Nenek menakar beras dengan jemari,
segenggam untuk kami, segenggam untuk nanti.

"Padi tak pernah tumbuh terburu-buru,"
katanya sambil menyapu debu.
Aku mengangguk, belum tahu,
bahwa sabar pun perlu waktu.

Kini lumbung itu sudah sepi,
namun setiap pagi, saat menanak nasi,
kusisihkan segenggam di dalam peti,
suara Nenek pulang ke sini.','Makna larik "segenggam untuk kami, segenggam untuk nanti" adalah ....','["Nenek membiasakan diri menabung untuk masa depan.","Nenek memberikan beras kepada tetangga.","Nenek kekurangan beras untuk dimasak.","Nenek lupa jumlah beras yang ditakar."]','0','Kata "untuk nanti" menunjukkan sebagian beras disimpan untuk keperluan di kemudian hari.','Teks Sastra','Memahami tersirat','Makna dan suasana puisi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,28,'pg','puisi','**Lumbung Nenek**

Di sudut dapur lumbung kecil berdiri,
kayunya tua, pintunya berderit sendiri.
Nenek menakar beras dengan jemari,
segenggam untuk kami, segenggam untuk nanti.

"Padi tak pernah tumbuh terburu-buru,"
katanya sambil menyapu debu.
Aku mengangguk, belum tahu,
bahwa sabar pun perlu waktu.

Kini lumbung itu sudah sepi,
namun setiap pagi, saat menanak nasi,
kusisihkan segenggam di dalam peti,
suara Nenek pulang ke sini.','Larik "suara Nenek pulang ke sini" menggambarkan bahwa tokoh aku ....','["takut mendengar suara pada pagi hari","menjemput Nenek dari kampung","mendengar Nenek mengetuk pintu","mengingat kembali nasihat Nenek"]','3','Kebiasaan menyisihkan beras membuat tokoh aku teringat pada Nenek.','Teks Sastra','Memahami tersirat','Makna dan suasana puisi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,29,'kategori','puisi','**Lumbung Nenek**

Di sudut dapur lumbung kecil berdiri,
kayunya tua, pintunya berderit sendiri.
Nenek menakar beras dengan jemari,
segenggam untuk kami, segenggam untuk nanti.

"Padi tak pernah tumbuh terburu-buru,"
katanya sambil menyapu debu.
Aku mengangguk, belum tahu,
bahwa sabar pun perlu waktu.

Kini lumbung itu sudah sepi,
namun setiap pagi, saat menanak nasi,
kusisihkan segenggam di dalam peti,
suara Nenek pulang ke sini.','Perhatikan pernyataan berikut berdasarkan isi puisi.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Tokoh aku meneruskan kebiasaan Nenek.","Sejak kecil tokoh aku langsung memahami nasihat Nenek.","Nenek mengajarkan kesabaran melalui padi."]}','[0,1,0]','Pada bait kedua, tokoh aku mengangguk tetapi belum tahu maknanya.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(4,30,'pg','puisi','**Lumbung Nenek**

Di sudut dapur lumbung kecil berdiri,
kayunya tua, pintunya berderit sendiri.
Nenek menakar beras dengan jemari,
segenggam untuk kami, segenggam untuk nanti.

"Padi tak pernah tumbuh terburu-buru,"
katanya sambil menyapu debu.
Aku mengangguk, belum tahu,
bahwa sabar pun perlu waktu.

Kini lumbung itu sudah sepi,
namun setiap pagi, saat menanak nasi,
kusisihkan segenggam di dalam peti,
suara Nenek pulang ke sini.','Suasana yang paling terasa pada bait terakhir puisi tersebut adalah ....','["lucu","rindu","marah","tegang"]','1','Lumbung yang sepi dan suara Nenek yang kembali dalam ingatan menimbulkan rasa rindu.','Teks Sastra','Evaluasi dan apresiasi','Makna dan suasana puisi');
INSERT INTO packets(id,title,subject,kind,duration) VALUES(5,'Survei Lingkungan Belajar','Survei Lingkungan Belajar','survei',20);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(5,1,'skala',NULL,NULL,'Bagaimana suasana belajar di kelasmu? Pilih yang paling sesuai.','{"cols":["Tidak Pernah","Jarang","Sering","Selalu"],"rows":["Guru menjelaskan pelajaran dengan cara yang mudah dipahami.","Guru memberi kesempatan kepada siswa untuk bertanya.","Suasana kelas tenang ketika guru menjelaskan."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(5,2,'skala',NULL,NULL,'Seberapa setuju kamu dengan pernyataan berikut?','{"cols":["Sangat Tidak Setuju","Tidak Setuju","Setuju","Sangat Setuju"],"rows":["Aku merasa aman berada di sekolah.","Aku merasa diterima oleh teman-teman di kelas.","Ada guru yang dapat kuajak bicara ketika aku punya masalah."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(5,3,'skala',NULL,NULL,'Seberapa sering hal berikut terjadi di sekolahmu?','{"cols":["Tidak Pernah","Jarang","Sering","Selalu"],"rows":["Guru memberi tahu bagian pelajaran yang perlu kuperbaiki.","Kami berdiskusi dalam kelompok.","Kami membaca buku selain buku pelajaran."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(5,4,'skala',NULL,NULL,'Seberapa setuju kamu dengan pernyataan berikut?','{"cols":["Sangat Tidak Setuju","Tidak Setuju","Setuju","Sangat Setuju"],"rows":["Semua siswa diperlakukan adil di sekolahku.","Siswa yang membutuhkan bantuan khusus mendapat dukungan.","Siswa boleh menyampaikan pendapat dengan sopan."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(5,5,'skala',NULL,NULL,'Seberapa sering hal berikut kamu alami di rumah?','{"cols":["Tidak Pernah","Jarang","Sering","Selalu"],"rows":["Keluarga menanyakan kegiatanku di sekolah.","Ada tempat yang nyaman untuk belajar.","Keluarga mengingatkanku untuk belajar."]}','null',NULL,'Survei',NULL,NULL);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(6,'Literasi dan Numerasi - Bentuk Soal AKM','Literasi dan Numerasi','akm',30);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(6,1,'isian','pasar','Pasar Minggu Ceria dibuka setiap pukul 06.00 sampai 10.00. Pengunjung mendapat kupon sesuai jumlah belanjanya.

| Belanja | Kupon |
| Rp10.000 - Rp24.900 | 1 |
| Rp25.000 - Rp49.900 | 3 |
| Rp50.000 atau lebih | 7 |

Sebanyak 5 kupon dapat ditukar dengan satu tanaman hias.','Pasar Minggu Ceria dibuka selama ... jam.

*Tuliskan jawabanmu dengan angka!*','null','["4","empat","4 jam"]','Dari pukul 06.00 sampai 10.00 adalah 4 jam.','Numerasi','Pemahaman','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(6,2,'jodoh','pasar','Pasar Minggu Ceria dibuka setiap pukul 06.00 sampai 10.00. Pengunjung mendapat kupon sesuai jumlah belanjanya.

| Belanja | Kupon |
| Rp10.000 - Rp24.900 | 1 |
| Rp25.000 - Rp49.900 | 3 |
| Rp50.000 atau lebih | 7 |

Sebanyak 5 kupon dapat ditukar dengan satu tanaman hias.','Pasangkan jumlah belanja dengan banyak kupon yang diperoleh!','{"left":["Rp12.000","Rp30.000","Rp75.000"],"right":["3 kupon","7 kupon","1 kupon","5 kupon"]}','[2,0,1]','Rp12.000 mendapat 1 kupon, Rp30.000 mendapat 3 kupon, dan Rp75.000 mendapat 7 kupon.','Numerasi','Penerapan','Tabel data');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(6,3,'mcma','pasar','Pasar Minggu Ceria dibuka setiap pukul 06.00 sampai 10.00. Pengunjung mendapat kupon sesuai jumlah belanjanya.

| Belanja | Kupon |
| Rp10.000 - Rp24.900 | 1 |
| Rp25.000 - Rp49.900 | 3 |
| Rp50.000 atau lebih | 7 |

Sebanyak 5 kupon dapat ditukar dengan satu tanaman hias.','Bu Wati ingin memperoleh satu tanaman hias. Cara belanja yang dapat dilakukan Bu Wati adalah ....

*Pilihlah semua jawaban yang benar!*','["sekali belanja Rp45.000","tiga kali belanja, masing-masing Rp15.000","dua kali belanja, masing-masing Rp25.000","sekali belanja Rp50.000"]','[2,3]','Diperlukan paling sedikit 5 kupon. Belanja Rp50.000 mendapat 7 kupon dan dua kali Rp25.000 mendapat 6 kupon. Dua cara lainnya hanya mendapat 3 kupon.','Numerasi','Penalaran','Soal cerita uang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(6,4,'uraian','pasar','Pasar Minggu Ceria dibuka setiap pukul 06.00 sampai 10.00. Pengunjung mendapat kupon sesuai jumlah belanjanya.

| Belanja | Kupon |
| Rp10.000 - Rp24.900 | 1 |
| Rp25.000 - Rp49.900 | 3 |
| Rp50.000 atau lebih | 7 |

Sebanyak 5 kupon dapat ditukar dengan satu tanaman hias.','Pak Heru mempunyai uang Rp50.000. Ia ingin mendapat kupon sebanyak mungkin. Apakah lebih baik belanja sekaligus Rp50.000 atau lima kali belanja masing-masing Rp10.000? Jelaskan alasanmu!','null','"Belanja sekaligus Rp50.000 karena mendapat 7 kupon, sedangkan lima kali Rp10.000 hanya mendapat 5 kupon. Nilai penuh jika pilihan dan alasan hitungnya benar. Setengah nilai jika pilihan benar tetapi alasannya belum lengkap."','Belanja sekaligus mendapat 7 kupon. Lima kali belanja Rp10.000 mendapat 5 × 1 = 5 kupon.','Numerasi','Penalaran','Soal cerita uang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(6,5,'isian','angklung','**Suara Bambu yang Mendunia**

Angklung adalah alat musik dari bambu yang berasal dari Jawa Barat. Angklung dimainkan dengan cara digoyangkan. Setiap angklung hanya menghasilkan satu nada. Karena itu, sebuah lagu harus dimainkan oleh banyak orang yang bekerja sama.

Pada tahun 2010, UNESCO mengakui angklung sebagai warisan budaya takbenda dunia.','Angklung berasal dari provinsi ....

*Tuliskan jawaban singkat!*','null','["Jawa Barat","Provinsi Jawa Barat","jabar"]','Kalimat pertama menyebutkan Jawa Barat.','Literasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(6,6,'pg','angklung','**Suara Bambu yang Mendunia**

Angklung adalah alat musik dari bambu yang berasal dari Jawa Barat. Angklung dimainkan dengan cara digoyangkan. Setiap angklung hanya menghasilkan satu nada. Karena itu, sebuah lagu harus dimainkan oleh banyak orang yang bekerja sama.

Pada tahun 2010, UNESCO mengakui angklung sebagai warisan budaya takbenda dunia.','Mengapa satu lagu harus dimainkan oleh banyak orang?','["Bambu mudah pecah jika sering digoyangkan.","Angklung terlalu berat dibawa sendiri.","UNESCO mewajibkan pemain berkelompok.","Setiap angklung hanya menghasilkan satu nada."]','3','Karena satu angklung hanya memiliki satu nada, diperlukan banyak angklung dan pemain.','Literasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(6,7,'kategori','angklung','**Suara Bambu yang Mendunia**

Angklung adalah alat musik dari bambu yang berasal dari Jawa Barat. Angklung dimainkan dengan cara digoyangkan. Setiap angklung hanya menghasilkan satu nada. Karena itu, sebuah lagu harus dimainkan oleh banyak orang yang bekerja sama.

Pada tahun 2010, UNESCO mengakui angklung sebagai warisan budaya takbenda dunia.','Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Angklung dibunyikan dengan digoyangkan.","Angklung diakui UNESCO pada tahun 2001.","Bermain angklung melatih kerja sama."]}','[0,1,0]','UNESCO mengakui angklung pada tahun 2010.','Literasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(6,8,'uraian','angklung','**Suara Bambu yang Mendunia**

Angklung adalah alat musik dari bambu yang berasal dari Jawa Barat. Angklung dimainkan dengan cara digoyangkan. Setiap angklung hanya menghasilkan satu nada. Karena itu, sebuah lagu harus dimainkan oleh banyak orang yang bekerja sama.

Pada tahun 2010, UNESCO mengakui angklung sebagai warisan budaya takbenda dunia.','Setujukah kamu jika angklung diajarkan di semua sekolah? Tuliskan satu alasan berdasarkan bacaan!','null','"Nilai penuh jika pendapat disertai alasan yang berhubungan dengan bacaan, misalnya melatih kerja sama atau melestarikan warisan budaya."','Contoh jawaban: Setuju, karena bermain angklung melatih kerja sama dan melestarikan warisan budaya.','Literasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO packets(id,title,subject,kind,duration) VALUES(7,'TKA Matematika SD - Sesuai Kerangka','Matematika','tka',75);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,1,'pg',NULL,NULL,'Hasil dari $\frac{2}{3} \times 6 - 1\frac{1}{4}$ adalah ....','["$2\\frac{3}{4}$","$5\\frac{1}{4}$","$3\\frac{1}{4}$","$2\\frac{1}{4}$"]','0','Kerjakan perkalian dulu: $\frac{2}{3} \times 6 = 4$. Lalu $4 - 1\frac{1}{4} = 2\frac{3}{4}$.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,2,'pg',NULL,NULL,'Kantin sekolah menyiapkan 3 jeriken es teh. Setiap jeriken berisi $2\frac{1}{2}$ liter. Setelah dipakai $1\frac{1}{2}$ liter, sisanya dituang sama banyak ke dalam 4 teko. Isi setiap teko adalah ....','["$1\\frac{1}{4}$ liter","$1\\frac{1}{2}$ liter","$2$ liter","$1\\frac{7}{8}$ liter"]','1','Seluruhnya $3 \times 2\frac{1}{2} = 7\frac{1}{2}$ liter. Sisanya $7\frac{1}{2} - 1\frac{1}{2} = 6$ liter. Setiap teko $6 \div 4 = 1\frac{1}{2}$ liter.','Bilangan','Penalaran','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,3,'kategori',NULL,NULL,'Bu Rina memakai $\frac{3}{4}$ kg gula untuk membuat 3 loyang kue. Setiap loyang memerlukan gula yang sama banyak.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Lima loyang kue memerlukan 1 kg gula.","Satu loyang kue memerlukan $\\frac{1}{4}$ kg gula.","Delapan loyang kue memerlukan 2 kg gula."]}','[1,0,0]','Satu loyang $\frac{3}{4} \div 3 = \frac{1}{4}$ kg. Delapan loyang $8 \times \frac{1}{4} = 2$ kg. Lima loyang $5 \times \frac{1}{4} = 1\frac{1}{4}$ kg.','Bilangan','Penerapan','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,4,'pg',NULL,'[[kubus: 3,2,1;1,1,0]]','Balok kayu berbentuk kubus disusun seperti gambar. Jika susunan itu dilihat dari atas, banyak persegi yang tampak adalah ....','["6 persegi","8 persegi","5 persegi","3 persegi"]','2','Dari atas, setiap tumpukan tampak sebagai satu persegi. Ada 3 tumpukan di belakang dan 2 tumpukan di depan, jadi tampak 5 persegi.','Geometri dan Pengukuran','Penerapan','Tampilan bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,5,'mcma',NULL,NULL,'Satu karung kecil beras beratnya 2,5 kg. Berat yang sama dengan karung tersebut adalah ....

*Pilihlah semua jawaban yang benar!*','["25 ons","2.500 gram","250 gram","2 kg 50 gram"]','[0,1]','$2,5 \times 1.000 = 2.500$ gram dan $2,5 \times 10 = 25$ ons. Berat 2 kg 50 gram hanya 2.050 gram.','Geometri dan Pengukuran','Pemahaman','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,6,'kategori',NULL,'[[batang: Cara berangkat ke sekolah (orang) | Jalan kaki=12, Sepeda=15, Motor=8, Mobil=5]]','Diagram menunjukkan cara siswa kelas VI berangkat ke sekolah.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Banyak siswa kelas VI adalah 40 orang.","Siswa yang naik motor dan mobil lebih banyak daripada yang bersepeda.","Siswa yang bersepeda 3 orang lebih banyak daripada yang berjalan kaki."]}','[0,1,0]','Jumlahnya 12 + 15 + 8 + 5 = 40. Selisih sepeda dan jalan kaki 15 - 12 = 3. Motor dan mobil berjumlah 13, lebih sedikit daripada 15.','Data','Penerapan','Diagram batang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,7,'kategori',NULL,'[[piktogram: Telur yang terjual | 10 butir | Senin=4, Selasa=3.5, Rabu=5]]','Piktogram menunjukkan telur yang terjual di warung Bu Wati selama tiga hari.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Penjualan hari Rabu 10 butir lebih banyak daripada hari Senin.","Telur yang terjual pada hari Selasa 35 butir.","Jumlah telur yang terjual selama tiga hari 120 butir."]}','[0,0,1]','Senin 40 butir, Selasa 35 butir (setengah gambar berarti 5 butir), dan Rabu 50 butir. Jumlahnya 125 butir.','Data','Penerapan','Piktogram');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,8,'pg',NULL,NULL,'Aula sekolah berbentuk persegi panjang dengan panjang $19\frac{4}{5}$ m dan lebar $10\frac{1}{8}$ m. Taksiran luas aula yang paling dekat adalah ....','["$190$ m$^{2}$","$200$ m$^{2}$","$180$ m$^{2}$","$220$ m$^{2}$"]','1','Bulatkan $19\frac{4}{5}$ menjadi 20 dan $10\frac{1}{8}$ menjadi 10. Taksirannya $20 \times 10 = 200$ m$^{2}$.','Geometri dan Pengukuran','Penerapan','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,9,'pg',NULL,'[[balok: 80 cm | 50 cm | 40 cm]]','Sebuah bak berbentuk kubus dengan panjang rusuk 60 cm terisi penuh air. Air itu dituang ke akuarium kosong seperti gambar sampai akuarium penuh. Sisa air di dalam bak adalah ....','["66 liter","160 liter","56 liter","46 liter"]','2','Volume bak $60 \times 60 \times 60 = 216.000$ cm$^{3}$ $= 216$ liter. Volume akuarium $80 \times 50 \times 40 = 160.000$ cm$^{3}$ $= 160$ liter. Sisanya $216 - 160 = 56$ liter.','Geometri dan Pengukuran','Penalaran','Volume bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,10,'pg',NULL,NULL,'Rina bersepeda dari rumah ke sanggar tari dengan kecepatan rata-rata 12 km/jam. Ia tiba setelah 45 menit. Jarak rumah Rina ke sanggar tari adalah ....','["16 km","8 km","12 km","9 km"]','3','45 menit $= \frac{3}{4}$ jam. Jarak $= 12 \times \frac{3}{4} = 9$ km.','Geometri dan Pengukuran','Penerapan','Kecepatan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,11,'kategori',NULL,NULL,'Perkemahan pramuka dimulai hari Jumat, 12 Juni, pukul 14.00. Kegiatan itu berlangsung selama 2 hari 3 jam.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Perkemahan selesai pada hari Minggu, 14 Juni.","Perkemahan selesai pada pukul 16.00.","Lama perkemahan adalah 51 jam."]}','[0,1,0]','Dua hari setelah Jumat, 12 Juni, adalah Minggu, 14 Juni. Tiga jam setelah pukul 14.00 adalah pukul 17.00. Lamanya $2 \times 24 + 3 = 51$ jam.','Geometri dan Pengukuran','Penerapan','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,12,'pg',NULL,NULL,'Paman membeli 5 buah melon yang beratnya sama. Melon itu ditimbang bersama keranjangnya dan beratnya 8 kg. Berat keranjang kosong 500 gram. Berat satu buah melon adalah ....','["1,5 kg","1,6 kg","1,7 kg","7,5 kg"]','0','Berat lima melon $8 - 0,5 = 7,5$ kg. Berat satu melon $7,5 \div 5 = 1,5$ kg.','Geometri dan Pengukuran','Penerapan','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,13,'kategori',NULL,NULL,'Tangki air di sekolah berisi 1.200 liter air.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Isi tangki sama dengan 120.000 mililiter.","Isi tangki sama dengan 120 desiliter.","Isi tangki sama dengan 1,2 kiloliter."]}','[1,1,0]','$1.200 \div 1.000 = 1,2$ kl. $1.200 \times 10 = 12.000$ dl. $1.200 \times 1.000 = 1.200.000$ ml.','Geometri dan Pengukuran','Pemahaman','Satuan volume');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,14,'mcma',NULL,'[[balok: 4 dm | 3 dm | 2 dm]]','Kotak pada gambar akan diisi kubus satuan yang panjang rusuknya 1 dm. Pernyataan yang benar adalah ....

*Pilihlah semua jawaban yang benar!*','["Kotak itu penuh jika diisi 24 kubus satuan.","Lapisan paling bawah memuat 12 kubus satuan.","Volume kotak adalah $9$ dm$^{3}$.","Kubus satuan tersusun menjadi 3 lapis."]','[0,1]','Lapisan bawah $4 \times 3 = 12$ kubus. Tinggi kotak 2 dm, jadi ada 2 lapis. Seluruhnya $12 \times 2 = 24$ kubus atau $24$ dm$^{3}$.','Geometri dan Pengukuran','Penerapan','Volume bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,15,'kategori',NULL,'| Tempat | Jarak |
| Perpustakaan | 250 m |
| Pasar | 800 m |
| Stasiun | 1,2 km |','Papan petunjuk di sebuah pertigaan memuat jarak ke tiga tempat.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Pasar lebih dekat daripada perpustakaan.","Selisih jarak stasiun dan pasar adalah 4 hektometer.","Jarak ke stasiun sama dengan 1.200 meter."]}','[1,0,0]','Stasiun 1,2 km = 1.200 m. Perpustakaan 250 m, lebih dekat daripada pasar 800 m. Selisih stasiun dan pasar 1.200 - 800 = 400 m = 4 hm.','Geometri dan Pengukuran','Pemahaman','Satuan panjang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,16,'pg',NULL,NULL,'Pak Joko mempunyai sebatang bambu sepanjang 6 meter. Bambu itu dipotong menjadi 4 bagian untuk tiang jemuran. Panjang setiap tiang 1 meter 25 sentimeter. Panjang sisa bambu adalah ....','["75 cm","125 cm","50 cm","100 cm"]','3','Panjang satu tiang 125 cm. Empat tiang $4 \times 125 = 500$ cm. Sisanya $600 - 500 = 100$ cm.','Geometri dan Pengukuran','Penerapan','Satuan panjang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,17,'pg',NULL,NULL,'Kapal A berlabuh di pelabuhan setiap 12 hari. Kapal B berlabuh setiap 15 hari. Pada tanggal 1 Maret kedua kapal berlabuh bersama. Kedua kapal akan berlabuh bersama lagi pada tanggal ....','["30 April","30 Maret","1 Mei","27 Maret"]','0','KPK dari 12 dan 15 adalah 60. Maret mempunyai 31 hari, jadi 30 hari setelah 1 Maret adalah 31 Maret. Tiga puluh hari berikutnya adalah 30 April.','Bilangan','Penalaran','FPB dan KPK');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,18,'pg',NULL,NULL,'Diketahui $A = 1\frac{1}{2}$ dan $B = \frac{3}{4}$. Nilai $2 \times A - B$ adalah ....','["$\\frac{3}{4}$","$2\\frac{1}{4}$","$3\\frac{3}{4}$","$1\\frac{1}{2}$"]','1','$2 \times 1\frac{1}{2} = 3$. Lalu $3 - \frac{3}{4} = 2\frac{1}{4}$.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,19,'pg',NULL,NULL,'Gambar yang bagian diarsirnya lebih dari $\frac{2}{3}$ adalah ....','["[[pecahan: 5/8]]","[[pecahan: 3/5]]","[[pecahan: 3/4]]","[[pecahan: 1/2]]"]','2','Samakan penyebut $\frac{3}{4} = \frac{9}{12}$ dan $\frac{2}{3} = \frac{8}{12}$. Jadi $\frac{3}{4}$ lebih dari $\frac{2}{3}$. Pecahan $\frac{3}{5}$, $\frac{5}{8}$, dan $\frac{1}{2}$ kurang dari $\frac{2}{3}$.','Bilangan','Penerapan','Membandingkan dan mengurutkan pecahan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,20,'pg',NULL,'[[persegipanjang: 15 m | 9 m]]','Kebun sekolah berbentuk persegi panjang seperti gambar. Sekeliling kebun dipasangi pagar, kecuali pintu masuk selebar 2 m. Panjang pagar yang diperlukan adalah ....','["46 m","22 m","50 m","48 m"]','0','Keliling $2 \times (15 + 9) = 48$ m. Pintu tidak dipagari, jadi $48 - 2 = 46$ m.','Geometri dan Pengukuran','Penerapan','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,21,'pg',NULL,NULL,'Pak Danu akan mengemas 250 butir telur ke dalam kotak. Setiap kotak hanya muat 12 butir telur. Agar semua telur masuk ke kotak, paling sedikit kotak yang diperlukan adalah ....','["20 kotak","21 kotak","25 kotak","22 kotak"]','1','$250 \div 12 = 20$ sisa $10$. Sisa 10 butir tetap memerlukan satu kotak, jadi 21 kotak.','Bilangan','Penalaran','Operasi bilangan cacah');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,22,'pg',NULL,'[[pecahan: 6/9]]','Gambar menunjukkan bagian dinding yang sudah dicat Tim Merah. Dinding Tim Biru dibagi menjadi 15 bagian yang sama. Agar kemajuannya sama dengan Tim Merah, bagian yang harus sudah dicat Tim Biru adalah ....','["9 bagian","6 bagian","10 bagian","12 bagian"]','2','Tim Merah mengecat $\frac{6}{9} = \frac{2}{3}$ bagian. Pecahan yang senilai dengan penyebut 15 adalah $\frac{10}{15}$.','Bilangan','Penerapan','Pecahan senilai');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,23,'pg',NULL,NULL,'Sebuah segi empat mempunyai ciri berikut.

1. Keempat sisinya sama panjang.
2. Sisi yang berhadapan sejajar.
3. Sudutnya tidak ada yang siku-siku.

Bangun tersebut adalah ....','["layang-layang","jajar genjang","persegi","belah ketupat"]','3','Segi empat dengan empat sisi sama panjang tanpa sudut siku-siku adalah belah ketupat. Persegi mempunyai sudut siku-siku.','Geometri dan Pengukuran','Pemahaman','Sifat bangun datar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,24,'pg',NULL,NULL,'Pertandingan persahabatan dimulai pukul 15.40. Pertandingan terdiri atas 3 babak, masing-masing 25 menit. Di antara dua babak ada istirahat 5 menit. Pertandingan selesai pada pukul ....','["17.00","17.10","17.05","16.55"]','2','Tiga babak $3 \times 25 = 75$ menit. Ada 2 kali istirahat, yaitu 10 menit. Jumlahnya 85 menit = 1 jam 25 menit. Pukul 15.40 ditambah 1 jam 25 menit adalah pukul 17.05.','Geometri dan Pengukuran','Penalaran','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,25,'pg',NULL,'[[persegipanjang: 30 m | 5 m]]','Gambar menunjukkan lahan parkir mobil di depan balai desa. Mobil diparkir berjajar satu baris di sepanjang sisi 30 m. Setiap mobil memerlukan tempat selebar 250 cm. Paling banyak mobil yang dapat diparkir adalah ....','["6 mobil","15 mobil","10 mobil","12 mobil"]','3','$30$ m $= 3.000$ cm. $3.000 \div 250 = 12$ mobil.','Geometri dan Pengukuran','Penerapan','Satuan panjang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,26,'kategori',NULL,'[[persegipanjang: 10 m | 6 m]]','Lahan pada gambar dipakai untuk parkir motor. Setiap motor memerlukan tempat berukuran 2 m x 1 m.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Lahan itu cukup untuk 40 motor yang diparkir berdampingan.","Keliling lahan parkir adalah 32 m.","Luas lahan parkir adalah $60$ m$^{2}$."]}','[1,0,0]','Keliling $2 \times (10 + 6) = 32$ m. Luas $10 \times 6 = 60$ m$^{2}$. Satu motor memerlukan $2$ m$^{2}$, jadi paling banyak $60 \div 2 = 30$ motor.','Geometri dan Pengukuran','Penalaran','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,27,'pg',NULL,'[[pecahan: 7/20]]','Persentase bagian yang diarsir pada gambar adalah ....','["$70\\%$","$35\\%$","$65\\%$","$7\\%$"]','1','Bagian yang diarsir $\frac{7}{20} = \frac{35}{100} = 35\%$.','Bilangan','Pemahaman','Persen dan diskon');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,28,'kategori',NULL,NULL,'Tio membaca buku cerita setebal 120 halaman. Hari pertama ia membaca $\frac{1}{4}$ bagian buku. Hari kedua ia membaca $\frac{1}{3}$ bagian buku.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Hari pertama Tio membaca 30 halaman.","Halaman yang belum dibaca Tio adalah 40 halaman.","Hari kedua Tio membaca lebih sedikit halaman daripada hari pertama."]}','[0,1,1]','Hari pertama $\frac{1}{4} \times 120 = 30$. Hari kedua $\frac{1}{3} \times 120 = 40$. Sisanya $120 - 30 - 40 = 50$ halaman.','Bilangan','Penerapan','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,29,'mcma',NULL,'Kelompok Mawar mencatat tinggi bibit cabai setiap minggu.

| Minggu ke- | Tinggi (cm) |
| 1 | 5 |
| 2 | 8 |
| 3 | 12 |
| 4 | 14 |','Pernyataan yang sesuai dengan data tersebut adalah ....

*Pilihlah semua jawaban yang benar!*','["Dari minggu ke-1 sampai minggu ke-4, tinggi bibit bertambah 9 cm.","Tinggi bibit bertambah sama banyak setiap minggu.","Pertambahan tinggi terbesar terjadi dari minggu ke-2 ke minggu ke-3.","Tinggi pada minggu ke-3 dua kali tinggi pada minggu ke-2."]','[0,2]','Pertambahannya 3 cm, 4 cm, lalu 2 cm. Dari 5 cm menjadi 14 cm berarti bertambah 9 cm. Dua kali 8 adalah 16, bukan 12.','Data','Penalaran','Tabel data');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(7,30,'kategori',NULL,'Tabel berikut dipakai kelas VI untuk menyusun menu bekal. Angkanya hanya contoh.

| Makanan (1 porsi) | Energi (kkal) | Protein (g) |
| Nasi | 180 | 3 |
| Telur | 90 | 7 |
| Tempe | 150 | 14 |
| Sayur | 40 | 2 |','Berdasarkan tabel tersebut, perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Satu porsi nasi dan satu porsi telur mengandung 270 kkal.","Tempe mengandung protein paling banyak.","Satu porsi telur dan satu porsi sayur mengandung energi lebih besar daripada satu porsi tempe."]}','[0,0,1]','Protein tempe 14 g, paling banyak. Nasi dan telur 180 + 90 = 270 kkal. Telur dan sayur 90 + 40 = 130 kkal, lebih kecil daripada tempe 150 kkal.','Data','Penalaran','Tabel data');
INSERT INTO packets(id,title,subject,kind,duration) VALUES(8,'TKA Bahasa Indonesia SD - Sesuai Kerangka','Bahasa Indonesia','tka',75);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,1,'pg','k-landak','**Landak yang Kesepian**

Lani si landak tinggal di tepi hutan jati. Ia rajin dan pandai menyimpan makanan. Namun, ia tidak mempunyai teman. Setiap hewan yang mendekat selalu pergi.

"Durimu tajam. Aku takut terluka," kata Kelinci suatu pagi.

Lani pulang dengan **kecil hati**. Seharian ia tidak keluar dari liangnya.

Malam harinya angin bertiup sangat dingin. Lani mendengar suara menggigil dari luar. Ternyata Kelinci tersesat. Bulunya basah terkena embun.

"Masuklah. Liangku hangat," kata Lani.

Kelinci ragu-ragu. Ia memandang duri di punggung Lani. Lani mengerti. Ia menidurkan durinya rapat ke badan. Setelah itu ia duduk di sudut agar Kelinci merasa aman. Ia juga membagikan ubi simpanannya.

"Durimu ternyata bisa tidur," kata Kelinci sambil tertawa.

"Duriku hanya bangun saat ada bahaya," jawab Lani.

Pagi harinya Kelinci pulang dengan selamat. Ia menceritakan kebaikan Lani kepada semua hewan. Sejak itu liang Lani selalu ramai. Kelinci datang paling awal. Ia membawa wortel segar untuk dimakan bersama. Lani pun tidak lagi makan sendirian di tepi hutan.','Hal yang dilakukan Lani agar Kelinci merasa aman adalah ....','["menidurkan durinya dan duduk di sudut","keluar dari liang sampai pagi","meminta hewan lain datang menemani","mengantar Kelinci pulang malam itu juga"]','0','Teks menyebutkan Lani menidurkan durinya rapat ke badan, lalu duduk di sudut.','Teks Sastra','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,2,'pg','k-landak','**Landak yang Kesepian**

Lani si landak tinggal di tepi hutan jati. Ia rajin dan pandai menyimpan makanan. Namun, ia tidak mempunyai teman. Setiap hewan yang mendekat selalu pergi.

"Durimu tajam. Aku takut terluka," kata Kelinci suatu pagi.

Lani pulang dengan **kecil hati**. Seharian ia tidak keluar dari liangnya.

Malam harinya angin bertiup sangat dingin. Lani mendengar suara menggigil dari luar. Ternyata Kelinci tersesat. Bulunya basah terkena embun.

"Masuklah. Liangku hangat," kata Lani.

Kelinci ragu-ragu. Ia memandang duri di punggung Lani. Lani mengerti. Ia menidurkan durinya rapat ke badan. Setelah itu ia duduk di sudut agar Kelinci merasa aman. Ia juga membagikan ubi simpanannya.

"Durimu ternyata bisa tidur," kata Kelinci sambil tertawa.

"Duriku hanya bangun saat ada bahaya," jawab Lani.

Pagi harinya Kelinci pulang dengan selamat. Ia menceritakan kebaikan Lani kepada semua hewan. Sejak itu liang Lani selalu ramai. Kelinci datang paling awal. Ia membawa wortel segar untuk dimakan bersama. Lani pun tidak lagi makan sendirian di tepi hutan.','Makna ungkapan *kecil hati* dalam cerita tersebut adalah ....','["merasa sangat marah","merasa sedih dan kecewa","mempunyai hati yang sempit","tidak suka berbagi"]','1','Lani dijauhi Kelinci, lalu tidak keluar seharian. Hal itu menunjukkan ia sedih dan kecewa.','Teks Sastra','Memahami tersirat','Makna ungkapan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,3,'kategori','k-landak','**Landak yang Kesepian**

Lani si landak tinggal di tepi hutan jati. Ia rajin dan pandai menyimpan makanan. Namun, ia tidak mempunyai teman. Setiap hewan yang mendekat selalu pergi.

"Durimu tajam. Aku takut terluka," kata Kelinci suatu pagi.

Lani pulang dengan **kecil hati**. Seharian ia tidak keluar dari liangnya.

Malam harinya angin bertiup sangat dingin. Lani mendengar suara menggigil dari luar. Ternyata Kelinci tersesat. Bulunya basah terkena embun.

"Masuklah. Liangku hangat," kata Lani.

Kelinci ragu-ragu. Ia memandang duri di punggung Lani. Lani mengerti. Ia menidurkan durinya rapat ke badan. Setelah itu ia duduk di sudut agar Kelinci merasa aman. Ia juga membagikan ubi simpanannya.

"Durimu ternyata bisa tidur," kata Kelinci sambil tertawa.

"Duriku hanya bangun saat ada bahaya," jawab Lani.

Pagi harinya Kelinci pulang dengan selamat. Ia menceritakan kebaikan Lani kepada semua hewan. Sejak itu liang Lani selalu ramai. Kelinci datang paling awal. Ia membawa wortel segar untuk dimakan bersama. Lani pun tidak lagi makan sendirian di tepi hutan.','Tentukan apakah kejadian sehari-hari berikut mirip dengan sikap Lani kepada Kelinci.

*Tentukan Mirip atau Tidak Mirip untuk setiap pernyataan berikut!*','{"cols":["Mirip","Tidak Mirip"],"rows":["Dewi meminjamkan jas hujan kepada teman yang pernah mengejeknya.","Rudi menolong adiknya setelah dijanjikan hadiah.","Sinta menemani teman yang tersesat walaupun belum akrab."]}','[0,1,0]','Lani menolong hewan yang pernah menjauhinya dan tidak meminta balasan. Rudi menolong karena mengharapkan hadiah.','Teks Sastra','Evaluasi dan apresiasi','Menghubungkan dengan pengalaman');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,4,'mcma','k-tempe','**Dari Kedelai Menjadi Tempe**

Tempe adalah makanan asli Indonesia. Bahan utamanya kedelai. Tempe digemari karena murah, lezat, dan bergizi. Pembuatannya memerlukan kesabaran.

Mula-mula kedelai dicuci sampai bersih. Kedelai lalu direbus dan direndam semalam. Keesokan harinya kulit kedelai dikupas. Kedelai dikukus sampai empuk, kemudian didinginkan di atas tampah.

Setelah dingin, kedelai ditaburi ragi tempe. Ragi mengandung jamur yang baik. Kedelai dan ragi diaduk sampai rata. Campuran itu dibungkus daun pisang atau plastik. Bungkusnya diberi lubang kecil agar udara bisa masuk.

Bungkusan disimpan di tempat yang hangat. Jamur tumbuh menjadi benang putih yang halus. Benang itu mengikat butir kedelai sampai menyatu. Setelah kira-kira dua hari, tempe siap dimasak.

Kebersihan sangat penting dalam pembuatan tempe. Tangan dan alat harus bersih dan kering. Alat yang kotor dapat membuat tempe berbau busuk. Kedelai yang masih panas juga tidak boleh diberi ragi. Panas dapat mematikan jamurnya. Karena itu, pembuat tempe selalu bekerja dengan teliti dan sabar setiap hari.','Menurut teks, hal yang dapat menggagalkan pembuatan tempe adalah ....

*Pilihlah semua jawaban yang benar!*','["merendam kedelai selama satu malam","menggunakan alat yang kotor","memberi ragi saat kedelai masih panas","memberi lubang kecil pada bungkusnya"]','[1,2]','Paragraf terakhir menyebut alat kotor membuat tempe busuk dan panas dapat mematikan jamur. Lubang kecil dan perendaman justru bagian dari caranya.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,5,'pg','k-tempe','**Dari Kedelai Menjadi Tempe**

Tempe adalah makanan asli Indonesia. Bahan utamanya kedelai. Tempe digemari karena murah, lezat, dan bergizi. Pembuatannya memerlukan kesabaran.

Mula-mula kedelai dicuci sampai bersih. Kedelai lalu direbus dan direndam semalam. Keesokan harinya kulit kedelai dikupas. Kedelai dikukus sampai empuk, kemudian didinginkan di atas tampah.

Setelah dingin, kedelai ditaburi ragi tempe. Ragi mengandung jamur yang baik. Kedelai dan ragi diaduk sampai rata. Campuran itu dibungkus daun pisang atau plastik. Bungkusnya diberi lubang kecil agar udara bisa masuk.

Bungkusan disimpan di tempat yang hangat. Jamur tumbuh menjadi benang putih yang halus. Benang itu mengikat butir kedelai sampai menyatu. Setelah kira-kira dua hari, tempe siap dimasak.

Kebersihan sangat penting dalam pembuatan tempe. Tangan dan alat harus bersih dan kering. Alat yang kotor dapat membuat tempe berbau busuk. Kedelai yang masih panas juga tidak boleh diberi ragi. Panas dapat mematikan jamurnya. Karena itu, pembuat tempe selalu bekerja dengan teliti dan sabar setiap hari.','Perhatikan bagan pembuatan tempe berikut.

| Urutan | Kegiatan |
| 1 | dicuci |
| 2 | direbus dan direndam |
| 3 | dikupas kulitnya |
| 4 | .... |
| 5 | ditaburi ragi |

Isi yang tepat untuk urutan ke-4 adalah ....','["disimpan di tempat hangat","diaduk sampai rata","dibungkus daun pisang","dikukus dan didinginkan"]','3','Setelah kulitnya dikupas, kedelai dikukus sampai empuk, lalu didinginkan sebelum diberi ragi.','Teks Informasi','Memahami tersurat','Menyajikan kembali informasi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,6,'pg','k-tempe','**Dari Kedelai Menjadi Tempe**

Tempe adalah makanan asli Indonesia. Bahan utamanya kedelai. Tempe digemari karena murah, lezat, dan bergizi. Pembuatannya memerlukan kesabaran.

Mula-mula kedelai dicuci sampai bersih. Kedelai lalu direbus dan direndam semalam. Keesokan harinya kulit kedelai dikupas. Kedelai dikukus sampai empuk, kemudian didinginkan di atas tampah.

Setelah dingin, kedelai ditaburi ragi tempe. Ragi mengandung jamur yang baik. Kedelai dan ragi diaduk sampai rata. Campuran itu dibungkus daun pisang atau plastik. Bungkusnya diberi lubang kecil agar udara bisa masuk.

Bungkusan disimpan di tempat yang hangat. Jamur tumbuh menjadi benang putih yang halus. Benang itu mengikat butir kedelai sampai menyatu. Setelah kira-kira dua hari, tempe siap dimasak.

Kebersihan sangat penting dalam pembuatan tempe. Tangan dan alat harus bersih dan kering. Alat yang kotor dapat membuat tempe berbau busuk. Kedelai yang masih panas juga tidak boleh diberi ragi. Panas dapat mematikan jamurnya. Karena itu, pembuat tempe selalu bekerja dengan teliti dan sabar setiap hari.','Ide pokok paragraf keempat adalah ....','["tempat penyimpanan harus luas","tempe dapat dimasak kapan saja","jamur menyatukan kedelai menjadi tempe","benang jamur berwarna putih"]','2','Paragraf keempat menjelaskan tumbuhnya jamur yang mengikat butir kedelai sampai tempe siap dimasak.','Teks Informasi','Memahami tersirat','Ide pokok');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,7,'mcma','k-panggung','**Giliranku di Panggung**

Namaku Damar. Besok aku membaca puisi pada acara perpisahan kakak kelas. Aku sudah hafal semua baitnya. Namun, perutku terasa mulas sejak sore.

"Bagaimana kalau aku lupa?" tanyaku kepada Ibu.

Ibu mengambil sebuah kotak dari lemari. Di dalamnya ada foto anak perempuan memegang mikrofon. Mata anak itu berkaca-kaca.

"Itu Ibu, kelas lima," kata Ibu. "Ibu lupa satu bait. Penonton diam. Lalu Bu Guru bertepuk tangan. Ibu menarik napas dan mulai lagi."

Aku memandang foto itu lama sekali.

Keesokan harinya namaku dipanggil. Kakiku gemetar menaiki tangga. Bait pertama lancar. Bait kedua juga lancar. Tiba-tiba kepalaku kosong. Semua mata menatapku.

Aku melihat Ibu di barisan belakang. Ibu menarik napas panjang sambil tersenyum. Aku ikut menarik napas. Bait ketiga pun kembali ke ingatanku.

Tepuk tangan terdengar ketika aku selesai. Aku turun dengan langkah ringan. Lututku tidak gemetar lagi.

Di rumah, Ibu menaruh fotoku di dalam kotak yang sama. Letaknya tepat di samping foto Ibu.','Hal yang terjadi ketika Damar berada di panggung adalah ....

*Pilihlah semua jawaban yang benar!*','["Ibu naik ke panggung membantunya.","Ia lupa sebentar setelah bait kedua.","Ia melihat Ibu di barisan belakang.","Bu Guru membacakan bait ketiga untuknya."]','[1,2]','Setelah bait kedua, kepala Damar kosong. Ia lalu melihat Ibu di barisan belakang dan ingat bait ketiga.','Teks Sastra','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,8,'pg','k-panggung','**Giliranku di Panggung**

Namaku Damar. Besok aku membaca puisi pada acara perpisahan kakak kelas. Aku sudah hafal semua baitnya. Namun, perutku terasa mulas sejak sore.

"Bagaimana kalau aku lupa?" tanyaku kepada Ibu.

Ibu mengambil sebuah kotak dari lemari. Di dalamnya ada foto anak perempuan memegang mikrofon. Mata anak itu berkaca-kaca.

"Itu Ibu, kelas lima," kata Ibu. "Ibu lupa satu bait. Penonton diam. Lalu Bu Guru bertepuk tangan. Ibu menarik napas dan mulai lagi."

Aku memandang foto itu lama sekali.

Keesokan harinya namaku dipanggil. Kakiku gemetar menaiki tangga. Bait pertama lancar. Bait kedua juga lancar. Tiba-tiba kepalaku kosong. Semua mata menatapku.

Aku melihat Ibu di barisan belakang. Ibu menarik napas panjang sambil tersenyum. Aku ikut menarik napas. Bait ketiga pun kembali ke ingatanku.

Tepuk tangan terdengar ketika aku selesai. Aku turun dengan langkah ringan. Lututku tidak gemetar lagi.

Di rumah, Ibu menaruh fotoku di dalam kotak yang sama. Letaknya tepat di samping foto Ibu.','Alasan Ibu menunjukkan foto lamanya kepada Damar adalah ....','["agar Damar tahu bahwa lupa bisa diatasi","karena Damar meminta melihat foto","agar Damar meniru pakaian Ibu","karena Ibu ingin tampil lagi"]','0','Ibu bercerita bahwa ia pernah lupa, lalu mencoba lagi. Cerita itu menenangkan Damar.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,9,'kategori','k-panggung','**Giliranku di Panggung**

Namaku Damar. Besok aku membaca puisi pada acara perpisahan kakak kelas. Aku sudah hafal semua baitnya. Namun, perutku terasa mulas sejak sore.

"Bagaimana kalau aku lupa?" tanyaku kepada Ibu.

Ibu mengambil sebuah kotak dari lemari. Di dalamnya ada foto anak perempuan memegang mikrofon. Mata anak itu berkaca-kaca.

"Itu Ibu, kelas lima," kata Ibu. "Ibu lupa satu bait. Penonton diam. Lalu Bu Guru bertepuk tangan. Ibu menarik napas dan mulai lagi."

Aku memandang foto itu lama sekali.

Keesokan harinya namaku dipanggil. Kakiku gemetar menaiki tangga. Bait pertama lancar. Bait kedua juga lancar. Tiba-tiba kepalaku kosong. Semua mata menatapku.

Aku melihat Ibu di barisan belakang. Ibu menarik napas panjang sambil tersenyum. Aku ikut menarik napas. Bait ketiga pun kembali ke ingatanku.

Tepuk tangan terdengar ketika aku selesai. Aku turun dengan langkah ringan. Lututku tidak gemetar lagi.

Di rumah, Ibu menaruh fotoku di dalam kotak yang sama. Letaknya tepat di samping foto Ibu.','Tentukan kesesuaian perasaan Damar dengan peristiwa dalam cerita.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Damar kesal melihat Ibu di antara penonton.","Damar kecewa ketika turun dari panggung.","Damar cemas pada sore hari sebelum acara."]}','[1,1,0]','Perut mulas menunjukkan cemas. Langkah ringan menunjukkan lega. Senyum Ibu justru membantu Damar.','Teks Sastra','Evaluasi dan apresiasi','Perasaan dan watak tokoh');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,10,'pg','k-surat','Solo, 9 Februari 2026

Untuk sahabatku, Wulan

Hai, Wulan! Bagaimana kabarmu di Makassar? Semoga kamu sehat dan sudah kerasan di sekolah baru.

Aku punya kabar gembira. Kelas kita sekarang mempunyai pojok baca. Awalnya sudut kelas itu hanya berisi kursi rusak. Pak Guru mengajak kami membersihkannya. Dinding yang kusam kami cat biru. Kami lalu **menghimpun** buku bekas dari rumah. Dalam seminggu terkumpul delapan puluh buku.

Setiap istirahat ada petugas yang mencatat peminjam. Minggu ini giliranku. Ternyata pekerjaan itu tidak mudah. Ada buku yang terlambat kembali. Ada pula buku yang sampulnya sobek. Aku belajar menegur teman dengan sopan. Kami lalu menyampul semua buku bersama-sama.

Buku kesukaanmu, cerita tentang pelaut, paling sering dipinjam. Setiap kali melihatnya, aku teringat kamu. Dahulu kamu selalu membacakannya dengan suara lucu.

Apakah di sekolahmu juga ada pojok baca? Ceritakan kepadaku, ya. Kalau ada buku bagus dari Makassar, beri tahu aku judulnya. Nanti aku usulkan kepada Pak Guru.

Balas suratku segera. Salam untuk ayah dan ibumu.

Sahabatmu,

Laras','Kata *menghimpun* dalam surat tersebut dapat diganti dengan kata ....','["mengumpulkan","membagikan","memperbaiki","menjual"]','0','Buku bekas dari rumah dihimpun sehingga terkumpul delapan puluh buku. Jadi, menghimpun berarti mengumpulkan.','Teks Informasi','Memahami tersurat','Kosakata');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,11,'pg','k-surat','Solo, 9 Februari 2026

Untuk sahabatku, Wulan

Hai, Wulan! Bagaimana kabarmu di Makassar? Semoga kamu sehat dan sudah kerasan di sekolah baru.

Aku punya kabar gembira. Kelas kita sekarang mempunyai pojok baca. Awalnya sudut kelas itu hanya berisi kursi rusak. Pak Guru mengajak kami membersihkannya. Dinding yang kusam kami cat biru. Kami lalu **menghimpun** buku bekas dari rumah. Dalam seminggu terkumpul delapan puluh buku.

Setiap istirahat ada petugas yang mencatat peminjam. Minggu ini giliranku. Ternyata pekerjaan itu tidak mudah. Ada buku yang terlambat kembali. Ada pula buku yang sampulnya sobek. Aku belajar menegur teman dengan sopan. Kami lalu menyampul semua buku bersama-sama.

Buku kesukaanmu, cerita tentang pelaut, paling sering dipinjam. Setiap kali melihatnya, aku teringat kamu. Dahulu kamu selalu membacakannya dengan suara lucu.

Apakah di sekolahmu juga ada pojok baca? Ceritakan kepadaku, ya. Kalau ada buku bagus dari Makassar, beri tahu aku judulnya. Nanti aku usulkan kepada Pak Guru.

Balas suratku segera. Salam untuk ayah dan ibumu.

Sahabatmu,

Laras','Isi utama surat Laras adalah ....','["mengajak Wulan pindah sekolah lagi","menceritakan pojok baca baru di kelasnya","mengeluhkan teman yang merusak buku","meminta Wulan mengirim buku ke Solo"]','1','Sebagian besar isi surat menceritakan pembuatan dan kegiatan pojok baca.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,12,'kategori','k-surat','Solo, 9 Februari 2026

Untuk sahabatku, Wulan

Hai, Wulan! Bagaimana kabarmu di Makassar? Semoga kamu sehat dan sudah kerasan di sekolah baru.

Aku punya kabar gembira. Kelas kita sekarang mempunyai pojok baca. Awalnya sudut kelas itu hanya berisi kursi rusak. Pak Guru mengajak kami membersihkannya. Dinding yang kusam kami cat biru. Kami lalu **menghimpun** buku bekas dari rumah. Dalam seminggu terkumpul delapan puluh buku.

Setiap istirahat ada petugas yang mencatat peminjam. Minggu ini giliranku. Ternyata pekerjaan itu tidak mudah. Ada buku yang terlambat kembali. Ada pula buku yang sampulnya sobek. Aku belajar menegur teman dengan sopan. Kami lalu menyampul semua buku bersama-sama.

Buku kesukaanmu, cerita tentang pelaut, paling sering dipinjam. Setiap kali melihatnya, aku teringat kamu. Dahulu kamu selalu membacakannya dengan suara lucu.

Apakah di sekolahmu juga ada pojok baca? Ceritakan kepadaku, ya. Kalau ada buku bagus dari Makassar, beri tahu aku judulnya. Nanti aku usulkan kepada Pak Guru.

Balas suratku segera. Salam untuk ayah dan ibumu.

Sahabatmu,

Laras','Tentukan apakah tindakan berikut sesuai dengan sikap Laras saat menjadi petugas pojok baca.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Memarahi teman di depan kelas karena buku sobek.","Mengajak teman merawat barang milik bersama.","Mengingatkan teman yang terlambat mengembalikan buku dengan kata yang baik."]}','[1,0,0]','Laras belajar menegur dengan sopan dan menyampul buku bersama teman-temannya.','Teks Informasi','Evaluasi dan apresiasi','Menghubungkan dengan pengalaman');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,13,'pg','k-kali','**Kampung di Tepi Sungai**

Sepuluh tahun lalu, sungai di Kampung Tirto dipenuhi sampah. Airnya hitam dan berbau. Warga membangun rumah **membelakangi** sungai. Tidak ada orang yang mau duduk di tepinya.

Pada suatu musim hujan, sungai itu meluap. Sampah menyumbat aliran air di bawah jembatan. Puluhan rumah terendam selama tiga hari. Sejak itu warga sadar bahwa mereka harus berubah.

Setiap Minggu pagi warga mengangkat sampah dari sungai. Anak-anak memasang papan larangan. Setiap gang kini mempunyai tempat sampah terpilah. Warga yang membuang sampah ke sungai wajib ikut membersihkan tepian selama sebulan.

Perubahannya terasa setelah dua tahun. Air sungai mulai jernih. Ikan kecil terlihat lagi di sela batu. Beberapa warga memindahkan pintu rumahnya agar menghadap sungai. Mereka menanam bunga di sepanjang tepian.

Sekarang tepi sungai menjadi tempat bermain dan berolahraga. Pada hari libur, banyak pengunjung datang untuk berfoto. Warga menjual makanan dan minuman kepada mereka. Banjir pun tidak pernah lagi masuk ke rumah. Sungai yang dahulu dihindari kini menjadi kebanggaan kampung.','Kata *membelakangi* dalam teks tersebut berarti ....','["membangun di atas","pindah menjauh dari","berjalan mundur ke arah","menempatkan bagian belakang ke arah"]','3','Rumah yang membelakangi sungai berarti bagian belakangnya menghadap ke sungai.','Teks Informasi','Memahami tersurat','Kosakata');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,14,'mcma','k-kali','**Kampung di Tepi Sungai**

Sepuluh tahun lalu, sungai di Kampung Tirto dipenuhi sampah. Airnya hitam dan berbau. Warga membangun rumah **membelakangi** sungai. Tidak ada orang yang mau duduk di tepinya.

Pada suatu musim hujan, sungai itu meluap. Sampah menyumbat aliran air di bawah jembatan. Puluhan rumah terendam selama tiga hari. Sejak itu warga sadar bahwa mereka harus berubah.

Setiap Minggu pagi warga mengangkat sampah dari sungai. Anak-anak memasang papan larangan. Setiap gang kini mempunyai tempat sampah terpilah. Warga yang membuang sampah ke sungai wajib ikut membersihkan tepian selama sebulan.

Perubahannya terasa setelah dua tahun. Air sungai mulai jernih. Ikan kecil terlihat lagi di sela batu. Beberapa warga memindahkan pintu rumahnya agar menghadap sungai. Mereka menanam bunga di sepanjang tepian.

Sekarang tepi sungai menjadi tempat bermain dan berolahraga. Pada hari libur, banyak pengunjung datang untuk berfoto. Warga menjual makanan dan minuman kepada mereka. Banjir pun tidak pernah lagi masuk ke rumah. Sungai yang dahulu dihindari kini menjadi kebanggaan kampung.','Simpulan yang sesuai dengan isi teks adalah ....

*Pilihlah semua jawaban yang benar!*','["Sungai yang bersih menambah penghasilan warga.","Pengunjung membantu membersihkan sungai.","Banjir selalu terjadi setiap musim hujan.","Kebiasaan warga memengaruhi keadaan sungai."]','[0,3]','Sungai membaik setelah kebiasaan warga berubah. Warga juga dapat berjualan kepada pengunjung.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,15,'pg','k-kali','**Kampung di Tepi Sungai**

Sepuluh tahun lalu, sungai di Kampung Tirto dipenuhi sampah. Airnya hitam dan berbau. Warga membangun rumah **membelakangi** sungai. Tidak ada orang yang mau duduk di tepinya.

Pada suatu musim hujan, sungai itu meluap. Sampah menyumbat aliran air di bawah jembatan. Puluhan rumah terendam selama tiga hari. Sejak itu warga sadar bahwa mereka harus berubah.

Setiap Minggu pagi warga mengangkat sampah dari sungai. Anak-anak memasang papan larangan. Setiap gang kini mempunyai tempat sampah terpilah. Warga yang membuang sampah ke sungai wajib ikut membersihkan tepian selama sebulan.

Perubahannya terasa setelah dua tahun. Air sungai mulai jernih. Ikan kecil terlihat lagi di sela batu. Beberapa warga memindahkan pintu rumahnya agar menghadap sungai. Mereka menanam bunga di sepanjang tepian.

Sekarang tepi sungai menjadi tempat bermain dan berolahraga. Pada hari libur, banyak pengunjung datang untuk berfoto. Warga menjual makanan dan minuman kepada mereka. Banjir pun tidak pernah lagi masuk ke rumah. Sungai yang dahulu dihindari kini menjadi kebanggaan kampung.','Pintu rumah beberapa warga dipindahkan menghadap sungai. Hal itu menunjukkan bahwa ....','["rumah lama rusak terendam banjir","warga ingin mengawasi pengunjung","sungai kini menjadi tempat yang disukai","jalan kampung sudah ditutup"]','2','Dahulu warga menghindari sungai. Setelah bersih, mereka ingin menghadap ke sungai.','Teks Informasi','Memahami tersirat','Perubahan tokoh dan latar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,16,'pg','k-tidur','**Mengapa Kita Perlu Tidur Cukup?**

Setelah belajar dan bermain seharian, tubuh kita lelah. Tidur membuat tubuh beristirahat. Saat kita tidur, otak menyimpan pelajaran yang diterima pada siang hari. Karena itu, anak yang cukup tidur lebih mudah mengingat pelajaran.

Tidur juga membantu tubuh tumbuh. Luka kecil lebih cepat pulih. Tubuh pun lebih kuat melawan penyakit. Sebaliknya, anak yang kurang tidur mudah mengantuk dan sulit memusatkan perhatian.

Siswa kelas VI SD Melati ingin mengetahui kebiasaan tidurnya. Mereka mencatat lama tidur selama seminggu. Hasil catatan itu disajikan dalam diagram berikut.

[[batang: Lama tidur siswa kelas VI (orang) | 7 jam=4, 8 jam=8, 9 jam=14, 10 jam=6]]

Setelah membaca diagram itu, mereka membuat kesepakatan. Semua gawai disimpan satu jam sebelum tidur. Lampu kamar juga diredupkan. Buku pelajaran disiapkan sebelum malam agar pagi hari tidak terburu-buru.

Dua minggu kemudian mereka mencatat lagi. Anak yang tidur hanya tujuh jam tinggal satu orang. Guru mereka juga melihat perubahan. Kelas menjadi lebih bersemangat pada jam pertama. Tidak ada lagi siswa yang menguap sambil menulis.','Hal yang dilakukan otak saat kita tidur menurut teks adalah ....','["menyimpan pelajaran","melawan penyakit","meredupkan cahaya","menyembuhkan luka"]','0','Paragraf pertama menyebutkan bahwa otak menyimpan pelajaran yang diterima pada siang hari.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,17,'pg','k-tidur','**Mengapa Kita Perlu Tidur Cukup?**

Setelah belajar dan bermain seharian, tubuh kita lelah. Tidur membuat tubuh beristirahat. Saat kita tidur, otak menyimpan pelajaran yang diterima pada siang hari. Karena itu, anak yang cukup tidur lebih mudah mengingat pelajaran.

Tidur juga membantu tubuh tumbuh. Luka kecil lebih cepat pulih. Tubuh pun lebih kuat melawan penyakit. Sebaliknya, anak yang kurang tidur mudah mengantuk dan sulit memusatkan perhatian.

Siswa kelas VI SD Melati ingin mengetahui kebiasaan tidurnya. Mereka mencatat lama tidur selama seminggu. Hasil catatan itu disajikan dalam diagram berikut.

[[batang: Lama tidur siswa kelas VI (orang) | 7 jam=4, 8 jam=8, 9 jam=14, 10 jam=6]]

Setelah membaca diagram itu, mereka membuat kesepakatan. Semua gawai disimpan satu jam sebelum tidur. Lampu kamar juga diredupkan. Buku pelajaran disiapkan sebelum malam agar pagi hari tidak terburu-buru.

Dua minggu kemudian mereka mencatat lagi. Anak yang tidur hanya tujuh jam tinggal satu orang. Guru mereka juga melihat perubahan. Kelas menjadi lebih bersemangat pada jam pertama. Tidak ada lagi siswa yang menguap sambil menulis.','Tujuan siswa menyimpan gawai satu jam sebelum tidur adalah agar ....','["gawai tidak cepat rusak","mereka dapat tidur lebih lama","mereka sempat membuat diagram","guru tidak memarahi mereka"]','1','Kesepakatan dibuat setelah mereka melihat data lama tidur. Hasilnya, siswa yang kurang tidur berkurang.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,18,'kategori','k-tidur','**Mengapa Kita Perlu Tidur Cukup?**

Setelah belajar dan bermain seharian, tubuh kita lelah. Tidur membuat tubuh beristirahat. Saat kita tidur, otak menyimpan pelajaran yang diterima pada siang hari. Karena itu, anak yang cukup tidur lebih mudah mengingat pelajaran.

Tidur juga membantu tubuh tumbuh. Luka kecil lebih cepat pulih. Tubuh pun lebih kuat melawan penyakit. Sebaliknya, anak yang kurang tidur mudah mengantuk dan sulit memusatkan perhatian.

Siswa kelas VI SD Melati ingin mengetahui kebiasaan tidurnya. Mereka mencatat lama tidur selama seminggu. Hasil catatan itu disajikan dalam diagram berikut.

[[batang: Lama tidur siswa kelas VI (orang) | 7 jam=4, 8 jam=8, 9 jam=14, 10 jam=6]]

Setelah membaca diagram itu, mereka membuat kesepakatan. Semua gawai disimpan satu jam sebelum tidur. Lampu kamar juga diredupkan. Buku pelajaran disiapkan sebelum malam agar pagi hari tidak terburu-buru.

Dua minggu kemudian mereka mencatat lagi. Anak yang tidur hanya tujuh jam tinggal satu orang. Guru mereka juga melihat perubahan. Kelas menjadi lebih bersemangat pada jam pertama. Tidak ada lagi siswa yang menguap sambil menulis.','Tentukan kesesuaian pernyataan berikut dengan diagram dan teks.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Diagram menunjukkan lama tidur setelah kesepakatan dibuat.","Diagram mendukung isi paragraf ketiga.","Menurut diagram, paling banyak siswa tidur selama 9 jam."]}','[1,0,0]','Diagram memuat catatan minggu pertama, sebelum kesepakatan. Batang tertinggi adalah 9 jam dengan 14 siswa.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,19,'pg','k-dompet','**Dompet di Bangku Bus**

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

Kami tertawa bersama. Sore itu kami tiba di rumah lebih lambat. Anehnya, aku tidak merasa lelah sedikit pun.','Benda yang membuat tokoh aku menduga uang itu untuk membeli obat adalah ....','["kartu nama sopir","surat dari dokter hewan","resep di belakang foto","botol obat di bangku"]','2','Di belakang foto nenek terselip resep obat.','Teks Sastra','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,20,'mcma','k-dompet','**Dompet di Bangku Bus**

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

Kami tertawa bersama. Sore itu kami tiba di rumah lebih lambat. Anehnya, aku tidak merasa lelah sedikit pun.','Watak Arga pada akhir cerita adalah ....

*Pilihlah semua jawaban yang benar!*','["mudah berputus asa","peduli kepada orang lain","tidak mengharapkan imbalan","suka menyalahkan teman"]','[1,2]','Arga menolak uang dari Nenek dan memintanya dipakai membeli obat.','Teks Sastra','Memahami tersirat','Perasaan dan watak tokoh');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,21,'kategori','k-dompet','**Dompet di Bangku Bus**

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

Kami tertawa bersama. Sore itu kami tiba di rumah lebih lambat. Anehnya, aku tidak merasa lelah sedikit pun.','Tentukan apakah kejadian berikut mirip dengan peristiwa dalam cerita.

*Tentukan Mirip atau Tidak Mirip untuk setiap pernyataan berikut!*','{"cols":["Mirip","Tidak Mirip"],"rows":["Beni menemukan jam tangan di kamar mandi sekolah, lalu menyerahkannya kepada guru.","Yoga mengejar pembeli yang meninggalkan uang kembalian.","Tika menyimpan uang temuan sambil menunggu ada yang bertanya."]}','[0,0,1]','Tokoh dalam cerita segera mengusahakan barang temuan kembali kepada pemiliknya. Tika hanya menyimpannya.','Teks Sastra','Evaluasi dan apresiasi','Menghubungkan dengan pengalaman');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,22,'pg','k-penyu','**Pulang ke Pantai Kelahiran**

Penyu menghabiskan hampir seluruh hidupnya di laut. Namun, penyu betina selalu naik ke darat untuk bertelur. Banyak penyu kembali ke pantai tempat mereka menetas dahulu.

Penyu bertelur pada malam hari. Dengan sirip belakangnya, ia menggali lubang di pasir. Sekali bertelur, seekor penyu dapat mengeluarkan sekitar seratus butir telur. Lubang itu ditutup lagi dengan pasir. Setelah itu penyu kembali ke laut.

Kira-kira dua bulan kemudian telur menetas. Bayi penyu disebut tukik. Tukik merangkak menuju laut dengan mengikuti cahaya di atas air. Perjalanan itu berbahaya. Kepiting dan burung sudah menunggu. Lampu yang terang di pantai juga dapat membuat tukik salah arah.

Dahulu telur penyu di Pantai Sukamaju sering diambil untuk dijual. Penyu yang datang makin sedikit. Kini warga mengubah kebiasaan itu. Mereka memindahkan telur ke tempat yang aman. Lampu di tepi pantai dimatikan pada musim bertelur.

Tukik yang menetas dilepas bersama anak-anak sekolah. Setiap tahun jumlah sarang penyu bertambah. Warga yang dahulu mencari telur sekarang menjadi penjaganya.','Alat yang digunakan penyu untuk menggali lubang adalah ....','["sirip depan","mulut","tempurung","sirip belakang"]','3','Paragraf kedua menyebutkan penyu menggali lubang dengan sirip belakangnya.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,23,'mcma','k-penyu','**Pulang ke Pantai Kelahiran**

Penyu menghabiskan hampir seluruh hidupnya di laut. Namun, penyu betina selalu naik ke darat untuk bertelur. Banyak penyu kembali ke pantai tempat mereka menetas dahulu.

Penyu bertelur pada malam hari. Dengan sirip belakangnya, ia menggali lubang di pasir. Sekali bertelur, seekor penyu dapat mengeluarkan sekitar seratus butir telur. Lubang itu ditutup lagi dengan pasir. Setelah itu penyu kembali ke laut.

Kira-kira dua bulan kemudian telur menetas. Bayi penyu disebut tukik. Tukik merangkak menuju laut dengan mengikuti cahaya di atas air. Perjalanan itu berbahaya. Kepiting dan burung sudah menunggu. Lampu yang terang di pantai juga dapat membuat tukik salah arah.

Dahulu telur penyu di Pantai Sukamaju sering diambil untuk dijual. Penyu yang datang makin sedikit. Kini warga mengubah kebiasaan itu. Mereka memindahkan telur ke tempat yang aman. Lampu di tepi pantai dimatikan pada musim bertelur.

Tukik yang menetas dilepas bersama anak-anak sekolah. Setiap tahun jumlah sarang penyu bertambah. Warga yang dahulu mencari telur sekarang menjadi penjaganya.','Perubahan yang terjadi di Pantai Sukamaju adalah ....

*Pilihlah semua jawaban yang benar!*','["Jumlah sarang penyu bertambah.","Pencari telur menjadi penjaga penyu.","Penyu tidak lagi bertelur di pasir.","Lampu pantai dibuat makin terang."]','[0,1]','Paragraf terakhir menyebut jumlah sarang bertambah dan pencari telur kini menjadi penjaga.','Teks Informasi','Memahami tersirat','Perubahan tokoh dan latar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,24,'kategori','k-penyu','**Pulang ke Pantai Kelahiran**

Penyu menghabiskan hampir seluruh hidupnya di laut. Namun, penyu betina selalu naik ke darat untuk bertelur. Banyak penyu kembali ke pantai tempat mereka menetas dahulu.

Penyu bertelur pada malam hari. Dengan sirip belakangnya, ia menggali lubang di pasir. Sekali bertelur, seekor penyu dapat mengeluarkan sekitar seratus butir telur. Lubang itu ditutup lagi dengan pasir. Setelah itu penyu kembali ke laut.

Kira-kira dua bulan kemudian telur menetas. Bayi penyu disebut tukik. Tukik merangkak menuju laut dengan mengikuti cahaya di atas air. Perjalanan itu berbahaya. Kepiting dan burung sudah menunggu. Lampu yang terang di pantai juga dapat membuat tukik salah arah.

Dahulu telur penyu di Pantai Sukamaju sering diambil untuk dijual. Penyu yang datang makin sedikit. Kini warga mengubah kebiasaan itu. Mereka memindahkan telur ke tempat yang aman. Lampu di tepi pantai dimatikan pada musim bertelur.

Tukik yang menetas dilepas bersama anak-anak sekolah. Setiap tahun jumlah sarang penyu bertambah. Warga yang dahulu mencari telur sekarang menjadi penjaganya.','Tentukan kesesuaian antarbagian teks berikut.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Mematikan lampu pantai sesuai dengan bahaya yang dijelaskan pada paragraf ketiga.","Judul teks tidak cocok karena penyu tidak pernah naik ke darat.","Paragraf keempat bertentangan dengan paragraf kelima."]}','[0,1,1]','Paragraf keempat menjelaskan perubahan kebiasaan warga dan paragraf kelima menjelaskan hasilnya. Keduanya saling melengkapi.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,25,'mcma','k-puisi','**Sawah Bapak**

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
di sana tumbuh sepiring nasiku','Benda yang dibawa tokoh dalam puisi tersebut adalah ....

*Pilihlah semua jawaban yang benar!*','["kendi","tikar","cangkul","keranjang"]','[0,2]','Bapak memanggul cangkul dan tokoh aku membawa kendi serta nasi.','Teks Sastra','Memahami tersurat','Kosakata');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,26,'pg','k-puisi','**Sawah Bapak**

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
di sana tumbuh sepiring nasiku','Larik *matahari naik ke pundaknya* berarti ....','["Bapak beristirahat di tempat teduh","matahari terbenam di belakang Bapak","Bapak menggendong lampu yang terang","hari makin siang dan panas saat Bapak bekerja"]','3','Matahari yang naik menunjukkan hari makin siang. Panasnya terasa di pundak Bapak, lalu keringatnya jatuh.','Teks Sastra','Memahami tersirat','Makna dan suasana puisi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,27,'pg','k-puisi','**Sawah Bapak**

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
di sana tumbuh sepiring nasiku','Pesan yang disampaikan Bapak melalui *padi itu guru* adalah ....','["orang yang lelah boleh menunduk","padi perlu disiram setiap pagi","orang yang berilmu sebaiknya rendah hati","setiap anak harus menjadi petani"]','2','Padi yang makin berisi makin menunduk. Itu menggambarkan orang yang makin pandai, tetapi tetap rendah hati.','Teks Sastra','Memahami tersirat','Amanat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,28,'pg','k-air','**Menampung Air Hujan**

Setiap musim kemarau, SD Harapan kekurangan air. Bak kamar mandi sering kosong. Tanaman di halaman pun layu. Padahal, pada musim hujan air melimpah dan terbuang ke selokan.

Pak Guru mengajak siswa menampung air hujan. Mereka memasang talang di tepi atap. Air mengalir dari talang ke pipa. Pipa itu diberi saringan agar daun tidak ikut masuk. Air lalu disimpan di dalam tangki besar yang tertutup. Tutup itu mencegah nyamuk bertelur.

Air hujan dari tangki tidak untuk diminum. Siswa memakainya untuk menyiram tanaman, mengepel lantai, dan membersihkan kamar mandi. Pemakaiannya dicatat setiap bulan seperti pada diagram berikut.

[[batang: Pemakaian air hujan dalam sebulan (tangki) | Kamar mandi=6, Tanaman=4, Lantai=2]]

Sekarang tagihan air sekolah berkurang. Halaman tetap hijau sampai akhir kemarau. Siswa juga mendapat tugas baru. Setiap Jumat mereka membersihkan talang dan saringan. Jika kotor, aliran air dapat tersumbat.

Warga di sekitar sekolah mulai meniru cara ini. Beberapa rumah sudah memasang tangki kecil di samping dapur. Mereka belajar langsung dari para siswa.','Kegunaan saringan pada pipa adalah ....','["membuat air dapat diminum","menahan daun agar tidak masuk","mencegah nyamuk bertelur","mempercepat aliran air"]','1','Paragraf kedua menyebutkan pipa diberi saringan agar daun tidak ikut masuk.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,29,'kategori','k-air','**Menampung Air Hujan**

Setiap musim kemarau, SD Harapan kekurangan air. Bak kamar mandi sering kosong. Tanaman di halaman pun layu. Padahal, pada musim hujan air melimpah dan terbuang ke selokan.

Pak Guru mengajak siswa menampung air hujan. Mereka memasang talang di tepi atap. Air mengalir dari talang ke pipa. Pipa itu diberi saringan agar daun tidak ikut masuk. Air lalu disimpan di dalam tangki besar yang tertutup. Tutup itu mencegah nyamuk bertelur.

Air hujan dari tangki tidak untuk diminum. Siswa memakainya untuk menyiram tanaman, mengepel lantai, dan membersihkan kamar mandi. Pemakaiannya dicatat setiap bulan seperti pada diagram berikut.

[[batang: Pemakaian air hujan dalam sebulan (tangki) | Kamar mandi=6, Tanaman=4, Lantai=2]]

Sekarang tagihan air sekolah berkurang. Halaman tetap hijau sampai akhir kemarau. Siswa juga mendapat tugas baru. Setiap Jumat mereka membersihkan talang dan saringan. Jika kotor, aliran air dapat tersumbat.

Warga di sekitar sekolah mulai meniru cara ini. Beberapa rumah sudah memasang tangki kecil di samping dapur. Mereka belajar langsung dari para siswa.','Tentukan apakah kalimat berikut mendukung gagasan bahwa menampung air hujan bermanfaat bagi sekolah.

*Tentukan Mendukung atau Tidak Mendukung untuk setiap pernyataan berikut!*','{"cols":["Mendukung","Tidak Mendukung"],"rows":["Tagihan air sekolah berkurang.","Halaman tetap hijau sampai akhir kemarau.","Air hujan mengalir dari talang ke pipa."]}','[0,0,1]','Kalimat tentang talang dan pipa menjelaskan cara kerja alat, bukan manfaatnya.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(8,30,'kategori','k-air','**Menampung Air Hujan**

Setiap musim kemarau, SD Harapan kekurangan air. Bak kamar mandi sering kosong. Tanaman di halaman pun layu. Padahal, pada musim hujan air melimpah dan terbuang ke selokan.

Pak Guru mengajak siswa menampung air hujan. Mereka memasang talang di tepi atap. Air mengalir dari talang ke pipa. Pipa itu diberi saringan agar daun tidak ikut masuk. Air lalu disimpan di dalam tangki besar yang tertutup. Tutup itu mencegah nyamuk bertelur.

Air hujan dari tangki tidak untuk diminum. Siswa memakainya untuk menyiram tanaman, mengepel lantai, dan membersihkan kamar mandi. Pemakaiannya dicatat setiap bulan seperti pada diagram berikut.

[[batang: Pemakaian air hujan dalam sebulan (tangki) | Kamar mandi=6, Tanaman=4, Lantai=2]]

Sekarang tagihan air sekolah berkurang. Halaman tetap hijau sampai akhir kemarau. Siswa juga mendapat tugas baru. Setiap Jumat mereka membersihkan talang dan saringan. Jika kotor, aliran air dapat tersumbat.

Warga di sekitar sekolah mulai meniru cara ini. Beberapa rumah sudah memasang tangki kecil di samping dapur. Mereka belajar langsung dari para siswa.','Tentukan kesesuaian pernyataan berikut dengan diagram dan teks.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Diagram tidak memuat air minum karena air tangki tidak untuk diminum.","Menurut diagram, air paling banyak dipakai untuk menyiram tanaman.","Kegiatan pada diagram sama dengan kegiatan yang disebut dalam teks."]}','[0,1,0]','Diagram memuat kamar mandi, tanaman, dan lantai, sama dengan teks. Pemakaian terbanyak adalah kamar mandi, yaitu 6 tangki.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO settings(key,value) VALUES('tka_mtk','7'),('tka_bin','8');
INSERT INTO events(id,title,token,active,show_token,show_result) VALUES(1,'Simulasi TKA dan AN 1','SIAP27',1,1,1);
INSERT INTO event_sessions(event_id,packet_id,day,sort) VALUES(1,1,1,1);
INSERT INTO event_sessions(event_id,packet_id,day,sort) VALUES(1,7,1,2);
INSERT INTO event_sessions(event_id,packet_id,day,sort) VALUES(1,3,1,3);
INSERT INTO event_sessions(event_id,packet_id,day,sort) VALUES(1,1,2,4);
INSERT INTO event_sessions(event_id,packet_id,day,sort) VALUES(1,8,2,5);
INSERT INTO event_sessions(event_id,packet_id,day,sort) VALUES(1,5,2,6);
INSERT INTO courses(id,title,subject,grade,descr,icon,sort) VALUES(1,'Matematika Kelas VI','Matematika','Kelas VI','Bilangan, bangun, dan data untuk persiapan TKA.','calculator',1);
INSERT INTO chapters(id,course_id,title,sort) VALUES(1,1,'Operasi hitung bilangan',1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(1,'materi','Hitung yang mana dulu?','Soal cerita sering memakai lebih dari satu operasi. Kalau urutannya salah, hasilnya ikut salah.

## Urutan mengerjakan

1. Kerjakan yang ada di dalam **kurung**.
2. Kerjakan **perkalian dan pembagian**, dari kiri ke kanan.
3. Kerjakan **penjumlahan dan pengurangan**, dari kiri ke kanan.

$20 + 6 \times 3 = 20 + 18 = 38$

$(20 + 6) \times 3 = 26 \times 3 = 78$

Angkanya sama, tetapi hasilnya berbeda karena ada tanda kurung.

## Mengenali operasi dari cerita

| Kata dalam soal | Operasi |
| dibeli lagi, digabung, seluruhnya | penjumlahan |
| diberikan, dipakai, sisa | pengurangan |
| setiap kotak berisi, sebanyak ... kali | perkalian |
| dibagi rata, dimasukkan ke dalam kotak | pembagian |

> Pada pembagian yang bersisa, baca lagi ceritanya. Sisa barang kadang tetap membutuhkan satu wadah tambahan.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(1,'contoh','Contoh: menyewa mobil','**Soal.** Sebanyak 125 siswa akan pergi ke museum. Satu mobil memuat 12 siswa. Berapa mobil yang harus disewa?

**Langkah 1.** Bagi banyak siswa dengan isi satu mobil.

$125 \div 12 = 10$ sisa $5$

**Langkah 2.** Baca lagi ceritanya. Sepuluh mobil memuat 120 siswa. Masih ada 5 siswa yang belum terangkut.

**Langkah 3.** Lima siswa itu tetap membutuhkan satu mobil.

$10 + 1 = 11$

Jadi, mobil yang harus disewa adalah **11 mobil**.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(9,'Latihan - Operasi hitung bilangan','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(9,1,'pg',NULL,NULL,'Hasil dari $48 + 12 \times 5 = ....$','["$108$","$120$","$65$","$300$"]','0','Kalikan dulu: $12 \times 5 = 60$. Lalu $48 + 60 = 108$.','Bilangan','Pemahaman','Operasi bilangan cacah');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(9,2,'pg',NULL,NULL,'Hasil dari $(150 - 30) \div 4 = ....$','["$45$","$26$","$120$","$30$"]','3','Kerjakan yang di dalam kurung dulu: $120 \div 4 = 30$.','Bilangan','Pemahaman','Operasi bilangan cacah');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(9,3,'kategori',NULL,NULL,'Pak Joko mempunyai 6 peti telur. Setiap peti berisi 45 telur. Sebanyak 18 telur pecah.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Jumlah telur sebelum ada yang pecah 270 butir.","Telur yang masih utuh 262 butir."]}','[0,1]','$6 \times 45 = 270$ dan $270 - 18 = 252$ butir.','Bilangan','Penerapan','Operasi bilangan cacah');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(1,'latihan','Latihan',NULL,9,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(10,'Kuis - Operasi hitung bilangan','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(10,1,'pg',NULL,NULL,'Hasil dari $240 \div 8 + 15 \times 4 = ....$','["$180$","$120$","$90$","$60$"]','2','$240 \div 8 = 30$ dan $15 \times 4 = 60$. Jumlahnya $90$.','Bilangan','Pemahaman','Operasi bilangan cacah');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(10,2,'pg',NULL,NULL,'Sebanyak 200 kue dimasukkan ke dalam kotak. Setiap kotak paling banyak berisi 24 kue. Kotak yang dibutuhkan agar semua kue masuk paling sedikit ....','["10 kotak","9 kotak","7 kotak","8 kotak"]','1','$200 \div 24 = 8$ sisa $8$. Delapan kue yang tersisa membutuhkan satu kotak lagi, jadi 9 kotak.','Bilangan','Penalaran','Operasi bilangan cacah');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(10,3,'pg',NULL,NULL,'Bu Ani membeli 3 lusin gelas seharga Rp60.000 per lusin. Semua gelas dijual Rp6.000 per buah. Keuntungan Bu Ani adalah ....','["Rp36.000","Rp180.000","Rp12.000","Rp216.000"]','0','Modal $3 \times 60.000 = 180.000$. Hasil penjualan $36 \times 6.000 = 216.000$. Untungnya Rp36.000.','Bilangan','Penalaran','Soal cerita uang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(10,4,'mcma',NULL,NULL,'Perhitungan yang hasilnya 100 adalah ....

*Pilihlah semua jawaban yang benar!*','["$500 \\div 5 + 5$","$(30 - 5) \\times 4$","$20 \\times 4 + 10$","$40 + 12 \\times 5$"]','[1,3]','$40 + 60 = 100$ dan $25 \times 4 = 100$. Dua pilihan lainnya bernilai $90$ dan $105$.','Bilangan','Penerapan','Operasi bilangan cacah');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(1,'kuis','Kuis',NULL,10,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(2,1,'Faktor, kelipatan, FPB, dan KPK',2);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(2,'materi','Kapan bertemu lagi?','Dua kata ini mirip, tetapi kebalikannya.

| Istilah | Artinya | Contoh untuk 6 |
| Faktor | bilangan yang membagi habis | 1, 2, 3, 6 |
| Kelipatan | hasil kali dengan 1, 2, 3, ... | 6, 12, 18, 24, ... |

## FPB dan KPK

**FPB** (faktor persekutuan terbesar) dipakai saat barang **dibagi rata sebanyak mungkin**.

**KPK** (kelipatan persekutuan terkecil) dipakai saat kejadian **berulang dan bertemu lagi**.

## Mencari dengan faktorisasi prima

$12 = 2^{2} \times 3$

$18 = 2 \times 3^{2}$

- FPB: ambil faktor yang **sama**, pangkat **terkecil**. $2 \times 3 = 6$
- KPK: ambil **semua** faktor, pangkat **terbesar**. $2^{2} \times 3^{2} = 36$

> Cara mengingat: paket hadiah memakai FPB, jadwal bersama memakai KPK.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(2,'contoh','Contoh: jadwal berenang','**Soal.** Ali berenang setiap 6 hari dan Budi setiap 8 hari. Hari ini mereka berenang bersama. Berapa hari lagi mereka berenang bersama?

**Langkah 1.** Kejadiannya berulang dan bertemu lagi, jadi gunakan **KPK**.

**Langkah 2.** Tulis kelipatannya.

Kelipatan 6: 6, 12, 18, **24**, 30

Kelipatan 8: 8, 16, **24**, 32

**Langkah 3.** Kelipatan sama yang terkecil adalah 24.

Jadi, mereka berenang bersama lagi **24 hari** kemudian.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(11,'Latihan - Faktor, kelipatan, FPB, dan KPK','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(11,1,'pg',NULL,NULL,'FPB dari 24 dan 36 adalah ....','["$72$","$12$","$6$","$4$"]','1','Faktor persekutuan 24 dan 36 adalah 1, 2, 3, 4, 6, dan 12. Yang terbesar 12.','Bilangan','Pemahaman','FPB dan KPK');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(11,2,'pg',NULL,NULL,'KPK dari 10 dan 15 adalah ....','["$5$","$150$","$60$","$30$"]','3','Kelipatan 10: 10, 20, 30. Kelipatan 15: 15, 30. Yang sama dan terkecil adalah 30.','Bilangan','Pemahaman','FPB dan KPK');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(11,3,'kategori',NULL,NULL,'Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["7 adalah faktor dari 42.","54 adalah kelipatan dari 8."]}','[0,1]','$42 \div 7 = 6$ tanpa sisa. Sedangkan $54 \div 8$ bersisa 6.','Bilangan','Pemahaman','FPB dan KPK');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(2,'latihan','Latihan',NULL,11,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(12,'Kuis - Faktor, kelipatan, FPB, dan KPK','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(12,1,'pg',NULL,NULL,'Bu Rini mempunyai 40 permen dan 56 cokelat. Semuanya dibagikan ke dalam kantong dengan isi yang sama tiap kantong. Kantong terbanyak yang dapat dibuat adalah ....','["4 kantong","14 kantong","8 kantong","280 kantong"]','2','Dibagi rata sebanyak mungkin berarti FPB. FPB dari 40 dan 56 adalah 8.','Bilangan','Penerapan','FPB dan KPK');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(12,2,'pg',NULL,NULL,'Bus A berangkat setiap 15 menit dan bus B setiap 20 menit. Keduanya berangkat bersama pukul 07.00. Keduanya berangkat bersama lagi pukul ....','["12.00","08.00","07.35","07.45"]','1','KPK dari 15 dan 20 adalah 60 menit, jadi pukul 08.00.','Bilangan','Penerapan','FPB dan KPK');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(12,3,'mcma',NULL,NULL,'Bilangan yang merupakan faktor dari 36 adalah ....

*Pilihlah semua jawaban yang benar!*','["$9$","$8$","$12$","$72$","$4$"]','[0,2,4]','$36$ habis dibagi 4, 9, dan 12. Bilangan 72 adalah kelipatan 36, bukan faktornya.','Bilangan','Pemahaman','FPB dan KPK');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(12,4,'pg',NULL,NULL,'Dita les piano setiap 4 hari, Eka setiap 6 hari, dan Fani setiap 9 hari. Pada tanggal 1 Maret mereka les bersama. Mereka les bersama lagi pada tanggal ....','["5 April","36 Maret","20 Maret","6 April"]','3','KPK dari 4, 6, dan 9 adalah 36. Bulan Maret 31 hari. Tanggal 1 Maret ditambah 36 hari adalah 6 April.','Bilangan','Penalaran','FPB dan KPK');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(2,'kuis','Kuis',NULL,12,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(3,1,'Pecahan, desimal, dan persen',3);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(3,'materi','Satu nilai, tiga cara menulis','Pernah melihat diskon **50%**? Itu sama dengan **setengah harga**. Pecahan, desimal, dan persen hanyalah tiga cara menulis nilai yang sama.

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

> Ingat: jangan membandingkan $\frac{1}{2}$ dan $0,45$ hanya dari besarnya angka. Ubah dulu $\frac{1}{2}$ menjadi $0,50$.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(3,'contoh','Contoh: diskon di toko','**Soal.** Sepatu seharga Rp200.000 mendapat diskon $15\%$. Berapa harga setelah diskon?

**Langkah 1.** Hitung besar diskon.

$\frac{15}{100} \times 200.000 = 30.000$

**Langkah 2.** Kurangkan dari harga awal.

$200.000 - 30.000 = 170.000$

Jadi, harga sepatu setelah diskon adalah **Rp170.000**.

> Cara cepat: diskon $15\%$ berarti kita membayar $85\%$. Hitung $85\% \times 200.000 = 170.000$.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(13,'Latihan - Pecahan, desimal, dan persen','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(13,1,'pg',NULL,NULL,'Bentuk persen dari $\frac{2}{5}$ adalah ....','["$40\\%$","$25\\%$","$52\\%$","$20\\%$"]','0','$\frac{2}{5} \times 100\% = 40\%$.','Bilangan','Pemahaman','Persen dan diskon');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(13,2,'pg',NULL,NULL,'Bilangan yang paling besar adalah ....','["$\\frac{3}{4}$","$0,8$","$\\frac{7}{10}$","$72\\%$"]','1','Dalam desimal: $0,80$; $0,75$; $0,72$; $0,70$.','Bilangan','Penerapan','Membandingkan dan mengurutkan pecahan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(13,3,'kategori',NULL,NULL,'Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["$\\frac{1}{4} = 25\\%$","$0,6 = 6\\%$"]}','[0,1]','$0,6 = \frac{60}{100} = 60\%$.','Bilangan','Pemahaman','Pecahan senilai');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(3,'latihan','Latihan',NULL,13,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(14,'Kuis - Pecahan, desimal, dan persen','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(14,1,'pg',NULL,NULL,'Hasil dari $\frac{1}{2} + 0,25$ adalah ....','["$65\\%$","$75\\%$","$50\\%$","$27\\%$"]','1','$0,5 + 0,25 = 0,75 = 75\%$.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(14,2,'pg',NULL,NULL,'Tas seharga Rp120.000 mendapat diskon $25\%$. Harga tas setelah diskon adalah ....','["Rp95.000","Rp100.000","Rp90.000","Rp30.000"]','2','Diskon $\frac{1}{4} \times 120.000 = 30.000$. Harga menjadi Rp90.000.','Bilangan','Penerapan','Persen dan diskon');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(14,3,'mcma',NULL,NULL,'Bilangan yang nilainya kurang dari $\frac{1}{2}$ adalah ....

*Pilihlah semua jawaban yang benar!*','["$0,55$","$\\frac{2}{5}$","$45\\%$","$\\frac{3}{5}$"]','[1,2]','$45\% = 0,45$ dan $\frac{2}{5} = 0,40$. Keduanya kurang dari $0,50$.','Bilangan','Penerapan','Membandingkan dan mengurutkan pecahan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(14,4,'pg',NULL,NULL,'Dari 40 siswa, $60\%$ menyukai olahraga. Banyak siswa yang **tidak** menyukai olahraga adalah ....','["20 siswa","14 siswa","24 siswa","16 siswa"]','3','Yang tidak menyukai $40\% \times 40 = 16$ siswa.','Bilangan','Penalaran','Persen dan diskon');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(3,'kuis','Kuis',NULL,14,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(4,1,'Menghitung dengan pecahan',4);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(4,'materi','Menjumlah, mengali, dan membagi pecahan','## Penjumlahan dan pengurangan

Samakan **penyebutnya** dulu, baru hitung pembilangnya.

$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$

## Pecahan dikali bilangan bulat

Kalikan pembilangnya saja.

$\frac{2}{3} \times 12 = \frac{24}{3} = 8$

Kata **"dari"** berarti dikali. Jadi $\frac{2}{3}$ dari 12 kue adalah 8 kue.

## Pecahan dibagi bilangan bulat

Kalikan penyebutnya dengan bilangan itu.

$\frac{3}{4} \div 2 = \frac{3}{4 \times 2} = \frac{3}{8}$

## Pecahan campuran

Ubah dulu menjadi pecahan biasa.

$2\frac{1}{4} = \frac{2 \times 4 + 1}{4} = \frac{9}{4}$

> Jangan menjumlahkan penyebut. $\frac{1}{2} + \frac{1}{3}$ **bukan** $\frac{2}{5}$.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(4,'contoh','Contoh: sisa tepung','**Soal.** Ibu mempunyai $2\frac{1}{2}$ kg tepung. Sebanyak $\frac{3}{4}$ kg dipakai untuk membuat donat. Sisanya dibagi rata ke dalam 7 kantong. Berapa isi setiap kantong?

**Langkah 1.** Hitung sisa tepung.

$2\frac{1}{2} - \frac{3}{4} = \frac{10}{4} - \frac{3}{4} = \frac{7}{4}$

**Langkah 2.** Bagi ke dalam 7 kantong.

$\frac{7}{4} \div 7 = \frac{7}{28} = \frac{1}{4}$

Jadi, setiap kantong berisi **$\frac{1}{4}$ kg** tepung.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(15,'Latihan - Menghitung dengan pecahan','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(15,1,'pg',NULL,NULL,'Hasil dari $\frac{3}{4} + \frac{1}{6} = ....$','["$\\frac{11}{12}$","$\\frac{4}{10}$","$\\frac{5}{6}$","$\\frac{7}{12}$"]','0','Samakan penyebut menjadi 12: $\frac{9}{12} + \frac{2}{12} = \frac{11}{12}$.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(15,2,'pg',NULL,NULL,'Hasil dari $\frac{3}{5} \times 20 = ....$','["$60$","$15$","$12$","$4$"]','2','$\frac{3 \times 20}{5} = \frac{60}{5} = 12$.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(15,3,'kategori',NULL,NULL,'Sebuah semangka dipotong menjadi 8 bagian sama besar. Adi makan 2 potong dan Beni makan 3 potong.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Bagian semangka yang sudah dimakan $\\frac{5}{8}$.","Sisa semangka $\\frac{1}{2}$ bagian."]}','[0,1]','Yang dimakan $\frac{2}{8} + \frac{3}{8} = \frac{5}{8}$. Sisanya $\frac{3}{8}$, bukan $\frac{1}{2}$.','Bilangan','Penerapan','Operasi pecahan dan desimal');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(4,'latihan','Latihan',NULL,15,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(16,'Kuis - Menghitung dengan pecahan','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(16,1,'pg',NULL,NULL,'Hasil dari $3\frac{1}{3} - 1\frac{1}{2} = ....$','["$2\\frac{1}{6}$","$1\\frac{5}{6}$","$1\\frac{1}{6}$","$2\\frac{5}{6}$"]','1','$\frac{20}{6} - \frac{9}{6} = \frac{11}{6} = 1\frac{5}{6}$.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(16,2,'pg',NULL,NULL,'Hasil dari $\frac{4}{5} \div 8 = ....$','["$\\frac{1}{10}$","$\\frac{32}{5}$","$\\frac{1}{2}$","$\\frac{4}{13}$"]','0','$\frac{4}{5 \times 8} = \frac{4}{40} = \frac{1}{10}$.','Bilangan','Pemahaman','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(16,3,'pg',NULL,NULL,'Uang saku Lala Rp60.000. Sebanyak $\frac{1}{4}$ bagian ditabung dan $\frac{2}{5}$ bagian dipakai membeli buku. Sisa uang Lala adalah ....','["Rp39.000","Rp24.000","Rp21.000","Rp15.000"]','2','Ditabung $15.000$ dan membeli buku $24.000$. Sisa $60.000 - 39.000 = 21.000$.','Bilangan','Penalaran','Operasi pecahan dan desimal');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(16,4,'pg',NULL,NULL,'Kakak mempunyai $1\frac{1}{2}$ liter jus. Jus itu dituang ke dalam 6 gelas sama banyak. Isi setiap gelas adalah ....','["$\\frac{1}{6}$ liter","$\\frac{1}{3}$ liter","$\\frac{1}{2}$ liter","$\\frac{1}{4}$ liter"]','3','$\frac{3}{2} \div 6 = \frac{3}{12} = \frac{1}{4}$ liter.','Bilangan','Penerapan','Operasi pecahan dan desimal');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(4,'kuis','Kuis',NULL,16,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(5,1,'Bangun datar dan sudut',5);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(5,'materi','Mengenali bangun dari sifatnya','Bangun datar dikenali dari **sisi** dan **sudutnya**, bukan dari cara menggambarnya.

[[bangun: jajar genjang]]

## Segi empat

| Bangun | Ciri utama |
| Persegi | 4 sisi sama panjang, 4 sudut siku-siku |
| Persegi panjang | sisi berhadapan sama panjang, 4 sudut siku-siku |
| Belah ketupat | 4 sisi sama panjang, sudut berhadapan sama besar |
| Jajar genjang | sisi berhadapan sejajar dan sama panjang |
| Trapesium | tepat sepasang sisi sejajar |
| Layang-layang | dua pasang sisi berdekatan sama panjang |

## Jenis sudut

[[sudut: 60]]

| Jenis | Besar sudut |
| Lancip | kurang dari $90^{\circ}$ |
| Siku-siku | tepat $90^{\circ}$ |
| Tumpul | antara $90^{\circ}$ dan $180^{\circ}$ |

> Jumlah ketiga sudut segitiga selalu $180^{\circ}$. Jumlah keempat sudut segi empat selalu $360^{\circ}$.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(5,'contoh','Contoh: mencari sudut yang hilang','**Soal.** Sebuah segitiga mempunyai sudut $50^{\circ}$ dan $65^{\circ}$. Berapa besar sudut ketiganya? Termasuk segitiga apa?

**Langkah 1.** Jumlah sudut segitiga $180^{\circ}$.

$180 - 50 - 65 = 65$

**Langkah 2.** Sudut ketiganya $65^{\circ}$. Berarti ada **dua sudut yang sama besar**.

Segitiga yang mempunyai dua sudut sama besar disebut **segitiga sama kaki**.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(17,'Latihan - Bangun datar dan sudut','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(17,1,'pg',NULL,'[[sudut: 120]]','Jenis sudut pada gambar adalah ....','["tumpul","lurus","siku-siku","lancip"]','0','Sudut tersebut lebih besar dari sudut siku-siku dan lebih kecil dari sudut lurus.','Geometri dan Pengukuran','Pemahaman','Sudut');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(17,2,'pg',NULL,NULL,'Bangun yang mempunyai tepat sepasang sisi sejajar adalah ....','["persegi","belah ketupat","trapesium","jajar genjang"]','2','Persegi, jajar genjang, dan belah ketupat mempunyai dua pasang sisi sejajar.','Geometri dan Pengukuran','Pemahaman','Sifat bangun datar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(17,3,'kategori',NULL,NULL,'Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Semua sisi belah ketupat sama panjang.","Layang-layang mempunyai empat sudut siku-siku."]}','[0,1]','Keempat sisi belah ketupat sama panjang. Sudut layang-layang tidak harus siku-siku.','Geometri dan Pengukuran','Pemahaman','Sifat bangun datar');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(5,'latihan','Latihan',NULL,17,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(18,'Kuis - Bangun datar dan sudut','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(18,1,'pg',NULL,NULL,'Dua sudut sebuah segitiga besarnya $35^{\circ}$ dan $55^{\circ}$. Segitiga tersebut adalah segitiga ....','["sama kaki","siku-siku","sama sisi","tumpul"]','1','Sudut ketiga $180 - 35 - 55 = 90$ derajat, jadi segitiga siku-siku.','Geometri dan Pengukuran','Penerapan','Sudut');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(18,2,'pg',NULL,NULL,'Sebuah bangun mempunyai empat sisi sama panjang. Sudut yang berhadapan sama besar, tetapi tidak ada sudut siku-siku. Bangun tersebut adalah ....','["persegi","persegi panjang","trapesium","belah ketupat"]','3','Empat sisi sama panjang tanpa sudut siku-siku adalah ciri belah ketupat.','Geometri dan Pengukuran','Penerapan','Sifat bangun datar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(18,3,'mcma',NULL,NULL,'Bangun yang **pasti** mempunyai empat sudut siku-siku adalah ....

*Pilihlah semua jawaban yang benar!*','["jajar genjang","persegi panjang","persegi","trapesium"]','[1,2]','Hanya persegi dan persegi panjang yang pasti mempunyai empat sudut siku-siku.','Geometri dan Pengukuran','Pemahaman','Sifat bangun datar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(18,4,'pg',NULL,NULL,'Tiga sudut sebuah segi empat besarnya $80^{\circ}$, $95^{\circ}$, dan $110^{\circ}$. Besar sudut keempat adalah ....','["$75^{\\circ}$","$65^{\\circ}$","$285^{\\circ}$","$85^{\\circ}$"]','0','$360 - (80 + 95 + 110) = 360 - 285 = 75$ derajat.','Geometri dan Pengukuran','Penerapan','Sudut');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(5,'kuis','Kuis',NULL,18,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(6,1,'Bangun ruang dan tampilannya',6);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(6,'materi','Melihat dari depan, atas, dan samping','Kubus dan balok punya unsur yang jumlahnya sama.

| Unsur | Artinya | Jumlah |
| Sisi | bidang yang membatasi | 6 |
| Rusuk | garis pertemuan dua sisi | 12 |
| Titik sudut | pertemuan tiga rusuk | 8 |

## Tampak depan, atas, dan samping

Bangun yang sama terlihat berbeda jika dilihat dari arah lain.

[[kubus: 3,1,2]]

Tumpukan di atas dilihat dari **depan** tampak tiga kolom: tinggi 3, 1, dan 2. Dilihat dari **atas** hanya tampak satu baris berisi 3 kotak.

## Menghitung kubus satuan

Jumlahkan tinggi setiap kolom. Pada gambar: $3 + 1 + 2 = 6$ kubus.

> Jangan lupa kubus yang tersembunyi di bawah. Kubus di lantai dua pasti ditopang kubus di bawahnya.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(6,'contoh','Contoh: menghitung tumpukan','**Soal.** Perhatikan tumpukan berikut. Berapa banyak kubusnya?

[[kubus: 3,2;1,1]]

**Langkah 1.** Hitung baris belakang: $3 + 2 = 5$ kubus.

**Langkah 2.** Hitung baris depan: $1 + 1 = 2$ kubus.

**Langkah 3.** Jumlahkan: $5 + 2 = 7$.

Jadi, ada **7 kubus**. Dilihat dari depan, tampak dua kolom dengan tinggi 3 dan 2, karena baris depan yang lebih rendah tidak menutupi baris belakang.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(19,'Latihan - Bangun ruang dan tampilannya','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(19,1,'pg',NULL,'[[kubus: 2,1,3,1]]','Banyak kubus pada tumpukan tersebut adalah ....','["4 kubus","7 kubus","6 kubus","12 kubus"]','1','$2 + 1 + 3 + 1 = 7$ kubus.','Geometri dan Pengukuran','Pemahaman','Sifat bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(19,2,'pg',NULL,NULL,'Banyak rusuk sebuah balok adalah ....','["$8$","$10$","$6$","$12$"]','3','Balok mempunyai 12 rusuk, 6 sisi, dan 8 titik sudut.','Geometri dan Pengukuran','Pemahaman','Sifat bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(19,3,'kategori',NULL,NULL,'Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Semua sisi kubus berbentuk persegi.","Kubus mempunyai 12 titik sudut."]}','[0,1]','Kubus mempunyai 8 titik sudut. Yang berjumlah 12 adalah rusuknya.','Geometri dan Pengukuran','Pemahaman','Sifat bangun ruang');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(6,'latihan','Latihan',NULL,19,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(20,'Kuis - Bangun ruang dan tampilannya','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(20,1,'pg',NULL,'[[kubus: 2,3,1]]','Jika dilihat dari depan, tinggi kolom dari kiri ke kanan adalah ....','["2, 2, 2","1, 3, 2","2, 3, 1","3, 3, 3"]','2','Dari depan terlihat tinggi setiap kolom, yaitu 2, 3, dan 1.','Geometri dan Pengukuran','Penerapan','Tampilan bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(20,2,'pg',NULL,'[[kubus: 3,3;2,1]]','Banyak kubus pada tumpukan tersebut adalah ....','["9 kubus","8 kubus","7 kubus","6 kubus"]','0','Baris belakang $3 + 3 = 6$, baris depan $2 + 1 = 3$. Jumlahnya 9 kubus.','Geometri dan Pengukuran','Penerapan','Tampilan bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(20,3,'pg',NULL,NULL,'Kerangka kubus dibuat dari kawat. Panjang rusuknya 9 cm. Kawat yang dibutuhkan adalah ....','["81 cm","72 cm","54 cm","108 cm"]','3','Kubus mempunyai 12 rusuk: $12 \times 9 = 108$ cm.','Geometri dan Pengukuran','Penerapan','Sifat bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(20,4,'pg',NULL,NULL,'Sebuah kotak berbentuk kubus dengan rusuk 6 cm diisi penuh kubus kecil dengan rusuk 2 cm. Banyak kubus kecil di dalam kotak adalah ....','["3 buah","9 buah","27 buah","18 buah"]','2','Tiap sisi memuat $6 \div 2 = 3$ kubus kecil. Banyaknya $3 \times 3 \times 3 = 27$ buah.','Geometri dan Pengukuran','Penalaran','Volume bangun ruang');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(6,'kuis','Kuis',NULL,20,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(7,1,'Luas dan volume bangun',7);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(7,'materi','Menghitung bidang dan ruang','**Luas** mengukur bidang, misalnya lantai. **Volume** mengukur isi ruang, misalnya bak air.

## Bangun datar

[[persegipanjang: panjang | lebar]]

Luas persegi panjang = panjang × lebar

[[segitiga: alas | tinggi]]

Luas segitiga = $\frac{1}{2}$ × alas × tinggi

## Bangun ruang

[[balok: panjang | lebar | tinggi]]

Volume balok = panjang × lebar × tinggi

> Hafalkan satu hal ini: $1$ liter $= 1$ dm$^{3}$ $= 1.000$ cm$^{3}$.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(7,'contoh','Contoh: bangun gabungan','**Soal.** Dinding samping rumah terdiri atas persegi panjang 6 m × 3 m dan segitiga di atasnya setinggi 2 m. Berapa luas dinding itu?

**Langkah 1.** Pisahkan menjadi dua bangun.

**Langkah 2.** Luas persegi panjang: $6 \times 3 = 18$ m$^{2}$.

**Langkah 3.** Luas segitiga: $\frac{1}{2} \times 6 \times 2 = 6$ m$^{2}$.

**Langkah 4.** Jumlahkan: $18 + 6 = 24$ m$^{2}$.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(21,'Latihan - Luas dan volume bangun','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(21,1,'pg',NULL,'[[persegipanjang: 9 cm | 5 cm]]','Luas bangun pada gambar adalah ....','["$45$ cm$^{2}$","$28$ cm$^{2}$","$90$ cm$^{2}$","$14$ cm$^{2}$"]','0','$9 \times 5 = 45$ cm$^{2}$.','Geometri dan Pengukuran','Pemahaman','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(21,2,'pg',NULL,NULL,'Volume kubus dengan panjang rusuk 5 cm adalah ....','["$125$ cm$^{3}$","$15$ cm$^{3}$","$25$ cm$^{3}$","$150$ cm$^{3}$"]','0','$5 \times 5 \times 5 = 125$ cm$^{3}$.','Geometri dan Pengukuran','Pemahaman','Volume bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(21,3,'kategori',NULL,NULL,'Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["1 liter sama dengan 1.000 cm³.","Luas dinyatakan dalam satuan cm³."]}','[0,1]','Luas memakai satuan persegi, misalnya cm². Satuan cm³ dipakai untuk volume.','Geometri dan Pengukuran','Pemahaman','Volume bangun ruang');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(7,'latihan','Latihan',NULL,21,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(22,'Kuis - Luas dan volume bangun','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(22,1,'pg',NULL,'[[segitiga: 8 cm | 6 cm]]','Luas segitiga pada gambar adalah ....','["$48$ cm$^{2}$","$24$ cm$^{2}$","$28$ cm$^{2}$","$14$ cm$^{2}$"]','1','$\frac{1}{2} \times 8 \times 6 = 24$ cm$^{2}$.','Geometri dan Pengukuran','Pemahaman','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(22,2,'pg',NULL,NULL,'Bak mandi berukuran 10 dm × 6 dm × 5 dm terisi setengahnya. Volume air di dalam bak adalah ....','["300 liter","75 liter","21 liter","150 liter"]','3','$10 \times 6 \times 5 = 300$ dm$^{3}$. Setengahnya 150 liter.','Geometri dan Pengukuran','Penerapan','Volume bangun ruang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(22,3,'pg',NULL,NULL,'Keliling sebuah persegi 36 cm. Luas persegi tersebut adalah ....','["$72$ cm$^{2}$","$36$ cm$^{2}$","$81$ cm$^{2}$","$144$ cm$^{2}$"]','2','Sisi $36 \div 4 = 9$ cm. Luas $9 \times 9 = 81$ cm$^{2}$.','Geometri dan Pengukuran','Penalaran','Luas dan keliling');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(22,4,'kategori',NULL,NULL,'Sebuah balok berukuran 4 cm × 3 cm × 2 cm.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Volumenya 24 cm³.","Jika tingginya dijadikan dua kali, volumenya menjadi 36 cm³."]}','[0,1]','$4 \times 3 \times 2 = 24$. Tinggi dua kali lipat membuat volume dua kali lipat, yaitu 48 cm³.','Geometri dan Pengukuran','Penalaran','Volume bangun ruang');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(7,'kuis','Kuis',NULL,22,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(8,1,'Satuan panjang, berat, dan volume',8);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(8,'materi','Naik tangga, turun tangga','Satuan panjang, berat, dan volume memakai tangga yang sama. Turun satu anak tangga **dikali 10**, naik satu anak tangga **dibagi 10**.

| Panjang | Berat | Volume |
| km | kg | kl |
| hm | hg (ons) | hl |
| dam | dag | dal |
| m | g | l |
| dm | dg | dl |
| cm | cg | cl |
| mm | mg | ml |

## Contoh

Dari m ke cm turun 2 anak tangga: $3$ m $= 3 \times 100 = 300$ cm.

Dari g ke kg naik 3 anak tangga: $2.500$ g $= 2.500 \div 1.000 = 2,5$ kg.

## Satuan lain yang sering muncul

- 1 ton = 10 kuintal = 1.000 kg
- 1 hektare = 10.000 m$^{2}$
- 1 liter = 1 dm$^{3}$ = 1.000 ml

## Menaksir

Pilih satuan yang masuk akal. Panjang pensil diukur dalam cm, sedangkan jarak dua kota dalam km.

> Samakan semua satuan sebelum menjumlahkan atau membandingkan.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(8,'contoh','Contoh: belanja sembako','**Soal.** Ibu membeli 2 kg gula, 5 ons bawang, dan 250 gram cabai. Berapa gram berat seluruhnya?

**Langkah 1.** Ubah semuanya ke gram.

$2$ kg $= 2.000$ g

$5$ ons $= 500$ g

**Langkah 2.** Jumlahkan.

$2.000 + 500 + 250 = 2.750$

Jadi, berat seluruhnya **2.750 gram** atau 2,75 kg.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(23,'Latihan - Satuan panjang, berat, dan volume','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(23,1,'pg',NULL,NULL,'4,5 km sama dengan ....','["45.000 m","4.500 m","45 m","450 m"]','1','$4,5 \times 1.000 = 4.500$ m.','Geometri dan Pengukuran','Pemahaman','Satuan panjang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(23,2,'pg',NULL,NULL,'3.200 ml sama dengan ....','["3,2 liter","320 liter","32 liter","0,32 liter"]','0','$3.200 \div 1.000 = 3,2$ liter.','Geometri dan Pengukuran','Pemahaman','Satuan volume');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(23,3,'kategori',NULL,NULL,'Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["7 ons sama dengan 700 gram.","1 hm sama dengan 1.000 cm."]}','[0,1]','1 ons = 100 gram. Sedangkan 1 hm = 100 m = 10.000 cm.','Geometri dan Pengukuran','Pemahaman','Satuan waktu dan berat');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(8,'latihan','Latihan',NULL,23,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(24,'Kuis - Satuan panjang, berat, dan volume','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(24,1,'pg',NULL,NULL,'Pita sepanjang 2 m dipotong 85 cm, lalu dipotong lagi 6 dm. Sisa pita adalah ....','["45 cm","55 cm","109 cm","115 cm"]','1','$200 - 85 - 60 = 55$ cm.','Geometri dan Pengukuran','Penerapan','Satuan panjang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(24,2,'pg',NULL,NULL,'Satu kardus berisi 24 botol air. Setiap botol berisi 600 ml. Volume air dalam satu kardus adalah ....','["144 liter","1,44 liter","25 liter","14,4 liter"]','3','$24 \times 600 = 14.400$ ml $= 14,4$ liter.','Geometri dan Pengukuran','Penerapan','Satuan volume');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(24,3,'mcma',NULL,NULL,'Berat yang sama dengan 1,5 kg adalah ....

*Pilihlah semua jawaban yang benar!*','["1.500 gram","1,5 kuintal","150 gram","15 ons"]','[0,3]','$1,5$ kg $= 1.500$ gram $= 15$ ons. Sedangkan $1,5$ kuintal $= 150$ kg.','Geometri dan Pengukuran','Pemahaman','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(24,4,'pg',NULL,NULL,'Truk membawa 2,4 ton beras. Beras itu dimasukkan ke dalam karung berisi 50 kg. Banyak karung adalah ....','["480 karung","120 karung","48 karung","24 karung"]','2','$2,4$ ton $= 2.400$ kg. $2.400 \div 50 = 48$ karung.','Geometri dan Pengukuran','Penalaran','Satuan waktu dan berat');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(8,'kuis','Kuis',NULL,24,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(9,1,'Waktu dan kecepatan',9);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(9,'materi','Berangkat jam berapa, sampai jam berapa?','## Satuan waktu

| Satuan | Sama dengan |
| 1 menit | 60 detik |
| 1 jam | 60 menit |
| 1 hari | 24 jam |
| 1 minggu | 7 hari |
| 1 tahun | 12 bulan |

Waktu memakai kelipatan **60**, bukan 100. Jadi $1,5$ jam adalah 1 jam 30 menit, bukan 1 jam 50 menit.

## Kecepatan

Kecepatan menunjukkan jarak yang ditempuh dalam satu satuan waktu.

**kecepatan = jarak ÷ waktu**

**jarak = kecepatan × waktu**

**waktu = jarak ÷ kecepatan**

Kecepatan 60 km/jam berarti dalam 1 jam menempuh 60 km.

> Jika di tengah jalan ada istirahat, tambahkan lama istirahat setelah menghitung waktu perjalanan.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(9,'contoh','Contoh: perjalanan ke rumah nenek','**Soal.** Ayah berangkat pukul 07.15 dengan kecepatan rata-rata 40 km/jam. Jarak ke rumah nenek 60 km. Di jalan Ayah beristirahat 20 menit. Pukul berapa Ayah tiba?

**Langkah 1.** Hitung waktu perjalanan.

$60 \div 40 = 1,5$ jam = 1 jam 30 menit

**Langkah 2.** Tambahkan waktu istirahat.

1 jam 30 menit + 20 menit = 1 jam 50 menit

**Langkah 3.** Tambahkan ke waktu berangkat.

07.15 + 1 jam 50 menit = 09.05

Jadi, Ayah tiba pukul **09.05**.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(25,'Latihan - Waktu dan kecepatan','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(25,1,'pg',NULL,NULL,'2 jam 15 menit sama dengan ....','["215 menit","120 menit","135 menit","145 menit"]','2','$2 \times 60 + 15 = 135$ menit.','Geometri dan Pengukuran','Pemahaman','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(25,2,'pg',NULL,NULL,'Sebuah mobil menempuh 150 km dalam 3 jam. Kecepatan rata-rata mobil adalah ....','["147 km/jam","50 km/jam","45 km/jam","450 km/jam"]','1','$150 \div 3 = 50$ km/jam.','Geometri dan Pengukuran','Pemahaman','Kecepatan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(25,3,'kategori',NULL,NULL,'Pelajaran dimulai pukul 07.30 dan selesai pukul 09.10.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Lama pelajaran 1 jam 40 menit.","Lama pelajaran 120 menit."]}','[0,1]','Dari 07.30 sampai 09.10 adalah 1 jam 40 menit atau 100 menit.','Geometri dan Pengukuran','Penerapan','Satuan waktu dan berat');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(9,'latihan','Latihan',NULL,25,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(26,'Kuis - Waktu dan kecepatan','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(26,1,'pg',NULL,NULL,'Rudi bersepeda dengan kecepatan 12 km/jam selama 45 menit. Jarak yang ditempuh Rudi adalah ....','["9 km","6 km","540 km","16 km"]','0','$45$ menit $= \frac{3}{4}$ jam. $12 \times \frac{3}{4} = 9$ km.','Geometri dan Pengukuran','Penerapan','Kecepatan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(26,2,'pg',NULL,NULL,'Film dimulai pukul 13.45 dan berlangsung 1 jam 50 menit. Film selesai pukul ....','["15.25","15.45","14.95","15.35"]','3','13.45 ditambah 1 jam menjadi 14.45, ditambah 50 menit menjadi 15.35.','Geometri dan Pengukuran','Penerapan','Satuan waktu dan berat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(26,3,'pg',NULL,NULL,'Jarak kota P ke kota Q 90 km. Bus berangkat pukul 08.00 dengan kecepatan 60 km/jam dan berhenti 15 menit di jalan. Bus tiba di kota Q pukul ....','["09.30","10.00","09.15","09.45"]','3','$90 \div 60 = 1,5$ jam. Ditambah 15 menit menjadi 1 jam 45 menit. Tiba pukul 09.45.','Geometri dan Pengukuran','Penalaran','Kecepatan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(26,4,'mcma',NULL,NULL,'Lama waktu yang sama dengan 3 jam adalah ....

*Pilihlah semua jawaban yang benar!*','["10.800 detik","1.800 detik","300 menit","180 menit"]','[0,3]','$3 \times 60 = 180$ menit dan $180 \times 60 = 10.800$ detik.','Geometri dan Pengukuran','Pemahaman','Satuan waktu dan berat');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(9,'kuis','Kuis',NULL,26,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(10,1,'Membaca dan mengolah data',10);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(10,'materi','Data bercerita','Data bisa disajikan dalam tabel, piktogram, atau diagram batang. Kuncinya adalah membaca **judul**, **satuan**, dan **keterangan**.

[[batang: Buku yang dibaca kelas VI | Jan=12, Feb=18, Mar=9, Apr=15]]

## Tiga ukuran penting

| Istilah | Artinya |
| Rata-rata | Jumlah semua data dibagi banyak data |
| Modus | Data yang paling sering muncul |
| Median | Data yang berada di tengah setelah diurutkan |

> Saat membaca piktogram, periksa dulu nilai satu gambar. Satu gambar tidak selalu berarti satu benda.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(10,'contoh','Contoh: menghitung rata-rata','**Soal.** Nilai lima ulangan Tio adalah 80, 75, 90, 85, dan 70. Berapa rata-ratanya?

**Langkah 1.** Jumlahkan: $80 + 75 + 90 + 85 + 70 = 400$.

**Langkah 2.** Bagi dengan banyak data: $400 \div 5 = 80$.

Jadi, rata-rata nilai Tio adalah **80**.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(27,'Latihan - Membaca dan mengolah data','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(27,1,'pg',NULL,NULL,'Modus dari data 7, 8, 8, 9, 8, 7, 10 adalah ....','["9","8","7","10"]','1','Angka 8 muncul paling sering, yaitu 3 kali.','Data','Pemahaman','Rata-rata dan modus');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(27,2,'pg',NULL,NULL,'Rata-rata dari 6, 8, dan 10 adalah ....','["9","7","24","8"]','3','$(6 + 8 + 10) \div 3 = 8$.','Data','Pemahaman','Rata-rata dan modus');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(27,3,'pg',NULL,'[[piktogram: Buku yang dibaca | 5 buku | Rina=4, Dika=6]]','Buku yang dibaca Rina sebanyak ....','["20 buku","25 buku","9 buku","4 buku"]','0','$4 \times 5 = 20$ buku.','Data','Penerapan','Piktogram');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(10,'latihan','Latihan',NULL,27,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(28,'Kuis - Membaca dan mengolah data','Matematika','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(28,1,'pg','kuisdata','[[batang: Peminjam buku (orang) | Senin=10, Selasa=25, Rabu=15, Kamis=30]]','Peminjam buku paling banyak terjadi pada hari ....','["Rabu","Selasa","Kamis","Senin"]','2','Batang tertinggi adalah Kamis, 30 orang.','Data','Pemahaman','Diagram batang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(28,2,'pg','kuisdata','[[batang: Peminjam buku (orang) | Senin=10, Selasa=25, Rabu=15, Kamis=30]]','Rata-rata peminjam setiap hari adalah ....','["25 orang","15 orang","80 orang","20 orang"]','3','$(10 + 25 + 15 + 30) \div 4 = 20$.','Data','Penerapan','Rata-rata dan modus');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(28,3,'pg','kuisdata','[[batang: Peminjam buku (orang) | Senin=10, Selasa=25, Rabu=15, Kamis=30]]','Selisih peminjam hari Selasa dan Rabu adalah ....','["15 orang","5 orang","10 orang","40 orang"]','2','$25 - 15 = 10$.','Data','Pemahaman','Diagram batang');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(28,4,'kategori','kuisdata','[[batang: Peminjam buku (orang) | Senin=10, Selasa=25, Rabu=15, Kamis=30]]','Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Peminjam hari Kamis tiga kali peminjam hari Senin.","Jumlah semua peminjam 90 orang."]}','[0,1]','Kamis 30 orang dan Senin 10 orang. Jumlah seluruhnya 80 orang.','Data','Penalaran','Diagram batang');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(10,'kuis','Kuis',NULL,28,0,4);
INSERT INTO courses(id,title,subject,grade,descr,icon,sort) VALUES(2,'Bahasa Indonesia Kelas VI','Bahasa Indonesia','Kelas VI','Memahami teks informasi dan teks sastra untuk persiapan TKA.','book-open',2);
INSERT INTO chapters(id,course_id,title,sort) VALUES(11,2,'Menemukan informasi dan ide pokok',1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(11,'materi','Apa yang dibicarakan teks ini?','**Informasi tersurat** tertulis langsung di dalam teks. Kamu cukup menemukannya.

**Ide pokok** adalah hal utama yang dibicarakan sebuah paragraf.

## Cara menemukan ide pokok

1. Baca seluruh paragraf.
2. Tanyakan: "Paragraf ini membicarakan apa?"
3. Periksa kalimat pertama dan kalimat terakhir. Kalimat utama sering ada di sana.
4. Pastikan kalimat lainnya menjelaskan kalimat tersebut.

> Kalimat yang hanya memuat contoh atau rincian adalah kalimat penjelas, bukan ide pokok.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(11,'contoh','Contoh: ide pokok paragraf','Bacalah paragraf berikut.

> Bersepeda bermanfaat bagi kesehatan. Jantung menjadi lebih kuat. Otot kaki terlatih. Pikiran pun terasa lebih segar.

**Paragraf ini membicarakan apa?** Manfaat bersepeda bagi kesehatan.

**Periksa.** Kalimat kedua, ketiga, dan keempat berisi contoh manfaatnya. Jadi, kalimat pertama adalah kalimat utama.

**Ide pokok:** manfaat bersepeda bagi kesehatan.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(29,'Latihan - Menemukan informasi dan ide pokok','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(29,1,'pg','lat-ide','Kunang-kunang dapat mengeluarkan cahaya dari tubuhnya. Cahaya itu dipakai untuk menarik perhatian pasangannya. Cahaya itu juga menjadi tanda bagi pemangsa bahwa rasa kunang-kunang tidak enak.','Dari mana kunang-kunang mengeluarkan cahaya?','["Dari sayap pasangannya","Dari tubuhnya","Dari pantulan bulan","Dari daun yang dihinggapi"]','1','Kalimat pertama menyebutkan "dari tubuhnya".','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(29,2,'pg','lat-ide','Kunang-kunang dapat mengeluarkan cahaya dari tubuhnya. Cahaya itu dipakai untuk menarik perhatian pasangannya. Cahaya itu juga menjadi tanda bagi pemangsa bahwa rasa kunang-kunang tidak enak.','Ide pokok paragraf tersebut adalah ....','["cahaya kunang-kunang dan kegunaannya","pemangsa kunang-kunang","cara kunang-kunang terbang","tempat hidup kunang-kunang"]','0','Semua kalimat membicarakan cahaya kunang-kunang serta kegunaannya.','Teks Informasi','Memahami tersurat','Ide pokok');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(29,3,'kategori','lat-ide','Kunang-kunang dapat mengeluarkan cahaya dari tubuhnya. Cahaya itu dipakai untuk menarik perhatian pasangannya. Cahaya itu juga menjadi tanda bagi pemangsa bahwa rasa kunang-kunang tidak enak.','Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Cahaya kunang-kunang menarik pasangannya.","Pemangsa menyukai rasa kunang-kunang."]}','[0,1]','Cahaya itu justru menandakan rasanya tidak enak.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(11,'latihan','Latihan',NULL,29,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(30,'Kuis - Menemukan informasi dan ide pokok','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(30,1,'pg','kuis-ide','Sungai di Desa Sumberejo kini kembali jernih. Dua tahun lalu, warga sepakat tidak membuang sampah ke sungai. Mereka juga bergantian membersihkan tepi sungai setiap hari Minggu. Anak-anak pun dapat bermain air lagi, dan ikan wader mulai terlihat.','Ide pokok paragraf tersebut adalah ....','["sungai di Desa Sumberejo kembali jernih","warga libur setiap hari Minggu","ikan wader hidup di sungai","anak-anak bermain air di sungai"]','0','Kalimat pertama adalah kalimat utama. Kalimat lain menjelaskan sebab dan akibatnya.','Teks Informasi','Memahami tersurat','Ide pokok');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(30,2,'pg','kuis-ide','Sungai di Desa Sumberejo kini kembali jernih. Dua tahun lalu, warga sepakat tidak membuang sampah ke sungai. Mereka juga bergantian membersihkan tepi sungai setiap hari Minggu. Anak-anak pun dapat bermain air lagi, dan ikan wader mulai terlihat.','Warga membersihkan tepi sungai setiap ....','["awal bulan","hari Jumat","dua tahun","hari Minggu"]','3','Kalimat ketiga menyebutkan setiap hari Minggu.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(30,3,'mcma','kuis-ide','Sungai di Desa Sumberejo kini kembali jernih. Dua tahun lalu, warga sepakat tidak membuang sampah ke sungai. Mereka juga bergantian membersihkan tepi sungai setiap hari Minggu. Anak-anak pun dapat bermain air lagi, dan ikan wader mulai terlihat.','Tanda bahwa sungai sudah bersih menurut teks adalah ....

*Pilihlah semua jawaban yang benar!*','["Ikan wader mulai terlihat.","Warga membuang sampah ke sungai.","Anak-anak dapat bermain air lagi.","Sungai menjadi lebih lebar."]','[0,2]','Kalimat terakhir menyebutkan kedua tanda tersebut.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(30,4,'pg','kuis-ide','Sungai di Desa Sumberejo kini kembali jernih. Dua tahun lalu, warga sepakat tidak membuang sampah ke sungai. Mereka juga bergantian membersihkan tepi sungai setiap hari Minggu. Anak-anak pun dapat bermain air lagi, dan ikan wader mulai terlihat.','Penyebab sungai menjadi jernih adalah ....','["anak-anak dilarang mendekati sungai","ikan wader memakan sampah","warga menjaga dan membersihkan sungai bersama","hujan turun selama dua tahun"]','2','Warga berhenti membuang sampah dan rutin membersihkan sungai.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(11,'kuis','Kuis',NULL,30,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(12,2,'Kosakata dan makna ungkapan',2);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(12,'materi','Menebak arti kata dari kalimatnya','Kamu tidak harus membuka kamus setiap kali menemukan kata baru. Lihat **kata-kata di sekitarnya**.

> Tanah di ladang itu **gersang**. Tidak ada rumput yang tumbuh karena sudah lama tidak turun hujan.

Petunjuknya: tidak ada rumput dan lama tidak hujan. Jadi, *gersang* berarti kering dan tidak subur.

## Kata umum dan kata khusus

| Kata umum | Kata khusus |
| kendaraan | sepeda, bus, kereta |
| melihat | menatap, melirik, mengintip |
| bunga | melati, mawar, anggrek |

## Ungkapan

Ungkapan adalah gabungan kata yang artinya **bukan arti sebenarnya**.

| Ungkapan | Arti |
| ringan tangan | suka menolong |
| kepala dingin | tenang |
| buah tangan | oleh-oleh |
| naik darah | marah |

> Untuk memeriksa jawabanmu, ganti kata itu dengan artinya. Kalau kalimatnya tetap masuk akal, kemungkinan besar benar.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(12,'contoh','Contoh: arti ungkapan','Bacalah kutipan berikut.

> Semua orang panik ketika lampu padam. Hanya Pak Seno yang tetap **berkepala dingin**. Ia mengambil senter, lalu meminta kami duduk dan menunggu.

**Petunjuk 1.** Orang lain panik, *hanya* Pak Seno yang berbeda.

**Petunjuk 2.** Ia mengambil senter dan mengatur orang lain dengan tertib.

**Simpulan:** *berkepala dingin* berarti **tenang**, bukan kepalanya terasa dingin.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(31,'Latihan - Kosakata dan makna ungkapan','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(31,1,'pg','lat-kosa','Sejak pagi, warga berbondong-bondong datang ke balai desa. Mereka membawa beras, sayur, dan pakaian layak pakai. Bu Lurah memang dikenal ringan tangan. Beliau ikut mengangkat karung meskipun usianya sudah senja.','Arti kata *berbondong-bondong* dalam teks tersebut adalah ....','["datang beramai-ramai","berjalan pelan-pelan","membawa barang berat","berbaris dengan rapi"]','0','Warga datang bersama dalam jumlah banyak.','Teks Informasi','Memahami tersurat','Kosakata');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(31,2,'pg','lat-kosa','Sejak pagi, warga berbondong-bondong datang ke balai desa. Mereka membawa beras, sayur, dan pakaian layak pakai. Bu Lurah memang dikenal ringan tangan. Beliau ikut mengangkat karung meskipun usianya sudah senja.','Ungkapan *ringan tangan* berarti ....','["bertangan kecil","suka menolong","mudah lelah","tidak mau berbagi"]','1','Buktinya, Bu Lurah ikut mengangkat karung.','Teks Informasi','Memahami tersirat','Makna ungkapan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(31,3,'kategori','lat-kosa','Sejak pagi, warga berbondong-bondong datang ke balai desa. Mereka membawa beras, sayur, dan pakaian layak pakai. Bu Lurah memang dikenal ringan tangan. Beliau ikut mengangkat karung meskipun usianya sudah senja.','Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["*Usianya sudah senja* berarti sudah tua.","*Pakaian layak pakai* berarti pakaian baru dari toko."]}','[0,1]','Pakaian layak pakai adalah pakaian bekas yang masih bagus.','Teks Informasi','Memahami tersirat','Makna ungkapan');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(12,'latihan','Latihan',NULL,31,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(32,'Kuis - Kosakata dan makna ungkapan','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(32,1,'pg','kuis-kosa','Pasar Senin Legi selalu ramai. Pedagang menggelar dagangannya sejak subuh. Mbah Darmi menjual tenun lurik yang ditenunnya sendiri. Kain itu dikerjakan dengan telaten, helai demi helai, selama dua minggu.

Seorang pembeli menawar terlalu murah. Mbah Darmi tidak naik darah. Ia tersenyum, lalu menjelaskan cara membuat kain itu. Pembeli itu tertegun. Akhirnya ia membeli tiga helai sebagai buah tangan untuk keluarganya di kota.','Kata *telaten* dalam teks tersebut berarti ....','["cepat dan murah","terpaksa","sabar dan teliti","bersama-sama"]','2','Petunjuknya: dikerjakan helai demi helai selama dua minggu.','Teks Informasi','Memahami tersurat','Kosakata');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(32,2,'pg','kuis-kosa','Pasar Senin Legi selalu ramai. Pedagang menggelar dagangannya sejak subuh. Mbah Darmi menjual tenun lurik yang ditenunnya sendiri. Kain itu dikerjakan dengan telaten, helai demi helai, selama dua minggu.

Seorang pembeli menawar terlalu murah. Mbah Darmi tidak naik darah. Ia tersenyum, lalu menjelaskan cara membuat kain itu. Pembeli itu tertegun. Akhirnya ia membeli tiga helai sebagai buah tangan untuk keluarganya di kota.','Ungkapan *naik darah* pada teks tersebut berarti ....','["bersemangat","sakit","malu","marah"]','3','Mbah Darmi tetap tersenyum. Artinya, ia tidak marah.','Teks Informasi','Memahami tersirat','Makna ungkapan');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(32,3,'mcma','kuis-kosa','Pasar Senin Legi selalu ramai. Pedagang menggelar dagangannya sejak subuh. Mbah Darmi menjual tenun lurik yang ditenunnya sendiri. Kain itu dikerjakan dengan telaten, helai demi helai, selama dua minggu.

Seorang pembeli menawar terlalu murah. Mbah Darmi tidak naik darah. Ia tersenyum, lalu menjelaskan cara membuat kain itu. Pembeli itu tertegun. Akhirnya ia membeli tiga helai sebagai buah tangan untuk keluarganya di kota.','Kata khusus yang termasuk jenis kain atau pakaian dalam teks tersebut adalah ....

*Pilihlah semua jawaban yang benar!*','["lurik","tenun","pasar","subuh"]','[0,1]','Tenun dan lurik adalah jenis kain. Pasar adalah tempat dan subuh adalah waktu.','Teks Informasi','Memahami tersurat','Kosakata');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(32,4,'pg','kuis-kosa','Pasar Senin Legi selalu ramai. Pedagang menggelar dagangannya sejak subuh. Mbah Darmi menjual tenun lurik yang ditenunnya sendiri. Kain itu dikerjakan dengan telaten, helai demi helai, selama dua minggu.

Seorang pembeli menawar terlalu murah. Mbah Darmi tidak naik darah. Ia tersenyum, lalu menjelaskan cara membuat kain itu. Pembeli itu tertegun. Akhirnya ia membeli tiga helai sebagai buah tangan untuk keluarganya di kota.','Mengapa pembeli itu *tertegun*?','["Ia kehabisan uang.","Ia takut dimarahi Mbah Darmi.","Ia baru tahu bahwa membuat kain itu sulit.","Ia menemukan kain yang lebih murah."]','2','Ia terdiam kagum setelah mendengar penjelasan cara membuat kain.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(12,'kuis','Kuis',NULL,32,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(13,2,'Meringkas dan menyajikan kembali',3);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(13,'materi','Dari teks panjang menjadi bagan','Orang yang paham teks bisa **menceritakannya kembali** dengan lebih singkat.

## Cara meringkas

1. Cari ide pokok setiap paragraf.
2. Buang contoh dan rincian kecil.
3. Sambungkan ide pokok dengan kalimatmu sendiri.

## Memilih bentuk penyajian

| Isi teks | Sajikan sebagai |
| langkah atau kejadian berurutan | bagan urutan 1, 2, 3 |
| membandingkan dua hal | tabel dua kolom |
| satu hal dengan banyak bagian | bagan bercabang |

## Kata penanda urutan

*mula-mula, setelah itu, kemudian, akhirnya*

> Ringkasan tidak boleh menambah pendapatmu. Isinya harus tetap sama dengan teks asli.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(13,'contoh','Contoh: teks menjadi tabel','Bacalah teks berikut.

> Katak dan kodok sering dianggap sama. Kulit katak licin dan basah, sedangkan kulit kodok kasar dan kering. Kaki belakang katak panjang sehingga lompatannya jauh. Kaki kodok pendek, jadi ia lebih sering berjalan.

**Isi teks:** membandingkan dua hewan. Bentuk yang cocok adalah **tabel**.

| Ciri | Katak | Kodok |
| Kulit | licin, basah | kasar, kering |
| Kaki belakang | panjang | pendek |
| Gerakan | melompat jauh | lebih sering berjalan |

**Ringkasan:** Katak dan kodok berbeda pada kulit, kaki, dan cara bergeraknya.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(33,'Latihan - Meringkas dan menyajikan kembali','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(33,1,'pg','lat-ringkas','Garam dapur banyak dibuat dari air laut. Mula-mula, air laut dialirkan ke petak tambak yang dangkal. Kemudian, petani membiarkannya beberapa hari di bawah sinar matahari. Air menguap sedikit demi sedikit. Setelah itu, butiran garam muncul di dasar petak. Akhirnya, garam dikumpulkan dan disimpan di tempat kering.','Bentuk penyajian yang paling cocok untuk isi teks tersebut adalah ....','["daftar harga","bagan urutan langkah","diagram batang","tabel perbandingan"]','1','Teks berisi langkah berurutan, ditandai kata mula-mula, kemudian, setelah itu, dan akhirnya.','Teks Informasi','Memahami tersurat','Menyajikan kembali informasi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(33,2,'pg','lat-ringkas','Garam dapur banyak dibuat dari air laut. Mula-mula, air laut dialirkan ke petak tambak yang dangkal. Kemudian, petani membiarkannya beberapa hari di bawah sinar matahari. Air menguap sedikit demi sedikit. Setelah itu, butiran garam muncul di dasar petak. Akhirnya, garam dikumpulkan dan disimpan di tempat kering.','Hal yang terjadi tepat sebelum butiran garam muncul adalah ....','["air laut menguap","air dialirkan ke petak","garam disimpan","garam dikumpulkan"]','0','Air menguap sedikit demi sedikit, setelah itu butiran garam muncul.','Teks Informasi','Memahami tersurat','Urutan petunjuk');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(33,3,'kategori','lat-ringkas','Garam dapur banyak dibuat dari air laut. Mula-mula, air laut dialirkan ke petak tambak yang dangkal. Kemudian, petani membiarkannya beberapa hari di bawah sinar matahari. Air menguap sedikit demi sedikit. Setelah itu, butiran garam muncul di dasar petak. Akhirnya, garam dikumpulkan dan disimpan di tempat kering.','Tentukan kesesuaian ringkasan berikut dengan isi teks.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Garam dibuat dengan menguapkan air laut di petak tambak.","Garam dibuat dengan memasak air laut di atas kompor."]}','[0,1]','Air laut diuapkan dengan sinar matahari, bukan dimasak.','Teks Informasi','Memahami tersurat','Menyajikan kembali informasi');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(13,'latihan','Latihan',NULL,33,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(34,'Kuis - Meringkas dan menyajikan kembali','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(34,1,'pg','kuis-ringkas','Perpustakaan sekolah kini mempunyai dua ruang. Ruang Melati dipakai untuk membaca. Di sana ada karpet, bantal, dan rak buku cerita. Siswa harus tenang dan melepas sepatu.

Ruang Kenanga dipakai untuk berdiskusi. Ruang ini dilengkapi meja panjang dan papan tulis. Siswa boleh berbicara, tetapi tidak boleh berteriak.

Kedua ruang dibuka pukul 08.00. Ruang Melati tutup pukul 13.00, sedangkan Ruang Kenanga tutup pukul 14.00. Petugas piket membersihkannya setiap sore.','Ringkasan yang paling tepat untuk teks tersebut adalah ....','["Siswa tidak boleh berteriak di sekolah.","Petugas piket bekerja setiap sore.","Ruang Melati mempunyai karpet dan bantal.","Perpustakaan mempunyai ruang membaca dan ruang diskusi dengan aturan yang berbeda."]','3','Ringkasan memuat isi semua paragraf, bukan satu rincian saja.','Teks Informasi','Memahami tersurat','Menyajikan kembali informasi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(34,2,'pg',NULL,'Bacalah teks dan tabel berikut.

Perpustakaan sekolah mempunyai dua ruang. Ruang Melati dipakai untuk membaca. Di sana ada karpet, bantal, dan rak buku cerita. Ruang Kenanga dipakai untuk berdiskusi. Ruang ini dilengkapi meja panjang dan papan tulis.

| Hal | Melati | Kenanga |
| Kegunaan | membaca | berdiskusi |
| Perlengkapan | karpet, bantal, rak buku | (?) |','Isi yang tepat untuk bagian (?) pada tabel adalah ....','["rak buku cerita","komputer","meja panjang dan papan tulis","karpet dan bantal"]','2','Paragraf kedua menyebutkan meja panjang dan papan tulis.','Teks Informasi','Memahami tersurat','Membaca tabel dalam teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(34,3,'mcma','kuis-ringkas','Perpustakaan sekolah kini mempunyai dua ruang. Ruang Melati dipakai untuk membaca. Di sana ada karpet, bantal, dan rak buku cerita. Siswa harus tenang dan melepas sepatu.

Ruang Kenanga dipakai untuk berdiskusi. Ruang ini dilengkapi meja panjang dan papan tulis. Siswa boleh berbicara, tetapi tidak boleh berteriak.

Kedua ruang dibuka pukul 08.00. Ruang Melati tutup pukul 13.00, sedangkan Ruang Kenanga tutup pukul 14.00. Petugas piket membersihkannya setiap sore.','Persamaan kedua ruang menurut teks adalah ....

*Pilihlah semua jawaban yang benar!*','["Siswa wajib melepas sepatu.","Tutup pukul 13.00.","Dibersihkan setiap sore.","Dibuka pukul 08.00."]','[2,3]','Waktu buka dan pembersihannya sama. Waktu tutup dan aturan sepatu berbeda.','Teks Informasi','Memahami tersurat','Informasi tersurat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(34,4,'pg','kuis-ringkas','Perpustakaan sekolah kini mempunyai dua ruang. Ruang Melati dipakai untuk membaca. Di sana ada karpet, bantal, dan rak buku cerita. Siswa harus tenang dan melepas sepatu.

Ruang Kenanga dipakai untuk berdiskusi. Ruang ini dilengkapi meja panjang dan papan tulis. Siswa boleh berbicara, tetapi tidak boleh berteriak.

Kedua ruang dibuka pukul 08.00. Ruang Melati tutup pukul 13.00, sedangkan Ruang Kenanga tutup pukul 14.00. Petugas piket membersihkannya setiap sore.','Rafi dan teman-temannya ingin membahas tugas kelompok pukul 13.30. Tempat yang tepat adalah ....','["kedua ruang","Ruang Kenanga","tidak ada ruang yang buka","Ruang Melati"]','1','Ruang Kenanga dipakai berdiskusi dan masih buka sampai pukul 14.00.','Teks Informasi','Memahami tersirat','Menyimpulkan isi teks');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(13,'kuis','Kuis',NULL,34,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(14,2,'Menyimpulkan dan memahami tokoh',4);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(14,'materi','Membaca yang tidak tertulis','Penulis tidak selalu mengatakan semuanya. **Informasi tersirat** harus kamu simpulkan dari petunjuk di dalam teks.

## Rumus menyimpulkan

**Petunjuk di teks + pengetahuanmu = simpulan**

| Petunjuk | Simpulan |
| Dimas menguap dan matanya merah. | Dimas mengantuk. |
| Lantai basah, payung terbuka di teras. | Baru saja hujan. |

## Mengenali watak tokoh

Perhatikan **ucapan**, **tindakan**, dan **tanggapan tokoh lain**.

> Simpulan yang baik selalu punya bukti di dalam teks. Jika tidak ada buktinya, itu hanya tebakan.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(14,'contoh','Contoh: watak tokoh','Bacalah kutipan berikut.

> Sinta menemukan dompet di depan kelas. Isinya banyak uang. Tanpa membukanya lebih jauh, ia langsung berlari ke ruang guru.

**Apa tindakan Sinta?** Membawa dompet ke ruang guru.

**Apa artinya?** Ia tidak mengambil barang yang bukan miliknya.

**Simpulan:** Sinta anak yang **jujur**. Buktinya, ia langsung menyerahkan dompet itu.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(35,'Latihan - Menyimpulkan dan memahami tokoh','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(35,1,'pg','lat-simpul','Bagas melihat jam dinding, lalu melompat dari tempat tidur. Ia memakai seragam sambil mengunyah roti. Sepatunya bahkan belum diikat ketika ia berlari ke jalan.','Keadaan yang dialami Bagas adalah ....','["ia hendak pergi berlibur","ia bangun kesiangan","ia baru pulang sekolah","ia sedang berolahraga"]','1','Bagas tergesa-gesa memakai seragam setelah melihat jam.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(35,2,'pg','lat-simpul','Bagas melihat jam dinding, lalu melompat dari tempat tidur. Ia memakai seragam sambil mengunyah roti. Sepatunya bahkan belum diikat ketika ia berlari ke jalan.','Bukti bahwa Bagas tergesa-gesa adalah ....','["ia menyukai roti","ia mempunyai jam dinding","sepatunya belum diikat ketika ia berlari","ia memiliki seragam"]','2','Berlari dengan sepatu yang belum diikat menunjukkan ia terburu-buru.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(35,3,'kategori','lat-simpul','Bagas melihat jam dinding, lalu melompat dari tempat tidur. Ia memakai seragam sambil mengunyah roti. Sepatunya bahkan belum diikat ketika ia berlari ke jalan.','Perhatikan simpulan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Bagas akan berangkat ke sekolah.","Bagas sarapan dengan santai."]}','[0,1]','Ia memakai seragam dan makan sambil berpakaian, jadi tidak santai.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(14,'latihan','Latihan',NULL,35,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(36,'Kuis - Menyimpulkan dan memahami tokoh','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(36,1,'pg','kuis-tokoh','Lomba lari hampir selesai. Yoga berada di urutan pertama ketika ia mendengar suara jatuh. Raka terduduk sambil memegangi lututnya.

Yoga menoleh ke garis akhir yang tinggal beberapa langkah, lalu berbalik. Ia mengulurkan tangan kepada Raka. Keduanya berjalan bersama melewati garis akhir di urutan terakhir.

Penonton berdiri dan bertepuk tangan paling keras untuk mereka.','Watak Yoga dalam cerita tersebut adalah ....','["takut kalah","mudah menyerah","suka pamer","peduli kepada teman"]','3','Yoga meninggalkan kesempatan menang untuk menolong Raka.','Teks Sastra','Memahami tersirat','Perasaan dan watak tokoh');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(36,2,'pg','kuis-tokoh','Lomba lari hampir selesai. Yoga berada di urutan pertama ketika ia mendengar suara jatuh. Raka terduduk sambil memegangi lututnya.

Yoga menoleh ke garis akhir yang tinggal beberapa langkah, lalu berbalik. Ia mengulurkan tangan kepada Raka. Keduanya berjalan bersama melewati garis akhir di urutan terakhir.

Penonton berdiri dan bertepuk tangan paling keras untuk mereka.','Mengapa penonton bertepuk tangan paling keras?','["Mereka kagum pada kebaikan Yoga.","Yoga menjadi juara pertama.","Lomba akhirnya selesai.","Raka memecahkan rekor lari."]','0','Yoga dan Raka tiba terakhir, tetapi sikap Yoga membuat penonton kagum.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(36,3,'mcma','kuis-tokoh','Lomba lari hampir selesai. Yoga berada di urutan pertama ketika ia mendengar suara jatuh. Raka terduduk sambil memegangi lututnya.

Yoga menoleh ke garis akhir yang tinggal beberapa langkah, lalu berbalik. Ia mengulurkan tangan kepada Raka. Keduanya berjalan bersama melewati garis akhir di urutan terakhir.

Penonton berdiri dan bertepuk tangan paling keras untuk mereka.','Bukti bahwa Yoga mengutamakan temannya adalah ....

*Pilihlah semua jawaban yang benar!*','["Ia berada di urutan pertama.","Ia mengulurkan tangan kepada Raka.","Ia berbalik meskipun garis akhir sudah dekat.","Ia mendengar suara jatuh."]','[1,2]','Dua tindakan itu menunjukkan pilihan Yoga untuk menolong.','Teks Sastra','Memahami tersirat','Perasaan dan watak tokoh');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(36,4,'pg','kuis-tokoh','Lomba lari hampir selesai. Yoga berada di urutan pertama ketika ia mendengar suara jatuh. Raka terduduk sambil memegangi lututnya.

Yoga menoleh ke garis akhir yang tinggal beberapa langkah, lalu berbalik. Ia mengulurkan tangan kepada Raka. Keduanya berjalan bersama melewati garis akhir di urutan terakhir.

Penonton berdiri dan bertepuk tangan paling keras untuk mereka.','Amanat cerita tersebut adalah ....','["Hindari lomba yang berbahaya.","Menolong teman lebih berharga daripada menang.","Berlarilah lebih pelan agar tidak jatuh.","Juara hanya ditentukan oleh penonton."]','1','Yoga mengorbankan kemenangan demi menolong Raka.','Teks Sastra','Evaluasi dan apresiasi','Amanat');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(14,'kuis','Kuis',NULL,36,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(15,2,'Alur, latar, dan amanat cerita',5);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(15,'materi','Apa yang berubah dalam cerita?','Cerita yang baik selalu punya **perubahan**. Tokohnya belajar sesuatu, atau keadaannya menjadi berbeda.

## Unsur cerita

| Unsur | Pertanyaan pemandu |
| Tokoh | Siapa yang diceritakan? |
| Latar | Di mana dan kapan terjadi? |
| Masalah | Apa yang menyulitkan tokoh? |
| Penyelesaian | Bagaimana masalahnya selesai? |
| Amanat | Pelajaran apa yang bisa diambil? |

## Menemukan perubahan

Bandingkan **awal** dan **akhir** cerita. Tanyakan: "Tokoh ini dulu bagaimana, sekarang bagaimana? Apa penyebabnya?"

## Menemukan amanat

Amanat jarang ditulis langsung. Lihat **akibat** yang diterima tokoh dari perbuatannya.

> Amanat berupa ajakan atau pelajaran umum, bukan kejadian di dalam cerita. "Tupai mengumpulkan biji" adalah kejadian, bukan amanat.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(15,'contoh','Contoh: perubahan tokoh','Bacalah cerita berikut.

> Tupai selalu menertawakan Semut yang sibuk mengumpulkan makanan. Ketika musim hujan tiba, Tupai kelaparan. Semut membagikan sebagian makanannya. Sejak hari itu, Tupai ikut bekerja setiap pagi.

**Awal:** Tupai malas dan suka mengejek.

**Penyebab berubah:** ia kelaparan dan ditolong Semut.

**Akhir:** Tupai rajin bekerja.

**Amanat:** bersiaplah sejak awal, dan jangan meremehkan kerja keras orang lain.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(37,'Latihan - Alur, latar, dan amanat cerita','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(37,1,'pg','lat-alur','Hari pertama di sekolah baru, Nisa duduk sendirian di bangku belakang. Ia menunduk setiap kali ada yang menoleh.

Saat istirahat, seorang anak perempuan menghampirinya. "Aku Wulan. Mau main congklak?" tanyanya. Nisa mengangguk pelan.

Keesokan harinya, Nisa datang lebih awal. Ia melambaikan tangan ketika melihat Wulan di gerbang.','Latar tempat cerita tersebut adalah ....','["sekolah","taman kota","rumah Wulan","pasar"]','0','Cerita terjadi di kelas dan gerbang sekolah.','Teks Sastra','Memahami tersurat','Unsur cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(37,2,'pg','lat-alur','Hari pertama di sekolah baru, Nisa duduk sendirian di bangku belakang. Ia menunduk setiap kali ada yang menoleh.

Saat istirahat, seorang anak perempuan menghampirinya. "Aku Wulan. Mau main congklak?" tanyanya. Nisa mengangguk pelan.

Keesokan harinya, Nisa datang lebih awal. Ia melambaikan tangan ketika melihat Wulan di gerbang.','Perubahan yang dialami Nisa adalah ....','["dari malu menjadi lebih berani","dari gembira menjadi sedih","dari ramah menjadi pemarah","dari rajin menjadi malas"]','0','Awalnya Nisa menunduk. Akhirnya ia melambaikan tangan lebih dulu.','Teks Sastra','Memahami tersirat','Perubahan tokoh dan latar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(37,3,'kategori','lat-alur','Hari pertama di sekolah baru, Nisa duduk sendirian di bangku belakang. Ia menunduk setiap kali ada yang menoleh.

Saat istirahat, seorang anak perempuan menghampirinya. "Aku Wulan. Mau main congklak?" tanyanya. Nisa mengangguk pelan.

Keesokan harinya, Nisa datang lebih awal. Ia melambaikan tangan ketika melihat Wulan di gerbang.','Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["Ajakan Wulan membuat Nisa merasa diterima.","Nisa pindah sekolah lagi keesokan harinya."]}','[0,1]','Keesokan harinya Nisa justru datang lebih awal dan menyapa Wulan.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(15,'latihan','Latihan',NULL,37,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(38,'Kuis - Alur, latar, dan amanat cerita','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(38,1,'pg','kuis-alur','Pohon mangga di halaman Pak Wiryo berbuah lebat. Setiap sore Galang memandanginya dari balik pagar.

Suatu hari, Galang memanjat pagar dan memetik tiga buah mangga. Ketika turun, kakinya terkilir. Pak Wiryo keluar rumah. Galang memejamkan mata, menunggu dimarahi.

Ternyata Pak Wiryo memapahnya ke teras dan mengompres kakinya. "Lain kali ketuk saja pintunya," kata Pak Wiryo sambil mengupas mangga.

Minggu berikutnya, Galang mengetuk pintu rumah itu. Ia tidak meminta mangga. Ia membawa sapu lidi dan mulai membersihkan daun kering di halaman.','Masalah utama dalam cerita tersebut adalah ....','["Pohon mangga tidak berbuah.","Galang mengambil mangga tanpa izin.","Halaman Pak Wiryo kotor.","Pak Wiryo kehilangan sapu."]','1','Galang memanjat pagar dan memetik mangga tanpa izin, lalu kakinya terkilir.','Teks Sastra','Memahami tersirat','Unsur cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(38,2,'pg','kuis-alur','Pohon mangga di halaman Pak Wiryo berbuah lebat. Setiap sore Galang memandanginya dari balik pagar.

Suatu hari, Galang memanjat pagar dan memetik tiga buah mangga. Ketika turun, kakinya terkilir. Pak Wiryo keluar rumah. Galang memejamkan mata, menunggu dimarahi.

Ternyata Pak Wiryo memapahnya ke teras dan mengompres kakinya. "Lain kali ketuk saja pintunya," kata Pak Wiryo sambil mengupas mangga.

Minggu berikutnya, Galang mengetuk pintu rumah itu. Ia tidak meminta mangga. Ia membawa sapu lidi dan mulai membersihkan daun kering di halaman.','Mengapa Galang membersihkan halaman Pak Wiryo?','["Ia disuruh ibunya mencari uang.","Ia sedang mengikuti lomba kebersihan.","Ia ingin memetik mangga lagi diam-diam.","Ia menyesal dan ingin membalas kebaikan Pak Wiryo."]','3','Pak Wiryo tidak marah dan malah menolongnya. Galang lalu datang tanpa meminta apa pun.','Teks Sastra','Memahami tersirat','Menyimpulkan isi cerita');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(38,3,'mcma','kuis-alur','Pohon mangga di halaman Pak Wiryo berbuah lebat. Setiap sore Galang memandanginya dari balik pagar.

Suatu hari, Galang memanjat pagar dan memetik tiga buah mangga. Ketika turun, kakinya terkilir. Pak Wiryo keluar rumah. Galang memejamkan mata, menunggu dimarahi.

Ternyata Pak Wiryo memapahnya ke teras dan mengompres kakinya. "Lain kali ketuk saja pintunya," kata Pak Wiryo sambil mengupas mangga.

Minggu berikutnya, Galang mengetuk pintu rumah itu. Ia tidak meminta mangga. Ia membawa sapu lidi dan mulai membersihkan daun kering di halaman.','Bukti bahwa Galang berubah adalah ....

*Pilihlah semua jawaban yang benar!*','["Ia mengetuk pintu, bukan memanjat pagar.","Ia memandangi pohon mangga setiap sore.","Ia memejamkan mata menunggu dimarahi.","Ia datang untuk membantu, bukan meminta mangga."]','[0,3]','Dua tindakan itu terjadi di akhir cerita dan berbeda dari sikapnya di awal.','Teks Sastra','Memahami tersirat','Perubahan tokoh dan latar');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(38,4,'pg','kuis-alur','Pohon mangga di halaman Pak Wiryo berbuah lebat. Setiap sore Galang memandanginya dari balik pagar.

Suatu hari, Galang memanjat pagar dan memetik tiga buah mangga. Ketika turun, kakinya terkilir. Pak Wiryo keluar rumah. Galang memejamkan mata, menunggu dimarahi.

Ternyata Pak Wiryo memapahnya ke teras dan mengompres kakinya. "Lain kali ketuk saja pintunya," kata Pak Wiryo sambil mengupas mangga.

Minggu berikutnya, Galang mengetuk pintu rumah itu. Ia tidak meminta mangga. Ia membawa sapu lidi dan mulai membersihkan daun kering di halaman.','Amanat cerita tersebut adalah ....','["Jangan menanam pohon di halaman.","Berhati-hatilah memilih mangga.","Mintalah izin dan balaslah kebaikan orang lain.","Pagar rumah harus dibuat tinggi."]','2','Galang belajar dari kesalahannya dan membalas kebaikan Pak Wiryo.','Teks Sastra','Evaluasi dan apresiasi','Amanat');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(15,'kuis','Kuis',NULL,38,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(16,2,'Membaca puisi',6);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(16,'materi','Merasakan kata-kata','Puisi memakai kata yang sedikit untuk menyampaikan perasaan yang besar.

## Istilah dalam puisi

| Istilah | Artinya |
| Larik | satu baris puisi |
| Bait | kumpulan larik |
| Rima | bunyi akhir yang mirip |

## Tiga langkah memahami puisi

1. **Bayangkan.** Apa yang terlihat, terdengar, atau terasa?
2. **Rasakan.** Suasananya gembira, sedih, rindu, atau kagum?
3. **Simpulkan.** Apa yang ingin disampaikan penyair?

## Kata kiasan

Dalam puisi, benda mati sering dibuat seperti manusia.

*Angin berbisik di telingaku* bukan berarti angin bisa bicara. Artinya angin bertiup lembut.

> Suasana puisi harus didukung kata-katanya. Kata *sunyi*, *sendiri*, dan *menunggu* menunjukkan rasa rindu atau sedih, bukan gembira.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(16,'contoh','Contoh: suasana puisi','Bacalah puisi berikut.

> **Kursi Kakek**
>
> Kursi rotan itu masih di sana
> menghadap jendela yang sama
> hanya tak ada lagi suara
> yang memanggil namaku manja

**Bayangkan.** Sebuah kursi kosong di dekat jendela.

**Rasakan.** *Tak ada lagi suara* menunjukkan kehilangan.

**Simpulkan.** Penyair **rindu** kepada kakeknya yang sudah tiada. Suasananya haru.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(39,'Latihan - Membaca puisi','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(39,1,'pg','lat-puisi','**Hujan Pertama**

Tanah kering membuka tangan
menyambut tamu yang lama dirindukan
katak bernyanyi di tepi selokan
aku berlari, basah, dan tertawa pelan','*Tamu yang lama dirindukan* dalam puisi tersebut adalah ....','["katak","teman lama","kakek","hujan"]','3','Judulnya Hujan Pertama, dan yang disambut adalah tanah kering.','Teks Sastra','Memahami tersirat','Makna dan suasana puisi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(39,2,'pg','lat-puisi','**Hujan Pertama**

Tanah kering membuka tangan
menyambut tamu yang lama dirindukan
katak bernyanyi di tepi selokan
aku berlari, basah, dan tertawa pelan','Suasana puisi tersebut adalah ....','["gembira","menakutkan","sedih","marah"]','0','Kata bernyanyi, berlari, dan tertawa menunjukkan kegembiraan.','Teks Sastra','Memahami tersirat','Makna dan suasana puisi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(39,3,'kategori','lat-puisi','**Hujan Pertama**

Tanah kering membuka tangan
menyambut tamu yang lama dirindukan
katak bernyanyi di tepi selokan
aku berlari, basah, dan tertawa pelan','Perhatikan pernyataan berikut.

*Tentukan Benar atau Salah untuk setiap pernyataan berikut!*','{"cols":["Benar","Salah"],"rows":["*Tanah kering membuka tangan* berarti tanah siap menerima air.","Puisi tersebut terdiri atas dua bait."]}','[0,1]','Puisi itu hanya satu bait yang berisi empat larik.','Teks Sastra','Memahami tersirat','Makna dan suasana puisi');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(16,'latihan','Latihan',NULL,39,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(40,'Kuis - Membaca puisi','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(40,1,'pg','kuis-puisi','**Tangan Ibu**

Sebelum matahari membuka mata
tangan Ibu sudah bercerita
tentang nasi, tentang sayur
tentang doa yang tak pernah tidur

Tangan itu kasar seperti kulit kayu
tetapi paling lembut di keningku

Kelak jika aku sudah besar
akan kugenggam tangan yang tak pernah gentar','Larik *sebelum matahari membuka mata* berarti ....','["saat siang yang panas","pada malam bulan purnama","sebelum pagi tiba","ketika matahari terbenam"]','2','Matahari digambarkan seperti manusia yang bangun. Artinya hari belum terang.','Teks Sastra','Memahami tersirat','Makna dan suasana puisi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(40,2,'pg','kuis-puisi','**Tangan Ibu**

Sebelum matahari membuka mata
tangan Ibu sudah bercerita
tentang nasi, tentang sayur
tentang doa yang tak pernah tidur

Tangan itu kasar seperti kulit kayu
tetapi paling lembut di keningku

Kelak jika aku sudah besar
akan kugenggam tangan yang tak pernah gentar','Mengapa tangan Ibu digambarkan *kasar seperti kulit kayu*?','["Ibu sedang sakit kulit.","Ibu bekerja keras setiap hari.","Ibu suka memanjat pohon.","Ibu tidak menyayangi anaknya."]','1','Bait pertama menggambarkan Ibu yang bekerja sejak sebelum pagi.','Teks Sastra','Memahami tersirat','Makna dan suasana puisi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(40,3,'mcma','kuis-puisi','**Tangan Ibu**

Sebelum matahari membuka mata
tangan Ibu sudah bercerita
tentang nasi, tentang sayur
tentang doa yang tak pernah tidur

Tangan itu kasar seperti kulit kayu
tetapi paling lembut di keningku

Kelak jika aku sudah besar
akan kugenggam tangan yang tak pernah gentar','Perasaan tokoh *aku* kepada Ibu yang tergambar dalam puisi adalah ....

*Pilihlah semua jawaban yang benar!*','["bangga","kecewa","takut","sayang"]','[0,3]','Ia merasakan kelembutan Ibu, memuji Ibu tak pernah gentar, dan ingin menggenggam tangannya kelak.','Teks Sastra','Evaluasi dan apresiasi','Makna dan suasana puisi');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(40,4,'pg','kuis-puisi','**Tangan Ibu**

Sebelum matahari membuka mata
tangan Ibu sudah bercerita
tentang nasi, tentang sayur
tentang doa yang tak pernah tidur

Tangan itu kasar seperti kulit kayu
tetapi paling lembut di keningku

Kelak jika aku sudah besar
akan kugenggam tangan yang tak pernah gentar','Pesan puisi tersebut adalah ....','["Hargai dan balaslah kasih sayang ibu.","Belajarlah memasak sejak kecil.","Bangunlah sebelum matahari terbit.","Rawatlah tangan agar tidak kasar."]','0','Puisi menceritakan pengorbanan Ibu dan tekad anaknya untuk membalas.','Teks Sastra','Evaluasi dan apresiasi','Amanat');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(16,'kuis','Kuis',NULL,40,0,4);
INSERT INTO chapters(id,course_id,title,sort) VALUES(17,2,'Menilai isi teks',7);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(17,'materi','Fakta, pendapat, dan alasannya','Pembaca yang hebat tidak langsung percaya. Ia **memeriksa** dulu.

## Fakta dan pendapat

| Fakta | Pendapat |
| bisa dibuktikan | berisi perasaan atau penilaian |
| "Taman itu mempunyai 12 pohon." | "Taman itu sangat indah." |

Kata seperti *paling enak*, *sebaiknya*, dan *menurut saya* sering menandai pendapat.

## Memeriksa kesesuaian

Tanyakan tiga hal berikut:

1. Apakah **judul** cocok dengan isinya?
2. Apakah **gambar atau tabel** mendukung tulisannya?
3. Apakah **alasannya** masuk akal?

## Menghubungkan dengan pengalaman

Bandingkan isi teks dengan kejadian di sekitarmu. Sikap tokoh mana yang bisa kamu tiru?

> Informasi pendukung harus **berhubungan langsung** dengan gagasannya. Kalimat yang benar belum tentu mendukung.',NULL,30,1);
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(17,'contoh','Contoh: informasi pendukung','Bacalah teks berikut.

> Membawa bekal dari rumah lebih hemat daripada jajan di sekolah.

Manakah yang mendukung gagasan itu?

| Pernyataan | Mendukung? |
| Bekal Rara menghabiskan Rp4.000, sedangkan jajan Rp10.000. | Ya, membandingkan biaya. |
| Kotak bekal Rara berwarna hijau. | Tidak, warna tidak berhubungan dengan hemat. |
| Bekal lebih sehat. | Benar, tetapi mendukung **kesehatan**, bukan hemat. |

Jadi, periksa selalu **gagasan apa** yang sedang didukung.',NULL,20,2);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(41,'Latihan - Menilai isi teks','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(41,1,'pg','lat-nilai','Kelas VI mulai memilah sampah sejak bulan lalu. Dalam sebulan, terkumpul 24 kg botol plastik. Botol itu dijual dan uangnya dipakai membeli dua pot tanaman. Menurut Rio, kelas mereka sekarang menjadi kelas paling nyaman di sekolah.','Kalimat yang berisi **pendapat** adalah ....','["Botol itu dijual.","Kelas mereka menjadi kelas paling nyaman di sekolah.","Uangnya dipakai membeli dua pot tanaman.","Terkumpul 24 kg botol plastik."]','1','Paling nyaman adalah penilaian Rio dan sulit dibuktikan.','Teks Informasi','Evaluasi dan apresiasi','Fakta dan pendapat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(41,2,'pg','lat-nilai','Kelas VI mulai memilah sampah sejak bulan lalu. Dalam sebulan, terkumpul 24 kg botol plastik. Botol itu dijual dan uangnya dipakai membeli dua pot tanaman. Menurut Rio, kelas mereka sekarang menjadi kelas paling nyaman di sekolah.','Judul yang paling sesuai dengan teks tersebut adalah ....','["Cara Menanam Bunga di Pot","Harga Botol Plastik","Rio, Siswa Kelas VI","Memilah Sampah Membawa Manfaat"]','3','Seluruh teks menceritakan kegiatan memilah sampah dan hasilnya.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(41,3,'kategori','lat-nilai','Kelas VI mulai memilah sampah sejak bulan lalu. Dalam sebulan, terkumpul 24 kg botol plastik. Botol itu dijual dan uangnya dipakai membeli dua pot tanaman. Menurut Rio, kelas mereka sekarang menjadi kelas paling nyaman di sekolah.','Tentukan apakah pernyataan berikut mendukung gagasan bahwa memilah sampah bermanfaat.

*Tentukan Mendukung atau Tidak Mendukung untuk setiap pernyataan berikut!*','{"cols":["Mendukung","Tidak Mendukung"],"rows":["Uang penjualan botol dipakai membeli tanaman.","Kelas VI berada di lantai dua."]}','[0,1]','Letak kelas tidak berhubungan dengan manfaat memilah sampah.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(17,'latihan','Latihan',NULL,41,0,3);
INSERT INTO packets(id,title,subject,kind,duration) VALUES(42,'Kuis - Menilai isi teks','Bahasa Indonesia','lms',10);
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(42,1,'pg','kuis-nilai','**Kurangi Waktu Menatap Layar**

Banyak anak menatap layar gawai lebih dari tiga jam sehari. Mata yang terlalu lama menatap layar menjadi kering dan lelah. Tidur juga terganggu jika gawai dipakai menjelang malam.

Keluarga Pak Anwar mencoba aturan baru. Semua gawai disimpan di laci setelah pukul 19.00. Pada minggu pertama, anak-anaknya bosan. Pada minggu ketiga, mereka mulai bermain ular tangga dan membaca bersama. Dina, anak bungsunya, kini tidur pukul 20.30, padahal dulu sering lewat pukul 22.00.

Aturan itu adalah aturan terbaik yang pernah dibuat keluarga Pak Anwar.','Kalimat yang berisi **pendapat** adalah ....','["Mereka bermain ular tangga.","Dina kini tidur pukul 20.30.","Aturan itu adalah aturan terbaik yang pernah dibuat keluarga Pak Anwar.","Semua gawai disimpan di laci setelah pukul 19.00."]','2','Kata terbaik menunjukkan penilaian.','Teks Informasi','Evaluasi dan apresiasi','Fakta dan pendapat');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(42,2,'mcma','kuis-nilai','**Kurangi Waktu Menatap Layar**

Banyak anak menatap layar gawai lebih dari tiga jam sehari. Mata yang terlalu lama menatap layar menjadi kering dan lelah. Tidur juga terganggu jika gawai dipakai menjelang malam.

Keluarga Pak Anwar mencoba aturan baru. Semua gawai disimpan di laci setelah pukul 19.00. Pada minggu pertama, anak-anaknya bosan. Pada minggu ketiga, mereka mulai bermain ular tangga dan membaca bersama. Dina, anak bungsunya, kini tidur pukul 20.30, padahal dulu sering lewat pukul 22.00.

Aturan itu adalah aturan terbaik yang pernah dibuat keluarga Pak Anwar.','Informasi yang mendukung bahwa aturan baru itu berhasil adalah ....

*Pilihlah semua jawaban yang benar!*','["Dina tidur lebih awal daripada dulu.","Anak-anak bosan pada minggu pertama.","Gawai disimpan di dalam laci.","Anak-anak bermain dan membaca bersama."]','[0,3]','Dua hal itu adalah perubahan baik setelah aturan berjalan. Laci hanya tempat menyimpan.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(42,3,'pg','kuis-nilai','**Kurangi Waktu Menatap Layar**

Banyak anak menatap layar gawai lebih dari tiga jam sehari. Mata yang terlalu lama menatap layar menjadi kering dan lelah. Tidur juga terganggu jika gawai dipakai menjelang malam.

Keluarga Pak Anwar mencoba aturan baru. Semua gawai disimpan di laci setelah pukul 19.00. Pada minggu pertama, anak-anaknya bosan. Pada minggu ketiga, mereka mulai bermain ular tangga dan membaca bersama. Dina, anak bungsunya, kini tidur pukul 20.30, padahal dulu sering lewat pukul 22.00.

Aturan itu adalah aturan terbaik yang pernah dibuat keluarga Pak Anwar.','Kejadian sehari-hari yang paling mirip dengan isi teks tersebut adalah ....','["Tono menonton televisi sampai larut malam.","Sari membeli gawai baru untuk adiknya.","Lina menyimpan mainannya di laci.","Bimo berhenti bermain gim malam hari dan tidak lagi mengantuk di kelas."]','3','Sama seperti Dina, Bimo mengurangi layar pada malam hari sehingga tidurnya cukup.','Teks Informasi','Evaluasi dan apresiasi','Menghubungkan dengan pengalaman');
INSERT INTO questions(packet_id,sort,type,grp,stimulus,stem,options,answer,explain,element,level,topic) VALUES(42,4,'kategori','kuis-nilai','**Kurangi Waktu Menatap Layar**

Banyak anak menatap layar gawai lebih dari tiga jam sehari. Mata yang terlalu lama menatap layar menjadi kering dan lelah. Tidur juga terganggu jika gawai dipakai menjelang malam.

Keluarga Pak Anwar mencoba aturan baru. Semua gawai disimpan di laci setelah pukul 19.00. Pada minggu pertama, anak-anaknya bosan. Pada minggu ketiga, mereka mulai bermain ular tangga dan membaca bersama. Dina, anak bungsunya, kini tidur pukul 20.30, padahal dulu sering lewat pukul 22.00.

Aturan itu adalah aturan terbaik yang pernah dibuat keluarga Pak Anwar.','Tentukan kesesuaian pernyataan berikut dengan isi teks.

*Tentukan Sesuai atau Tidak Sesuai untuk setiap pernyataan berikut!*','{"cols":["Sesuai","Tidak Sesuai"],"rows":["Judul sesuai dengan isi teks.","Perubahan baik langsung terjadi pada hari pertama."]}','[0,1]','Pada minggu pertama anak-anak masih bosan. Perubahan terlihat pada minggu ketiga.','Teks Informasi','Evaluasi dan apresiasi','Menilai isi teks');
INSERT INTO steps(chapter_id,type,title,body,packet_id,min_seconds,sort) VALUES(17,'kuis','Kuis',NULL,42,0,4);
