// Menu halaman siswa, dikelompokkan per bab. Tiap menu: [rute, ikon, nama]. "n" = keterangan singkat di bawah nama bab.
'use strict';
const courseNav = () => (S.courses || []).map((c) => ['kursus-' + c.id, c.icon || 'book-open', c.title]);
const exCount = (events) => { S.ready = events.flatMap((e) => e.sessions).filter((s) => ['run', 'open'].includes(s.state)).length; }; // jumlah tes yang siap dikerjakan
// Menu Ujian bisa ditutup admin (Jadwal, token, dan nilai) supaya siswa fokus belajar di LMS.
const ujianTutup = () => S.info?.ujian_siswa === '0';
const hasilTutup = () => S.info?.hasil_siswa === '0';
const hasilTutupPage = (key) => shell(key, `${head('Hasil sedang ditutup', 'Guru sedang menutup menu Hasil.')}<section class="cd ujtt">${empty('book-open', 'Ayo lanjut belajar', 'Nilai dan kemajuan akan bisa dilihat lagi saat guru membuka menu Hasil.', `<a class="btn" href="${U('belajar')}">${ic('book-open', 18)}Buka menu Belajar</a>`)}</section>`);
const ujianTutupPage = (key) => shell(key, `${head('Ujian sedang ditutup', 'Guru sedang menutup menu Ujian. Saatnya fokus belajar dulu.')}<section class="cd ujtt">${empty('book-open', 'Ayo belajar di menu Belajar', `Menu Ujian akan muncul lagi saat guru membukanya.${hasilTutup() ? '' : ' Nilai ujian yang sudah selesai tetap bisa dilihat di menu Hasil.'}`, `<a class="btn" href="${U('belajar')}">${ic('book-open', 18)}Buka menu Belajar</a>`)}</section>`);
NAV.siswa = () => {
  const c = S.courses || [], dn = c.reduce((t, x) => t + (x.done || 0), 0), tt = c.reduce((t, x) => t + (x.total || 0), 0);
  return [{ items: [['beranda', 'layout-dashboard', 'Beranda']] },
    { t: 'Belajar', i: 'book-open', to: 'belajar', n: tt ? `${dn} dari ${tt} langkah` : 'Materi dan latihan', items: [['belajar', 'route', 'Semua materi'], ...courseNav()] },
    ...(ujianTutup() ? [] : [{ t: 'Ujian', i: 'monitor-play', to: 'ujian', n: S.ready ? `${S.ready} tes siap dikerjakan` : 'Simulasi dan ulangan', dot: S.ready, items: [['ujian', 'square-pen', 'Kerjakan ujian'], ['simulasi', 'clipboard-check', 'TKA dan AN'], ['ujianlain', 'clipboard-list', 'Ujian lainnya']] }]),
    ...(hasilTutup() ? [] : [{ t: 'Hasil', i: 'trophy', to: 'nilai', n: 'Nilai dan kemajuan', items: [['nilai', 'trophy', 'Nilai ujian'], ['capaian', 'trending-up', 'Kemajuan belajar']] }]),
    { t: 'Akun', i: 'user', to: 'profil', foot: true, items: [['profil', 'user', 'Profil']] }];
};

// Tanda hadir untuk Sekolah 3D di halaman admin: dikirim tiap 30 detik selama halaman siswa terbuka dan terlihat.
// Beranda dan halaman lain = ruang tunggu, Belajar = lab, ujian yang sedang dikerjakan = lab (dibaca dari data ujian).
const HERE = { t: 0, r: '' };
function hereTick(force) {
  if (!S.token || S.me?.role !== 'siswa' || document.hidden) return; const r = cur(), m = /^(beranda|belajar|kursus|langkah|ujian|simulasi|ujianlain|nilai|hasil|capaian|profil)(?:-(\d+))?$/.exec(r); if (!m) return;
  if (!force && r === HERE.r && Date.now() - HERE.t < 30000) return; HERE.t = Date.now(); HERE.r = r; api('stu.here', { page: m[1], id: m[2] ? +m[2] : null }).catch(() => {});
}
setInterval(hereTick, 5000); addEventListener('hashchange', () => setTimeout(() => hereTick(true), 600)); document.addEventListener('visibilitychange', () => { if (!document.hidden) hereTick(true); });

// Panduan singkat saat siswa pertama kali masuk. Bisa diulang dari halaman Profil.
const TUR = { i: 0 };
const turLangkah = () => [
  ['hand', `Halo, ${S.me.name.split(' ')[0]}!`, `Selamat datang di ${S.info.app}. Di sini kamu belajar materi TKA dan berlatih ujian seperti aslinya. Panduan ini hanya empat langkah.`],
  ['book-open', 'Menu Belajar', 'Pilih kursus, lalu kerjakan langkahnya berurutan: baca materi, lihat contoh, latihan, lalu kuis. Langkah berikutnya terbuka setelah langkah sebelumnya selesai. Baca sampai bawah dulu, baru tombol <b>Saya sudah paham</b> bisa ditekan.'],
  ...(ujianTutup() ? [] : [['monitor-play', 'Menu Ujian', 'Saat guru membuka ujian, tekan <b>Kerjakan</b>. Isi nama, tanggal lahir, dan <b>token</b> dari pengawas. Layar menjadi penuh: jangan pindah aplikasi atau keluar, karena tercatat. Tandai <b>Ragu-ragu</b> pada soal yang ingin kamu periksa lagi. Jawabanmu tersimpan otomatis, walau internet putus.']]),
  ...(hasilTutup() ? [] : [['trophy', 'Menu Hasil', 'Lihat nilai ujian, pembahasan soal, dan kemajuan belajarmu. Materi yang masih lemah bisa dipelajari lagi di menu Belajar.']]),
  ['life-buoy', 'Kalau ada masalah', 'Lupa password atau ada soal yang tidak tampil? Beri tahu guru atau pengawas. Jangan berikan password-mu kepada teman.'],
];
function turBuka(i = 0) {
  const L = turLangkah(); TUR.i = Math.max(0, Math.min(i, L.length - 1)); const [ik, t, b] = L[TUR.i], akhir = TUR.i === L.length - 1;
  modal('Panduan singkat', `<div class="tur"><i>${ic(ik, 34)}</i><h3>${h(t)}</h3><p>${b}</p><div class="turd" aria-label="Langkah ${TUR.i + 1} dari ${L.length}">${L.map((_, k) => `<span class="${k === TUR.i ? 'on' : ''}"></span>`).join('')}</div></div>`, { foot: `${TUR.i ? '<button class="btn ghost" data-a="turPrev">Kembali</button>' : '<button class="btn ghost" data-a="turTutup">Lewati</button>'}<button class="btn" data-a="${akhir ? 'turTutup' : 'turNext'}">${akhir ? 'Mulai belajar' : 'Lanjut'}</button>` });
}
const turKunci = () => 'tur_siswa_' + (S.me?.username || '');
A.turNext = () => turBuka(TUR.i + 1); A.turPrev = () => turBuka(TUR.i - 1);
A.turTutup = () => { store.set(turKunci(), '1', true); closeModal(); };
A.turUlang = () => turBuka(0);
const turCek = () => { if (S.me?.role === 'siswa' && !store.get(turKunci()) && !document.querySelector('#layer .dlg')) setTimeout(() => turBuka(0), 400); };
