// Impor soal dari Excel, Word, atau teks tempelan; kunci yang belum ada dicari dengan Gemini; ekspor paket ke Excel dan Word.
'use strict';
const SI = { items: [], gambar: [], sumber: '' };
const SI_JENIS = { pg: 'PG', mcma: 'PG Kompleks', kategori: 'Benar-Salah', jodoh: 'Menjodohkan', isian: 'Isian', uraian: 'Uraian', skala: 'Skala' };
const SI_HEAD = { jenis: 'jenis', 'bentuk soal': 'jenis', bacaan: 'bacaan', stimulus: 'bacaan', pertanyaan: 'soal', soal: 'soal', a: 'a', b: 'b', c: 'c', d: 'd', e: 'e', kunci: 'kunci', 'kunci jawaban': 'kunci', jawaban: 'kunci', pembahasan: 'bahas', materi: 'materi', elemen: 'materi', 'materi/elemen': 'materi', level: 'level', 'level kognitif': 'level', topik: 'topik', konteks: 'topik', submateri: 'topik', 'sub materi': 'topik', 'sub-materi': 'topik', tingkat: 'level', kolom: 'kolom', 'kolom atau pasangan': 'kolom', 'kolom/pasangan': 'kolom', pasangan: 'kolom', 'kolom jawaban': 'kolom' };
const siJenis = (v) => { v = String(v || '').trim().toLowerCase().replace(/\s+/g, ' '); if (!v || /^(pg|pilihan ganda)$/.test(v)) return 'pg'; if (/jodoh|pasang/.test(v)) return 'jodoh'; if (/kompleks|^pgk$|mcma/.test(v)) return 'mcma'; if (/benar|salah|^bs$|kategori|sesuai/.test(v)) return 'kategori'; if (/isian|singkat/.test(v)) return 'isian'; if (/uraian|esai|essay/.test(v)) return 'uraian'; if (/skala|survei|likert/.test(v)) return 'skala'; return null; };
const siHuruf = (v) => { v = String(v).trim().toUpperCase(); return /^[A-E]$/.test(v) ? v.charCodeAt(0) - 65 : /^[1-5]$/.test(v) ? +v - 1 : -1; };
const SI_PERLU = ['pg', 'mcma', 'kategori', 'jodoh', 'isian']; // bentuk soal yang wajib punya kunci
// satu soal mentah (baris Excel atau soal dari Word) -> { q, err, kosong }
function siBaris(o) {
  const t = siJenis(o.jenis); if (!t) return { err: `Jenis "${o.jenis}" tidak dikenal. Pakai PG, PG Kompleks, Benar-Salah, Menjodohkan, Isian, Uraian, atau Skala.` };
  if (!o.soal) return { err: 'Pertanyaan kosong.' };
  const pil = ['a', 'b', 'c', 'd', 'e'].map((k) => o[k]).filter((x) => x !== ''), k = String(o.kunci || '').trim(), kol = pisahKolom(o.kolom);
  const q = { type: t, stem: o.soal, stimulus: o.bacaan || null, explain: o.bahas || null, element: o.materi || null, level: o.level || null, topic: o.topik || null };
  if (t === 'pg' || t === 'mcma') { if (pil.length < 2) return { err: 'Pilihan jawaban minimal A dan B.' }; q.options = pil; }
  if ((t === 'kategori' || t === 'skala') && !pil.length) return { err: `Tulis pernyataan ${t === 'skala' ? 'survei' : 'benar-salah'} sebagai pilihan A sampai E.` };
  if (t === 'kategori') { if (kol.length === 1 || kol.length > 5) return { err: 'Kolom jawaban diisi 2 sampai 5 pilihan, dipisah garis tegak, misalnya Sesuai | Tidak Sesuai.' }; q.options = { cols: kol.length ? kol : ['Benar', 'Salah'], rows: pil }; }
  if (t === 'skala') { q.options = { cols: kol.length >= 2 ? kol : ['Tidak Pernah', 'Jarang', 'Sering', 'Selalu'], rows: pil }; q.answer = null; return { q }; }
  if (t === 'jodoh') { if (pil.length < 2) return { err: 'Menjodohkan: tulis pernyataan kiri di pilihan A sampai E.' }; if (kol.length < 2) return { err: 'Menjodohkan: tulis pasangannya (lajur kanan) dipisah garis tegak, misalnya Bandung | Semarang | Surabaya.' }; q.options = { left: pil, right: kol }; }
  if (t === 'isian' || t === 'uraian') q.options = null;
  if (!k) { if (t === 'uraian') { q.answer = ''; return { q }; } return { q, kosong: true }; }
  if (t === 'pg') { const i = siHuruf(k); if (i < 0 || i >= pil.length) return { q, kosong: true, err: `Kunci "${k}" tidak cocok. Isi satu huruf, misalnya C.` }; q.answer = i; }
  else if (t === 'mcma') { const L = k.split(/[^A-Ea-e1-5]+/).filter(Boolean).map(siHuruf); if (!L.length || L.some((i) => i < 0 || i >= pil.length)) return { q, kosong: true, err: `Kunci "${k}" tidak cocok. Isi huruf yang benar, misalnya A,C.` }; q.answer = [...new Set(L)].sort(); }
  else if (t === 'kategori') { const C = q.options.cols, L = (/[,;]/.test(k) ? k.split(/\s*[,;]\s*/) : C.every((c) => c.length === 1 || !c.includes(' ')) ? k.split(/\s+/) : [k]).filter(Boolean).map((x) => kolomKe(x, C));
    if (L.length !== pil.length || L.includes(-1)) return { q, kosong: true, err: `Kunci "${k}" harus ${pil.length} jawaban berurutan, ${BS0(C) ? 'misalnya B,S,B' : `dipisah koma, misalnya ${C[0]}, ${C[1]}`}.` }; q.answer = L; }
  else if (t === 'jodoh') { const n = q.options.right.length, P = [...k.matchAll(/([A-Ea-e])\s*(?:-|=|:|→|->|>)\s*(\d{1,2})/g)]; let L;
    if (P.length) { L = pil.map(() => -1); for (const m of P) { const i = siHuruf(m[1]); if (i >= 0 && i < pil.length) L[i] = +m[2] - 1; } } else L = k.split(/[^0-9]+/).filter(Boolean).map((x) => +x - 1);
    if (L.length !== pil.length || L.some((i) => !(i >= 0 && i < n))) return { q, kosong: true, err: `Kunci "${k}" belum lengkap. Tulis pasangan tiap pernyataan, misalnya A-2, B-1, C-3.` }; q.answer = L; }
  else if (t === 'isian') q.answer = k.split(';').map((x) => x.trim()).filter(Boolean);
  else q.answer = k;
  return { q };
}
const siSiap = (x) => x.q && !(SI_PERLU.includes(x.q.type) && x.q.answer == null);
// ---------- membaca sumber ----------
function siDariBaris(rows) { // Excel / tabel tempelan
  rows = rows.filter((r) => r.some((c) => String(c ?? '').trim())); const hi = rows.findIndex((r) => r.some((c) => SI_HEAD[String(c).trim().toLowerCase()] === 'soal'));
  if (hi < 0) throw new Error('Baris judul dengan kolom Pertanyaan tidak ditemukan. Pakai template Excel supaya kolomnya cocok.');
  const hd = rows[hi].map((c) => SI_HEAD[String(c).trim().toLowerCase()]);
  return rows.slice(hi + 1).map((r, i) => { const o = { no: hi + i + 2 }; ['jenis', 'bacaan', 'soal', 'a', 'b', 'c', 'd', 'e', 'kolom', 'kunci', 'bahas', 'materi', 'level', 'topik'].forEach((k) => { o[k] = ''; }); hd.forEach((k, j) => { if (k) o[k] = String(r[j] ?? '').trim(); }); o.sumber = o.kunci ? 'file' : ''; return o; });
}
function siSusun(raw) { // soal mentah -> daftar pratinjau; bacaan sama berurutan = satu grup
  let grp = null, lastB = null, n = 0; const gb = (t) => String(t || '').replace(/\[\[gambar:(\d+)\]\]/g, (m, i) => (SI.gambar[+i] ? `![${SI.gambar[+i].alt || 'gambar'}](${SI.gambar[+i].url})` : '')), grup = {};
  SI.items = raw.map((o) => { o.soal = gb(o.soal); o.bacaan = gb(o.bacaan); ['a', 'b', 'c', 'd', 'e'].forEach((k) => { o[k] = gb(o[k]); }); const r = siBaris(o), x = { o, q: r.q || null, err: r.err || '', sumber: r.q && !r.kosong ? o.sumber || 'file' : '' };
    if (x.q?.stimulus) { if (x.q.stimulus !== lastB) { lastB = x.q.stimulus; grp = grup[lastB] || (grup[lastB] = 'b' + Date.now().toString(36) + n++); } x.q.grp = grp; } else lastB = null;
    if (o.lebih) x.catatan = o.lebih; return x; });
  if (!SI.items.length) throw new Error(SI.sumber === 'word' ? 'Belum ada soal yang terbaca. Setiap soal diawali nomor, misalnya "1. Hasil dari ...", lalu pilihan "A. ...". Lihat template Word.' : 'Belum ada soal di file ini.');
  siTampil();
}
const siBaca = (f) => guard(async () => {
  SI.gambar.forEach((g) => URL.revokeObjectURL(g.url)); SI.gambar = [];
  const nm = f.name.toLowerCase(); $('#sidrop b').textContent = f.name;
  if (/\.docx$/.test(nm)) { SI.sumber = 'word'; const { paragraf, gambar } = await docxParagraf(await f.arrayBuffer()); SI.gambar = gambar.map((g) => ({ ...g, url: URL.createObjectURL(new Blob([g.data], { type: g.mime })) })); siSusun(wordSoal(paragraf)); }
  else if (/\.doc$/.test(nm)) throw new Error('File .doc (Word lama) belum bisa dibaca. Buka di Word, pilih Simpan Sebagai, lalu pilih format Dokumen Word (.docx).');
  else if (/\.(xlsx|csv)$/.test(nm)) { SI.sumber = 'excel'; siSusun(siDariBaris(/\.xlsx$/.test(nm) ? await xlsxRows(await f.arrayBuffer()) : csvRows((await f.text()).replace(/^\ufeff/, '')))); }
  else throw new Error('Pilih file Excel (.xlsx), CSV, atau Word (.docx).');
});
C.siFile = (el) => { if (el.files[0]) siBaca(el.files[0]); el.value = ''; };
A.siTempel = () => guard(async () => { const t = $('#sitx').value.trim(); if (!t) throw new Error('Tempel teks soalnya dulu.'); SI.gambar = [];
  if (t.split('\n')[0].includes('\t')) { SI.sumber = 'excel'; siSusun(siDariBaris(csvRows(t))); } else { SI.sumber = 'word'; siSusun(wordSoal(t.split(/\n/).map((x) => ({ teks: x })))); } });
