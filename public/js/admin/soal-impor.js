// Impor soal dari Excel: unduh template, isi, unggah, periksa per baris, lalu simpan ke paket yang sedang dibuka.
'use strict';
const SI = { rows: [] };
const SI_JENIS = { pg: 'PG', mcma: 'PG Kompleks', kategori: 'Benar-Salah', isian: 'Isian', uraian: 'Uraian', skala: 'Skala' };
const SI_HEAD = { jenis: 'jenis', 'bentuk soal': 'jenis', bacaan: 'bacaan', stimulus: 'bacaan', pertanyaan: 'soal', soal: 'soal', a: 'a', b: 'b', c: 'c', d: 'd', e: 'e', kunci: 'kunci', 'kunci jawaban': 'kunci', jawaban: 'kunci', pembahasan: 'bahas', materi: 'materi', elemen: 'materi', 'materi/elemen': 'materi', level: 'level', 'level kognitif': 'level', topik: 'topik', konteks: 'topik' };
const siJenis = (v) => { v = String(v || '').trim().toLowerCase().replace(/\s+/g, ' '); if (!v || /^(pg|pilihan ganda)$/.test(v)) return 'pg'; if (/kompleks|^pgk$|mcma/.test(v)) return 'mcma'; if (/benar|salah|^bs$/.test(v)) return 'kategori'; if (/isian|singkat/.test(v)) return 'isian'; if (/uraian|esai|essay/.test(v)) return 'uraian'; if (/skala|survei|likert/.test(v)) return 'skala'; return null; };
const siHuruf = (v) => { v = String(v).trim().toUpperCase(); return /^[A-E]$/.test(v) ? v.charCodeAt(0) - 65 : /^[1-5]$/.test(v) ? +v - 1 : -1; };
// satu baris Excel menjadi satu soal dalam bentuk yang sama dengan formulir soal
function siBaris(o) {
  const t = siJenis(o.jenis); if (!t) return [null, `Jenis "${o.jenis}" tidak dikenal. Pakai PG, PG Kompleks, Benar-Salah, Isian, Uraian, atau Skala.`];
  if (!o.soal) return [null, 'Kolom Pertanyaan kosong.'];
  const pil = ['a', 'b', 'c', 'd', 'e'].map((k) => o[k]).filter((x) => x !== ''), k = String(o.kunci || '').trim();
  const q = { type: t, stem: o.soal, stimulus: o.bacaan || null, explain: o.bahas || null, element: o.materi || null, level: o.level || null, topic: o.topik || null };
  if (t === 'pg') { if (pil.length < 2) return [null, 'Pilihan jawaban minimal A dan B.']; const i = siHuruf(k); if (i < 0 || i >= pil.length) return [null, `Kunci "${k}" tidak cocok. Isi satu huruf, misalnya C.`]; q.options = pil; q.answer = i; }
  else if (t === 'mcma') { if (pil.length < 2) return [null, 'Pilihan jawaban minimal A dan B.']; const L = k.split(/[^A-Ea-e1-5]+/).filter(Boolean).map(siHuruf); if (!L.length || L.some((i) => i < 0 || i >= pil.length)) return [null, `Kunci "${k}" tidak cocok. Isi huruf yang benar, misalnya A,C.`]; q.options = pil; q.answer = [...new Set(L)].sort(); }
  else if (t === 'kategori') { if (!pil.length) return [null, 'Tulis pernyataan di kolom A sampai E.']; const L = k.split(/[^A-Za-z]+/).filter(Boolean).map((x) => (/^b/i.test(x) ? 0 : /^s/i.test(x) ? 1 : -1)); if (L.length !== pil.length || L.includes(-1)) return [null, `Kunci "${k}" harus ${pil.length} jawaban B atau S berurutan, misalnya B,S,B.`]; q.options = { cols: ['Benar', 'Salah'], rows: pil }; q.answer = L; }
  else if (t === 'isian') { const L = k.split(';').map((x) => x.trim()).filter(Boolean); if (!L.length) return [null, 'Isi kunci jawaban. Beberapa jawaban benar dipisah titik koma.']; q.options = null; q.answer = L; }
  else if (t === 'uraian') { q.options = null; q.answer = k; }
  else { if (!pil.length) return [null, 'Tulis pernyataan survei di kolom A sampai E.']; q.options = { cols: ['Tidak Pernah', 'Jarang', 'Sering', 'Selalu'], rows: pil }; q.answer = null; }
  return [q, ''];
}
function siParse(rows) {
  rows = rows.filter((r) => r.some((c) => String(c ?? '').trim())); const hi = rows.findIndex((r) => r.some((c) => SI_HEAD[String(c).trim().toLowerCase()] === 'soal'));
  if (hi < 0) { SI.rows = []; $('#sipv').innerHTML = '<div class="note bad">Baris judul dengan kolom <b>Pertanyaan</b> tidak ditemukan. Pakai template supaya kolomnya cocok.</div>'; $('#sigo').disabled = true; return; }
  const hd = rows[hi].map((c) => SI_HEAD[String(c).trim().toLowerCase()]); let grp = null, lastB = null, n = 0;
  SI.rows = rows.slice(hi + 1).map((r, i) => { const o = { no: hi + i + 2 }; ['jenis', 'bacaan', 'soal', 'a', 'b', 'c', 'd', 'e', 'kunci', 'bahas', 'materi', 'level', 'topik'].forEach((k) => { o[k] = ''; }); hd.forEach((k, j) => { if (k) o[k] = String(r[j] ?? '').trim(); }); const [q, err] = siBaris(o);
    if (q && q.stimulus) { if (q.stimulus !== lastB) { lastB = q.stimulus; grp = 'b' + Date.now().toString(36) + n++; } q.grp = grp; } else lastB = null; // bacaan sama berurutan = satu grup soal
    return { o, q, err }; });
  const ok = SI.rows.filter((x) => x.q).length, bad = SI.rows.length - ok;
  $('#sipv').innerHTML = `<p class="sist"><span class="tag ok">${ok} soal siap</span>${bad ? ` <span class="tag no">${bad} baris perlu diperbaiki</span>` : ''}</p><div class="tw sitw"><table class="lt sm"><thead><tr><th>Baris</th><th>Jenis</th><th>Pertanyaan</th><th>Kunci</th><th>Status</th></tr></thead><tbody>${SI.rows.map((x) => `<tr class="${x.q ? '' : 'off'}"><td>${x.o.no}</td><td>${x.q ? SI_JENIS[x.q.type] : h(x.o.jenis || '-')}</td><td>${h(x.o.soal.slice(0, 90))}${x.q?.grp ? ' <small>(bacaan)</small>' : ''}</td><td>${h(x.o.kunci)}</td><td>${x.q ? '<span class="tag ok">Siap</span>' : `<span class="tag no">${h(x.err)}</span>`}</td></tr>`).join('')}</tbody></table></div>`;
  const g = $('#sigo'); g.disabled = !ok; g.textContent = ok ? `Simpan ${ok} soal ke paket ini` : 'Belum ada soal yang siap';
}
A.siOpen = () => { SI.rows = []; modal('Impor soal dari Excel', `<ol class="isp"><li><b>Unduh template</b><span>Satu baris untuk satu soal. Lembar Petunjuk menjelaskan cara mengisi tiap jenis soal.</span><button class="btn ghost sm" data-a="siTpl">${ic('file-spreadsheet', 16)}Unduh template</button></li><li><b>Isi soalnya</b><span>Salin dari file Word atau Excel yang sudah ada. Bacaan yang sama untuk beberapa soal cukup disalin ke tiap barisnya.</span></li><li><b>Unggah, periksa, simpan</b><span>Baris yang belum benar ditandai merah dan tidak ikut disimpan.</span></li></ol>
  <label class="drop" id="sidrop">${ic('cloud-upload', 34)}<b>Seret file Excel ke sini</b><span>atau klik untuk memilih file</span><input type="file" accept=".xlsx,.csv" data-c="siFile"></label>
  <details class="pst"><summary>Atau tempel tabel dari Excel</summary><textarea rows="5" data-i="siText" placeholder="Salin tabel di Excel termasuk baris judulnya, lalu tempel di sini" aria-label="Tempel tabel soal"></textarea></details><div id="sipv"></div>`, { wide: true, foot: '<button class="btn ghost" data-a="close">Batal</button><button class="btn" id="sigo" data-a="siGo" disabled>Pilih file dulu</button>' });
  const z = $('#sidrop'); ['dragenter', 'dragover'].forEach((e) => z.addEventListener(e, (ev) => { ev.preventDefault(); z.classList.add('on'); })); ['dragleave', 'drop'].forEach((e) => z.addEventListener(e, (ev) => { ev.preventDefault(); z.classList.remove('on'); if (e === 'drop' && ev.dataTransfer.files[0]) siLoad(ev.dataTransfer.files[0]); }));
};
const siLoad = (f) => guard(async () => { $('#sidrop b').textContent = f.name; siParse(/\.xlsx$/i.test(f.name) ? await xlsxRows(await f.arrayBuffer()) : csvRows((await f.text()).replace(/^\ufeff/, ''))); });
C.siFile = (el) => { if (el.files[0]) siLoad(el.files[0]); };
C.siText = (el) => { if (el.value.trim()) siParse(csvRows(el.value.trim())); };
A.siTpl = () => {
  const p = D.p?.packet || {}, svy = p.kind === 'survei', blank = Array.from({ length: 50 }, () => Array(12).fill(''));
  const contoh = svy ? [['Skala', '', 'Seberapa sering kamu mengalami hal berikut di sekolah?', 'Teman membantuku saat kesulitan', 'Guru menyapaku dengan ramah', '', '', '', '', '', 'Iklim sekolah', '', '']]
    : [['PG', '', 'Hasil dari 125 + 375 adalah ....', '400', '500', '510', '600', '', 'B', '125 + 375 = 500', 'Bilangan', 'Pemahaman'],
      ['PG Kompleks', '', 'Manakah bilangan prima? Pilih semua yang benar.', '2', '9', '11', '15', '', 'A,C', '2 dan 11 hanya habis dibagi 1 dan dirinya sendiri.', 'Bilangan', 'Penerapan'],
      ['Benar-Salah', '', 'Tentukan benar atau salah setiap pernyataan.', '1/2 = 2/4', '0,5 lebih kecil dari 0,25', '3/4 = 0,75', '', '', 'B,S,B', '', 'Bilangan', 'Penalaran'],
      ['Isian', '', 'KPK dari 6 dan 8 adalah ....', '', '', '', '', '', '24', '', 'Bilangan', 'Penerapan'],
      ['PG', 'Rina menanam 12 pohon cabai. Setiap pohon menghasilkan 15 buah.', 'Berapa banyak buah cabai seluruhnya?', '27', '150', '180', '200', '', 'C', '12 x 15 = 180', 'Bilangan', 'Penerapan'],
      ['PG', 'Rina menanam 12 pohon cabai. Setiap pohon menghasilkan 15 buah.', 'Jika 30 buah dimakan burung, sisa cabai ada ....', '150', '160', '170', '210', '', 'A', '180 - 30 = 150', 'Bilangan', 'Penalaran'],
      ['Uraian', '', 'Jelaskan cara mencari luas persegi panjang.', '', '', '', '', '', 'Panjang dikali lebar', '', 'Geometri', 'Pemahaman']];
  saveBlob(`Template-Impor-Soal${p.title ? '-' + p.title.replace(/[^\w ]+/g, '').slice(0, 30) : ''}.xlsx`, xlsx([
    { name: 'Soal', cols: [['Jenis', 14], ['Bacaan', 34], ['Pertanyaan', 46], ['A', 18], ['B', 18], ['C', 18], ['D', 18], ['E', 14], ['Kunci', 10], ['Pembahasan', 34], ['Materi', 16], ['Level', 13]], dv: [[0, Object.values(SI_JENIS)], [11, ['Pemahaman', 'Penerapan', 'Penalaran']]], rows: [...contoh, ...blank] },
    { name: 'Petunjuk', cols: [['Jenis soal', 16], ['Kolom A sampai E', 40], ['Kunci', 44]], rows: [
      ['PG', 'Pilihan jawaban (minimal A dan B)', 'Satu huruf, misalnya C'],
      ['PG Kompleks', 'Pilihan jawaban', 'Semua huruf yang benar, dipisah koma, misalnya A,C'],
      ['Benar-Salah', 'Pernyataan yang dinilai benar atau salah', 'B atau S untuk tiap pernyataan berurutan, misalnya B,S,B'],
      ['Isian', 'Dikosongkan', 'Jawaban benar. Jika ada beberapa, pisahkan dengan titik koma, misalnya 24;dua puluh empat'],
      ['Uraian', 'Dikosongkan', 'Contoh jawaban atau rubrik untuk guru (dinilai manual)'],
      ['Skala', 'Pernyataan survei', 'Dikosongkan. Pilihan jawabannya Tidak Pernah, Jarang, Sering, Selalu'],
      ['Bacaan', 'Teks bacaan atau cerita (boleh kosong)', 'Beberapa soal berurutan dengan bacaan yang sama otomatis menjadi satu grup soal'],
      ['Lainnya', 'Pembahasan, Materi, Level boleh kosong', 'Hapus baris contoh sebelum mengunggah, atau biarkan jika ingin ikut tersimpan']] }]));
};
A.siGo = (el) => guard(async () => {
  const L = SI.rows.filter((x) => x.q).map((x) => x.q); let n = 0;
  for (let i = 0; i < L.length; i += 20) { el.textContent = `Menyimpan ${Math.min(i + 20, L.length)} dari ${L.length}`; await api('adm.qSave', { packet_id: D.p.packet.id, questions: L.slice(i, i + 20) }); n += Math.min(20, L.length - i); }
  closeModal(); toast(`${n} soal masuk ke paket`); await route();
}, el);
