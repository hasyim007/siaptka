// Membuat file HTML setiap halaman. Tambah halaman: isi satu baris di bawah, lalu jalankan: node tools/halaman.mjs
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
const V = '116'; // naikkan angka ini setiap kali file js/css berubah, supaya browser memuat versi baru
const U0 = ['umum/ikon', 'umum/alamat', 'umum/inti', 'umum/bersama'], SW = [...U0, 'siswa/menu'], AD = [...U0, 'admin/umum'];
export const PAGES = { // file: [rute, judul, skrip]
  'index': ['masuk', 'Masuk siswa', [...U0, 'umum/login', 'siswa/masuk']],
  'siswa/beranda': ['beranda', 'Beranda', [...SW, 'siswa/sesi', 'siswa/semangat', 'siswa/beranda']],
  'siswa/belajar': ['belajar', 'Semua materi', [...SW, 'siswa/semangat', 'siswa/belajar']],
  'siswa/kursus': ['kursus', 'Kursus', [...SW, 'siswa/semangat', 'siswa/kursus']],
  'siswa/langkah': ['langkah', 'Belajar', [...SW, 'umum/soal', 'siswa/semangat', 'siswa/langkah']],
  'siswa/ujian': ['ujian', 'Kerjakan ujian', [...SW, 'umum/soal', 'siswa/sesi', 'siswa/ujian']],
  'siswa/simulasi': ['simulasi', 'TKA dan AN', [...SW, 'siswa/sesi', 'siswa/simulasi']],
  'siswa/ujian-lain': ['ujianlain', 'Ujian lainnya', [...SW, 'siswa/sesi', 'siswa/simulasi']],
  'siswa/nilai': ['nilai', 'Nilai ujian', [...SW, 'siswa/nilai']],
  'siswa/hasil': ['hasil', 'Hasil ujian', [...SW, 'umum/soal', 'siswa/hasil']],
  'siswa/kemajuan': ['capaian', 'Kemajuan belajar', [...SW, 'siswa/capaian']],
  'siswa/profil': ['profil', 'Profil', [...SW, 'siswa/profil']],
  'skor': ['skor', 'Skor live', [...U0, 'umum/skor']],
  'admin/index': ['masukadmin', 'Masuk admin', [...U0, 'umum/login', 'admin/masuk']],
  'admin/pasang': ['pasang', 'Buat super admin', [...U0, 'umum/login', 'admin/masuk']],
  'admin/dasbor': ['dasbor', 'Dasbor', [...AD, 'admin/dasbor']],
  'admin/materi': ['materi', 'Kursus dan materi', [...AD, 'admin/editor', 'admin/soal-word', 'admin/materi', 'admin/materi-impor']],
  'admin/latihan-kuis': ['soallms', 'Latihan dan kuis', [...AD, 'umum/soal', 'admin/paket']],
  'admin/kemajuan': ['kemajuan', 'Kemajuan belajar', [...AD, 'admin/kemajuan']],
  'admin/sekolah-3d': ['sekolah3d', 'Sekolah 3D', [...AD, 'admin/sekolah3d']],
  'admin/kerangka-matematika': ['kerangkamtk', 'Kerangka TKA Matematika', [...AD, 'umum/soal', 'admin/kisi', 'admin/kerangka']],
  'admin/kerangka-bahasa-indonesia': ['kerangkabin', 'Kerangka TKA Bahasa Indonesia', [...AD, 'umum/soal', 'admin/kisi', 'admin/kerangka']],
  'admin/peta-bank-soal': ['petasoal', 'Peta bank soal', [...AD, 'umum/soal', 'admin/kisi', 'admin/peta-soal']],
  'admin/jadwal': ['ujian', 'Jadwal, token, dan nilai', [...AD, 'umum/soal', 'umum/qr', 'admin/skor-atur', 'admin/jadwal', 'admin/berita-acara']],
  'admin/analisis-soal': ['analisis', 'Analisis soal', [...AD, 'umum/soal', 'admin/analisis']],
  'admin/pantau-ujian': ['pantau', 'Pantau ujian', [...AD, 'admin/pantau']],
  'admin/skor-live': ['skorlive', 'Skor live', [...AD, 'umum/qr', 'admin/skor-atur', 'admin/skor-live']],
  'admin/kartu-peserta': ['kartuujian', 'Kartu peserta', [...AD, 'umum/qr', 'admin/foto-resmi', 'admin/kartu-peserta']],
  'admin/evaluasi': ['evaluasi', 'Evaluasi siswa', [...AD, 'umum/soal', 'admin/evaluasi', 'admin/rapor']],
  'admin/soal-tka': ['soaltka', 'Soal TKA', [...AD, 'umum/soal', 'admin/paket']],
  'admin/soal-anbk': ['soalakm', 'Soal ANBK', [...AD, 'umum/soal', 'admin/paket']],
  'admin/survei-an': ['soalsurvei', 'Survei AN', [...AD, 'umum/soal', 'admin/paket']],
  'admin/ujian-lain': ['soallain', 'Ujian lainnya', [...AD, 'umum/soal', 'admin/paket']],
  'admin/paket': ['soal', 'Isi paket soal', [...AD, 'umum/soal', 'admin/editor', 'admin/paket', 'admin/kisi', 'admin/soal', 'admin/soal-gemini', 'admin/soal-word', 'admin/soal-impor']],
  'admin/akun-siswa': ['siswa', 'Manajemen siswa', [...AD, 'admin/akun', 'admin/akun-siswa']],
  'admin/pesan-semangat': ['pesan', 'Pesan semangat', [...AD, 'admin/pesan']],
  'admin/kartu-login': ['kartu', 'Kartu login', [...AD, 'admin/kartu-login']],
  'admin/akun-admin': ['guru', 'Akun admin', [...AD, 'admin/akun-admin']],
  'admin/pengaturan': ['pengaturan', 'Pengaturan', [...AD, 'umum/soal', 'admin/gemini', 'admin/drive', 'admin/cadangan', 'admin/reset', 'admin/pengaturan']],
  'admin/pemakaian-cloudflare': ['kuota', 'Pemakaian Cloudflare', [...AD, 'admin/kuota']],
  'admin/catatan-aktivitas': ['aktivitas', 'Catatan aktivitas', [...AD, 'admin/aktivitas']],
  'admin/daftar-tautan': ['tautan', 'Daftar tautan', [...AD, 'umum/qr', 'admin/tautan']],
};
export const page = (rute, judul, js, css, area) => `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0a6cff">
<title>${judul}</title>
<link rel="icon" href="/img/ikon-192.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/img/ikon-apple-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="SIAP TKA">
${css.map((c) => `<link rel="stylesheet" href="/css/${c}.css?v=${V}">`).join('\n')}
</head>
<body data-rute="${rute}" data-area="${area}">
<div id="app"></div>
<div id="layer"></div>
<div id="toast" role="status" aria-live="polite"></div>
${js.map((s) => `<script src="/js/${s}.js?v=${V}"></script>`).join('\n')}
</body>
</html>
`;
if (import.meta.url === `file://${process.argv[1]}`) {
  const P = new URL('../public/', import.meta.url); mkdirSync(new URL('admin', P), { recursive: true }); mkdirSync(new URL('siswa', P), { recursive: true });
  for (const [f, [r, t, js]] of Object.entries(PAGES)) { for (const s of js) if (!existsSync(new URL(`js/${s}.js`, P))) throw new Error('tidak ada: ' + s); writeFileSync(new URL(f + '.html', P), page(r, t, [...js, 'umum/mulai'], f === 'siswa/ujian' ? ['app', 'exam'] : ['app'], f.startsWith('admin/') ? 'admin' : 'siswa')); }
  writeFileSync(new URL('404.html', P), `<!DOCTYPE html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Halaman tidak ditemukan</title><link rel="stylesheet" href="/css/app.css?v=${V}"></head><body><div class="em" style="padding-top:22vh"><h1>Halaman tidak ditemukan</h1><p>Periksa kembali alamatnya.</p><a class="btn" href="/">Ke halaman siswa</a><p><a href="/admin/">Masuk admin</a></p></div></body></html>\n`);
  // service worker: halaman dibuka dari internet dulu (cadangan offline bila putus), file JS/CSS/gambar disimpan per versi
  writeFileSync(new URL('sw.js', P), `// Dibuat otomatis oleh tools/halaman.mjs. Jangan diubah langsung.
const V = '${V}', C = 'siap-tka-' + V, AWAL = ['/offline', '/img/ikon-pasang-192.png', '/css/app.css?v=' + V];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(AWAL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((K) => Promise.all(K.filter((k) => k.startsWith('siap-tka-') && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
const simpan = (u) => /^\\/(js|css|fonts|img|vendor)\\//.test(u.pathname) && !/\\.(mp4|webm|glb|gltf|bin|hdr)$/i.test(u.pathname);
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/^\\/(api|f|cdn-cgi)\\//.test(u.pathname) || u.pathname === '/sw.js') return; // data dan file pribadi selalu dari server
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then((res) => { if (res.ok && res.type === 'basic') { const k = res.clone(); caches.open(C).then((c) => c.put(r, k)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('/offline')))); return; }
  if (simpan(u)) e.respondWith(caches.open(C).then((c) => c.match(r).then((m) => { const baru = fetch(r).then((res) => { if (res.ok && res.type === 'basic') c.put(r, res.clone()); return res; }).catch(() => m); return m || baru; })));
});
`);
  console.log(Object.keys(PAGES).length, 'halaman');
}