// ---------- tampilan ----------
const SI_SUMBER = { file: ['ok', 'Kunci dari file'], tebal: ['ok', 'Kunci dari tanda tebal'], tanda: ['ok', 'Kunci dari tanda *'], manual: ['ok', 'Kunci dipilih guru'], ai: ['ai', 'Kunci dari Gemini'] };
function siKartu(x, i) {
  const q = x.q, H = 'ABCDE';
  if (!q) return `<article class="sik bad"><header><b>${i + 1}</b><span class="tag no">Belum bisa dibaca</span></header><p class="sie">${h(x.err)}</p><p class="mu">${h((x.o.soal || '').slice(0, 160))}</p></article>`;
  const perlu = SI_PERLU.includes(q.type) && q.answer == null, s = SI_SUMBER[x.sumber];
  const badge = perlu ? `<span class="tag no">${ic('circle-alert', 13)}Perlu kunci</span>` : s ? `<span class="tag ${s[0] === 'ai' ? 'sai' : 'ok'}">${ic(s[0] === 'ai' ? 'sparkles' : 'circle-check', 13)}${s[1]}${x.ai ? ' · yakin ' + x.ai.yakin : ''}</span>` : q.type === 'uraian' ? '<span class="tag">Dinilai guru</span>' : q.type === 'skala' ? '<span class="tag">Tanpa kunci</span>' : '';
  let isi = '';
  if (q.type === 'pg' || q.type === 'mcma') isi = `<ol class="sio">${q.options.map((t, k) => { const on = q.type === 'pg' ? q.answer === k : [].concat(q.answer || []).includes(k); return `<li><button type="button" class="${on ? 'on' : ''}" data-a="siKunci" data-i="${i}" data-k="${k}" aria-pressed="${on}" title="Jadikan kunci"><i>${H[k]}</i><span>${inline(t)}</span></button></li>`; }).join('')}</ol>`;
  else if (q.type === 'kategori' || q.type === 'skala') { const C = q.options.cols, pendek = BS0(C);
    isi = `${pendek ? '' : `<p class="sicol">${q.type === 'skala' ? 'Skala' : 'Kolom'}: ${C.map((c) => `<span>${h(c)}</span>`).join('')}</p>`}<ul class="sibs${pendek ? '' : ' lebar'}">${q.options.rows.map((t, r) => `<li><span>${inline(t)}</span>${q.type === 'kategori' ? `<span class="sibk">${C.map((c, k) => `<button type="button" class="${(q.answer || q._bs)?.[r] === k ? 'on' : ''}" data-a="siBS" data-i="${i}" data-r="${r}" data-k="${k}" aria-label="${h(c)}" title="${h(c)}">${h(pendek ? c[0] : c)}</button>`).join('')}</span>` : ''}</li>`).join('')}</ul>`; }
  else if (q.type === 'jodoh') isi = `<ul class="sijd">${q.options.left.map((t, r) => `<li><span>${inline(t)}</span>${ic('arrow-right', 16)}<select data-c="siJodoh" data-i="${i}" data-r="${r}" aria-label="Pasangan ${h(String(t).slice(0, 40))}"><option value="">Pilih pasangan</option>${q.options.right.map((x, k) => `<option value="${k}" ${(q.answer || q._jd)?.[r] === k ? 'selected' : ''}>${h(x)}</option>`).join('')}</select></li>`).join('')}</ul>`;
  else if (q.type === 'isian') isi = `<label class="sii"><span>Kunci</span><input value="${h([].concat(q.answer || []).join('; '))}" data-i="siIsian" data-n="${i}" placeholder="Jawaban benar; bentuk lain yang diterima"></label>`;
  else if (q.type === 'uraian' && q.answer) isi = `<p class="mu"><b>Contoh jawaban:</b> ${h(String(q.answer).slice(0, 200))}</p>`;
  const T = SI.topik || [], tp = q.topic || '', sel = T.length && q.type !== 'skala' ? `<label class="sitp ${tp ? '' : 'kosong'}">${ic('tag', 14)}<select data-c="siTopik" data-i="${i}" aria-label="Submateri soal ${i + 1}"><option value="">Belum ada submateri</option>${[...new Set([...T, ...(tp ? [tp] : [])])].map((t) => `<option ${t === tp ? 'selected' : ''}>${h(t)}</option>`).join('')}</select>${x.tpAi ? `<span class="tag sai">${ic('sparkles', 12)}Gemini</span>` : ''}</label>` : tp ? `<span class="tag">${h(tp)}</span>` : '';
  return `<article class="sik${perlu ? ' perlu' : ''}" id="sik${i}"><header><b>${i + 1}</b><span class="tag">${SI_JENIS[q.type]}</span>${badge}${sel}</header>${q.stimulus && (i === 0 || SI.items[i - 1]?.q?.stimulus !== q.stimulus) ? `<details class="sib"><summary>${ic('book-open', 14)}Bacaan</summary><div class="prose">${md(q.stimulus)}</div></details>` : q.stimulus ? `<p class="sib2">${ic('book-open', 13)}Bacaan sama dengan soal sebelumnya</p>` : ''}<div class="prose sitx">${md(q.stem)}</div>${isi}${x.ai?.catatan || x.catatan || x.err ? `<p class="sic">${ic('info', 14)}${h(x.ai?.catatan || x.catatan || x.err)}</p>` : ''}${q.explain ? `<details class="sib"><summary>Pembahasan</summary><div class="prose">${md(q.explain)}</div></details>` : ''}</article>`;
}
function siTampil() {
  const L = SI.items, siap = L.filter(siSiap).length, perlu = L.filter((x) => x.q && !siSiap(x)).length, rusak = L.filter((x) => !x.q).length, ai = L.filter((x) => x.sumber === 'ai').length;
  SI.topik = krkTopik(D.p.packet.subject); const tanpa = SI.topik.length ? L.filter((x) => x.q && !x.q.topic && x.q.type !== 'skala').length : 0;
  $('#siw').dataset.step = '2';
  $('#sipv').innerHTML = `<div class="sis0"><div class="sist2"><span class="tag ok">${ic('circle-check', 14)}${siap} soal siap</span>${ai ? `<span class="tag sai">${ic('sparkles', 14)}${ai} kunci dari Gemini, mohon dicek</span>` : ''}${perlu ? `<span class="tag no">${ic('circle-alert', 14)}${perlu} perlu kunci</span>` : ''}${rusak ? `<span class="tag no">${rusak} belum bisa dibaca</span>` : ''}</div>
    <div class="sia">${perlu ? `<button class="btn sm" data-a="siAI">${ic('sparkles', 16)}Cari ${perlu} kunci dengan Gemini</button>` : ''}${tanpa ? `<button class="btn ghost sm" data-a="siTopikAI">${ic('tags', 16)}Isi submateri ${tanpa} soal</button>` : ''}<button class="btn ghost sm" data-a="siUlang">${ic('rotate-ccw', 16)}Ganti file</button></div></div>
    ${perlu ? '<p class="mu sih">Klik pilihan jawaban untuk menentukan kuncinya sendiri, atau biarkan Gemini mengerjakan soalnya. Kunci dari Gemini tetap perlu dicek guru.</p>' : ''}<div class="sil">${L.map(siKartu).join('')}</div>`;
  const g = $('#sigo'); g.disabled = !siap; g.textContent = siap ? `Simpan ${siap} soal${perlu + rusak ? ` (${perlu + rusak} dilewati)` : ''}` : 'Belum ada soal yang siap';
}
const siUlangKartu = (i) => { const el = $('#sik' + i); if (el) el.outerHTML = siKartu(SI.items[i], i); const L = SI.items, siap = L.filter(siSiap).length; const g = $('#sigo'); if (g) { const sisa = L.length - siap; g.disabled = !siap; g.textContent = siap ? `Simpan ${siap} soal${sisa ? ` (${sisa} dilewati)` : ''}` : 'Belum ada soal yang siap'; } };
A.siKunci = (el) => { const i = +el.dataset.i, k = +el.dataset.k, x = SI.items[i], q = x.q; if (q.type === 'pg') q.answer = k; else { const S0 = new Set(q.answer || []); S0.has(k) ? S0.delete(k) : S0.add(k); q.answer = S0.size ? [...S0].sort() : undefined; } x.sumber = 'manual'; x.ai = null; siUlangKartu(i); siRingkas(); };
A.siBS = (el) => { const i = +el.dataset.i, x = SI.items[i], q = x.q, a = q.answer ? [...q.answer] : q._bs ? [...q._bs] : q.options.rows.map(() => null); a[+el.dataset.r] = +el.dataset.k; q.answer = a.every((v) => Number.isInteger(v)) ? a : undefined; q._bs = q.answer ? undefined : a; x.sumber = 'manual'; x.ai = null; siUlangKartu(i); siRingkas(); };
C.siJodoh = (el) => { const i = +el.dataset.i, x = SI.items[i], q = x.q, a = q.answer ? [...q.answer] : q._jd ? [...q._jd] : q.options.left.map(() => null); a[+el.dataset.r] = el.value === '' ? null : +el.value; q.answer = a.every((v) => Number.isInteger(v)) ? a : undefined; q._jd = q.answer ? undefined : a; x.sumber = 'manual'; x.ai = null; siRingkas(); if (q.answer) siUlangKartu(i); };
C.siIsian = (el) => { const x = SI.items[+el.dataset.n], L = el.value.split(';').map((t) => t.trim()).filter(Boolean); x.q.answer = L.length ? L : undefined; x.sumber = 'manual'; siRingkas(); };
const siRingkas = () => { const L = SI.items, perlu = L.filter((x) => x.q && !siSiap(x)).length, b = $('[data-a=siAI]'); if (b) { if (perlu) b.innerHTML = `${ic('sparkles', 16)}Cari ${perlu} kunci dengan Gemini`; else b.remove(); } const t = $('.sist2'); if (t) { const siap = L.filter(siSiap).length, ai = L.filter((x) => x.sumber === 'ai').length, rusak = L.filter((x) => !x.q).length; t.innerHTML = `<span class="tag ok">${ic('circle-check', 14)}${siap} soal siap</span>${ai ? `<span class="tag sai">${ic('sparkles', 14)}${ai} kunci dari Gemini, mohon dicek</span>` : ''}${perlu ? `<span class="tag no">${ic('circle-alert', 14)}${perlu} perlu kunci</span>` : ''}${rusak ? `<span class="tag no">${rusak} belum bisa dibaca</span>` : ''}`; } };
A.siUlang = () => { $('#siw').dataset.step = '1'; $('#sipv').innerHTML = ''; const g = $('#sigo'); g.disabled = true; g.textContent = 'Pilih file dulu'; };
A.siAI = (el) => guard(async () => {
  const L = SI.items.map((x, i) => [x, i]).filter(([x]) => x.q && !siSiap(x)), p = D.p.packet; let n = 0, gagal = 0;
  for (let j = 0; j < L.length; j += 8) { const bag = L.slice(j, j + 8); el.innerHTML = `${ic('loader', 16)}Gemini mengerjakan ${Math.min(j + 8, L.length)} dari ${L.length} soal`;
    const r = await api('adm.aiKunci', { subject: p.subject || p.title, questions: bag.map(([x]) => ({ type: x.q.type, stem: x.q.stem, stimulus: x.q.stimulus, options: x.q.options })) });
    r.hasil.forEach((h0, k) => { const [x, i] = bag[k]; if (!h0.ok) { gagal++; x.ai = { yakin: '-', catatan: h0.pesan }; return; } x.q.answer = h0.answer; if (!x.q.explain && h0.explain) x.q.explain = h0.explain; x.sumber = 'ai'; x.ai = { yakin: h0.yakin, catatan: h0.catatan }; n++; }); }
  siTampil(); toast(`Gemini menemukan ${n} kunci${gagal ? `, ${gagal} belum berhasil` : ''}. Periksa yang bertanda ungu sebelum menyimpan.`);
}, el);
C.siTopik = (el) => { const x = SI.items[+el.dataset.i]; x.q.topic = el.value || null; x.tpAi = false; el.closest('.sitp').classList.toggle('kosong', !el.value); el.closest('.sitp').querySelector('.tag')?.remove(); };
A.siTopikAI = (el) => guard(async () => { // Gemini memilih submateri kerangka untuk soal yang belum punya
  if (!(await api('adm.aiSiap')).ok) throw new Error('Kunci API Gemini belum diisi, jadi submateri belum bisa diisi otomatis. Pilih submateri lewat pilihan di tiap soal, atau minta super admin mengisi kuncinya di Pengaturan.');
  const L = SI.items.map((x, i) => [x, i]).filter(([x]) => x.q && !x.q.topic && x.q.type !== 'skala'), p = D.p.packet;
  const H = await aiKelompok(L.map(([x]) => x.q), p.subject, (j, n) => { el.innerHTML = `${ic('loader', 16)}Mengelompokkan ${Math.min(j + 12, n)} dari ${n} soal`; });
  let n = 0; H.forEach((r, k) => { const [x] = L[k]; if (!r.ok) return; x.q.topic = r.topik; if (!x.q.level && r.level) x.q.level = r.level; x.tpAi = true; n++; });
  siTampil(); toast(`${n} soal diberi submateri oleh Gemini. Bisa diubah lewat pilihan di tiap soal.`);
}, el);
// ---------- dialog ----------
A.siOpen = () => { SI.items = []; SI.gambar = []; modal('Impor soal', `<div class="siw" id="siw" data-step="1">
  <div class="sisrc"><article class="sisc"><i class="xl">${ic('file-spreadsheet', 26)}</i><div><b>Dari Excel</b><span>Satu baris untuk satu soal. Cocok untuk soal yang sudah ada di tabel.</span></div><button class="btn ghost sm" data-a="siTpl">${ic('download', 16)}Template Excel</button></article>
  <article class="sisc"><i class="wd">${ic('file-text', 26)}</i><div><b>Dari Word</b><span>Ketik seperti lembar soal biasa: nomor, pilihan A sampai E, lalu Kunci. Gambar ikut terbaca.</span></div><button class="btn ghost sm" data-a="siTplW">${ic('download', 16)}Template Word</button></article></div>
  <label class="drop" id="sidrop">${ic('cloud-upload', 34)}<b>Seret file Excel atau Word ke sini</b><span>atau klik untuk memilih file .xlsx, .csv, atau .docx</span><input type="file" accept=".xlsx,.csv,.docx,.doc" data-c="siFile"></label>
  <details class="pst"><summary>Atau tempel teks soal</summary><textarea id="sitx" rows="7" placeholder="1. Hasil dari 125 + 375 adalah ....&#10;A. 400&#10;B. 500&#10;C. 510&#10;D. 600&#10;Kunci: B" aria-label="Tempel teks soal"></textarea><button type="button" class="btn ghost sm" data-a="siTempel">${ic('scan-text', 16)}Baca teks</button></details>
  <p class="sikk">${ic('sparkles', 14)}Kunci jawaban yang belum ada di file bisa dicari otomatis oleh Gemini, lalu dicek guru.</p>
  <div id="sipv"></div></div>`, { wide: true, foot: '<button class="btn ghost" data-a="close">Batal</button><button class="btn" id="sigo" data-a="siGo" disabled>Pilih file dulu</button>' });
  const z = $('#sidrop'); ['dragenter', 'dragover'].forEach((e) => z.addEventListener(e, (ev) => { ev.preventDefault(); z.classList.add('on'); })); ['dragleave', 'drop'].forEach((e) => z.addEventListener(e, (ev) => { ev.preventDefault(); z.classList.remove('on'); if (e === 'drop' && ev.dataTransfer.files[0]) siBaca(ev.dataTransfer.files[0]); }));
};
// ---------- template ----------
const SI_CONTOH = [
  { type: 'pg', stem: 'Hasil dari 125 + 375 adalah ....', options: ['400', '500', '510', '600'], answer: 1, explain: '125 + 375 = 500', element: 'Bilangan', topic: 'Operasi bilangan cacah', level: 'Pemahaman' },
  { type: 'mcma', stem: 'Manakah bilangan prima? Pilih semua yang benar.', options: ['2', '9', '11', '15'], answer: [0, 2], explain: '2 dan 11 hanya habis dibagi 1 dan dirinya sendiri.', element: 'Bilangan', topic: 'FPB dan KPK', level: 'Penerapan' },
  { type: 'kategori', stem: 'Tentukan benar atau salah setiap pernyataan.', options: { cols: ['Benar', 'Salah'], rows: ['1/2 = 2/4', '0,5 lebih kecil dari 0,25', '3/4 = 0,75'] }, answer: [0, 1, 0], element: 'Bilangan', topic: 'Pecahan senilai', level: 'Penalaran' },
  { type: 'kategori', stem: 'Bacalah pernyataan berikut. Tentukan sesuai atau tidak sesuai dengan bacaan di atas.', stimulus: 'Garam dibuat dari air laut. Air laut dialirkan ke petak tambak, lalu dibiarkan menguap oleh panas matahari.', options: { cols: ['Sesuai', 'Tidak Sesuai'], rows: ['Garam dibuat dari air laut.', 'Air laut dimasak di atas kompor.'] }, answer: [0, 1], element: 'Teks informasi', level: 'Pemahaman' },
  { type: 'jodoh', stem: 'Pasangkan kota dengan provinsinya!', options: { left: ['Bandung', 'Semarang', 'Surabaya'], right: ['Jawa Timur', 'Jawa Barat', 'Jawa Tengah', 'Bali'] }, answer: [1, 2, 0], element: 'Pengetahuan umum', level: 'Pemahaman' },
  { type: 'isian', stem: 'KPK dari 6 dan 8 adalah ....', options: null, answer: ['24'], element: 'Bilangan', level: 'Penerapan' },
  { type: 'pg', stimulus: 'Rina menanam 12 pohon cabai. Setiap pohon menghasilkan 15 buah.', stem: 'Berapa banyak buah cabai seluruhnya?', options: ['27', '150', '180', '200'], answer: 2, explain: '12 x 15 = 180', element: 'Bilangan', level: 'Penerapan' },
  { type: 'pg', stimulus: 'Rina menanam 12 pohon cabai. Setiap pohon menghasilkan 15 buah.', stem: 'Jika 30 buah dimakan burung, sisa cabai ada ....', options: ['150', '160', '170', '210'], answer: 0, explain: '180 - 30 = 150', element: 'Bilangan', level: 'Penalaran' },
  { type: 'pg', stem: 'Bangun yang memiliki 4 sisi sama panjang dan 4 sudut siku-siku adalah ....', options: ['persegi panjang', 'persegi', 'jajargenjang', 'trapesium'] },
  { type: 'uraian', stem: 'Jelaskan cara mencari luas persegi panjang.', options: null, answer: 'Panjang dikali lebar', element: 'Geometri', level: 'Pemahaman' }];
