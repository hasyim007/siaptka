// Rapor hasil belajar per siswa, siap cetak atau disimpan sebagai PDF lewat dialog cetak browser.
'use strict';
const RAP = {};
const rapTgl = (t = Date.now()) => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const rapDaftar = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (a.length > 2 ? ', dan ' : ' dan ') + a.at(-1));
// kalimat ringkas untuk orang tua, dari hasil per submateri
function rapKalimat(r, nm) {
  if (!r.n) return `${nm} belum menyelesaikan ujian atau simulasi pada periode ini.`;
  const hi = r.t.filter((t) => t.p >= BATAS[1]).map((t) => t.k), lo = evLow(r).map((t) => t.k), out = [];
  out.push(hi.length ? `${nm} sudah menguasai ${rapDaftar(hi.slice(0, 4))}${hi.length > 4 ? ` dan ${hi.length - 4} submateri lain` : ''}.` : `${nm} masih membangun pemahaman di sebagian besar submateri.`);
  if (lo.length) out.push(`Perlu berlatih lagi pada ${rapDaftar(lo.slice(0, 3))}${lo.length > 3 ? ` dan ${lo.length - 3} submateri lain` : ''}. Materinya tersedia di menu Belajar.`);
  else out.push('Tidak ada submateri yang berada di bawah 60%. Pertahankan kebiasaan belajarnya.');
  return out.join(' ');
}
function rapHalaman(r, pr, info, opt) {
  const u = r.u, nm = u.name.split(' ')[0], subs = [...new Set(r.t.map((t) => t.sub))], kursus = pr.courses.map((c) => { const x = pr.rows.find((y) => y.user_id === u.id && y.course_id === c.id); return { c, done: x?.done || 0, avg: x?.avg }; }), menit = pr.minutes.find((m) => m.user_id === u.id)?.learn || 0;
  const mapel = {}; r.at.filter((a) => a.score != null).forEach((a) => { (mapel[a.subject || 'Lainnya'] ??= []).push(a.score); });
  return `<section class="hal">
  <header class="kop">${info.logo ? `<img src="${h(info.logo)}" alt="">` : ''}<div><b>${h(info.school || '')}</b><span>Laporan Hasil Belajar dan Simulasi TKA</span><small>Dicetak ${rapTgl()}</small></div></header>
  <table class="idn"><tr><td>Nama</td><td>${h(u.name)}</td><td>Kelas</td><td>${h(u.class_name || '-')}</td></tr><tr><td>NISN</td><td>${h(u.nisn || '-')}</td><td>Nomor peserta</td><td>${h(u.exam_no || '-')}</td></tr></table>
  <h2>Ringkasan</h2><p class="ring">${h(rapKalimat(r, nm))}</p>
  <div class="dua"><div><h2>Rata-rata nilai</h2>${Object.keys(mapel).length ? `<table class="t"><tbody>${Object.entries(mapel).map(([m, L]) => `<tr><td>${h(m)}</td><td class="r"><b>${fNum(L.reduce((t, x) => t + x, 0) / L.length)}</b></td></tr>`).join('')}<tr class="tot"><td>Semua ujian</td><td class="r"><b>${r.avg == null ? '-' : fNum(r.avg)}</b></td></tr></tbody></table>` : '<p class="mu">Belum ada nilai.</p>'}</div>
  <div><h2>Belajar di LMS</h2><table class="t"><tbody>${kursus.map((k) => `<tr><td>${h(k.c.title)}</td><td class="r">${k.done} dari ${k.c.total} langkah${k.avg != null ? `, kuis ${fNum(k.avg)}` : ''}</td></tr>`).join('') || '<tr><td>Belum ada kursus</td><td></td></tr>'}<tr class="tot"><td>Waktu belajar</td><td class="r">${fNum(menit)} menit</td></tr></tbody></table></div></div>
  <h2>Nilai ujian</h2>${r.at.length ? `<table class="t"><thead><tr><th>Ujian</th><th>Tanggal</th><th class="r">Nilai</th><th>Kategori</th></tr></thead><tbody>${[...r.at].sort((a, b) => (a.finished_at || 0) - (b.finished_at || 0)).slice(-8).map((a) => `<tr><td>${h(a.title)}</td><td>${a.finished_at ? fDate(a.finished_at) : '-'}</td><td class="r"><b>${a.score == null ? '-' : fNum(a.score, 2)}</b></td><td>${a.cat ? h(a.cat.t) : '-'}</td></tr>`).join('')}</tbody></table>` : '<p class="mu">Belum ada ujian yang selesai.</p>'}
  ${r.t.length ? (() => { const kol = (L, cls) => L.length ? `<ul class="pmk">${L.slice(0, 8).map((t) => `<li><span>${h(t.k)}</span><i class="${cls}" style="width:${Math.max(t.p, 3)}%"></i><b>${t.p}%</b></li>`).join('')}${L.length > 8 ? `<li class="lain">dan ${L.length - 8} submateri lain</li>` : ''}</ul>` : '<p class="mu">-</p>', hi = r.t.filter((t) => t.p >= BATAS[1]).sort((a, b) => b.p - a.p), lo = evLow(r), mi = r.t.filter((t) => t.p >= BATAS[0] && t.p < BATAS[1]);
    return `<h2>Penguasaan materi</h2><div class="dua"><div><h3>Sudah dikuasai (80% ke atas)</h3>${kol(hi, 'hi')}</div><div><h3>Perlu diperkuat (di bawah 60%)</h3>${kol(lo, 'lo')}</div></div>${mi.length ? `<p class="cuk"><b>Cukup (60-79%):</b> ${h(mi.map((t) => `${t.k} ${t.p}%`).join(', '))}</p>` : ''}`; })() : ''}
  ${opt.catatan ? `<h2>Catatan guru</h2><p class="ring">${h(opt.catatan)}</p>` : ''}
  <footer class="ttd"><div><span>Mengetahui,</span><span>Orang tua/wali</span><i></i><b>..............................</b></div><div><span>&nbsp;</span><span>Guru kelas</span><i></i><b>${h(opt.guru || '..............................')}</b></div><div><span>${h(info.city || '')}${info.city ? ', ' : ''}${rapTgl()}</span><span>Kepala sekolah</span>${info.head_sign ? `<img src="${h(info.head_sign)}" alt="">` : '<i></i>'}<b>${h(info.head_name || '..............................')}</b>${info.head_nip ? `<small>NIP ${h(info.head_nip)}</small>` : ''}</div></footer>
  </section>`;
}
const RAP_CSS = `@page{size:A4;margin:12mm 13mm 10mm}*{box-sizing:border-box}body{margin:0;font:10pt/1.4 "Plus Jakarta Sans",Arial,sans-serif;color:#1a1f36}
.hal{page-break-after:always;padding:0}.hal:last-child{page-break-after:auto}
.kop{display:flex;align-items:center;gap:14px;border-bottom:2.5px solid #1a1f36;padding-bottom:10px;margin-bottom:12px}.kop img{width:52px;height:52px;object-fit:contain}.kop b{display:block;font-size:15pt}.kop span{display:block;font-size:11.5pt;font-weight:600}.kop small{color:#555}
.idn{width:100%;border-collapse:collapse;margin-bottom:6px}.idn td{padding:3px 6px;font-size:10.5pt}.idn td:nth-child(odd){color:#555;width:16%}.idn td:nth-child(even){font-weight:700}
h2{font-size:11pt;margin:9px 0 4px;padding-bottom:3px;border-bottom:1px solid #d5d9e4}h3{font-size:10.5pt;margin:8px 0 3px;color:#333}
.ring{margin:0;text-align:justify}.mu{color:#666;margin:0}
.dua{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.t{width:100%;border-collapse:collapse}.t th{text-align:left;font-size:9.5pt;color:#555;border-bottom:1px solid #c7ccd8;padding:4px 6px}.t td{padding:3px 6px;border-bottom:1px solid #eceef3;vertical-align:top}.t .r{text-align:right;white-space:nowrap}.t .tot td{border-top:1.5px solid #c7ccd8;border-bottom:0}
.pmk{list-style:none;margin:0;padding:0}.pmk li{display:grid;grid-template-columns:1fr 70px 34px;gap:6px;align-items:center;padding:2px 0;border-bottom:1px solid #eceef3;font-size:9.5pt}.pmk li i{display:block;height:7px;border-radius:4px;-webkit-print-color-adjust:exact;print-color-adjust:exact}.pmk i.hi{background:#1f9d55}.pmk i.lo{background:#d9534f}.pmk b{text-align:right}.pmk .lain{display:block;color:#666;border:0}.cuk{margin:6px 0 0;font-size:9.5pt}
.pm td:first-child{width:46%}.pm .bar{width:30%}.pm .bar i{display:block;height:8px;border-radius:4px;background:#0a6cff;-webkit-print-color-adjust:exact;print-color-adjust:exact}.pm .bar i.lo{background:#d9534f}.pm .bar i.mi{background:#e0a100}.pm .bar i.hi{background:#1f9d55}
.ttd{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px;page-break-inside:avoid}.ttd div{display:flex;flex-direction:column;align-items:center;text-align:center;font-size:10pt}.ttd i{display:block;height:46px}.ttd img{height:46px;object-fit:contain}.ttd b{font-weight:700}.ttd small{color:#444}`;
async function rapData(q) { const [d, pr, info] = await Promise.all([api('adm.eval', q), api('adm.progress', q.class_id ? { class_id: q.class_id } : {}), api('adm.raporInfo')]); return { d, pr, info }; }
function rapCetak(html) {
  document.getElementById('rapf')?.remove(); const f = document.createElement('iframe'); f.id = 'rapf'; f.title = 'Rapor'; f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0'; document.body.append(f);
  const w = f.contentWindow; w.document.open(); w.document.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Rapor ${h(RAP.judul || '')}</title><style>${RAP_CSS}</style></head><body>${html}</body></html>`); w.document.close();
  RAP.html = html; const go = () => { try { w.focus(); w.print(); } catch {} }; const imgs = [...w.document.images].filter((i) => !i.complete); if (!imgs.length) setTimeout(go, 200); else { let n = imgs.length; imgs.forEach((i) => { i.onload = i.onerror = () => { if (!--n) go(); }; }); setTimeout(go, 4000); }
}
// dialog: pilih kelas, isi catatan dan nama guru, lalu cetak
A.rapOpen = (el) => guard(async () => {
  const one = el.dataset.id ? +el.dataset.id : null, cls = EV.d?.classes || (await api('adm.users')).classes || [];
  modal(one ? 'Cetak rapor siswa' : 'Cetak rapor kelas', `<form id="frap" data-f="rapGo" class="fm"><input type="hidden" name="id" value="${one || ''}">${one ? '' : fld('Kelas', `<select name="cls" required>${opt([['', 'Pilih kelas'], ...cls.map((c) => [String(c.id), c.name])], EV.c || '')}</select>`, 'Satu halaman A4 untuk tiap siswa di kelas ini')}
  ${fld('Nama guru kelas', '<input name="guru" placeholder="Boleh dikosongkan" autocomplete="off">', 'Tampil di kolom tanda tangan')}${fld('Catatan guru', '<textarea name="catatan" rows="3" placeholder="Contoh: Terus semangat belajar di rumah, latihan 15 menit setiap hari."></textarea>', 'Sama untuk semua rapor yang dicetak. Ringkasan per siswa dibuat otomatis.')}
  <p class="mu">Di jendela cetak, pilih printer, atau pilih <b>Simpan sebagai PDF</b> untuk dikirim lewat WhatsApp.</p></form>`, { foot: `<button class="btn ghost" data-a="close">Batal</button><button class="btn" type="submit" form="frap">${ic('printer', 18)}Cetak rapor</button>` });
});
F.rapGo = async (o) => {
  const one = +o.id || null, cid = +o.cls || null; if (!one && !cid) throw new Error('Pilih kelas dulu.');
  const { d, pr, info } = await rapData(one ? { user_id: one } : { class_id: cid }); let R0 = evCount(d, ''); if (one) R0 = R0.filter((r) => r.u.id === one);
  if (!R0.length) throw new Error('Tidak ada siswa di kelas ini.');
  RAP.judul = one ? R0[0].u.name : R0[0].u.class_name || ''; closeModal();
  rapCetak(R0.sort((a, b) => a.u.name.localeCompare(b.u.name, 'id')).map((r) => rapHalaman(r, pr, info, { catatan: o.catatan.trim(), guru: o.guru.trim() })).join(''));
  toast(`${R0.length} rapor siap dicetak`);
};
