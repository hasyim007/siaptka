// Analisis butir soal satu tes: tingkat kesukaran, daya beda, pengecoh, jawaban lain, reliabilitas, dan saran perbaikan.
'use strict';
const ANS = { c: '', f: 'semua', buka: new Set() };
const anP = (p) => (p == null ? '-' : Math.round(p * 100) + '%');
const anDTeks = (d) => (d == null ? '-' : fNum(Math.round(d * 100) / 100, 2));
const anKes = (p) => (p == null ? '' : p > 0.7 ? 'Mudah' : p >= 0.3 ? 'Sedang' : 'Sulit');
const anDaya = (d) => (d == null ? '' : d >= 0.4 ? 'Sangat baik' : d >= 0.3 ? 'Baik' : d >= 0.2 ? 'Cukup' : d >= 0 ? 'Rendah' : 'Negatif');
const anAlpha = (a) => (a == null ? ['', 'Butuh minimal 5 siswa'] : a >= 0.8 ? ['ok', 'Sangat baik'] : a >= 0.7 ? ['ok', 'Baik'] : a >= 0.6 ? ['cu', 'Cukup'] : ['lo', 'Rendah']);
// status satu soal + saran dalam bahasa guru
function anNilai(q, r) {
  const saran = [], cukupData = r.n >= 10; let st = 'baik';
  if (q.p == null) return { st: 'nil', saran: ['Jawaban soal ini belum dinilai.'] };
  if (q.opsi && r.n >= 10) { const kunci = q.opsi.filter((o) => o.kunci), lain = q.opsi.map((o, i) => ({ ...o, i })).filter((o) => !o.kunci), kAtas = Math.max(0, ...kunci.map((o) => o.atas)), saing = lain.filter((o) => o.atas > kAtas && o.atas >= 2).sort((a, b) => b.atas - a.atas)[0];
    if (saing && q.type === 'pg') { st = 'kunci'; saran.push(`Siswa bernilai tinggi lebih banyak memilih ${LET[saing.i]} (${saing.atas} siswa) daripada kunci ${kunci.map((o) => LET[q.opsi.indexOf(o)]).join(', ')} (${kAtas} siswa). Periksa apakah kuncinya benar.`); }
    if (cukupData) { const sepi = lain.filter((o) => o.n / r.n < 0.05); if (sepi.length) { saran.push(`Pilihan ${sepi.map((o) => LET[o.i]).join(', ')} hampir tidak dipilih. Ganti dengan pengecoh yang lebih masuk akal.`); if (st === 'baik') st = 'perbaiki'; }
      const tarik = lain.filter((o) => o.atas > o.bawah && o.atas >= 2 && o !== saing); if (tarik.length && st !== 'kunci') saran.push(`Pilihan ${tarik.map((o) => LET[o.i]).join(', ')} lebih banyak dipilih siswa bernilai tinggi daripada bernilai rendah. Periksa apakah pilihan itu juga bisa dianggap benar.`); } }
  if (q.d != null && cukupData) {
    if (q.d < 0) { if (st !== 'kunci') st = 'periksa'; if (!saran.some((t) => t.includes('kuncinya'))) saran.unshift('Siswa bernilai rendah justru lebih banyak menjawab benar daripada siswa bernilai tinggi. Periksa kunci dan kalimat soalnya.'); }
    else if (q.d < 0.2) { if (st !== 'kunci') st = 'periksa'; saran.unshift('Soal ini belum bisa membedakan siswa yang sudah paham dan yang belum. Periksa kalimat soal dan pilihannya, mungkin ada yang membingungkan.'); }
    else if (q.d < 0.3 && st === 'baik') st = 'perbaiki'; }
  if (q.p > 0.9 && r.n >= 5) { saran.push('Hampir semua siswa menjawab benar. Boleh dipertahankan sebagai soal pembuka, atau dibuat lebih menantang.'); if (st === 'baik' && cukupData && (q.d ?? 0) < 0.3) st = 'perbaiki'; }
  if (q.p < 0.2 && r.n >= 5) { saran.push('Sangat sedikit siswa yang menjawab benar. Periksa apakah materinya sudah diajarkan, atau soalnya terlalu membingungkan.'); if (st === 'baik') st = 'perbaiki'; }
  if (q.lain?.length && r.n >= 5) { const [t, n] = q.lain[0]; if (n >= Math.max(2, r.n * 0.1)) saran.push(`Jawaban lain yang sering muncul: "${t}" (${n} siswa). Jika jawaban itu sebenarnya benar, tambahkan ke kunci lalu nilai akan dihitung ulang.`); }
  if (q.baris?.length > 1) { const b = [...q.baris].sort((x, y) => x.p - y.p)[0]; if (b.p < 0.5) saran.push(`Pernyataan paling sulit: "${plain(b.t).slice(0, 90)}" (${anP(b.p)} benar).`); }
  if (!cukupData) st = 'sedikit';
  return { st, saran };
}
const AN_ST = { baik: ['ok', 'Baik', 'circle-check'], perbaiki: ['cu', 'Perlu diperbaiki', 'pencil'], periksa: ['lo', 'Perlu diperiksa', 'circle-alert'], kunci: ['lo', 'Kunci mungkin salah', 'key-round'], nil: ['nl', 'Belum dinilai', 'hourglass'], sedikit: ['nl', 'Data belum cukup', 'users'] };
R.analisis = async (id) => {
  if (!id) return go('ujian'); loading('ujian');
  const r = ANS.r = await api('adm.butir', { sid: +id, class_id: +ANS.c || null }); r.items.forEach((q) => { if (q.type !== 'skala') q.hasil = anNilai(q, r); });
  anView(); clearTimeout(ANS.t); if (r.ulang && (ANS.u = (ANS.u || 0) + 1) < 30) ANS.t = setTimeout(() => { if (cur() === 'analisis-' + r.sid) R.analisis(r.sid); }, 1500); else ANS.u = 0;
};
function anView() {
  const r = ANS.r, Q = r.items.filter((q) => q.type !== 'skala'), S = r.items.filter((q) => q.type === 'skala'), hit = (k) => Q.filter((q) => q.hasil.st === k).length;
  const nBaik = hit('baik'), nPerb = hit('perbaiki'), nCek = hit('periksa') + hit('kunci'), [ak, at] = anAlpha(r.alpha);
  const kls = r.classes.length > 1 || ANS.c ? `<label class="ansel"><span>Kelas</span><select data-c="anKls">${opt([['', 'Semua kelas'], ...r.classes.map((c) => [String(c.id), c.name])], String(ANS.c))}</select></label>` : '';
  const ringkas = r.n ? `<div class="anr">
    <article class="cd"><small>Rata-rata nilai</small><b>${r.avg == null ? '-' : fNum(r.avg, 1)}</b><span>${r.sd != null ? `sebaran ${fNum(r.sd, 1)}, terendah ${fNum(r.min, 0)}, tertinggi ${fNum(r.max, 0)}` : ''}</span>${anHist(r.hist)}</article>
    <article class="cd"><small>Reliabilitas tes</small><b>${r.alpha == null ? '-' : fNum(Math.round(r.alpha * 100) / 100, 2)}</b><span class="anlbl ${ak}">${at}</span><p>Seberapa konsisten soal-soal ini mengukur kemampuan yang sama. Baik bila 0,70 ke atas.</p></article>
    ${r.n < 10 ? `<article class="cd"><small>Mutu soal</small><b>-</b><p>Status baik atau perlu diperiksa muncul setelah minimal 10 siswa selesai. Sementara itu, lihat tingkat kesukaran dan pilihan jawaban tiap soal.</p></article>` : `<article class="cd ansum"><small>Mutu soal</small><button class="anst ok" data-a="anF" data-k="baik"><b>${nBaik}</b>Baik</button><button class="anst cu" data-a="anF" data-k="perbaiki"><b>${nPerb}</b>Perlu diperbaiki</button><button class="anst lo" data-a="anF" data-k="periksa"><b>${nCek}</b>Perlu diperiksa</button></article>`}</div>` : '';
  const peta = r.n >= 10 && Q.some((q) => q.d != null) ? anPeta(Q) : '';
  const tabs = r.n < 10 ? [['semua', `Semua soal (${Q.length})`]] : [['semua', `Semua soal (${Q.length})`], ['periksa', `Perlu diperiksa (${nCek})`], ['perbaiki', `Perlu diperbaiki (${nPerb})`], ['baik', `Baik (${nBaik})`]];
  const L = Q.filter((q) => ANS.f === 'semua' || q.hasil.st === ANS.f || (ANS.f === 'periksa' && q.hasil.st === 'kunci'));
  shell('ujian', `<a class="bk" href="${U(`ujian-${r.event.id}`)}">${ic('chevron-left', 18)}${h(r.event.title)}</a>${head(`Analisis soal: ${r.title}`, r.n ? `${r.n} siswa sudah selesai${ANS.c ? ' di kelas ini' : ''}. Kelompok atas dan bawah masing-masing ${r.k} siswa (27%).` : 'Belum ada siswa yang selesai.', `${kls}${r.n ? gbtn('anXls', 'Unduh Excel', 'download') : ''}`)}
  ${!r.n ? empty('chart-column', 'Belum ada data', 'Analisis muncul setelah ada siswa yang menyelesaikan tes ini.') : `
  ${r.ulang ? `<p class="note">${ic('loader', 16)}Kunci jawaban baru saja diubah. Nilai sedang dihitung ulang, halaman ini menyesuaikan sendiri.</p>` : ''}
  ${r.n < 20 ? `<p class="note">${ic('info', 16)}Baru ${r.n} siswa. Angka daya beda dan reliabilitas lebih bisa dipercaya bila minimal 20 sampai 30 siswa${r.n < 10 ? '. Untuk sekarang, saran hanya memakai tingkat kesukaran dan pilihan jawaban' : ''}.</p>` : ''}
  ${ringkas}${peta}
  ${Q.length ? `<div class="anbar"><div class="seg" role="tablist">${tabs.map(([k, t]) => `<button role="tab" aria-selected="${ANS.f === k}" class="${ANS.f === k ? 'on' : ''}" data-a="anF" data-k="${k}">${t}</button>`).join('')}</div><details class="anket"><summary>${ic('info', 15)}Cara membaca</summary><p><b>Tingkat kesukaran</b> adalah persentase siswa yang menjawab benar: di atas 70% mudah, 30-70% sedang, di bawah 30% sulit.</p><p><b>Daya beda</b> membandingkan kelompok atas (27% nilai tertinggi) dengan kelompok bawah (27% nilai terendah). 0,40 ke atas sangat baik, 0,30 baik, 0,20 cukup, di bawah 0,20 rendah. Nilai negatif berarti siswa bernilai rendah lebih banyak benar, biasanya karena kunci salah atau soal membingungkan.</p><p><b>Pengecoh</b> berfungsi bila dipilih minimal 5% siswa, dan lebih banyak dipilih kelompok bawah.</p></details></div>
  <div class="anl">${L.map(anKartu).join('') || '<p class="mu">Tidak ada soal di kelompok ini.</p>'}</div>` : ''}
  ${S.length ? `<h2 class="sec">Jawaban survei</h2><div class="anl">${S.map((q) => `<article class="cd anq"><header><span class="anno">${q.no}</span><div class="anstem">${h(plain(q.stem))}</div></header>${q.rows.map((x) => `<p class="ansr">${h(x.r)}</p><div class="hb">${q.cols.map((c, j) => `<div><span>${h(c)}</span>${barP(pct(x.c[j], r.n), c)}<b>${x.c[j]}</b></div>`).join('')}</div>`).join('')}</article>`).join('')}</div>` : ''}`}`);
}
function anHist(H) { const mx = Math.max(1, ...H); return `<div class="anh" role="img" aria-label="Sebaran nilai: ${H.map((v, i) => `${i * 10}-${i * 10 + 9}: ${v}`).join(', ')}">${H.map((v, i) => `<i style="height:${Math.max(v ? 8 : 2, v / mx * 100)}%" title="${i * 10}-${i === 9 ? 100 : i * 10 + 9}: ${v} siswa"></i>`).join('')}</div><div class="anhx"><span>0</span><span>50</span><span>100</span></div>`; }
function anPeta(Q) {
  const baris = [['Daya beda baik', (d) => d >= 0.3], ['Cukup', (d) => d >= 0.2 && d < 0.3], ['Rendah', (d) => d < 0.2]], kol = [['Sulit', (p) => p < 0.3], ['Sedang', (p) => p >= 0.3 && p <= 0.7], ['Mudah', (p) => p > 0.7]];
  return `<section class="cd anpt"><div class="eh"><h2>Peta mutu soal</h2><span class="mu">Klik nomor untuk melihat soalnya</span></div><div class="anpg"><span></span>${kol.map(([t]) => `<b class="anpk">${t}</b>`).join('')}${baris.map(([bt, fb]) => `<b class="anpb">${bt}</b>${kol.map(([, fk]) => { const L = Q.filter((q) => q.d != null && q.p != null && fb(q.d) && fk(q.p)); return `<div class="anpc">${L.map((q) => `<button class="anpn ${AN_ST[q.hasil.st][0]}" data-a="anKe" data-id="${q.id}" title="Soal ${q.no}: ${AN_ST[q.hasil.st][1]}">${q.no}</button>`).join('') || '<span class="mu">-</span>'}</div>`; }).join('')}`).join('')}</div></section>`;
}
function anKartu(q) {
  const r = ANS.r, [cl, st, ikon] = AN_ST[q.hasil.st], buka = ANS.buka.has(q.id), w = (v) => Math.round((v || 0) * 100);
  const opsi = q.opsi ? `<table class="anop"><thead><tr><th>Pilihan</th><th>Dipilih</th><th class="r" title="Kelompok atas">Atas</th><th class="r" title="Kelompok bawah">Bawah</th></tr></thead><tbody>${q.opsi.map((o, i) => `<tr class="${o.kunci ? 'key' : ''}"><td><b>${LET[i]}</b>${o.kunci ? `<span class="ankey">${ic('check', 13)}Kunci</span>` : ''} <span class="anot">${h(plain(o.t)).slice(0, 80)}</span></td><td><div class="anob"><i style="width:${pct(o.n, r.n)}%"></i></div><span>${pct(o.n, r.n)}%</span></td><td class="r">${o.atas}</td><td class="r">${o.bawah}</td></tr>`).join('')}${q.kosong ? `<tr class="kos"><td>Tidak dijawab</td><td><div class="anob"><i style="width:${pct(q.kosong, r.n)}%"></i></div><span>${pct(q.kosong, r.n)}%</span></td><td></td><td></td></tr>` : ''}</tbody></table>` : '';
  const baris = q.baris ? `<ul class="anbr">${q.baris.map((b) => `<li><span>${h(plain(b.t)).slice(0, 110)}</span><div class="anob"><i style="width:${w(b.p)}%"></i></div><b>${anP(b.p)}</b></li>`).join('')}</ul>` : '';
  const lain = q.lain ? `<div class="anis"><small>Kunci: ${q.kunciT.map((t) => `<code>${h(t)}</code>`).join(' ')}</small>${q.lain.length ? `<small>Jawaban salah yang sering: ${q.lain.map(([t, n]) => `<code>${h(t)}</code> ${n}`).join(', ')}</small>` : ''}</div>` : '';
  return `<article class="cd anq ${cl}" id="anq${q.id}"><header><span class="anno">${q.no}</span><div class="anhd"><div class="antag"><span class="anlbl ${cl}">${ic(ikon, 14)}${st}</span><span>${TYPE[q.type] || q.type}</span>${q.topic || q.element ? `<span>${h(q.topic || q.element)}</span>` : ''}${q.level ? `<span>${h(q.level)}</span>` : ''}</div><div class="anstem ${buka ? 'on' : ''}">${buka ? md(q.stem) : h(plain(q.stem)).slice(0, 220)}</div></div><div class="anact">${ib('anBuka', buka ? 'Ringkas' : 'Lihat soal lengkap', buka ? 'chevron-up' : 'chevron-down', `data-id="${q.id}"`)}<button class="soft sm" data-a="anUbah" data-id="${q.id}">${ic('pencil', 15)}Ubah soal</button></div></header>
    <div class="anm"><div><small>Tingkat kesukaran</small><div class="anmv"><b>${anP(q.p)}</b><span>${anKes(q.p)}</span></div><div class="anob lg"><i style="width:${w(q.p)}%"></i></div></div><div><small>Daya beda</small><div class="anmv">${r.n >= 10 ? `<b>${anDTeks(q.d)}</b><span>${anDaya(q.d)}</span>` : '<b>-</b><span>butuh minimal 10 siswa</span>'}</div><div class="anob lg dd"><i class="${q.d != null && q.d < 0 ? 'neg' : ''}" style="width:${Math.min(100, Math.abs(w(q.d)) * 1.6)}%"></i></div></div></div>
    ${opsi}${baris}${lain}
    ${q.hasil.saran.length ? `<ul class="ansar">${q.hasil.saran.map((t) => `<li>${h(t)}</li>`).join('')}</ul>` : ''}</article>`;
}
A.anF = (el) => { ANS.f = el.dataset.k; anView(); $('.anbar')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
A.anBuka = (el) => { const id = +el.dataset.id; ANS.buka.has(id) ? ANS.buka.delete(id) : ANS.buka.add(id); const k = $('#anq' + id), q = ANS.r.items.find((x) => x.id === id); if (k && q) k.outerHTML = anKartu(q); };
A.anKe = (el) => { const id = +el.dataset.id; if (!$('#anq' + id)) { ANS.f = 'semua'; anView(); } const k = $('#anq' + id); k?.scrollIntoView({ block: 'center', behavior: 'smooth' }); k?.classList.add('flash'); setTimeout(() => k?.classList.remove('flash'), 1600); };
C.anKls = (el) => { ANS.c = el.value; R.analisis(ANS.r.sid); };
A.anUbah = (el) => { try { sessionStorage.setItem('tka_qedit', JSON.stringify({ p: ANS.r.packet_id, q: +el.dataset.id, back: ANS.r.sid })); } catch {} go('soal-' + ANS.r.packet_id); };
A.anXls = () => { const r = ANS.r, Q = r.items.filter((q) => q.type !== 'skala');
  saveBlob(`Analisis-soal-${r.title.replace(/[^\w ]+/g, '').trim().replace(/\s+/g, '-').slice(0, 40)}.xlsx`, xlsx([{ name: 'Analisis soal', cols: [['No', 6], ['Jenis', 14], ['Submateri', 26], ['Soal', 60], ['Tingkat kesukaran', 12], ['Kategori', 10], ['Daya beda', 10], ['Kategori daya beda', 14], ['Status', 18], ['Pilihan dipilih (A-E)', 26], ['Saran', 70]],
    rows: Q.map((q) => [q.no, TYPE[q.type] || q.type, q.topic || q.element || '', plain(q.stem).slice(0, 400), q.p == null ? '' : Math.round(q.p * 100) / 100, anKes(q.p), q.d == null ? '' : Math.round(q.d * 100) / 100, anDaya(q.d), AN_ST[q.hasil.st][1], q.opsi ? q.opsi.map((o, i) => `${LET[i]}${o.kunci ? '*' : ''} ${o.n}`).join(', ') : '', q.hasil.saran.join(' ')]) },
  { name: 'Ringkasan', cols: [['Keterangan', 30], ['Nilai', 20]], rows: [['Tes', r.title], ['Peserta selesai', r.n], ['Rata-rata nilai', r.avg == null ? '' : Math.round(r.avg * 10) / 10], ['Simpangan baku', r.sd == null ? '' : Math.round(r.sd * 10) / 10], ['Reliabilitas (alpha)', r.alpha == null ? '' : Math.round(r.alpha * 100) / 100], ['Soal baik', Q.filter((q) => q.hasil.st === 'baik').length], ['Perlu diperbaiki', Q.filter((q) => q.hasil.st === 'perbaiki').length], ['Perlu diperiksa', Q.filter((q) => q.hasil.st === 'periksa' || q.hasil.st === 'kunci').length]] }])); };