const SI_SURVEI = [{ type: 'skala', stem: 'Seberapa sering kamu mengalami hal berikut di sekolah?', options: { cols: [], rows: ['Teman membantuku saat kesulitan', 'Guru menyapaku dengan ramah'] }, element: 'Iklim sekolah' }];
const siBarisExcel = (q) => { const O = Array.isArray(q.options) ? q.options : q.options?.rows || q.options?.left || [];
  return [SI_JENIS[q.type] || q.type, q.stimulus || '', q.stem, O[0] ?? '', O[1] ?? '', O[2] ?? '', O[3] ?? '', O[4] ?? '', kolomTeks(q), kunciTeks(q), q.explain || '', q.element || '', q.topic || '', q.level || '']; };
const SI_KOLOM = [['Jenis', 14], ['Bacaan', 34], ['Pertanyaan', 46], ['A', 18], ['B', 18], ['C', 18], ['D', 18], ['E', 14], ['Kolom atau pasangan', 26], ['Kunci', 12], ['Pembahasan', 34], ['Materi', 16], ['Submateri', 22], ['Level', 13]];
const SI_PETUNJUK = [['PG', 'Pilihan jawaban (minimal A dan B)', '', 'Satu huruf, misalnya C'], ['PG Kompleks', 'Pilihan jawaban', '', 'Semua huruf yang benar, dipisah koma, misalnya A,C'], ['Benar-Salah', 'Pernyataan yang dinilai', 'Kosongkan untuk Benar | Salah, atau isi kolom lain, misalnya Sesuai | Tidak Sesuai', 'Jawaban tiap pernyataan berurutan: B,S,B, atau nama kolomnya: Sesuai, Tidak Sesuai, Sesuai'], ['Menjodohkan', 'Pernyataan lajur kiri', 'Lajur kanan dipisah garis tegak, misalnya 3 kupon | 7 kupon | 1 kupon', 'Pasangan tiap pernyataan, misalnya A-3, B-1, C-2'], ['Isian', 'Dikosongkan', '', 'Jawaban benar. Jika ada beberapa, pisahkan dengan titik koma, misalnya 24;dua puluh empat'], ['Uraian', 'Dikosongkan', '', 'Contoh jawaban atau rubrik untuk guru (dinilai manual)'], ['Skala', 'Pernyataan survei', 'Kosongkan untuk Tidak Pernah | Jarang | Sering | Selalu, atau isi skala lain', 'Dikosongkan'], ['Kunci kosong', 'Boleh', '', 'Gemini bisa mencarikan kuncinya saat impor. Guru tetap memeriksa hasilnya'], ['Bacaan', 'Teks bacaan atau cerita (boleh kosong)', '', 'Beberapa soal berurutan dengan bacaan yang sama otomatis menjadi satu grup soal'], ['Tabel', 'Tulis baris tabel dengan garis tegak: | Barang | Harga |', '', 'Tiap baris tabel di baris sendiri di dalam sel (Alt+Enter)'], ['Gambar', 'Tidak bisa di Excel', '', 'Pakai template Word jika soal bergambar']];
const siNamaFile = (awal) => { const p = D.p?.packet || {}; return `${awal}${p.title ? '-' + p.title.replace(/[^\w ]+/g, '').trim().replace(/\s+/g, '-').slice(0, 40) : ''}`; };
A.siTpl = () => { const svy = D.p?.packet?.kind === 'survei'; saveBlob(siNamaFile('Template-Impor-Soal') + '.xlsx', xlsx([{ name: 'Soal', cols: SI_KOLOM, dv: [[0, Object.values(SI_JENIS)], [13, ['Pemahaman', 'Penerapan', 'Penalaran', 'Memahami tersurat', 'Memahami tersirat', 'Evaluasi dan apresiasi']]], rows: [...(svy ? SI_SURVEI : SI_CONTOH).map(siBarisExcel), ...Array.from({ length: 50 }, () => Array(14).fill(''))] }, { name: 'Petunjuk', cols: [['Jenis soal', 16], ['Kolom A sampai E', 36], ['Kolom atau pasangan', 40], ['Kunci', 50]], rows: SI_PETUNJUK }])); };
A.siTplW = (el) => guard(async () => { const svy = D.p?.packet?.kind === 'survei';
  saveBlob(siNamaFile('Template-Impor-Soal-Word') + '.docx', await docxSoal('Template impor soal', `${S.info.app} · ${S.info.school}`, svy ? SI_SURVEI : SI_CONTOH, [
    '**Cara menulis soal.** Setiap soal diawali nomor: **1.** lalu pertanyaannya. Pilihan jawaban ditulis **A.** sampai **E.** di baris sendiri. Penomoran otomatis Word juga boleh.',
    '**Kunci:** tulis di bawah pilihan, misalnya **Kunci: B**. PG kompleks: **Kunci: A,C**. Benar-salah: **Kunci: B,S,B**. Isian: **Kunci: 24; dua puluh empat**. Kunci boleh juga dikumpulkan di akhir dokumen di bawah judul **KUNCI JAWABAN**, misalnya 1. B  2. C.',
    '**Benar-salah dengan kolom lain** (Sesuai/Tidak Sesuai, Fakta/Opini): tambahkan baris **Kolom: Sesuai | Tidak Sesuai**, lalu **Kunci: Sesuai, Tidak Sesuai**. Boleh juga berupa tabel | Pernyataan | Benar | Salah | dengan tanda ✓ pada jawaban yang benar.',
    '**Menjodohkan:** tulis pernyataan kiri sebagai A, B, C, lalu baris **Pasangan:** diikuti 1) 2) 3) untuk lajur kanan, dan **Kunci: A-2, B-3, C-1**. **PG kompleks** juga boleh ditulis dengan kotak ☐, beri ☑ pada jawaban yang benar.',
    '**Submateri** (boleh dikosongkan): tulis baris **Submateri: Pecahan senilai** di bawah kunci, memakai nama submateri pada Kerangka TKA. Jika kosong, Gemini bisa mengisinya saat impor. Baris **Tingkat: Penerapan** juga boleh ditambahkan.',
    '**Belum punya kunci?** Kosongkan saja, atau tebalkan pilihan yang benar. Saat impor, Gemini bisa mengerjakan soalnya dan guru tinggal memeriksa. **Rumus** pakai Equation Word (Insert > Equation), pilihan boleh ditulis menyamping dengan Tab.',
    '**Jenis soal** selain PG ditulis di bawah pertanyaan, misalnya **Jenis: Uraian**. Soal tanpa pilihan dengan titik-titik dianggap Isian.',
    'Untuk **bacaan** yang dipakai beberapa soal, tulis **Bacaan:** lalu teksnya sebelum soal pertama, dan **Akhir bacaan** setelah soal terakhir yang memakainya. **Gambar** cukup ditempel di soal atau pilihan.',
    'Hapus contoh di bawah, lalu ketik atau salin soal Anda. Simpan sebagai .docx.'])); }, el);
