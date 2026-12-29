// Cadangan data: unduh seluruh isi database ke satu file, dan pulihkan dari file itu. Khusus super admin.
'use strict';
const CAD = { jalan: false };
const cadTgl = () => { const d = new Date(); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}`; };
const cadBar = (t, p) => { const el = $('#cadp'); if (el) el.innerHTML = `<p>${h(t)}</p><div class="cadb"><i style="width:${Math.round(p * 100)}%"></i></div>`; };
// ambil semua tabel sepotong-sepotong, lalu susun jadi satu objek
async function cadAmbil(alasan) {
  const L = await api('adm.backup', { list: 1, alasan }), total = L.tables.reduce((t, x) => t + x.n, 0) || 1, out = { format: 'siap-tka-cadangan', version: 1, created: new Date().toISOString(), school: L.school, app: L.app, tables: {} }; let n = 0;
  for (const t of L.tables) {
    const rows = []; let after = 0;
    for (let k = 0; k < 5000; k++) { const r = await api('adm.backup', { table: t.name, after }); rows.push(...r.rows); n += r.rows.length; after = r.last; cadBar(`Mengambil ${t.name} (${fNum(n)} dari ${fNum(total)} baris)`, Math.min(1, n / total)); if (r.done) break; }
    out.tables[t.name] = { columns: t.cols, rows };
  }
  return out;
}
function cadSimpan(o, nama) { const a = document.createElement('a'), url = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' })); a.href = url; a.download = nama; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); }
async function cadanganPage() {
  aturPage('cadangan', `<div class="g2 cadg"><section class="cd"><h2>${ic('database-backup', 20)} Unduh cadangan</h2><p>Semua data sekolah tersimpan dalam satu file: siswa, kelas, akun admin, materi, soal, jadwal ujian, nilai, kemajuan belajar, dan pengaturan.</p><p class="mu">Simpan file di tempat aman, misalnya Google Drive sekolah. Isinya data pribadi siswa, jadi jangan dibagikan. Sebaiknya unduh seminggu sekali dan sebelum ujian besar.</p><button class="btn" data-a="cadUnduh">${ic('download', 18)}Unduh cadangan sekarang</button></section>
  <section class="cd"><h2>${ic('archive-restore', 20)} Pulihkan dari cadangan</h2><p>Mengganti semua data aplikasi dengan isi file cadangan. Dipakai jika data terhapus tidak sengaja atau pindah ke database baru.</p><p class="mu">Sebelum memulihkan, aplikasi mengunduh cadangan data saat ini lebih dulu. Kunci rahasia (Gemini, Google Drive) hanya terbaca jika APP_SECRET di Cloudflare masih sama.</p><label class="btn ghost">${ic('upload', 18)}Pilih file cadangan<input type="file" accept=".json,application/json" hidden data-c="cadFile"></label></section></div>
  <div id="cadp" class="cd cadp" aria-live="polite" hidden></div><div id="cadot"></div>`);
  cadOtoGambar();
}
// ---------- cadangan otomatis ke Google Drive (dijalankan Apps Script sesuai jadwal) ----------
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
async function cadOtoGambar() {
  const el = $('#cadot'); if (!el) return; let c; try { c = CAD.oto = await api('adm.cadAuto'); } catch (e) { el.innerHTML = `<p class="err" style="display:block">${h(e.message)}</p>`; return; }
  const L = c.last, st = !L ? '<p class="mu">Belum pernah berjalan.</p>' : L.ok ? `<p class="cok">${ic('circle-check', 18)}<span>Terakhir berhasil ${h(fTime(L.at))}${L.manual ? ' (dijalankan manual)' : ''}: <b>${h(L.name)}</b>, ${fNum(L.rows)} baris, ${fNum(L.size / 1024 / 1024, 1)} MB.${L.url ? ` <a href="${h(L.url)}" target="_blank" rel="noopener">Buka di Google Drive</a>` : ''}</span></p>` : `<p class="cgal">${ic('triangle-alert', 18)}<span>Terakhir gagal ${h(fTime(L.at))}: ${h(L.error)}</span></p>`;
  el.innerHTML = `<section class="cd cado"><div class="eh"><h2>${ic('calendar-clock', 20)} Cadangan otomatis ke Google Drive</h2><span class="tag ${c.on ? 'ok' : ''}">${c.on ? 'Aktif' : 'Mati'}</span></div>
  <p>File cadangan dibuat sendiri sesuai jadwal dan disimpan di folder <b>SIAP TKA - File Aplikasi / Cadangan Otomatis</b> di Google Drive sekolah. File paling lama dibuang otomatis (masuk Sampah Drive).</p>
  ${c.siap ? `<form class="fm cadf" data-f="cadOto"><label class="sw"><input type="checkbox" role="switch" name="on" ${c.on ? 'checked' : ''}><i></i><b>Nyalakan cadangan otomatis</b></label>
  <div class="row3">${fld('Kapan', `<select name="hari">${opt([['*', 'Setiap hari'], ...HARI.map((x, i) => [String(i), 'Setiap ' + x])], String(c.hari))}</select>`)}${fld('Jam (WIB)', `<select name="jam">${opt(Array.from({ length: 24 }, (_, i) => [String(i), `${two(i)}.00`]), String(c.jam))}</select>`, 'Pilih jam saat aplikasi sepi, misalnya malam')}${fld('Simpan berapa file', `<select name="simpan">${opt([['4', '4 terakhir'], ['8', '8 terakhir'], ['12', '12 terakhir'], ['26', '26 terakhir']], String(c.simpan))}</select>`)}</div>
  <div class="row"><button class="btn" type="submit">${ic('check', 18)}Simpan jadwal</button><button type="button" class="btn ghost" data-a="cadNow">${ic('cloud-upload', 18)}Cadangkan sekarang</button></div></form>${st}`
    : `<p class="cgal">${ic('triangle-alert', 18)}<span>Google Drive belum terhubung. Hubungkan dulu di <a href="${U('pengaturan-drive')}">Pengaturan > Google Drive</a>, lalu kembali ke sini.</span></p>`}</section>`;
}
F.cadOto = async (o) => { await api('adm.cadAuto', { set: 1, on: !!o.on, hari: o.hari, jam: +o.jam, simpan: +o.simpan, origin: location.origin }); toast(o.on ? 'Jadwal cadangan otomatis disimpan' : 'Cadangan otomatis dimatikan'); await cadOtoGambar(); };
A.cadNow = (el) => guard(async () => { toast('Mencadangkan ke Google Drive. Biasanya kurang dari satu menit.'); const r = await api('adm.cadNow', { origin: location.origin }); toast(`Tersimpan di Google Drive: ${r.name}`); await cadOtoGambar(); }, el);
A.cadUnduh = (el) => guard(async () => {
  if (CAD.jalan) return; CAD.jalan = true; const p = $('#cadp'); p.hidden = false;
  try { const o = await cadAmbil('manual'); cadSimpan(o, `cadangan-siap-tka-${cadTgl()}.json`); const n = Object.values(o.tables).reduce((t, x) => t + x.rows.length, 0); p.innerHTML = `<p>${ic('circle-check', 18)} Cadangan diunduh: ${fNum(n)} baris dari ${Object.keys(o.tables).length} tabel.</p>`; toast('Cadangan diunduh'); }
  finally { CAD.jalan = false; }
}, el);
C.cadFile = (el) => guard(async () => {
  const f = el.files[0]; el.value = ''; if (!f) return; let o;
  try { o = JSON.parse(await f.text()); } catch { throw new Error('File ini tidak terbaca. Pilih file cadangan .json dari aplikasi ini.'); }
  if (o?.format !== 'siap-tka-cadangan' || !o.tables?.users || !o.tables?.settings) throw new Error('File ini bukan cadangan SIAP TKA.');
  if (o.terkunci) { // cadangan otomatis dari Drive: isinya dikunci, dibuka oleh server memakai APP_SECRET
    const L = Object.values(o.tables), total = L.reduce((t, x) => t + (x.kunci?.length || 0), 0) || 1; let n = 0; const cp = $('#cadp'); if (cp) cp.hidden = false; cadBar('Membuka kunci file cadangan', 0);
    try { for (const x of L) { const rows = []; const k = x.kunci || []; for (let i = 0; i < k.length; i += 4) { rows.push(...(await api('adm.bukaCadangan', { kunci: k.slice(i, i + 4) })).rows); n += Math.min(4, k.length - i); cadBar(`Membuka kunci file cadangan (${Math.round(n / total * 100)}%)`, n / total); } x.rows = rows; delete x.kunci; } }
    finally { if (cp) { cp.hidden = true; cp.innerHTML = ''; } }
  }
  CAD.file = o; const sis = (() => { const t = o.tables.users, i = t.columns.indexOf('role'); return t.rows.filter((r) => r[i] === 'siswa').length; })();
  modal('Pulihkan semua data?', `<form id="fcad" data-f="cadPulih" class="fm"><p>Cadangan <b>${h(o.school || o.app || '')}</b>, dibuat ${h(fTime(new Date(o.created).getTime()))}. Isinya ${fNum(sis)} siswa dan ${fNum(Object.values(o.tables).reduce((t, x) => t + x.rows.length, 0))} baris data.</p>
    <p class="err" style="display:block">Semua data yang ada sekarang akan diganti. Setelah selesai, semua orang harus masuk lagi memakai akun yang ada di cadangan.</p>
    <div class="fm two">${fld('Kata sandi Anda', pwBox('password', 'required autocomplete="current-password"'))}${S.me.dua ? fld('Kode verifikasi dua langkah', '<input name="code" required inputmode="numeric" autocomplete="one-time-code" maxlength="12">') : ''}</div>
    ${fld('Ketik PULIHKAN untuk melanjutkan', '<input name="kata" required autocomplete="off" autocapitalize="characters">')}</form>`, { foot: `<button class="btn ghost" data-a="close">Batal</button><button class="btn red" type="submit" form="fcad">Pulihkan</button>` });
});
F.cadPulih = async (o) => {
  if (o.kata.trim().toUpperCase() !== 'PULIHKAN') throw new Error('Ketik PULIHKAN dengan benar.');
  const c = CAD.file; closeModal(); CAD.jalan = true; const p = $('#cadp'); p.hidden = false;
  try {
    cadBar('Mengunduh cadangan data saat ini lebih dulu', 0); cadSimpan(await cadAmbil('pulih'), `cadangan-sebelum-pulih-${cadTgl()}.json`);
    const tb = Object.fromEntries(Object.entries(c.tables).map(([k, v]) => [k, v.columns])), r = await api('adm.restore', { phase: 'begin', tables: tb, dibuat: c.created, password: o.password, code: o.code });
    const total = Object.values(c.tables).reduce((t, x) => t + x.rows.length, 0) || 1; let n = 0;
    for (const t of r.order) {
      const x = c.tables[t]; if (!x?.rows.length) continue; const per = Math.max(1, Math.floor(90 / x.columns.length)), pot = Math.min(1000, per * 30, Math.max(per, Math.floor(300000 / Math.max(1, JSON.stringify(x.rows.slice(0, 20)).length / Math.min(20, x.rows.length)))));
      for (let i = 0; i < x.rows.length; i += pot) { await api('adm.restore', { phase: 'rows', table: t, cols: x.columns, rows: x.rows.slice(i, i + pot) }); n += Math.min(pot, x.rows.length - i); cadBar(`Memulihkan ${t} (${fNum(n)} dari ${fNum(total)} baris)`, n / total); }
    }
    await api('adm.restore', { phase: 'end' });
    modal('Pemulihan selesai', '<p>Semua data sudah dikembalikan dari cadangan. Silakan masuk lagi memakai akun super admin yang ada di cadangan.</p>', { foot: '<button class="btn" data-a="cadKeluar">Masuk lagi</button>' });
  } catch (e) { p.innerHTML = `<p class="err" style="display:block">Pemulihan berhenti: ${h(e.message)}. Data mungkin belum lengkap. Pilih file yang sama dan pulihkan sekali lagi.</p>`; throw e; }
  finally { CAD.jalan = false; }
};
A.cadKeluar = () => { closeModal(); dropToken(); go('masukadmin'); };
