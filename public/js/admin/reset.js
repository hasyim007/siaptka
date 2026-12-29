// Reset aplikasi: kosongkan data pilihan, misalnya untuk tahun ajaran baru. Khusus super admin.
'use strict';
const RST = [
  ['nilai', 'Jadwal dan nilai ujian', 'Semua jadwal ujian, token, jawaban, dan nilai siswa.', 'calendar-days'],
  ['belajar', 'Kemajuan belajar LMS', 'Langkah yang sudah diselesaikan siswa, buah, bintang, dan target belajar. Materinya tetap ada.', 'trending-up'],
  ['siswa', 'Siswa dan kelas', 'Semua akun siswa dan daftar kelas, beserta nilai dan kemajuan belajar mereka.', 'users'],
  ['guru', 'Akun guru dan admin lain', 'Semua akun admin dan guru kecuali akun Anda sendiri.', 'user-cog'],
  ['catatan', 'Pengumuman dan catatan aktivitas', 'Pengumuman untuk siswa dan riwayat Catatan aktivitas.', 'history'],
  ['konten', 'Materi LMS dan paket soal', 'Semua kursus, bab, langkah, dan paket soal beserta isinya. Pilih ini hanya jika ingin mulai dari nol.', 'library'],
];
const RST_PAKET = { tahun: ['nilai', 'belajar', 'siswa'], semua: ['nilai', 'belajar', 'siswa', 'guru', 'catatan', 'konten'] };
async function resetPage() {
  aturPage('reset', `<section class="cd rsw">${ic('triangle-alert', 22)}<div><b>Data yang dihapus tidak bisa dikembalikan.</b> Unduh cadangan dulu agar bisa dipulihkan jika salah pilih. Pengaturan sekolah, logo, sambungan Google Drive, kunci Gemini, dan akun Anda sendiri tidak ikut terhapus.<p>${btn('cadUnduh', 'Unduh cadangan dulu', 'download')}</p></div></section>
  <form class="cd fm" id="frs" data-f="rsGo"><h2>Pilih data yang dikosongkan</h2><div class="rsp"><button type="button" class="btn ghost sm" data-a="rsPilih" data-k="tahun">${ic('graduation-cap', 16)}Tahun ajaran baru</button><button type="button" class="btn ghost sm" data-a="rsPilih" data-k="semua">${ic('rotate-ccw', 16)}Kosongkan semuanya</button><button type="button" class="btn ghost sm" data-a="rsPilih" data-k="">Hapus pilihan</button></div>
  <div class="rsl">${RST.map(([k, t, s, i]) => `<label class="rsi${k === 'konten' ? ' bahaya' : ''}"><input type="checkbox" name="p_${k}" data-c="rsCek"><i>${ic(i, 20)}</i><span><b>${t}</b><small>${s}</small></span></label>`).join('')}</div>
  <p class="mu" id="rsket">Belum ada yang dipilih.</p>
  <div class="fm two">${fld('Kata sandi Anda', pwBox('password', 'required autocomplete="current-password"'))}${S.me.dua ? fld('Kode verifikasi dua langkah', '<input name="code" required inputmode="numeric" autocomplete="one-time-code" maxlength="12">') : ''}${fld('Ketik RESET untuk mengonfirmasi', '<input name="kata" required autocomplete="off" placeholder="RESET">')}</div>
  <div class="rsb"><button class="btn red" type="submit" id="rsbtn" disabled>${ic('trash-2', 18)}Kosongkan data terpilih</button></div></form>`);
}
const rsDipilih = () => RST.filter(([k]) => $(`#frs [name=p_${k}]`)?.checked).map(([k]) => k);
C.rsCek = () => { const L = rsDipilih(); $('#rsket').textContent = L.length ? 'Akan dikosongkan: ' + L.map((k) => (([t]) => t[0].toLowerCase() + t.slice(1))([RST.find((x) => x[0] === k)[1]])).join(', ') + '.' : 'Belum ada yang dipilih.'; $('#rsbtn').disabled = !L.length; };
A.rsPilih = (el) => { const L = RST_PAKET[el.dataset.k] || []; RST.forEach(([k]) => { $(`#frs [name=p_${k}]`).checked = L.includes(k); }); C.rsCek(); };
F.rsGo = async (o) => {
  const parts = rsDipilih(); if (!parts.length) throw new Error('Pilih data yang ingin dikosongkan.'); if (String(o.kata).trim().toUpperCase() !== 'RESET') throw new Error('Ketik RESET untuk mengonfirmasi.');
  if (!(await ask('Kosongkan data sekarang?', 'Data terpilih langsung dihapus dan tidak bisa dibatalkan. Semua orang lain yang sedang masuk akan dikeluarkan.', 'Kosongkan', true))) return;
  const r = await api('adm.reset', { parts, password: o.password, code: o.code, kata: o.kata });
  const T = { nilai: 'nilai ujian', belajar: 'catatan kemajuan', siswa: 'siswa', guru: 'akun guru dan admin', catatan: 'catatan aktivitas', konten: 'kursus dan paket soal' };
  toast('Selesai. Dihapus: ' + Object.entries(r.n).map(([k, n]) => `${fNum(n)} ${T[k]}`).join(', ') + '.'); resetPage();
};