// ---------- simpan ----------
async function siUnggahGambar(t, peta) { // blob: -> unggah ke Drive (atau disisipkan bila Drive belum tersambung)
  const L = [...String(t || '').matchAll(/!\[[^\]]*\]\((blob:[^)\s]+)\)/g)].map((m) => m[1]);
  for (const u of L) { if (!peta[u]) { const g = SI.gambar.find((x) => x.url === u), f = new File([g.data], g.nama || 'gambar.png', { type: g.mime }); try { peta[u] = await upload(f, 'Gambar Soal dan Materi', { max: 1000 }); } catch (e) { if (!/Drive/i.test(e.message)) throw e; peta[u] = await shrink(f, 900); SI.tanpaDrive = true; } } t = t.split(u).join(peta[u]); }
  return t;
}
A.siGo = (el) => guard(async () => {
  const L = SI.items.filter(siSiap).map((x) => ({ ...x.q })), peta = {}; let n = 0; SI.tanpaDrive = false;
  if (SI.gambar.length) { el.textContent = 'Mengunggah gambar'; for (const q of L) { q.stem = await siUnggahGambar(q.stem, peta); q.stimulus = q.stimulus && await siUnggahGambar(q.stimulus, peta); if (Array.isArray(q.options)) q.options = await Promise.all(q.options.map((o) => siUnggahGambar(o, peta))); } }
  for (const q of L) { delete q._bs; delete q._jd; }
  for (let i = 0; i < L.length; i += 20) { el.textContent = `Menyimpan ${Math.min(i + 20, L.length)} dari ${L.length}`; await api('adm.qSave', { packet_id: D.p.packet.id, questions: L.slice(i, i + 20) }); n += Math.min(20, L.length - i); }
  closeModal(); toast(`${n} soal masuk ke paket${SI.tanpaDrive ? '. Google Drive belum tersambung, jadi gambar disimpan langsung di database' : ''}`); await route();
}, el);
// ---------- ekspor ----------
A.pkEkspor = () => modal('Ekspor soal', `<div class="sisrc ek"><button class="sisc" data-a="pkEksporX"><i class="xl">${ic('file-spreadsheet', 26)}</i><div><b>Excel (.xlsx)</b><span>Sama dengan template impor. Bisa disunting lalu diimpor lagi ke paket lain.</span></div></button>
  <button class="sisc" data-a="pkEksporW"><i class="wd">${ic('file-text', 26)}</i><div><b>Word (.docx)</b><span>Lengkap dengan gambar, kunci, dan pembahasan. Siap dicetak atau disunting.</span></div></button></div>
  <label class="ck"><input type="checkbox" id="ekk" checked> Sertakan kunci dan pembahasan</label>`, { wide: true });
