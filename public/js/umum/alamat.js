// Alamat setiap halaman. Kiri: nama rute di dalam kode. Kanan: file HTML di folder public.
'use strict';
const PATH = {
  masuk: '', beranda: 'siswa/beranda', belajar: 'siswa/belajar', kursus: 'siswa/kursus', langkah: 'siswa/langkah', simulasi: 'siswa/simulasi', ujianlain: 'siswa/ujian-lain', nilai: 'siswa/nilai', hasil: 'siswa/hasil', profil: 'siswa/profil',
  ujian: 'siswa/ujian', capaian: 'siswa/kemajuan', skor: 'skor',
  masukadmin: 'admin/', pasang: 'admin/pasang', dasbor: 'admin/dasbor', aktivitas: 'admin/catatan-aktivitas', tautan: 'admin/daftar-tautan', kuota: 'admin/pemakaian-cloudflare', materi: 'admin/materi', soallms: 'admin/latihan-kuis', kemajuan: 'admin/kemajuan', sekolah3d: 'admin/sekolah-3d', kerangkamtk: 'admin/kerangka-matematika', petasoal: 'admin/peta-bank-soal', kerangkabin: 'admin/kerangka-bahasa-indonesia', jadwal: 'admin/jadwal', analisis: 'admin/analisis-soal', skorlive: 'admin/skor-live', pantau: 'admin/pantau-ujian', kartuujian: 'admin/kartu-peserta', evaluasi: 'admin/evaluasi', soaltka: 'admin/soal-tka', soalakm: 'admin/soal-anbk', soalsurvei: 'admin/survei-an', soallain: 'admin/ujian-lain', soal: 'admin/paket', siswa: 'admin/akun-siswa', kartu: 'admin/kartu-login', guru: 'admin/akun-admin', pesan: 'admin/pesan-semangat', pengaturan: 'admin/pengaturan',
};
const RUTE = document.body.dataset.rute || 'masuk', AREA = PATH[RUTE]?.startsWith('admin/') || document.body.dataset.area === 'admin' ? 'admin' : 'siswa';
const TOKEN = AREA === 'admin' ? 'tka_token_admin' : 'tka_token'; // login admin dan siswa terpisah
const pecah = (r) => { const i = r.indexOf('-'); return i < 0 ? [r] : [r.slice(0, i), r.slice(i + 1)]; };
function U(r, area = AREA) { // rute menjadi alamat, contoh: U('soal-5') -> /admin/paket?id=5
  if (window.DEMO) return '#' + r; const [n, id] = pecah(r), p = n === 'ujian' && area === 'admin' ? PATH.jadwal : PATH[n]; return '/' + p + (id != null ? '?id=' + encodeURIComponent(id) : '');
}
const pubUrl = (r) => (location.protocol === 'file:' ? 'https://alamat-aplikasi-sekolah' : location.origin) + (window.DEMO ? '/' : '') + U(r, 'siswa'); // alamat lengkap untuk dibagikan
const cur = () => { if (window.DEMO) return decodeURIComponent(location.hash.slice(1)); const id = new URLSearchParams(location.search).get('id'); return RUTE + (id != null ? '-' + id : ''); };
