// Berita acara pelaksanaan dan daftar hadir peserta per tes dan per kelas (ruang), terisi otomatis dari data ujian, siap cetak.
'use strict';
const BA = {};
const BA_HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const baJam = (t) => (t ? new Date(t).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }).replace(':', '.') : '');
const baTgl = (t) => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
const baHari = (t) => BA_HARI[new Date(new Date(t).toLocaleString('en-US', { timeZone: 'Asia/Jakarta' })).getDay()];
const baYmd = (t) => new Date(t + 7 * 36e5).toISOString().slice(0, 10);
// tanggal pelaksanaan: isian guru, lalu waktu siswa pertama mulai, lalu jadwal
function baWaktu(d) { const m = d.at.filter((a) => a.started_at).map((a) => a.started_at); return d.ba.tanggal ? new Date(d.ba.tanggal + 'T08:00:00+07:00').getTime() : m.length ? Math.min(...m) : d.open_at || d.starts || Date.now(); }
function baKelas(d, c) { // ringkasan satu kelas
  const S = d.siswa.filter((x) => x.class_id === c.id), A = new Map(d.at.map((a) => [a.user_id, a])), hadir = S.filter((x) => A.get(x.id)?.started_at), absen = S.filter((x) => !A.get(x.id)?.started_at);
  const mulai = hadir.map((x) => A.get(x.id).started_at), akhir = hadir.map((x) => A.get(x.id).finished_at).filter(Boolean), belum = hadir.some((x) => !A.get(x.id).finished_at);
  const sistem = hadir.filter((x) => A.get(x.id).blur > 0 || A.get(x.id).locked).map((x) => { const a = A.get(x.id); return `${x.name}${x.exam_no ? ` (${x.exam_no})` : ''} keluar dari layar ujian ${h(a.blur)} kali${a.locked ? ' dan sempat dikunci' : ''}.`; });
  return { S, A, hadir, absen, mulai: mulai.length ? Math.min(...mulai) : null, akhir: !belum && akhir.length ? Math.max(...akhir) : null, belum, sistem };
}
A.baOpen = (el) => guard(async () => {
  const d = BA.d = await api('adm.ba', { sid: +el.dataset.id }); if (!d.kelas.length) throw new Error('Belum ada siswa peserta untuk tes ini. Pilih kelas peserta di pengaturan rangkaian ujian.');
  const t = baWaktu(d), isi = (c, k) => d.ba[c.id]?.[k] ?? (k === 'ruang' ? `Ruang ${c.name}` : k === 'pengawas' ? d.wali[c.id] || '' : '');
  modal('Berita acara dan daftar hadir', `<form id="fba" data-f="baGo" class="fm baf">
    <div class="bahd"><div><b>${h(d.title)}</b><span>${h(d.event)}</span></div>${fld('Tanggal pelaksanaan', `<input type="date" name="tanggal" value="${d.ba.tanggal || baYmd(t)}" required>`)}</div>
    <fieldset class="bacek"><legend>Yang dicetak</legend><label class="ck"><input type="checkbox" name="cetak_ba" checked><span>Berita acara pelaksanaan</span></label><label class="ck"><input type="checkbox" name="cetak_dh" checked><span>Daftar hadir peserta</span></label></fieldset>
    <div class="bakl">${d.kelas.map((c) => { const k = baKelas(d, c); return `<section class="bak"><header><label class="ck"><input type="checkbox" name="k_${c.id}" checked><span><b>Kelas ${h(c.name)}</b><small>${k.S.length} peserta, ${k.hadir.length} hadir${k.absen.length ? `, ${k.absen.length} tidak hadir` : ''}${k.mulai ? `, pukul ${baJam(k.mulai)}${k.akhir ? `-${baJam(k.akhir)}` : ''}` : ', belum dimulai'}</small></span></label></header>
      <div class="fm3">${fld('Ruang', `<input name="r_${c.id}" maxlength="60" value="${h(isi(c, 'ruang'))}">`)}${fld('Nama pengawas', `<input name="p_${c.id}" maxlength="80" value="${h(isi(c, 'pengawas'))}" placeholder="Nama lengkap">`)}${fld('NIP pengawas', `<input name="n_${c.id}" maxlength="40" value="${h(isi(c, 'nip'))}" placeholder="Boleh dikosongkan">`)}</div>
      ${fld('Catatan kejadian', `<textarea name="c_${c.id}" rows="2" maxlength="1500" placeholder="Boleh dikosongkan. Contoh: listrik padam 10 menit, waktu ditambah.">${h(isi(c, 'catatan'))}</textarea>`, k.sistem.length ? `Ditambahkan otomatis: ${k.sistem.length} catatan siswa keluar layar ujian.` : '')}</section>`; }).join('')}</div>
    <div class="fm two">${fld('Proktor atau teknisi', `<input name="proktor" maxlength="80" value="${h(d.ba.proktor || '')}" placeholder="Boleh dikosongkan">`)}${fld('NIP proktor', `<input name="proktor_nip" maxlength="40" value="${h(d.ba.proktor_nip || '')}" placeholder="Boleh dikosongkan">`)}</div>
    <p class="mu">Isian disimpan, jadi bisa dicetak ulang kapan saja. Di jendela cetak, pilih printer atau <b>Simpan sebagai PDF</b>.</p></form>`, { wide: true, foot: `<button class="btn ghost" data-a="close">Batal</button><button class="btn" type="submit" form="fba">${ic('printer', 18)}Simpan dan cetak</button>` });
});
F.baGo = async (o) => {
  const d = BA.d, pilih = d.kelas.filter((c) => o['k_' + c.id]); if (!pilih.length) throw new Error('Pilih minimal satu kelas.'); if (!o.cetak_ba && !o.cetak_dh) throw new Error('Pilih berita acara, daftar hadir, atau keduanya.');
  const kelas = Object.fromEntries(d.kelas.map((c) => [c.id, { ruang: o['r_' + c.id], pengawas: o['p_' + c.id], nip: o['n_' + c.id], catatan: o['c_' + c.id] }]));
  await api('adm.baSave', { sid: d.sid, kelas, proktor: o.proktor, proktor_nip: o.proktor_nip, tanggal: o.tanggal });
  Object.assign(d.ba, kelas, { proktor: o.proktor, proktor_nip: o.proktor_nip, tanggal: o.tanggal });
  closeModal(); baCetak(pilih.map((c) => (o.cetak_ba ? baHalaman(d, c) : '') + (o.cetak_dh ? baHadir(d, c) : '')).join(''), d.title); toast('Berita acara siap dicetak');
};
const baKop = (d, judul, sub) => `<header class="kop"><img src="${h(new URL(d.info.logo || IMG('logo-sekolah.webp'), location.href).href)}" alt=""><div><b>${h(d.info.school || '')}</b>${d.info.address ? `<small>${h(d.info.address)}</small>` : ''}</div></header><h1>${h(judul)}</h1><p class="sub">${h(sub)}</p>`;
const baTtd = (nama, nip, peran) => `<div><span>${peran}</span><i></i><b>${h(nama || '..............................')}</b><small>NIP ${h(nip || '..............................')}</small></div>`;
function baHalaman(d, c) {
  const k = baKelas(d, c), b = d.ba[c.id] || {}, t = baWaktu(d), catatan = [...String(b.catatan || '').split('\n').map((x) => x.trim()).filter(Boolean), ...k.sistem];
  return `<section class="hal">${baKop(d, 'BERITA ACARA PELAKSANAAN', d.event)}
  <p class="par">Pada hari ini <b>${baHari(t)}</b>, tanggal <b>${baTgl(t)}</b>, di ${h(d.info.school || 'sekolah')}, telah dilaksanakan <b>${h(d.event)}</b> untuk tes <b>${h(d.title)}</b>${d.subject ? ` (${h(d.subject)})` : ''}, ${k.mulai ? `dimulai pukul <b>${baJam(k.mulai)}</b> dan ${k.akhir ? `berakhir pukul <b>${baJam(k.akhir)}</b> WIB` : 'berakhir pukul ........ WIB'}` : 'dimulai pukul ........ dan berakhir pukul ........ WIB'}, dengan waktu pengerjaan ${h(d.duration)} menit.</p>
  <table class="ba"><tbody>
    <tr><td>1.</td><td>Ruang</td><td>${h(b.ruang || `Ruang ${c.name}`)}</td></tr>
    <tr><td>2.</td><td>Kelas</td><td>${h(c.name)}</td></tr>
    <tr><td>3.</td><td>Jumlah peserta seharusnya</td><td>${k.S.length} orang</td></tr>
    <tr><td>4.</td><td>Jumlah peserta hadir</td><td>${k.hadir.length} orang</td></tr>
    <tr><td>5.</td><td>Jumlah peserta tidak hadir</td><td>${k.absen.length} orang</td></tr>
    <tr><td>6.</td><td>Peserta yang tidak hadir</td><td>${k.absen.length ? `<ol class="${k.absen.length > 6 ? 'dua' : ''}">${k.absen.map((x) => `<li>${h(x.name)}${x.exam_no ? ` <span class="mo">(${h(x.exam_no)})</span>` : ''}</li>`).join('')}</ol>` : 'Tidak ada'}</td></tr>
  </tbody></table>
  <h2>Catatan selama pelaksanaan</h2>${catatan.length ? `<ol class="cat">${catatan.map((x) => `<li>${h(x)}</li>`).join('')}</ol>` : ''}<div class="garis">${'<i></i>'.repeat(catatan.length ? 2 : 4)}</div>
  <p class="par">Berita acara ini dibuat dengan sesungguhnya.</p>
  <p class="kota">${h(d.info.city || '')}${d.info.city ? ', ' : ''}${baTgl(t)}</p>
  <footer class="ttd">${baTtd(d.ba.proktor, d.ba.proktor_nip, 'Proktor')}${baTtd(b.pengawas, b.nip, 'Pengawas')}</footer></section>`;
}
function baHadir(d, c) {
  const k = baKelas(d, c), b = d.ba[c.id] || {}, t = baWaktu(d);
  return `<section class="hal">${baKop(d, 'DAFTAR HADIR PESERTA', d.event)}
  <table class="info"><tbody><tr><td>Tes</td><td>${h(d.title)}</td><td>Ruang</td><td>${h(b.ruang || `Ruang ${c.name}`)}</td></tr><tr><td>Hari, tanggal</td><td>${baHari(t)}, ${baTgl(t)}</td><td>Kelas</td><td>${h(c.name)}</td></tr><tr><td>Waktu</td><td>${k.mulai ? `${baJam(k.mulai)} - ${k.akhir ? baJam(k.akhir) : '........'} WIB` : '........ - ........ WIB'}</td><td>Peserta</td><td>${k.S.length} orang</td></tr></tbody></table>
  <table class="dh"><thead><tr><th>No</th><th>Nomor peserta</th><th>Nama peserta</th><th>L/P</th><th colspan="2">Tanda tangan</th><th>Keterangan</th></tr></thead><tbody>
  ${k.S.map((x, i) => { const a = k.A.get(x.id), ada = !!a?.started_at; return `<tr><td class="c">${i + 1}</td><td class="mo">${h(x.exam_no || '-')}</td><td>${h(x.name)}</td><td class="c">${x.gender === 'L' || x.gender === 'P' ? x.gender : ''}</td><td class="tt">${i % 2 ? '' : `${i + 1}.`}</td><td class="tt">${i % 2 ? `${i + 1}.` : ''}</td><td>${ada ? '' : 'Tidak hadir'}</td></tr>`; }).join('')}
  </tbody></table>
  <p class="rek">Hadir <b>${k.hadir.length}</b> orang, tidak hadir <b>${k.absen.length}</b> orang.</p>
  <footer class="ttd satu"><div><span>${h(d.info.city || '')}${d.info.city ? ', ' : ''}${baTgl(t)}</span><span>Pengawas</span><i></i><b>${h(b.pengawas || '..............................')}</b><small>NIP ${h(b.nip || '..............................')}</small></div></footer></section>`;
}
const BA_CSS = `@page{size:A4;margin:14mm 15mm 12mm}*{box-sizing:border-box}body{margin:0;font:11pt/1.5 "Plus Jakarta Sans",Arial,sans-serif;color:#111}
.hal{page-break-after:always}.hal:last-child{page-break-after:auto}
.kop{display:flex;align-items:center;gap:14px;border-bottom:3px double #111;padding-bottom:8px;margin-bottom:12px}.kop img{width:56px;height:56px;object-fit:contain}.kop b{display:block;font-size:15pt;text-transform:uppercase;letter-spacing:.02em}.kop small{display:block;font-size:9.5pt;color:#333}
h1{font-size:13pt;text-align:center;margin:6px 0 0;letter-spacing:.04em}.sub{text-align:center;margin:0 0 14px;font-weight:600}
h2{font-size:11pt;margin:14px 0 6px}
.par{text-align:justify;margin:0 0 10px}
.ba{width:100%;border-collapse:collapse;margin:6px 0 4px}.ba td{padding:5px 6px;vertical-align:top}.ba td:first-child{width:26px}.ba td:nth-child(2){width:44%}.ba td:nth-child(3)::before{content:': ';margin-left:-10px}.ba ol{margin:0;padding-left:22px;font-size:10.5pt}.ba ol.dua{columns:2;column-gap:24px}
.cat{margin:0 0 4px;padding-left:20px}.cat li{margin-bottom:3px}
.garis i{display:block;border-bottom:1px dotted #444;height:22px}
.kota{text-align:right;margin:14px 0 0}
.ttd{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:6px;page-break-inside:avoid}.ttd div{display:flex;flex-direction:column;align-items:center;text-align:center}.ttd i{display:block;height:58px}.ttd b{text-decoration:underline}.ttd small{font-size:10pt}
.ttd.satu{grid-template-columns:1fr 1fr}.ttd.satu div{grid-column:2}
.info{width:100%;border-collapse:collapse;margin-bottom:10px;font-size:10.5pt}.info td{padding:2px 6px}.info td:nth-child(odd){color:#444;width:16%}.info td:nth-child(even){font-weight:700}
.dh{width:100%;border-collapse:collapse;font-size:10.5pt}.dh thead{display:table-header-group}.dh tr{page-break-inside:avoid}.dh th,.dh td{border:1px solid #333;padding:5px 6px}.dh th{background:#eee;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-size:10pt}
.dh .c{text-align:center;width:30px}.dh td:nth-child(2){width:96px}.dh td.tt{width:15%;height:30px;vertical-align:top;font-size:9pt;color:#444}.dh td:last-child{width:84px;font-size:9.5pt}
.mo{font-family:ui-monospace,Consolas,monospace;font-size:9.5pt;white-space:nowrap}.rek{margin:8px 0 0}`;
function baCetak(html, judul) {
  document.getElementById('baf')?.remove(); const f = document.createElement('iframe'); f.id = 'baf'; f.title = 'Berita acara'; f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0'; document.body.append(f);
  const w = f.contentWindow; w.document.open(); w.document.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Berita acara ${h(judul || '')}</title><style>${BA_CSS}</style></head><body>${html}</body></html>`); w.document.close();
  BA.html = html; const go = () => { try { w.focus(); w.print(); } catch {} }; const imgs = [...w.document.images].filter((i) => !i.complete); if (!imgs.length) setTimeout(go, 200); else { let n = imgs.length; imgs.forEach((i) => { i.onload = i.onerror = () => { if (!--n) go(); }; }); setTimeout(go, 4000); }
}