const pkSoalEkspor = () => { const k = $('#ekk')?.checked !== false; return D.p.questions.map((q) => (k ? q : { ...q, answer: null, explain: null })); };
A.pkEksporX = (el) => guard(async () => { const p = D.p.packet, Q = pkSoalEkspor();
  saveBlob(siNamaFile('Soal') + '.xlsx', xlsx([{ name: 'Soal', cols: SI_KOLOM, dv: [[0, Object.values(SI_JENIS)]], rows: Q.map(siBarisExcel) }, { name: 'Petunjuk', cols: [['Jenis soal', 16], ['Kolom A sampai E', 36], ['Kolom atau pasangan', 40], ['Kunci', 50]], rows: SI_PETUNJUK }]));
  closeModal(); toast('Ekspor Excel selesai'); }, el);
A.pkEksporW = (el) => guard(async () => { const p = D.p.packet; el.querySelector('b').textContent = 'Menyiapkan dokumen...';
  saveBlob(siNamaFile('Soal') + '.docx', await docxSoal(p.title, `${p.subject || ''}${p.subject ? ' · ' : ''}${D.p.questions.length} soal · ${h(p.duration)} menit · ${S.info.school}`, pkSoalEkspor()));
  closeModal(); toast('Ekspor Word selesai'); }, el);
