// 12 bab tambahan supaya LMS mencakup semua sub-elemen kerangka asesmen TKA SD (Matematika dan Bahasa Indonesia).
// Bacaan dan soal ditulis sendiri. Bagian "sebelum" menentukan letak bab di dalam kursus.
export default ({ R, P, M, K, G, S, BIL, GEO, PH, PN, PL, TI, TS, L1, L2, L3 }) => {
  const T = (q, topic) => ({ ...q, topic });
  const mat = [
    { sebelum: 'Pecahan, desimal, dan persen', title: 'Operasi hitung bilangan', materi: ['Hitung yang mana dulu?', R`Soal cerita sering memakai lebih dari satu operasi. Kalau urutannya salah, hasilnya ikut salah.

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

> Pada pembagian yang bersisa, baca lagi ceritanya. Sisa barang kadang tetap membutuhkan satu wadah tambahan.`], contoh: ['Contoh: menyewa mobil', R`**Soal.** Sebanyak 125 siswa akan pergi ke museum. Satu mobil memuat 12 siswa. Berapa mobil yang harus disewa?

**Langkah 1.** Bagi banyak siswa dengan isi satu mobil.

$125 \div 12 = 10$ sisa $5$

**Langkah 2.** Baca lagi ceritanya. Sepuluh mobil memuat 120 siswa. Masih ada 5 siswa yang belum terangkut.

**Langkah 3.** Lima siswa itu tetap membutuhkan satu mobil.

$10 + 1 = 11$

Jadi, mobil yang harus disewa adalah **11 mobil**.`],
      latihan: [T(P(R`Hasil dari $48 + 12 \times 5 = ....$`, ['$108$', '$300$', '$65$', '$120$'], BIL, PH, R`Kalikan dulu: $12 \times 5 = 60$. Lalu $48 + 60 = 108$.`), 'Operasi bilangan cacah'), T(P(R`Hasil dari $(150 - 30) \div 4 = ....$`, ['$30$', '$45$', '$120$', '$26$'], BIL, PH, R`Kerjakan yang di dalam kurung dulu: $120 \div 4 = 30$.`), 'Operasi bilangan cacah'), T(K('Pak Joko mempunyai 6 peti telur. Setiap peti berisi 45 telur. Sebanyak 18 telur pecah.', [['Jumlah telur sebelum ada yang pecah 270 butir.', 0], ['Telur yang masih utuh 262 butir.', 1]], BIL, PN, R`$6 \times 45 = 270$ dan $270 - 18 = 252$ butir.`), 'Operasi bilangan cacah')],
      kuis: [T(P(R`Hasil dari $240 \div 8 + 15 \times 4 = ....$`, ['$90$', '$180$', '$60$', '$120$'], BIL, PH, R`$240 \div 8 = 30$ dan $15 \times 4 = 60$. Jumlahnya $90$.`), 'Operasi bilangan cacah'), T(P('Sebanyak 200 kue dimasukkan ke dalam kotak. Setiap kotak paling banyak berisi 24 kue. Kotak yang dibutuhkan agar semua kue masuk paling sedikit ....', ['9 kotak', '8 kotak', '10 kotak', '7 kotak'], BIL, PL, R`$200 \div 24 = 8$ sisa $8$. Delapan kue yang tersisa membutuhkan satu kotak lagi, jadi 9 kotak.`), 'Operasi bilangan cacah'), T(P('Bu Ani membeli 3 lusin gelas seharga Rp60.000 per lusin. Semua gelas dijual Rp6.000 per buah. Keuntungan Bu Ani adalah ....', ['Rp36.000', 'Rp216.000', 'Rp180.000', 'Rp12.000'], BIL, PL, R`Modal $3 \times 60.000 = 180.000$. Hasil penjualan $36 \times 6.000 = 216.000$. Untungnya Rp36.000.`), 'Soal cerita uang'), T(M('Perhitungan yang hasilnya 100 adalah ....', [R`$40 + 12 \times 5$`, R`$(30 - 5) \times 4$`], [R`$20 \times 4 + 10$`, R`$500 \div 5 + 5$`], BIL, PN, R`$40 + 60 = 100$ dan $25 \times 4 = 100$. Dua pilihan lainnya bernilai $90$ dan $105$.`), 'Operasi bilangan cacah')] },

    { sebelum: 'Pecahan, desimal, dan persen', title: 'Faktor, kelipatan, FPB, dan KPK', materi: ['Kapan bertemu lagi?', R`Dua kata ini mirip, tetapi kebalikannya.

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

> Cara mengingat: paket hadiah memakai FPB, jadwal bersama memakai KPK.`], contoh: ['Contoh: jadwal berenang', R`**Soal.** Ali berenang setiap 6 hari dan Budi setiap 8 hari. Hari ini mereka berenang bersama. Berapa hari lagi mereka berenang bersama?

**Langkah 1.** Kejadiannya berulang dan bertemu lagi, jadi gunakan **KPK**.

**Langkah 2.** Tulis kelipatannya.

Kelipatan 6: 6, 12, 18, **24**, 30

Kelipatan 8: 8, 16, **24**, 32

**Langkah 3.** Kelipatan sama yang terkecil adalah 24.

Jadi, mereka berenang bersama lagi **24 hari** kemudian.`],
      latihan: [T(P('FPB dari 24 dan 36 adalah ....', ['$12$', '$6$', '$72$', '$4$'], BIL, PH, 'Faktor persekutuan 24 dan 36 adalah 1, 2, 3, 4, 6, dan 12. Yang terbesar 12.'), 'FPB dan KPK'), T(P('KPK dari 10 dan 15 adalah ....', ['$30$', '$5$', '$150$', '$60$'], BIL, PH, 'Kelipatan 10: 10, 20, 30. Kelipatan 15: 15, 30. Yang sama dan terkecil adalah 30.'), 'FPB dan KPK'), T(K('Perhatikan pernyataan berikut.', [['7 adalah faktor dari 42.', 0], ['54 adalah kelipatan dari 8.', 1]], BIL, PH, R`$42 \div 7 = 6$ tanpa sisa. Sedangkan $54 \div 8$ bersisa 6.`), 'FPB dan KPK')],
      kuis: [T(P('Bu Rini mempunyai 40 permen dan 56 cokelat. Semuanya dibagikan ke dalam kantong dengan isi yang sama tiap kantong. Kantong terbanyak yang dapat dibuat adalah ....', ['8 kantong', '4 kantong', '14 kantong', '280 kantong'], BIL, PN, 'Dibagi rata sebanyak mungkin berarti FPB. FPB dari 40 dan 56 adalah 8.'), 'FPB dan KPK'), T(P('Bus A berangkat setiap 15 menit dan bus B setiap 20 menit. Keduanya berangkat bersama pukul 07.00. Keduanya berangkat bersama lagi pukul ....', ['08.00', '07.35', '07.45', '12.00'], BIL, PN, 'KPK dari 15 dan 20 adalah 60 menit, jadi pukul 08.00.'), 'FPB dan KPK'), T(M('Bilangan yang merupakan faktor dari 36 adalah ....', ['$9$', '$12$', '$4$'], ['$8$', '$72$'], BIL, PH, R`$36$ habis dibagi 4, 9, dan 12. Bilangan 72 adalah kelipatan 36, bukan faktornya.`), 'FPB dan KPK'), T(P('Dita les piano setiap 4 hari, Eka setiap 6 hari, dan Fani setiap 9 hari. Pada tanggal 1 Maret mereka les bersama. Mereka les bersama lagi pada tanggal ....', ['6 April', '5 April', '36 Maret', '20 Maret'], BIL, PL, 'KPK dari 4, 6, dan 9 adalah 36. Bulan Maret 31 hari. Tanggal 1 Maret ditambah 36 hari adalah 6 April.'), 'FPB dan KPK')] },

    { sebelum: 'Luas dan volume bangun', title: 'Menghitung dengan pecahan', materi: ['Menjumlah, mengali, dan membagi pecahan', R`## Penjumlahan dan pengurangan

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

> Jangan menjumlahkan penyebut. $\frac{1}{2} + \frac{1}{3}$ **bukan** $\frac{2}{5}$.`], contoh: ['Contoh: sisa tepung', R`**Soal.** Ibu mempunyai $2\frac{1}{2}$ kg tepung. Sebanyak $\frac{3}{4}$ kg dipakai untuk membuat donat. Sisanya dibagi rata ke dalam 7 kantong. Berapa isi setiap kantong?

**Langkah 1.** Hitung sisa tepung.

$2\frac{1}{2} - \frac{3}{4} = \frac{10}{4} - \frac{3}{4} = \frac{7}{4}$

**Langkah 2.** Bagi ke dalam 7 kantong.

$\frac{7}{4} \div 7 = \frac{7}{28} = \frac{1}{4}$

Jadi, setiap kantong berisi **$\frac{1}{4}$ kg** tepung.`],
      latihan: [T(P(R`Hasil dari $\frac{3}{4} + \frac{1}{6} = ....$`, [R`$\frac{11}{12}$`, R`$\frac{4}{10}$`, R`$\frac{5}{6}$`, R`$\frac{7}{12}$`], BIL, PH, R`Samakan penyebut menjadi 12: $\frac{9}{12} + \frac{2}{12} = \frac{11}{12}$.`), 'Operasi pecahan dan desimal'), T(P(R`Hasil dari $\frac{3}{5} \times 20 = ....$`, ['$12$', '$15$', '$4$', '$60$'], BIL, PH, R`$\frac{3 \times 20}{5} = \frac{60}{5} = 12$.`), 'Operasi pecahan dan desimal'), T(K('Sebuah semangka dipotong menjadi 8 bagian sama besar. Adi makan 2 potong dan Beni makan 3 potong.', [[R`Bagian semangka yang sudah dimakan $\frac{5}{8}$.`, 0], [R`Sisa semangka $\frac{1}{2}$ bagian.`, 1]], BIL, PN, R`Yang dimakan $\frac{2}{8} + \frac{3}{8} = \frac{5}{8}$. Sisanya $\frac{3}{8}$, bukan $\frac{1}{2}$.`), 'Operasi pecahan dan desimal')],
      kuis: [T(P(R`Hasil dari $3\frac{1}{3} - 1\frac{1}{2} = ....$`, [R`$1\frac{5}{6}$`, R`$2\frac{1}{6}$`, R`$1\frac{1}{6}$`, R`$2\frac{5}{6}$`], BIL, PH, R`$\frac{20}{6} - \frac{9}{6} = \frac{11}{6} = 1\frac{5}{6}$.`), 'Operasi pecahan dan desimal'), T(P(R`Hasil dari $\frac{4}{5} \div 8 = ....$`, [R`$\frac{1}{10}$`, R`$\frac{32}{5}$`, R`$\frac{1}{2}$`, R`$\frac{4}{13}$`], BIL, PH, R`$\frac{4}{5 \times 8} = \frac{4}{40} = \frac{1}{10}$.`), 'Operasi pecahan dan desimal'), T(P(R`Uang saku Lala Rp60.000. Sebanyak $\frac{1}{4}$ bagian ditabung dan $\frac{2}{5}$ bagian dipakai membeli buku. Sisa uang Lala adalah ....`, ['Rp21.000', 'Rp39.000', 'Rp24.000', 'Rp15.000'], BIL, PL, R`Ditabung $15.000$ dan membeli buku $24.000$. Sisa $60.000 - 39.000 = 21.000$.`), 'Operasi pecahan dan desimal'), T(P(R`Kakak mempunyai $1\frac{1}{2}$ liter jus. Jus itu dituang ke dalam 6 gelas sama banyak. Isi setiap gelas adalah ....`, [R`$\frac{1}{4}$ liter`, R`$\frac{1}{3}$ liter`, R`$\frac{1}{6}$ liter`, R`$\frac{1}{2}$ liter`], BIL, PN, R`$\frac{3}{2} \div 6 = \frac{3}{12} = \frac{1}{4}$ liter.`), 'Operasi pecahan dan desimal')] },

    { sebelum: 'Luas dan volume bangun', title: 'Bangun datar dan sudut', materi: ['Mengenali bangun dari sifatnya', R`Bangun datar dikenali dari **sisi** dan **sudutnya**, bukan dari cara menggambarnya.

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

> Jumlah ketiga sudut segitiga selalu $180^{\circ}$. Jumlah keempat sudut segi empat selalu $360^{\circ}$.`], contoh: ['Contoh: mencari sudut yang hilang', R`**Soal.** Sebuah segitiga mempunyai sudut $50^{\circ}$ dan $65^{\circ}$. Berapa besar sudut ketiganya? Termasuk segitiga apa?

**Langkah 1.** Jumlah sudut segitiga $180^{\circ}$.

$180 - 50 - 65 = 65$

**Langkah 2.** Sudut ketiganya $65^{\circ}$. Berarti ada **dua sudut yang sama besar**.

Segitiga yang mempunyai dua sudut sama besar disebut **segitiga sama kaki**.`],
      latihan: [T(S(P('Jenis sudut pada gambar adalah ....', ['tumpul', 'lancip', 'siku-siku', 'lurus'], GEO, PH, 'Sudut tersebut lebih besar dari sudut siku-siku dan lebih kecil dari sudut lurus.'), '[[sudut: 120]]'), 'Sudut'), T(P('Bangun yang mempunyai tepat sepasang sisi sejajar adalah ....', ['trapesium', 'persegi', 'jajar genjang', 'belah ketupat'], GEO, PH, 'Persegi, jajar genjang, dan belah ketupat mempunyai dua pasang sisi sejajar.'), 'Sifat bangun datar'), T(K('Perhatikan pernyataan berikut.', [['Semua sisi belah ketupat sama panjang.', 0], ['Layang-layang mempunyai empat sudut siku-siku.', 1]], GEO, PH, 'Keempat sisi belah ketupat sama panjang. Sudut layang-layang tidak harus siku-siku.'), 'Sifat bangun datar')],
      kuis: [T(P(R`Dua sudut sebuah segitiga besarnya $35^{\circ}$ dan $55^{\circ}$. Segitiga tersebut adalah segitiga ....`, ['siku-siku', 'sama sisi', 'tumpul', 'sama kaki'], GEO, PN, R`Sudut ketiga $180 - 35 - 55 = 90$ derajat, jadi segitiga siku-siku.`), 'Sudut'), T(P('Sebuah bangun mempunyai empat sisi sama panjang. Sudut yang berhadapan sama besar, tetapi tidak ada sudut siku-siku. Bangun tersebut adalah ....', ['belah ketupat', 'persegi', 'persegi panjang', 'trapesium'], GEO, PN, 'Empat sisi sama panjang tanpa sudut siku-siku adalah ciri belah ketupat.'), 'Sifat bangun datar'), T(M('Bangun yang **pasti** mempunyai empat sudut siku-siku adalah ....', ['persegi', 'persegi panjang'], ['jajar genjang', 'trapesium'], GEO, PH, 'Hanya persegi dan persegi panjang yang pasti mempunyai empat sudut siku-siku.'), 'Sifat bangun datar'), T(P(R`Tiga sudut sebuah segi empat besarnya $80^{\circ}$, $95^{\circ}$, dan $110^{\circ}$. Besar sudut keempat adalah ....`, [R`$75^{\circ}$`, R`$285^{\circ}$`, R`$85^{\circ}$`, R`$65^{\circ}$`], GEO, PN, R`$360 - (80 + 95 + 110) = 360 - 285 = 75$ derajat.`), 'Sudut')] },

    { sebelum: 'Luas dan volume bangun', title: 'Bangun ruang dan tampilannya', materi: ['Melihat dari depan, atas, dan samping', R`Kubus dan balok punya unsur yang jumlahnya sama.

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

> Jangan lupa kubus yang tersembunyi di bawah. Kubus di lantai dua pasti ditopang kubus di bawahnya.`], contoh: ['Contoh: menghitung tumpukan', R`**Soal.** Perhatikan tumpukan berikut. Berapa banyak kubusnya?

[[kubus: 3,2;1,1]]

**Langkah 1.** Hitung baris belakang: $3 + 2 = 5$ kubus.

**Langkah 2.** Hitung baris depan: $1 + 1 = 2$ kubus.

**Langkah 3.** Jumlahkan: $5 + 2 = 7$.

Jadi, ada **7 kubus**. Dilihat dari depan, tampak dua kolom dengan tinggi 3 dan 2, karena baris depan yang lebih rendah tidak menutupi baris belakang.`],
      latihan: [T(S(P('Banyak kubus pada tumpukan tersebut adalah ....', ['7 kubus', '4 kubus', '6 kubus', '12 kubus'], GEO, PH, R`$2 + 1 + 3 + 1 = 7$ kubus.`), '[[kubus: 2,1,3,1]]'), 'Sifat bangun ruang'), T(P('Banyak rusuk sebuah balok adalah ....', ['$12$', '$8$', '$6$', '$10$'], GEO, PH, 'Balok mempunyai 12 rusuk, 6 sisi, dan 8 titik sudut.'), 'Sifat bangun ruang'), T(K('Perhatikan pernyataan berikut.', [['Semua sisi kubus berbentuk persegi.', 0], ['Kubus mempunyai 12 titik sudut.', 1]], GEO, PH, 'Kubus mempunyai 8 titik sudut. Yang berjumlah 12 adalah rusuknya.'), 'Sifat bangun ruang')],
      kuis: [T(S(P('Jika dilihat dari depan, tinggi kolom dari kiri ke kanan adalah ....', ['2, 3, 1', '1, 3, 2', '2, 2, 2', '3, 3, 3'], GEO, PN, 'Dari depan terlihat tinggi setiap kolom, yaitu 2, 3, dan 1.'), '[[kubus: 2,3,1]]'), 'Tampilan bangun ruang'), T(S(P('Banyak kubus pada tumpukan tersebut adalah ....', ['9 kubus', '6 kubus', '7 kubus', '8 kubus'], GEO, PN, R`Baris belakang $3 + 3 = 6$, baris depan $2 + 1 = 3$. Jumlahnya 9 kubus.`), '[[kubus: 3,3;2,1]]'), 'Tampilan bangun ruang'), T(P('Kerangka kubus dibuat dari kawat. Panjang rusuknya 9 cm. Kawat yang dibutuhkan adalah ....', ['108 cm', '54 cm', '72 cm', '81 cm'], GEO, PN, R`Kubus mempunyai 12 rusuk: $12 \times 9 = 108$ cm.`), 'Sifat bangun ruang'), T(P('Sebuah kotak berbentuk kubus dengan rusuk 6 cm diisi penuh kubus kecil dengan rusuk 2 cm. Banyak kubus kecil di dalam kotak adalah ....', ['27 buah', '9 buah', '3 buah', '18 buah'], GEO, PL, R`Tiap sisi memuat $6 \div 2 = 3$ kubus kecil. Banyaknya $3 \times 3 \times 3 = 27$ buah.`), 'Volume bangun ruang')] },

    { sebelum: 'Membaca dan mengolah data', title: 'Satuan panjang, berat, dan volume', materi: ['Naik tangga, turun tangga', R`Satuan panjang, berat, dan volume memakai tangga yang sama. Turun satu anak tangga **dikali 10**, naik satu anak tangga **dibagi 10**.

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

> Samakan semua satuan sebelum menjumlahkan atau membandingkan.`], contoh: ['Contoh: belanja sembako', R`**Soal.** Ibu membeli 2 kg gula, 5 ons bawang, dan 250 gram cabai. Berapa gram berat seluruhnya?

**Langkah 1.** Ubah semuanya ke gram.

$2$ kg $= 2.000$ g

$5$ ons $= 500$ g

**Langkah 2.** Jumlahkan.

$2.000 + 500 + 250 = 2.750$

Jadi, berat seluruhnya **2.750 gram** atau 2,75 kg.`],
      latihan: [T(P('4,5 km sama dengan ....', ['4.500 m', '450 m', '45 m', '45.000 m'], GEO, PH, R`$4,5 \times 1.000 = 4.500$ m.`), 'Satuan panjang'), T(P('3.200 ml sama dengan ....', ['3,2 liter', '32 liter', '320 liter', '0,32 liter'], GEO, PH, R`$3.200 \div 1.000 = 3,2$ liter.`), 'Satuan volume'), T(K('Perhatikan pernyataan berikut.', [['7 ons sama dengan 700 gram.', 0], ['1 hm sama dengan 1.000 cm.', 1]], GEO, PH, '1 ons = 100 gram. Sedangkan 1 hm = 100 m = 10.000 cm.'), 'Satuan waktu dan berat')],
      kuis: [T(P('Pita sepanjang 2 m dipotong 85 cm, lalu dipotong lagi 6 dm. Sisa pita adalah ....', ['55 cm', '45 cm', '109 cm', '115 cm'], GEO, PN, R`$200 - 85 - 60 = 55$ cm.`), 'Satuan panjang'), T(P('Satu kardus berisi 24 botol air. Setiap botol berisi 600 ml. Volume air dalam satu kardus adalah ....', ['14,4 liter', '1,44 liter', '144 liter', '25 liter'], GEO, PN, R`$24 \times 600 = 14.400$ ml $= 14,4$ liter.`), 'Satuan volume'), T(M('Berat yang sama dengan 1,5 kg adalah ....', ['1.500 gram', '15 ons'], ['150 gram', '1,5 kuintal'], GEO, PH, R`$1,5$ kg $= 1.500$ gram $= 15$ ons. Sedangkan $1,5$ kuintal $= 150$ kg.`), 'Satuan waktu dan berat'), T(P('Truk membawa 2,4 ton beras. Beras itu dimasukkan ke dalam karung berisi 50 kg. Banyak karung adalah ....', ['48 karung', '480 karung', '24 karung', '120 karung'], GEO, PL, R`$2,4$ ton $= 2.400$ kg. $2.400 \div 50 = 48$ karung.`), 'Satuan waktu dan berat')] },

    { sebelum: 'Membaca dan mengolah data', title: 'Waktu dan kecepatan', materi: ['Berangkat jam berapa, sampai jam berapa?', R`## Satuan waktu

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

> Jika di tengah jalan ada istirahat, tambahkan lama istirahat setelah menghitung waktu perjalanan.`], contoh: ['Contoh: perjalanan ke rumah nenek', R`**Soal.** Ayah berangkat pukul 07.15 dengan kecepatan rata-rata 40 km/jam. Jarak ke rumah nenek 60 km. Di jalan Ayah beristirahat 20 menit. Pukul berapa Ayah tiba?

**Langkah 1.** Hitung waktu perjalanan.

$60 \div 40 = 1,5$ jam = 1 jam 30 menit

**Langkah 2.** Tambahkan waktu istirahat.

1 jam 30 menit + 20 menit = 1 jam 50 menit

**Langkah 3.** Tambahkan ke waktu berangkat.

07.15 + 1 jam 50 menit = 09.05

Jadi, Ayah tiba pukul **09.05**.`],
      latihan: [T(P('2 jam 15 menit sama dengan ....', ['135 menit', '215 menit', '120 menit', '145 menit'], GEO, PH, R`$2 \times 60 + 15 = 135$ menit.`), 'Satuan waktu dan berat'), T(P('Sebuah mobil menempuh 150 km dalam 3 jam. Kecepatan rata-rata mobil adalah ....', ['50 km/jam', '450 km/jam', '45 km/jam', '147 km/jam'], GEO, PH, R`$150 \div 3 = 50$ km/jam.`), 'Kecepatan'), T(K('Pelajaran dimulai pukul 07.30 dan selesai pukul 09.10.', [['Lama pelajaran 1 jam 40 menit.', 0], ['Lama pelajaran 120 menit.', 1]], GEO, PN, 'Dari 07.30 sampai 09.10 adalah 1 jam 40 menit atau 100 menit.'), 'Satuan waktu dan berat')],
      kuis: [T(P('Rudi bersepeda dengan kecepatan 12 km/jam selama 45 menit. Jarak yang ditempuh Rudi adalah ....', ['9 km', '16 km', '540 km', '6 km'], GEO, PN, R`$45$ menit $= \frac{3}{4}$ jam. $12 \times \frac{3}{4} = 9$ km.`), 'Kecepatan'), T(P('Film dimulai pukul 13.45 dan berlangsung 1 jam 50 menit. Film selesai pukul ....', ['15.35', '14.95', '15.25', '15.45'], GEO, PN, '13.45 ditambah 1 jam menjadi 14.45, ditambah 50 menit menjadi 15.35.'), 'Satuan waktu dan berat'), T(P('Jarak kota P ke kota Q 90 km. Bus berangkat pukul 08.00 dengan kecepatan 60 km/jam dan berhenti 15 menit di jalan. Bus tiba di kota Q pukul ....', ['09.45', '09.30', '09.15', '10.00'], GEO, PL, R`$90 \div 60 = 1,5$ jam. Ditambah 15 menit menjadi 1 jam 45 menit. Tiba pukul 09.45.`), 'Kecepatan'), T(M('Lama waktu yang sama dengan 3 jam adalah ....', ['180 menit', '10.800 detik'], ['300 menit', '1.800 detik'], GEO, PH, R`$3 \times 60 = 180$ menit dan $180 \times 60 = 10.800$ detik.`), 'Satuan waktu dan berat')] },
  ];

  const bin = [
    { sebelum: 'Menyimpulkan dan memahami tokoh', title: 'Kosakata dan makna ungkapan', materi: ['Menebak arti kata dari kalimatnya', `Kamu tidak harus membuka kamus setiap kali menemukan kata baru. Lihat **kata-kata di sekitarnya**.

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

> Untuk memeriksa jawabanmu, ganti kata itu dengan artinya. Kalau kalimatnya tetap masuk akal, kemungkinan besar benar.`], contoh: ['Contoh: arti ungkapan', `Bacalah kutipan berikut.

> Semua orang panik ketika lampu padam. Hanya Pak Seno yang tetap **berkepala dingin**. Ia mengambil senter, lalu meminta kami duduk dan menunggu.

**Petunjuk 1.** Orang lain panik, *hanya* Pak Seno yang berbeda.

**Petunjuk 2.** Ia mengambil senter dan mengatur orang lain dengan tertib.

**Simpulan:** *berkepala dingin* berarti **tenang**, bukan kepalanya terasa dingin.`],
      latihan: G('lat-kosa', 'Sejak pagi, warga berbondong-bondong datang ke balai desa. Mereka membawa beras, sayur, dan pakaian layak pakai. Bu Lurah memang dikenal ringan tangan. Beliau ikut mengangkat karung meskipun usianya sudah senja.', [T(P('Arti kata *berbondong-bondong* dalam teks tersebut adalah ....', ['datang beramai-ramai', 'berjalan pelan-pelan', 'membawa barang berat', 'berbaris dengan rapi'], TI, L1, 'Warga datang bersama dalam jumlah banyak.'), 'Kosakata'), T(P('Ungkapan *ringan tangan* berarti ....', ['suka menolong', 'mudah lelah', 'bertangan kecil', 'tidak mau berbagi'], TI, L2, 'Buktinya, Bu Lurah ikut mengangkat karung.'), 'Makna ungkapan'), T(K('Perhatikan pernyataan berikut.', [['*Usianya sudah senja* berarti sudah tua.', 0], ['*Pakaian layak pakai* berarti pakaian baru dari toko.', 1]], TI, L2, 'Pakaian layak pakai adalah pakaian bekas yang masih bagus.'), 'Makna ungkapan')]),
      kuis: G('kuis-kosa', 'Pasar Senin Legi selalu ramai. Pedagang menggelar dagangannya sejak subuh. Mbah Darmi menjual tenun lurik yang ditenunnya sendiri. Kain itu dikerjakan dengan telaten, helai demi helai, selama dua minggu.\n\nSeorang pembeli menawar terlalu murah. Mbah Darmi tidak naik darah. Ia tersenyum, lalu menjelaskan cara membuat kain itu. Pembeli itu tertegun. Akhirnya ia membeli tiga helai sebagai buah tangan untuk keluarganya di kota.', [T(P('Kata *telaten* dalam teks tersebut berarti ....', ['sabar dan teliti', 'cepat dan murah', 'terpaksa', 'bersama-sama'], TI, L1, 'Petunjuknya: dikerjakan helai demi helai selama dua minggu.'), 'Kosakata'), T(P('Ungkapan *naik darah* pada teks tersebut berarti ....', ['marah', 'sakit', 'bersemangat', 'malu'], TI, L2, 'Mbah Darmi tetap tersenyum. Artinya, ia tidak marah.'), 'Makna ungkapan'), T(M('Kata khusus yang termasuk jenis kain atau pakaian dalam teks tersebut adalah ....', ['tenun', 'lurik'], ['pasar', 'subuh'], TI, L1, 'Tenun dan lurik adalah jenis kain. Pasar adalah tempat dan subuh adalah waktu.'), 'Kosakata'), T(P('Mengapa pembeli itu *tertegun*?', ['Ia baru tahu bahwa membuat kain itu sulit.', 'Ia takut dimarahi Mbah Darmi.', 'Ia kehabisan uang.', 'Ia menemukan kain yang lebih murah.'], TI, L2, 'Ia terdiam kagum setelah mendengar penjelasan cara membuat kain.'), 'Menyimpulkan isi teks')]) },

    { sebelum: 'Menyimpulkan dan memahami tokoh', title: 'Meringkas dan menyajikan kembali', materi: ['Dari teks panjang menjadi bagan', `Orang yang paham teks bisa **menceritakannya kembali** dengan lebih singkat.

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

> Ringkasan tidak boleh menambah pendapatmu. Isinya harus tetap sama dengan teks asli.`], contoh: ['Contoh: teks menjadi tabel', `Bacalah teks berikut.

> Katak dan kodok sering dianggap sama. Kulit katak licin dan basah, sedangkan kulit kodok kasar dan kering. Kaki belakang katak panjang sehingga lompatannya jauh. Kaki kodok pendek, jadi ia lebih sering berjalan.

**Isi teks:** membandingkan dua hewan. Bentuk yang cocok adalah **tabel**.

| Ciri | Katak | Kodok |
| Kulit | licin, basah | kasar, kering |
| Kaki belakang | panjang | pendek |
| Gerakan | melompat jauh | lebih sering berjalan |

**Ringkasan:** Katak dan kodok berbeda pada kulit, kaki, dan cara bergeraknya.`],
      latihan: G('lat-ringkas', 'Garam dapur banyak dibuat dari air laut. Mula-mula, air laut dialirkan ke petak tambak yang dangkal. Kemudian, petani membiarkannya beberapa hari di bawah sinar matahari. Air menguap sedikit demi sedikit. Setelah itu, butiran garam muncul di dasar petak. Akhirnya, garam dikumpulkan dan disimpan di tempat kering.', [T(P('Bentuk penyajian yang paling cocok untuk isi teks tersebut adalah ....', ['bagan urutan langkah', 'tabel perbandingan', 'diagram batang', 'daftar harga'], TI, L1, 'Teks berisi langkah berurutan, ditandai kata mula-mula, kemudian, setelah itu, dan akhirnya.'), 'Menyajikan kembali informasi'), T(P('Hal yang terjadi tepat sebelum butiran garam muncul adalah ....', ['air laut menguap', 'garam disimpan', 'air dialirkan ke petak', 'garam dikumpulkan'], TI, L1, 'Air menguap sedikit demi sedikit, setelah itu butiran garam muncul.'), 'Urutan petunjuk'), T(K('Tentukan kesesuaian ringkasan berikut dengan isi teks.', [['Garam dibuat dengan menguapkan air laut di petak tambak.', 0], ['Garam dibuat dengan memasak air laut di atas kompor.', 1]], TI, L1, 'Air laut diuapkan dengan sinar matahari, bukan dimasak.', ['Sesuai', 'Tidak Sesuai']), 'Menyajikan kembali informasi')]),
      kuis: G('kuis-ringkas', 'Perpustakaan sekolah kini mempunyai dua ruang. Ruang Melati dipakai untuk membaca. Di sana ada karpet, bantal, dan rak buku cerita. Siswa harus tenang dan melepas sepatu.\n\nRuang Kenanga dipakai untuk berdiskusi. Ruang ini dilengkapi meja panjang dan papan tulis. Siswa boleh berbicara, tetapi tidak boleh berteriak.\n\nKedua ruang dibuka pukul 08.00. Ruang Melati tutup pukul 13.00, sedangkan Ruang Kenanga tutup pukul 14.00. Petugas piket membersihkannya setiap sore.', [T(P('Ringkasan yang paling tepat untuk teks tersebut adalah ....', ['Perpustakaan mempunyai ruang membaca dan ruang diskusi dengan aturan yang berbeda.', 'Ruang Melati mempunyai karpet dan bantal.', 'Siswa tidak boleh berteriak di sekolah.', 'Petugas piket bekerja setiap sore.'], TI, L1, 'Ringkasan memuat isi semua paragraf, bukan satu rincian saja.'), 'Menyajikan kembali informasi'), T(P('Isi yang tepat untuk bagian (?) pada tabel adalah ....', ['meja panjang dan papan tulis', 'karpet dan bantal', 'rak buku cerita', 'komputer'], TI, L1, 'Paragraf kedua menyebutkan meja panjang dan papan tulis.'), 'Membaca tabel dalam teks'), T(M('Persamaan kedua ruang menurut teks adalah ....', ['Dibuka pukul 08.00.', 'Dibersihkan setiap sore.'], ['Tutup pukul 13.00.', 'Siswa wajib melepas sepatu.'], TI, L1, 'Waktu buka dan pembersihannya sama. Waktu tutup dan aturan sepatu berbeda.'), 'Informasi tersurat'), T(P('Rafi dan teman-temannya ingin membahas tugas kelompok pukul 13.30. Tempat yang tepat adalah ....', ['Ruang Kenanga', 'Ruang Melati', 'kedua ruang', 'tidak ada ruang yang buka'], TI, L2, 'Ruang Kenanga dipakai berdiskusi dan masih buka sampai pukul 14.00.'), 'Menyimpulkan isi teks')]).map((q, i) => i === 1 ? { ...q, grp: undefined, stimulus: 'Bacalah teks dan tabel berikut.\n\nPerpustakaan sekolah mempunyai dua ruang. Ruang Melati dipakai untuk membaca. Di sana ada karpet, bantal, dan rak buku cerita. Ruang Kenanga dipakai untuk berdiskusi. Ruang ini dilengkapi meja panjang dan papan tulis.\n\n| Hal | Melati | Kenanga |\n| Kegunaan | membaca | berdiskusi |\n| Perlengkapan | karpet, bantal, rak buku | (?) |' } : q) },

    { sebelum: null, title: 'Alur, latar, dan amanat cerita', materi: ['Apa yang berubah dalam cerita?', `Cerita yang baik selalu punya **perubahan**. Tokohnya belajar sesuatu, atau keadaannya menjadi berbeda.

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

> Amanat berupa ajakan atau pelajaran umum, bukan kejadian di dalam cerita. "Tupai mengumpulkan biji" adalah kejadian, bukan amanat.`], contoh: ['Contoh: perubahan tokoh', `Bacalah cerita berikut.

> Tupai selalu menertawakan Semut yang sibuk mengumpulkan makanan. Ketika musim hujan tiba, Tupai kelaparan. Semut membagikan sebagian makanannya. Sejak hari itu, Tupai ikut bekerja setiap pagi.

**Awal:** Tupai malas dan suka mengejek.

**Penyebab berubah:** ia kelaparan dan ditolong Semut.

**Akhir:** Tupai rajin bekerja.

**Amanat:** bersiaplah sejak awal, dan jangan meremehkan kerja keras orang lain.`],
      latihan: G('lat-alur', 'Hari pertama di sekolah baru, Nisa duduk sendirian di bangku belakang. Ia menunduk setiap kali ada yang menoleh.\n\nSaat istirahat, seorang anak perempuan menghampirinya. "Aku Wulan. Mau main congklak?" tanyanya. Nisa mengangguk pelan.\n\nKeesokan harinya, Nisa datang lebih awal. Ia melambaikan tangan ketika melihat Wulan di gerbang.', [T(P('Latar tempat cerita tersebut adalah ....', ['sekolah', 'rumah Wulan', 'pasar', 'taman kota'], TS, L1, 'Cerita terjadi di kelas dan gerbang sekolah.'), 'Unsur cerita'), T(P('Perubahan yang dialami Nisa adalah ....', ['dari malu menjadi lebih berani', 'dari rajin menjadi malas', 'dari gembira menjadi sedih', 'dari ramah menjadi pemarah'], TS, L2, 'Awalnya Nisa menunduk. Akhirnya ia melambaikan tangan lebih dulu.'), 'Perubahan tokoh dan latar'), T(K('Perhatikan pernyataan berikut.', [['Ajakan Wulan membuat Nisa merasa diterima.', 0], ['Nisa pindah sekolah lagi keesokan harinya.', 1]], TS, L2, 'Keesokan harinya Nisa justru datang lebih awal dan menyapa Wulan.'), 'Menyimpulkan isi cerita')]),
      kuis: G('kuis-alur', 'Pohon mangga di halaman Pak Wiryo berbuah lebat. Setiap sore Galang memandanginya dari balik pagar.\n\nSuatu hari, Galang memanjat pagar dan memetik tiga buah mangga. Ketika turun, kakinya terkilir. Pak Wiryo keluar rumah. Galang memejamkan mata, menunggu dimarahi.\n\nTernyata Pak Wiryo memapahnya ke teras dan mengompres kakinya. "Lain kali ketuk saja pintunya," kata Pak Wiryo sambil mengupas mangga.\n\nMinggu berikutnya, Galang mengetuk pintu rumah itu. Ia tidak meminta mangga. Ia membawa sapu lidi dan mulai membersihkan daun kering di halaman.', [T(P('Masalah utama dalam cerita tersebut adalah ....', ['Galang mengambil mangga tanpa izin.', 'Pohon mangga tidak berbuah.', 'Halaman Pak Wiryo kotor.', 'Pak Wiryo kehilangan sapu.'], TS, L2, 'Galang memanjat pagar dan memetik mangga tanpa izin, lalu kakinya terkilir.'), 'Unsur cerita'), T(P('Mengapa Galang membersihkan halaman Pak Wiryo?', ['Ia menyesal dan ingin membalas kebaikan Pak Wiryo.', 'Ia disuruh ibunya mencari uang.', 'Ia ingin memetik mangga lagi diam-diam.', 'Ia sedang mengikuti lomba kebersihan.'], TS, L2, 'Pak Wiryo tidak marah dan malah menolongnya. Galang lalu datang tanpa meminta apa pun.'), 'Menyimpulkan isi cerita'), T(M('Bukti bahwa Galang berubah adalah ....', ['Ia mengetuk pintu, bukan memanjat pagar.', 'Ia datang untuk membantu, bukan meminta mangga.'], ['Ia memandangi pohon mangga setiap sore.', 'Ia memejamkan mata menunggu dimarahi.'], TS, L2, 'Dua tindakan itu terjadi di akhir cerita dan berbeda dari sikapnya di awal.'), 'Perubahan tokoh dan latar'), T(P('Amanat cerita tersebut adalah ....', ['Mintalah izin dan balaslah kebaikan orang lain.', 'Jangan menanam pohon di halaman.', 'Berhati-hatilah memilih mangga.', 'Pagar rumah harus dibuat tinggi.'], TS, L3, 'Galang belajar dari kesalahannya dan membalas kebaikan Pak Wiryo.'), 'Amanat')]) },

    { sebelum: null, title: 'Membaca puisi', materi: ['Merasakan kata-kata', `Puisi memakai kata yang sedikit untuk menyampaikan perasaan yang besar.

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

> Suasana puisi harus didukung kata-katanya. Kata *sunyi*, *sendiri*, dan *menunggu* menunjukkan rasa rindu atau sedih, bukan gembira.`], contoh: ['Contoh: suasana puisi', `Bacalah puisi berikut.

> **Kursi Kakek**
>
> Kursi rotan itu masih di sana
> menghadap jendela yang sama
> hanya tak ada lagi suara
> yang memanggil namaku manja

**Bayangkan.** Sebuah kursi kosong di dekat jendela.

**Rasakan.** *Tak ada lagi suara* menunjukkan kehilangan.

**Simpulkan.** Penyair **rindu** kepada kakeknya yang sudah tiada. Suasananya haru.`],
      latihan: G('lat-puisi', '**Hujan Pertama**\n\nTanah kering membuka tangan\nmenyambut tamu yang lama dirindukan\nkatak bernyanyi di tepi selokan\naku berlari, basah, dan tertawa pelan', [T(P('*Tamu yang lama dirindukan* dalam puisi tersebut adalah ....', ['hujan', 'katak', 'teman lama', 'kakek'], TS, L2, 'Judulnya Hujan Pertama, dan yang disambut adalah tanah kering.'), 'Makna dan suasana puisi'), T(P('Suasana puisi tersebut adalah ....', ['gembira', 'menakutkan', 'sedih', 'marah'], TS, L2, 'Kata bernyanyi, berlari, dan tertawa menunjukkan kegembiraan.'), 'Makna dan suasana puisi'), T(K('Perhatikan pernyataan berikut.', [['*Tanah kering membuka tangan* berarti tanah siap menerima air.', 0], ['Puisi tersebut terdiri atas dua bait.', 1]], TS, L2, 'Puisi itu hanya satu bait yang berisi empat larik.'), 'Makna dan suasana puisi')]),
      kuis: G('kuis-puisi', '**Tangan Ibu**\n\nSebelum matahari membuka mata\ntangan Ibu sudah bercerita\ntentang nasi, tentang sayur\ntentang doa yang tak pernah tidur\n\nTangan itu kasar seperti kulit kayu\ntetapi paling lembut di keningku\n\nKelak jika aku sudah besar\nakan kugenggam tangan yang tak pernah gentar', [T(P('Larik *sebelum matahari membuka mata* berarti ....', ['sebelum pagi tiba', 'saat siang yang panas', 'ketika matahari terbenam', 'pada malam bulan purnama'], TS, L2, 'Matahari digambarkan seperti manusia yang bangun. Artinya hari belum terang.'), 'Makna dan suasana puisi'), T(P('Mengapa tangan Ibu digambarkan *kasar seperti kulit kayu*?', ['Ibu bekerja keras setiap hari.', 'Ibu suka memanjat pohon.', 'Ibu tidak menyayangi anaknya.', 'Ibu sedang sakit kulit.'], TS, L2, 'Bait pertama menggambarkan Ibu yang bekerja sejak sebelum pagi.'), 'Makna dan suasana puisi'), T(M('Perasaan tokoh *aku* kepada Ibu yang tergambar dalam puisi adalah ....', ['sayang', 'bangga'], ['kecewa', 'takut'], TS, L3, 'Ia merasakan kelembutan Ibu, memuji Ibu tak pernah gentar, dan ingin menggenggam tangannya kelak.'), 'Makna dan suasana puisi'), T(P('Pesan puisi tersebut adalah ....', ['Hargai dan balaslah kasih sayang ibu.', 'Bangunlah sebelum matahari terbit.', 'Rawatlah tangan agar tidak kasar.', 'Belajarlah memasak sejak kecil.'], TS, L3, 'Puisi menceritakan pengorbanan Ibu dan tekad anaknya untuk membalas.'), 'Amanat')]) },

    { sebelum: null, title: 'Menilai isi teks', materi: ['Fakta, pendapat, dan alasannya', `Pembaca yang hebat tidak langsung percaya. Ia **memeriksa** dulu.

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

> Informasi pendukung harus **berhubungan langsung** dengan gagasannya. Kalimat yang benar belum tentu mendukung.`], contoh: ['Contoh: informasi pendukung', `Bacalah teks berikut.

> Membawa bekal dari rumah lebih hemat daripada jajan di sekolah.

Manakah yang mendukung gagasan itu?

| Pernyataan | Mendukung? |
| Bekal Rara menghabiskan Rp4.000, sedangkan jajan Rp10.000. | Ya, membandingkan biaya. |
| Kotak bekal Rara berwarna hijau. | Tidak, warna tidak berhubungan dengan hemat. |
| Bekal lebih sehat. | Benar, tetapi mendukung **kesehatan**, bukan hemat. |

Jadi, periksa selalu **gagasan apa** yang sedang didukung.`],
      latihan: G('lat-nilai', 'Kelas VI mulai memilah sampah sejak bulan lalu. Dalam sebulan, terkumpul 24 kg botol plastik. Botol itu dijual dan uangnya dipakai membeli dua pot tanaman. Menurut Rio, kelas mereka sekarang menjadi kelas paling nyaman di sekolah.', [T(P('Kalimat yang berisi **pendapat** adalah ....', ['Kelas mereka menjadi kelas paling nyaman di sekolah.', 'Terkumpul 24 kg botol plastik.', 'Botol itu dijual.', 'Uangnya dipakai membeli dua pot tanaman.'], TI, L3, 'Paling nyaman adalah penilaian Rio dan sulit dibuktikan.'), 'Fakta dan pendapat'), T(P('Judul yang paling sesuai dengan teks tersebut adalah ....', ['Memilah Sampah Membawa Manfaat', 'Cara Menanam Bunga di Pot', 'Harga Botol Plastik', 'Rio, Siswa Kelas VI'], TI, L3, 'Seluruh teks menceritakan kegiatan memilah sampah dan hasilnya.'), 'Menilai isi teks'), T(K('Tentukan apakah pernyataan berikut mendukung gagasan bahwa memilah sampah bermanfaat.', [['Uang penjualan botol dipakai membeli tanaman.', 0], ['Kelas VI berada di lantai dua.', 1]], TI, L3, 'Letak kelas tidak berhubungan dengan manfaat memilah sampah.', ['Mendukung', 'Tidak Mendukung']), 'Menilai isi teks')]),
      kuis: G('kuis-nilai', '**Kurangi Waktu Menatap Layar**\n\nBanyak anak menatap layar gawai lebih dari tiga jam sehari. Mata yang terlalu lama menatap layar menjadi kering dan lelah. Tidur juga terganggu jika gawai dipakai menjelang malam.\n\nKeluarga Pak Anwar mencoba aturan baru. Semua gawai disimpan di laci setelah pukul 19.00. Pada minggu pertama, anak-anaknya bosan. Pada minggu ketiga, mereka mulai bermain ular tangga dan membaca bersama. Dina, anak bungsunya, kini tidur pukul 20.30, padahal dulu sering lewat pukul 22.00.\n\nAturan itu adalah aturan terbaik yang pernah dibuat keluarga Pak Anwar.', [T(P('Kalimat yang berisi **pendapat** adalah ....', ['Aturan itu adalah aturan terbaik yang pernah dibuat keluarga Pak Anwar.', 'Semua gawai disimpan di laci setelah pukul 19.00.', 'Dina kini tidur pukul 20.30.', 'Mereka bermain ular tangga.'], TI, L3, 'Kata terbaik menunjukkan penilaian.'), 'Fakta dan pendapat'), T(M('Informasi yang mendukung bahwa aturan baru itu berhasil adalah ....', ['Dina tidur lebih awal daripada dulu.', 'Anak-anak bermain dan membaca bersama.'], ['Anak-anak bosan pada minggu pertama.', 'Gawai disimpan di dalam laci.'], TI, L3, 'Dua hal itu adalah perubahan baik setelah aturan berjalan. Laci hanya tempat menyimpan.'), 'Menilai isi teks'), T(P('Kejadian sehari-hari yang paling mirip dengan isi teks tersebut adalah ....', ['Bimo berhenti bermain gim malam hari dan tidak lagi mengantuk di kelas.', 'Sari membeli gawai baru untuk adiknya.', 'Tono menonton televisi sampai larut malam.', 'Lina menyimpan mainannya di laci.'], TI, L3, 'Sama seperti Dina, Bimo mengurangi layar pada malam hari sehingga tidurnya cukup.'), 'Menghubungkan dengan pengalaman'), T(K('Tentukan kesesuaian pernyataan berikut dengan isi teks.', [['Judul sesuai dengan isi teks.', 0], ['Perubahan baik langsung terjadi pada hari pertama.', 1]], TI, L3, 'Pada minggu pertama anak-anak masih bosan. Perubahan terlihat pada minggu ketiga.', ['Sesuai', 'Tidak Sesuai']), 'Menilai isi teks')]) },
  ];
  return [mat, bin];
};
