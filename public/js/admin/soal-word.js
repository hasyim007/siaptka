// Soal dari dan ke Word (.docx): membaca lembar soal biasa (nomor, pilihan A-E, Kunci, Pembahasan), dan menulis template serta ekspor.
'use strict';
// ---------- ZIP: baca isi file .docx ----------
async function bukaZip(buf) {
  const v = new DataView(buf), u8 = new Uint8Array(buf); let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('File ini bukan dokumen Word (.docx). File .doc lama perlu disimpan ulang sebagai .docx dulu.');
  let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true), F = {};
  for (let i = 0; i < n; i++) { const nl = v.getUint16(p + 28, true); F[new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl))] = { m: v.getUint16(p + 10, true), s: v.getUint32(p + 20, true), o: v.getUint32(p + 42, true) }; p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
  const bytes = async (k) => { const f = F[k]; if (!f) return null; const st = f.o + 30 + v.getUint16(f.o + 26, true) + v.getUint16(f.o + 28, true), d = u8.subarray(st, st + f.s); return f.m ? new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) : d; };
  const xml = async (k) => { const b = await bytes(k); return b && new DOMParser().parseFromString(new TextDecoder().decode(b), 'text/xml'); };
  return { names: Object.keys(F), bytes, xml };
}
const W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const wA = (el, a) => el.getAttributeNS(W_NS, a) ?? el.getAttribute('w:' + a);
const kids = (el, tag) => [...el.childNodes].filter((x) => x.nodeType === 1 && x.localName === tag);
// ---------- rumus: TeX aplikasi <-> rumus Word (OMML) ----------
const M_NS = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
const TEX_SIM = { times: '×', div: '÷', cdot: '·', pm: '±', approx: '≈', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', circ: '°', pi: 'π', angle: '∠', triangle: '△', ldots: '...', dots: '...' };
const SIM_TEX = { '×': 'times', '÷': 'div', '·': 'cdot', '±': 'pm', '≈': 'approx', '≤': 'le', '≥': 'ge', '≠': 'ne', 'π': 'pi', '∠': 'angle', '△': 'triangle' };
// rumus Word -> TeX (pecahan, pangkat, akar, kurung); bagian lain diambil teksnya
function ommlTex(el) {
  if (el.nodeType !== 1) return ''; const t = el.localName, c = (n) => kids(el, n)[0], isi = (x) => (x ? gabungTex([...x.childNodes].map(ommlTex)) : '');
  if (/Pr$/.test(t) || t === 'deg') return '';
  if (t === 'r') { const pr = kids(el, 'rPr')[0], nor = pr && kids(pr, 'nor')[0], tx = kids(el, 't').map((x) => x.textContent).join('');
    if (nor && /[A-Za-z]{2}/.test(tx)) return `\\text{${tx.replace(/[{}]/g, '')}}`;
    let o = ''; const L = [...tx]; L.forEach((ch, i) => { if (SIM_TEX[ch]) o += `\\${SIM_TEX[ch]}` + (/[A-Za-z]/.test(L[i + 1] || '') ? ' ' : ''); else if (ch === '−') o += '-'; else if ('{}^_$'.includes(ch)) o += '\\' + ch; else if (ch === '\\') o += '/'; else o += ch; }); return o; }
  if (t === 'f') return `\\frac{${isi(c('num'))}}{${isi(c('den'))}}`;
  if (t === 'sSup') return `${isi(c('e'))}^{${isi(c('sup'))}}`; if (t === 'sSub') return `${isi(c('e'))}_{${isi(c('sub'))}}`; if (t === 'sSubSup') return `${isi(c('e'))}_{${isi(c('sub'))}}^{${isi(c('sup'))}}`;
  if (t === 'rad') return `\\sqrt{${isi(c('e'))}}`;
  if (t === 'd') { const pr = c('dPr'), ch = (n, d) => { const x = pr && kids(pr, n)[0]; return x ? (x.getAttributeNS(M_NS, 'val') ?? x.getAttribute('m:val') ?? d) : d; }; return ch('begChr', '(') + kids(el, 'e').map(isi).join(ch('sepChr', '|')) + ch('endChr', ')'); }
  return gabungTex([...el.childNodes].map(ommlTex));
}
const gabungTex = (L) => L.reduce((o, x) => o + (/\\[a-zA-Z]+$/.test(o) && /^[a-zA-Z]/.test(x) ? ' ' : '') + x, ''); // \times A, bukan \timesA
// TeX aplikasi -> rumus Word. Bentuk yang tidak dikenali dibiarkan sebagai teks $...$
function texOmml(src) {
  let i = 0; const R = (s, nor) => ({ txt: s, nor }), gagal = () => { throw new Error('tex'); };
  const arg = () => { while (src[i] === ' ') i++; if (src[i] === '{') { i++; const r = run('}'); if (src[i] !== '}') gagal(); i++; return r; } if (src[i] === '\\') return cmd(); if (i >= src.length) gagal(); return [R(src[i++])]; };
  const cmd = () => { i++; const m = /^[a-zA-Z]+/.exec(src.slice(i)); if (!m) { const ch = src[i++]; if ('%{}$_^&#'.includes(ch)) return [R(ch)]; if (',;: '.includes(ch)) return [R(' ')]; gagal(); } i += m[0].length; const n = m[0];
    if (n === 'frac' || n === 'dfrac' || n === 'tfrac') return [{ f: [arg(), arg()] }]; if (n === 'sqrt') return [{ rad: arg() }];
    if (n === 'text' || n === 'mathrm') return arg().map((x) => (x.txt != null ? R(x.txt, true) : x)); if (n === 'left' || n === 'right') return [];
    if (n === 'quad') return [R(' ')]; if (TEX_SIM[n]) return [R(TEX_SIM[n])]; gagal(); };
  const run = (end) => { const o = []; while (i < src.length && src[i] !== end) { const ch = src[i];
      if (ch === '\\') o.push(...cmd()); else if (ch === '^' || ch === '_') { i++; const a = arg(); let base = o.pop(); if (base?.txt != null && base.txt.length > 1) { o.push(R(base.txt.slice(0, -1), base.nor)); base = R(base.txt.slice(-1), base.nor); }
        if (ch === '^' && a.length === 1 && a[0].txt === '°') { if (base) o.push(base); o.push(R('°')); } else o.push({ [ch === '^' ? 'sup' : 'sub']: a, e: base ? [base] : [] }); }
      else if (ch === '{') { i++; o.push(...run('}')); if (src[i] !== '}') gagal(); i++; } else if (ch === '}') gagal(); else { o.push(R(ch)); i++; }
      // gabungkan huruf berurutan
      const a = o[o.length - 1], b = o[o.length - 2]; if (a?.txt != null && b?.txt != null && !!a.nor === !!b.nor && a.txt.length === 1 ) { o.pop(); b.txt += a.txt; } }
    return o; };
  const L = run(); if (i < src.length) gagal();
  const x = (L) => L.map((n) => n.txt != null ? `<m:r>${n.nor ? '<m:rPr><m:nor/></m:rPr>' : ''}<w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t xml:space="preserve">${xe(n.txt)}</m:t></m:r>`
    : n.f ? `<m:f><m:num>${x(n.f[0])}</m:num><m:den>${x(n.f[1])}</m:den></m:f>` : n.rad ? `<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/><m:e>${x(n.rad)}</m:e></m:rad>`
    : n.sup ? `<m:sSup><m:e>${x(n.e)}</m:e><m:sup>${x(n.sup)}</m:sup></m:sSup>` : `<m:sSub><m:e>${x(n.e)}</m:e><m:sub>${x(n.sub)}</m:sub></m:sSub>`).join('');
  return `<m:oMath>${x(L)}</m:oMath>`;
}
// ---------- baca dokumen menjadi daftar paragraf ----------
// teks paragraf dengan **tebal**, mulai dari huruf ke-"lewat" pada teks polosnya
function mdPara(p, lewat = 0) {
  if (!p.segs) return p.teks.slice(lewat); lewat = Math.max(0, lewat - (p.pre || 0)); let o = '', pos = 0;
  for (const g of p.segs) { let s = g.s; const akhir = pos + s.length; if (akhir <= lewat) { pos = akhir; continue; } if (pos < lewat) s = s.slice(lewat - pos); pos = akhir;
    if (g.u) { o += s.replace(/^(\s*)([\s\S]*?)(\s*)$/, (m, a, b, c) => (b ? `${a}[${b.replace(/[\[\]\n]/g, ' ')}](${g.u.replace(/[()\s]/g, encodeURIComponent)})${c}` : m)); continue; }
    const tanda = g.b ? '**' : g.i ? '\u0001' : ''; o += tanda ? s.split('\n').map((x) => { const m = x.match(/^(\s*)([\s\S]*?)(\s*)$/); return m[2] ? `${m[1]}${tanda}${m[2]}${tanda}${m[3]}` : x; }).join('\n') : s; }
  return o.replace(/\t+/g, ' ').replace(/\*\*(\s*)\*\*/g, '$1').replace(/\u0001(\s*)\u0001/g, '$1').replace(/\u0001/g, '*');
}
async function docxParagraf(buf, opsi = {}) {
  const z = await bukaZip(buf), doc = await z.xml('word/document.xml'); if (!doc) throw new Error('Isi dokumen Word tidak ditemukan.');
  const rels = {}, rx = await z.xml('word/_rels/document.xml.rels'); if (rx) for (const r of rx.getElementsByTagName('Relationship')) rels[r.getAttribute('Id')] = r.getAttribute('Target');
  const fmt = {}, nx = await z.xml('word/numbering.xml'); // numId -> ilvl -> format penomoran (decimal, upperLetter, ...)
  if (nx) { const ab = {}; for (const a of nx.getElementsByTagNameNS(W_NS, 'abstractNum')) { const L = {}; for (const l of kids(a, 'lvl')) L[wA(l, 'ilvl')] = wA(kids(l, 'numFmt')[0] || l, 'val') || 'decimal'; ab[wA(a, 'abstractNumId')] = L; }
    for (const n of nx.getElementsByTagNameNS(W_NS, 'num')) { const id = kids(n, 'abstractNumId')[0]; if (id) fmt[wA(n, 'numId')] = ab[wA(id, 'val')] || {}; } }
  const gambar = []; // { nama, mime, data }
  const omml = ommlTex;
  const out = [];
  const FIGKODE = /^\[\[\w+:[\s\S]*\]\]$/;
  const para = async (p) => {
    let teks = '', tebal = 0, semua = 0, ukuran = 0; const segs = []; // segs: potongan teks dengan tanda tebal, untuk **tebal**
    const tambah = (s, b, i, k) => { teks += s; segs.push({ s, b, i, k }); };
    const jalan = async (node) => {
      for (const el of node.childNodes) { if (el.nodeType !== 1) continue; const t = el.localName;
        if (t === 'r') { const pr = kids(el, 'rPr')[0], it = pr && kids(pr, 'i')[0] && !/^(0|false)$/.test(wA(kids(pr, 'i')[0], 'val') || ''), bb = pr && kids(pr, 'b')[0] && !/^(0|false)$/.test(wA(kids(pr, 'b')[0], 'val') || ''), u = pr && kids(pr, 'u')[0] && wA(kids(pr, 'u')[0], 'val') !== 'none', hl = pr && (kids(pr, 'highlight')[0] || kids(pr, 'shd')[0]);
          for (const x of el.childNodes) { if (x.nodeType !== 1) continue; let s = '', huruf = false;
            if (x.localName === 't') { s = x.textContent.replace(/\u00a0/g, ' '); huruf = true; } else if (x.localName === 'tab' || x.localName === 'ptab') s = '\t'; else if (x.localName === 'br' || x.localName === 'cr') s = '\n';
            else if (x.localName === 'drawing' || x.localName === 'pict' || x.localName === 'object') { const dp = x.getElementsByTagNameNS('*', 'docPr')[0], ket = ((dp && (dp.getAttribute('descr') || dp.getAttribute('title'))) || '').trim();
              if (FIGKODE.test(ket)) s = `\n${ket}\n`; // diagram buatan aplikasi: kembalikan kodenya
              else { const bl = x.getElementsByTagNameNS('*', 'blip')[0] || x.getElementsByTagNameNS('*', 'imagedata')[0]; const id = bl && (bl.getAttribute('r:embed') || bl.getAttribute('r:id') || [...bl.attributes].find((a) => a.localName === 'embed' || a.localName === 'id')?.value);
                if (id && rels[id]) { const nm = 'word/' + rels[id].replace(/^\.?\//, '').replace(/^word\//, ''), data = await z.bytes(nm); if (data) { const ext = nm.split('.').pop().toLowerCase(), mime = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', bmp: 'image/bmp', webp: 'image/webp' }[ext]; if (mime) { gambar.push({ nama: nm.split('/').pop(), mime, data, alt: /^(gambar|picture|image)\s*\d*$/i.test(ket) ? '' : ket.replace(/[\[\]\n]/g, ' ').slice(0, 120) }); s = `\n[[gambar:${gambar.length - 1}]]\n`; } } } } }
            if (huruf && !ukuran && s.trim()) { const z0 = pr && kids(pr, 'sz')[0]; ukuran = z0 ? +wA(z0, 'val') || 0 : -1; } tambah(s, bb && huruf, it && huruf, !!(bb || u || hl)); const nn = s.replace(/\s/g, '').length; semua += nn; if (bb || u || hl) tebal += nn; } }
        else if (t === 'oMath') { const x = omml(el).trim(); if (x) { tambah(`$${x}$`, false); semua += x.length; } } else if (t === 'oMathPara') await jalan(el);
        else if (t === 'hyperlink') { const rid = [...el.attributes].find((a) => a.localName === 'id')?.value, url = rid && rels[rid], a = segs.length; await jalan(el); // tautan -> satu potongan dengan alamatnya
          if (url && /^https:\/\//i.test(url) && segs.length > a) { const G = segs.splice(a); segs.push({ s: G.map((g) => g.s).join(''), b: G.every((g) => g.b), i: G.every((g) => g.i), k: G.some((g) => g.k), u: url }); } }
        else if (t === 'smartTag' || t === 'ins' || t === 'sdt' || t === 'sdtContent' || t === 'fldSimple') await jalan(el); } };
    await jalan(p);
    const pPr = kids(p, 'pPr')[0], np = pPr && kids(pPr, 'numPr')[0]; let num = null;
    if (np) { const id = wA(kids(np, 'numId')[0] || np, 'val'), lv = wA(kids(np, 'ilvl')[0] || np, 'val') || '0'; if (id && id !== '0') num = { id, lv, fmt: fmt[id]?.[lv] || 'decimal' }; }
    const st0 = pPr && kids(pPr, 'pStyle')[0], ol0 = pPr && kids(pPr, 'outlineLvl')[0];
    return { teks, segs, num, tebal: semua > 0 && tebal / semua >= 0.8, sty: st0 ? wA(st0, 'val') : '', ol: ol0 ? +wA(ol0, 'val') : null, sz: ukuran };
  };
  const tabelIsi = async (tbl) => { const R = []; for (const tr of kids(tbl, 'tr')) { const C = []; for (const tc of kids(tr, 'tc')) { const P = []; for (const p of kids(tc, 'p')) P.push(await para(p)); C.push(P); } R.push(C); } return R; };
  const blok = async (node) => { for (const el of node.childNodes) { if (el.nodeType !== 1) continue;
    if (el.localName === 'p') out.push(await para(el));
    else if (el.localName === 'tbl') { const R = await tabelIsi(el), P = R.flat(2), soalan = P.some((x) => RX.no.test(x.teks.trim()) || RX.pil.test(x.teks.trim()) || RX.kunci.test(x.teks.trim()));
      if (soalan) { for (const tr of kids(el, 'tr')) for (const tc of kids(tr, 'tc')) await blok(tc); } // lembar soal berbentuk tabel: dibaca per sel
      else { const sel = (C) => C.map((x) => mdPara(x)).join(' ').replace(/\s*\n\s*/g, ' ').replace(/\|/g, '/').trim(); const t = R.map((C, r) => `| ${C.map((c) => { const x = sel(c); return r ? x : x.replace(/^\*\*([^*]+)\*\*$/, '$1'); }).join(' | ')} |`).join('\n'); out.push({ teks: t, segs: [{ s: t, b: false }], tabel: true }); } } // tabel data -> tabel Markdown
    else if (el.localName === 'sdt') await blok(kids(el, 'sdtContent')[0] || el); } };
  await blok(doc.getElementsByTagNameNS(W_NS, 'body')[0] || doc.documentElement);
  if (opsi.materi) return { paragraf: out, gambar, fmt, styles: await z.xml('word/styles.xml') };
  // penomoran otomatis Word -> teks "1." dan "A." agar bisa dibaca seperti ketikan biasa
  const hit = {}; let nomor = 0;
  for (const x of out) { if (!x.num) continue; const angka = /decimal|ordinal|cardinal/i.test(x.num.fmt), huruf = /letter/i.test(x.num.fmt);
    if (angka && x.num.lv === '0') { nomor = (hit['q' + x.num.id] = (hit['q' + x.num.id] || 0) + 1); Object.keys(hit).forEach((k) => { if (k.startsWith('o')) delete hit[k]; }); x.teks = `${nomor}. ${x.teks}`; x.pre = `${nomor}. `.length; }
    else if (huruf || x.num.lv !== '0') { const k = 'o' + (huruf ? 'h' : x.num.id), i = (hit[k] = (hit[k] || 0) + 1); x.teks = `${String.fromCharCode(64 + Math.min(i, 26))}. ${x.teks}`; x.pre = 3; } }
  return { paragraf: out, gambar };
}
// ---------- paragraf -> soal (bentuk yang sama dengan baris Excel) ----------
const RX = { no: /^\s*(\d{1,3})\s*[.)](?:\s+|$)(.*)$/s, pil: /^\s*\(?([A-Ea-e])\s*[.)](?:\s+|$)(.*)$/s, kunci: /^\s*(kunci(\s*jawaban)?|jawaban(\s*benar)?)\s*[:=]\s*(.*)$/is, bahas: /^\s*(pembahasan|penjelasan)\s*[:=]\s*(.*)$/is, jenis: /^\s*(jenis(\s*soal)?|bentuk(\s*soal)?|tipe)\s*[:=]\s*(.*)$/is, baca: /^\s*(?:bacaan|teks\s*bacaan|stimulus|wacana)(?:\s*$|[^:\n]{0,50}:\s*(.*)$)/is, akhir: /^\s*\[?\s*akhir\s*(bacaan|teks|wacana)\s*\]?\s*$/i, kolom: /^\s*(kolom(\s*jawaban)?|pilihan\s*kolom|skala(\s*jawaban)?)\s*[:=]\s*(.*)$/is, pasang: /^\s*(pasangan(nya)?|lajur\s*kanan|kolom\s*kanan)\s*[:=]\s*(.*)$/is, ekor: /^(.*?)\s*\(\s*([^()]{1,30}?)\s*\)\s*$/s, sub: /^\s*(sub\s*-?\s*materi|topik)\s*[:=]\s*(.*)$/is, materi: /^\s*(materi|elemen)\s*[:=]\s*(.*)$/is, tingkat: /^\s*(tingkat(\s*kognitif)?|level)\s*[:=]\s*(.*)$/is };
const pisahKolom = (t) => { t = String(t || '').trim(); if (!t) return []; const L = t.includes('|') ? t.split('|') : / \/ /.test(t) ? t.split(' / ') : t.split(/\n+/); return L.map((x) => x.replace(/^\s*\d{1,2}\s*[.)]\s*/, '').trim()).filter(Boolean); };
// kunci satu baris pernyataan: nama kolom penuh, huruf depannya (jika tidak kembar), atau nomornya
function kolomKe(x, cols) { x = String(x).trim().toLowerCase(); if (!x) return -1; const C = cols.map((c) => c.toLowerCase()); let i = C.indexOf(x); if (i >= 0) return i;
  if (/^\d+$/.test(x) && +x >= 1 && +x <= C.length) return +x - 1; const dep = C.map((c) => c[0]); if (x.length === 1 && dep.filter((c) => c === x).length === 1) return dep.indexOf(x);
  i = C.findIndex((c) => c.startsWith(x)); return i >= 0 && C.filter((c) => c.startsWith(x)).length === 1 ? i : -1; }
const HEADING = (t) => t.length <= 60 && /[A-Z]{3}/.test(t) && !/[a-z]/.test(t.replace(/^[A-Za-z0-9]{1,4}[.)]\s*/, '')) && !/\.{3}|\?/.test(t);
const KOTAK = /^\s*([☐□◻▢○◯☑☒✓✔■◼●▣])\s*(.*)$/s, CENTANG = /[☑☒✓✔■◼●▣√vVxX]/;
// satu paragraf berisi beberapa pilihan, misalnya "A. 400<tab>B. 500<tab>C. 510" -> [{ k, a, z }] (posisi di teks)
function pilihanSebaris(t) {
  const M = [...t.matchAll(/(^|\t|\s{2,}|\s)\(?([A-Ea-e])[.)](?=\s|$)/g)].filter((m) => m.index === 0 || /\S/.test(t.slice(m.index + m[0].length).split(/\t|\s{2,}/)[0])).map((m) => ({ k: m[2].toUpperCase().charCodeAt(0) - 65, a: m.index + m[1].length, isi: m.index + m[0].length, jarak: m[1] }));
  if (!M.length || M[0].a !== 0) return null; const L = [M[0]];
  for (const m of M.slice(1)) { const last = L[L.length - 1]; if (m.k <= last.k) continue; if (/\t|\s{2,}/.test(m.jarak) || m.k === last.k + 1) L.push(m); }
  if (L.length > 1 && !L.slice(1).some((m) => /\t|\s{2,}/.test(m.jarak)) && L.some((m, i) => i && m.k !== L[i - 1].k + 1)) return [L[0]]; // spasi tunggal: hanya bila A, B, C, D berurutan
  return L.map((m, i) => ({ k: m.k, a: m.a, dari: m.isi, sampai: i + 1 < L.length ? L[i + 1].a : t.length }));
}
// tabel pernyataan | Benar | Salah | (centang boleh kosong) di dalam soal -> soal kategori
function tabelKategori(soal) {
  const B = soal.split(/\n{2,}/), j = B.map((b) => b.trim().split('\n').every((l) => l.trim()[0] === '|')).lastIndexOf(true); if (j < 0) return null;
  let R = B[j].trim().split('\n').map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim())); if (R.length < 3) return null;
  if (R.slice(1).every((c) => /^\d{1,2}[.)]?$/.test(c[0])) && R[0].length >= 4) R = R.map((c) => c.slice(1)); // kolom nomor
  const H = R[0], cols = H.slice(1), body = R.slice(1); if (cols.length < 2 || cols.length > 4 || cols.some((c) => !c || c.length > 24)) return null;
  if (!body.every((c) => c.length === H.length && c[0] && c.slice(1).every((x) => !x || (x.length <= 2 && CENTANG.test(x))))) return null;
  const tanda = body.map((c) => c.slice(1).findIndex((x) => x)), lengkap = tanda.every((i) => i >= 0);
  return { soal: B.filter((_, i) => i !== j).join('\n\n').trim(), cols, rows: body.map((c) => c[0]), kunci: lengkap ? tanda.map((i) => cols[i]).join(', ') : '' };
}
function wordSoal(paragraf) {
  const L = paragraf.map((p) => ({ ...p, raw: p.teks.replace(/\u00a0/g, ' '), teks: p.teks.replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').trim() })).filter((p) => p.teks);
  const rapi = (x) => x.replace(/\t+/g, ' ').replace(/[ \t]+\n/g, '\n').trim();
  // isi paragraf (dengan **tebal**) setelah label/nomor di depannya; "ekor" = teks polos bagian isi yang ditangkap regex
  const isi = (p, ekor) => { const lead = p.raw.length - p.raw.trimStart().length, lewat = lead + (p.raw.trim().length - String(ekor).length); return rapi(mdPara(p, Math.max(0, lewat))); };
  const penuh = (p) => rapi(mdPara(p));
  const tandai = (p) => { const M = Array(p.raw.length).fill(false); let pos = p.pre || 0; for (const g of p.segs || []) { for (let i = 0; i < g.s.length; i++) M[pos + i] = !!g.k; pos += g.s.length; } return M; }; // huruf tebal/bergaris/berwarna, untuk kunci
  const hasil = [], kunciAkhir = {}; let bacaan = null, mode = null, q = null, akhirNo = 0;
  const tutup = () => { if (q) hasil.push(q); q = null; };
  const soalBaru = (no, teks) => { tutup(); akhirNo = no; q = { no, soal: [teks], pil: [], tebal: [], kunci: '', bahas: '', jenis: '', kolom: '', pasang: false, kotak: false, bacaan: bacaan ? bacaan.join('\n\n') : '', tanda: false }; mode = 'soal'; };
  const pilih = (k, x, tb, bintangBoleh = true) => { const bintang = bintangBoleh && (x.match(/(?<!\*)\*(?!\*)/g) || []).length === 1 && /^\*(?!\*)|(?<!\*)\*$/.test(x); if (bintang) x = x.replace(/^\*(?!\*)\s*|\s*(?<!\*)\*$/g, ''); q.pil[k] = x; q.tebal[k] = tb || bintang; if (bintang) q.tanda = true; mode = 'pil'; };
  for (const p of L) {
    const t = p.teks; let m;
    if (mode === 'daftarKunci') { // KUNCI JAWABAN di akhir dokumen: "1. B  2. C", "1) A,C", atau tabel | 1 | B |
      const P = [...t.matchAll(/(?:^|[\s|])(\d{1,3})\s*[.):=|-]?\s*\|?\s*([A-Ea-e](?:\s*[,&]\s*[A-Ea-e])*|[BS](?:\s*,\s*[BS])+)(?=$|[\s|.,;])/g)];
      if (P.length) { for (const x of P) if (!kunciAkhir[x[1]]) kunciAkhir[x[1]] = x[2].toUpperCase().replace(/\s+/g, ''); continue; }
      if (t.length <= 60 || !RX.no.test(t)) continue; mode = null; } // baris lain di bagian kunci (judul, kunci isian) dilewati
    if (/^\s*kunci(\s*jawaban)?\s*(soal)?\s*:?\s*$/i.test(t)) { tutup(); mode = 'daftarKunci'; continue; }
    if (RX.akhir.test(t)) { tutup(); bacaan = null; mode = null; continue; }
    if ((m = t.match(RX.baca)) && !RX.no.test(t)) { tutup(); bacaan = m[1] ? [isi(p, m[1])] : []; mode = 'baca'; continue; }
    if ((m = t.match(RX.no))) { const no = +m[1];
      if (mode === 'pasangan' && q && no === (q.npas || 0) + 1) { q.kolom += (q.kolom ? ' | ' : '') + isi(p, m[2]); q.npas = no; continue; } // pasangan ditulis bernomor 1) 2) 3)
      const dekat = no > akhirNo && no <= akhirNo + 5;
      const baru = !q && mode !== 'baca' ? true : mode === 'baca' ? !akhirNo || no === akhirNo + 1 : mode === 'soal' ? dekat && !(q.daftar && no === q.daftar + 1) : dekat || no === 1;
      if (baru) { soalBaru(no, isi(p, m[2])); continue; }
      if (mode === 'soal') { if (q.daftar) { q.soal[q.soal.length - 1] += '\n' + penuh(p); q.daftar = no; continue; } q.daftar = no; } } // nomor yang tidak berurutan = daftar bernomor di dalam soal atau bacaan, bukan soal baru
    if (mode === 'baca') { bacaan.push(penuh(p)); continue; }
    if (!q) continue; // teks sebelum soal pertama (judul, petunjuk) dilewati
    if ((m = t.match(RX.kunci))) { q.kunci = m[4].trim(); mode = 'kunci'; continue; }
    if ((m = t.match(RX.bahas))) { q.bahas = isi(p, m[2]); mode = 'bahas'; continue; }
    if ((m = t.match(RX.jenis))) { q.jenis = m[4].trim(); continue; }
    if ((m = t.match(RX.sub))) { q.topik = m[2].trim(); continue; } if ((m = t.match(RX.materi)) && mode !== 'soal') { q.materi = m[2].trim(); continue; } if ((m = t.match(RX.tingkat))) { q.level = m[3].trim(); continue; }
    if ((m = t.match(RX.pasang))) { q.kolom = pisahKolom(m[3]).join(' | '); q.npas = pisahKolom(m[3]).length; q.pasang = true; mode = 'pasangan'; continue; }
    if ((m = t.match(RX.kolom))) { q.kolom = pisahKolom(m[4]).join(' | '); mode = 'kolom'; continue; }
    if (mode !== 'bahas' && (m = t.match(KOTAK)) && (mode === 'soal' || q.kotak)) { q.kotak = true; const k = q.pil.length; if (k < 5) pilih(k, isi(p, m[2]), /[☑☒✓✔■◼●▣]/.test(m[1]), false); if (/[☑☒✓✔■◼●▣]/.test(m[1])) q.tanda = true; continue; } // ☐ pilihan PG kompleks
    if (mode !== 'bahas' && RX.pil.test(t)) { const S = pilihanSebaris(t);
      if (S && !(S.length === 1 && HEADING(t)) && (mode === 'soal' ? S[0].k === 0 : S.every((o) => q.pil[o.k] == null))) { // pilihan berikutnya (boleh beberapa dalam satu baris)
        if (S.length === 1) { const x = t.match(RX.pil)[2]; pilih(S[0].k, p.tebal ? x.trim() : isi(p, x), p.tebal); }
        else { const M = tandai(p), lead = p.raw.length - p.raw.trimStart().length; for (const o of S) { const ruas = t.slice(o.dari, o.sampai), tb = M.slice(lead + o.dari, lead + o.sampai), n = [...ruas].filter((c) => /\S/.test(c)).length, nb = [...ruas].filter((c, i) => /\S/.test(c) && tb[i]).length; pilih(o.k, rapi(ruas), n > 0 && nb / n >= 0.8); } }
        continue; }
      if (mode !== 'soal') { tutup(); mode = null; continue; } } // "B. ISIAN SINGKAT" dan sejenisnya = judul bagian, bukan pilihan
    const romawi = /^\s*(I{1,3}|IV|VI{0,3}|IX|X)\s*[.)]\s/.test(t) && (/!\s*$/.test(t) || HEADING(t));
    if (mode !== 'bahas' && (romawi || (mode !== 'soal' && (HEADING(t) || (mode === 'pil' && /!\s*$/.test(t)))))) { tutup(); mode = null; continue; } // judul bagian dan petunjuk, misalnya "II. Isilah titik-titik ...!"
    if (mode === 'bahas') { q.bahas += '\n' + penuh(p); continue; }
    if (mode === 'pasangan') { q.kolom += (q.kolom ? ' | ' : '') + pisahKolom(t).join(' | '); continue; }
    const ujung = q.pil.length - 1;
    if (mode === 'pil' && /^\[\[(gambar:|\w+:)/.test(t)) { q.pil[ujung] = (q.pil[ujung] ?? '') + '\n' + t; continue; }
    if (mode === 'soal') q.soal.push(penuh(p)); else if (mode === 'pil') q.pil[ujung] = (q.pil[ujung] ?? '') + ' ' + (p.tebal ? t : penuh(p)); else if (mode === 'kunci') q.kunci += ' ' + t;
  }
  tutup();
  return hasil.map((q) => {
    const o = { no: q.no, jenis: q.jenis, bacaan: q.bacaan, soal: q.soal.join('\n\n').trim(), bahas: q.bahas.trim(), kunci: q.kunci.replace(/\s+/g, ' ').trim(), kolom: q.kolom, materi: q.materi || '', level: q.level || '', topik: q.topik || '' };
    q.pil = Array.from(q.pil, (x) => x ?? ''); q.tebal = Array.from(q.pil, (x, i) => !!q.tebal[i]);
    const tk = !q.pil.length && !q.kolom && tabelKategori(o.soal); if (tk) { o.soal = tk.soal; q.pil = tk.rows; q.kolom = o.kolom = tk.cols.join(' | '); q.tebal = []; if (!o.kunci && tk.kunci) { o.kunci = tk.kunci; o.tanda = true; } if (!o.jenis) o.jenis = 'Benar-Salah'; }
    if (!o.kunci && q.pil.length >= 2 && kunciAkhir[q.no] && !hasil.slice(0, hasil.indexOf(q)).some((r) => r.no === q.no && r.pil.length >= 2)) { o.kunci = kunciAkhir[q.no]; o.dariAkhir = true; }
    let pil = q.pil, kunciEkor = null; const cols = pisahKolom(q.kolom);
    // pernyataan benar-salah yang kuncinya ditulis di ujung: "(B)", "(S)", atau nama kolom, misalnya "(Sesuai)"
    if (pil.length && !q.pasang) { const E = pil.map((x) => x.match(RX.ekor)), C = cols.length >= 2 ? cols : ['Benar', 'Salah'];
      if (E.every((e) => e && kolomKe(e[2], C) >= 0) && (cols.length >= 2 || E.every((e) => /^(b|s|benar|salah)$/i.test(e[2])))) { kunciEkor = E.map((e) => C[kolomKe(e[2], C)]); pil = E.map((e) => e[1].trim()); if (!o.jenis) o.jenis = 'Benar-Salah'; } }
    ['a', 'b', 'c', 'd', 'e'].forEach((k, i) => { o[k] = pil[i] ?? ''; });
    if (!o.kunci && kunciEkor) o.kunci = cols.length >= 2 ? kunciEkor.join(', ') : kunciEkor.map((x) => x[0]).join(','); o.sumber = o.kunci ? (o.tanda ? 'tanda' : 'file') : '';
    if (!o.kunci && pil.length >= 2 && !q.pasang && !cols.length) { const T = q.tebal.map((x, i) => (x ? i : -1)).filter((i) => i >= 0); if (T.length && T.length < pil.length) { o.kunci = T.map((i) => 'ABCDE'[i]).join(','); o.sumber = q.tanda ? 'tanda' : 'tebal'; } }
    if (!o.jenis) { if (q.pasang) o.jenis = 'Menjodohkan'; else if (q.kotak) o.jenis = 'PG Kompleks'; else if (cols.length >= 2) o.jenis = !o.kunci && cols.length >= 3 ? 'Skala' : 'Benar-Salah'; else if (pil.length >= 2) o.jenis = /[,;&]|\bdan\b/i.test(o.kunci) && o.kunci.replace(/[^A-Ea-e]/g, '').length > 1 ? 'PG Kompleks' : /^\s*[BS]\s*([,;]\s*[BS]\s*)+$/i.test(o.kunci) ? 'Benar-Salah' : 'PG'; else o.jenis = /\.{3,}|…|_{3,}/.test(o.soal) || (o.kunci && o.kunci.length <= 40) ? 'Isian' : 'Uraian'; }
    o.lebih = pil.length > 5 ? `Ada ${pil.length} pilihan. Hanya A sampai E yang dipakai.` : '';
    return o;
  });
}
// ---------- menulis .docx ----------
const xe = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wRun = (t, o = {}) => String(t).split('\n').map((x, i) => `${i ? '<w:r><w:br/></w:r>' : ''}<w:r>${o.b || o.i || o.c || o.sz ? `<w:rPr>${o.b ? '<w:b/>' : ''}${o.i ? '<w:i/>' : ''}${o.c ? `<w:color w:val="${o.c}"/>` : ''}${o.sz ? `<w:sz w:val="${o.sz}"/>` : ''}</w:rPr>` : ''}<w:t xml:space="preserve">${xe(x)}</w:t></w:r>`).join('');
const wMd0 = (t, o = {}) => String(t).split(/(\*\*[^*\n]+\*\*|(?<![\w*])\*(?![\s*])[^*\n]+?\*(?![\w*]))/).map((x) => (/^\*\*[^*]+\*\*$/.test(x) ? wRun(x.slice(2, -2), { ...o, b: true }) : /^\*[^*]+\*$/.test(x) ? wRun(x.slice(1, -1), { ...o, i: true }) : x ? wRun(x, o) : '')).join('');  // **tebal** menjadi huruf tebal
// $rumus$ -> rumus Word. Tanda = di awal rumus ditulis di luar rumus karena LibreOffice membuangnya
const wMd = (t, o = {}) => String(t).split(/(\$[^$\n]+\$)/).map((x) => { if (/^\$[^$]+\$$/.test(x)) { let t = x.slice(1, -1), awal = ''; const m = /^\s*(=|\+|\\times|\\div|×|÷)\s*/.exec(t); if (m && t.slice(m[0].length).trim()) { awal = wRun((TEX_SIM[m[1].slice(1)] || m[1]) + ' ', o); t = t.slice(m[0].length); } try { return awal + texOmml(t); } catch { return wRun(x, o); } } return wMd0(x, o); }).join(''); // **tebal**, *miring*, dan $rumus$
const wP = (isi, o = {}) => `<w:p><w:pPr>${o.st ? `<w:pStyle w:val="${o.st}"/>` : ''}<w:spacing w:before="${o.sb ?? 0}" w:after="${o.sa ?? 80}"/>${o.ind ? `<w:ind w:left="${o.ind}" w:hanging="${o.hang || 0}"/>` : ''}${o.shd ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.shd}"/>` : ''}${o.jc ? `<w:jc w:val="${o.jc}"/>` : ''}</w:pPr>${isi}</w:p>`;
function docxBuat(blok, judul) { // blok: [{ p: xml }] atau [{ img: { data(png), w, h } }]
  const media = []; let body = '';
  for (const b of blok) { if (b.img) { const i = media.push(b.img), cx = Math.round(b.img.w * 9525), cy = Math.round(b.img.h * 9525);
      body += wP(`<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${i}" name="Gambar ${i}"${b.img.descr ? ` descr="${xe(b.img.descr)}"` : ''}/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${i}" name="gambar${i}.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rImg${i}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`, { ind: b.ind, sa: 120 }); }
    else body += b.p; }
  const enc = (s) => new TextEncoder().encode(s);
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="${W_NS}" xmlns:m="${M_NS}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="${W_NS}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="23"/><w:lang w:val="id-ID"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="Judul"><w:name w:val="Title"/><w:rPr><w:b/><w:color w:val="0A3D91"/><w:sz w:val="34"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Judul1"><w:name w:val="heading 1"/><w:pPr><w:keepNext/><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:color w:val="0A3D91"/><w:sz w:val="32"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Judul3"><w:name w:val="heading 3"/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:b/><w:color w:val="26304F"/><w:sz w:val="24"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Sub"><w:name w:val="heading 2"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="80"/></w:pPr><w:rPr><w:b/><w:color w:val="0A3D91"/><w:sz w:val="26"/></w:rPr></w:style></w:styles>`;
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rSt" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>${media.map((_, i) => `<Relationship Id="rImg${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/gambar${i + 1}.png"/>`).join('')}</Relationships>`;
  const files = [['[Content_Types].xml', enc(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`)],
    ['_rels/.rels', enc(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`)],
    ['docProps/core.xml', enc(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${xe(judul)}</dc:title><dc:creator>${xe(S.info?.app || 'SIAP TKA')}</dc:creator></cp:coreProperties>`)],
    ['word/document.xml', enc(doc)], ['word/styles.xml', enc(styles)], ['word/_rels/document.xml.rels', enc(rels)], ...media.map((m, i) => [`word/media/gambar${i + 1}.png`, m.data])];
  return zipStore(files);
}
async function gambarPng(src, maks = 430) { // gambar apa pun -> PNG untuk Word (lebar maksimal sekitar 11,5 cm)
  const bm = await createImageBitmap(await (await fetch(src)).blob()), k = Math.min(1, maks / bm.width), c = document.createElement('canvas'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
  c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height); const b = await new Promise((r) => c.toBlob(r, 'image/png')); return { data: new Uint8Array(await b.arrayBuffer()), w: c.width, h: c.height };
}
// diagram aplikasi ([[batang: ...]], [[pecahan: ...]], ...) -> gambar PNG. Kodenya disimpan di keterangan gambar agar bisa diimpor lagi.
async function figPng(kode) {
  const box = document.createElement('div'); box.className = 'prose'; box.style.cssText = 'position:fixed;left:-9999px;top:0;width:460px;background:#fff;color:#26304f;font:14px Jakarta,sans-serif;padding:6px';
  box.innerHTML = md(kode); document.body.append(box);
  try { const f = box.firstElementChild; if (!f || f.tagName !== 'FIGURE') throw new Error('bukan gambar');
    const r = f.getBoundingClientRect(), W = Math.ceil(r.width), H = Math.ceil(r.height), skala = 2;
    const css = `*{box-sizing:border-box;margin:0}figure{font:14px sans-serif;color:#26304f;width:${W}px}figcaption{font-weight:700;margin-bottom:8px}svg{display:inline-block}svg text{font:13px sans-serif;fill:#26304f}figure>svg{width:100%;height:auto}table{border-collapse:collapse}th{text-align:left;padding:4px 10px 4px 0;font-weight:600}td{padding:2px 0}p{margin-top:8px}`;
    const xhtml = new XMLSerializer().serializeToString(f);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * skala}" height="${H * skala}"><foreignObject width="${W}" height="${H}" transform="scale(${skala})"><div xmlns="http://www.w3.org/1999/xhtml"><style>${css}</style>${xhtml}</div></foreignObject></svg>`;
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
    const c = document.createElement('canvas'); c.width = W * skala; c.height = H * skala; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0);
    const b = await new Promise((ok) => c.toBlob(ok, 'image/png')); return { data: new Uint8Array(await b.arrayBuffer()), w: Math.min(430, W), h: Math.round(H * Math.min(430, W) / W), descr: kode };
  } finally { box.remove(); }
}
// tabel Markdown | a | b | -> tabel Word (baris pertama tebal)
function wTabel(baris, o = {}) {
  const R = baris.map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim())).filter((c) => !c.every((x) => /^:?-{2,}:?$/.test(x))), n = Math.max(...R.map((c) => c.length));
  const tc = (t, i) => `<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/>${i ? '' : '<w:shd w:val="clear" w:color="auto" w:fill="EEF3FA"/>'}<w:tcMar><w:top w:w="40" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tcMar></w:tcPr>${wP(wMd(t, i ? {} : { b: true }), { sa: 0 })}</w:tc>`;
  const bd = (k) => `<w:${k} w:val="single" w:sz="4" w:space="0" w:color="B8C4D6"/>`;
  return `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>${o.ind ? `<w:tblInd w:w="${o.ind}" w:type="dxa"/>` : ''}<w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(bd).join('')}</w:tblBorders><w:tblLook w:val="04A0"/></w:tblPr><w:tblGrid>${'<w:gridCol/>'.repeat(n)}</w:tblGrid>${R.map((c, i) => `<w:tr>${Array.from({ length: n }, (_, j) => tc(c[j] ?? '', i)).join('')}</w:tr>`).join('')}</w:tbl>${wP('', { sa: 40 })}`;
}
// teks soal (Markdown aplikasi) -> blok Word: paragraf, tabel, gambar, diagram. "awal" = teks di depan paragraf pertama (nomor soal, huruf pilihan)
async function wTeks(t, o = {}, awal = '') {
  const out = [], gb = async (u, alt) => { try { return { img: { ...(await gambarPng(u)), descr: alt && !/^gambar$/i.test(alt) ? alt : '' }, ind: o.ind }; } catch { return { p: wP(wRun('[gambar]', { i: true, c: '888888' }), o) }; } };
  let tulis = [], pertama = true;
  const teks = () => { if (!tulis.length) return; out.push({ p: wP((pertama ? awal : '') + wMd(tulis.join('\n'), o.run), o) }); pertama = false; tulis = []; };
  const kosong = () => { if (pertama && awal) { out.push({ p: wP(awal, o) }); pertama = false; } };
  for (const bag of String(t || '').replace(/\r/g, '').split(/\n{2,}/)) { const L = bag.split('\n');
    for (let i = 0; i < L.length; i++) { const s = L[i].trim(); let m;
      if (s[0] === '|') { teks(); kosong(); const T = []; while (i < L.length && L[i].trim()[0] === '|') T.push(L[i++]); i--; out.push({ p: wTabel(T, o) }); continue; }
      if ((m = /^\[\[(\w+):(.*)\]\]$/.exec(s)) && Object.hasOwn(FIG, m[1]) && m[1] !== 'video') { teks(); kosong(); try { out.push({ img: await figPng(s), ind: o.ind }); } catch { out.push({ p: wP(wRun(s, { c: '5B6475' }), o) }); } continue; }
      if ((m = /^!\[([^\]]*)\]\(([^)\s]+)[^)]*\)$/.exec(s))) { teks(); kosong(); out.push(await gb(m[2], m[1])); continue; }
      tulis.push(L[i]); }
    teks(); }
  kosong(); return out;
}
const WJ = { pg: 'PG', mcma: 'PG Kompleks', kategori: 'Benar-Salah', isian: 'Isian', uraian: 'Uraian', skala: 'Skala', jodoh: 'Menjodohkan' };
const BS0 = (c) => !c || (c.length === 2 && c[0] === 'Benar' && c[1] === 'Salah');
// kunci dalam bentuk tulisan untuk Word dan Excel
function kunciTeks(q) { const a = q.answer; if (a == null) return '';
  if (q.type === 'pg') return 'ABCDE'[a] || ''; if (q.type === 'mcma') return [].concat(a).map((i) => 'ABCDE'[i]).join(',');
  if (q.type === 'kategori') return BS0(q.options?.cols) ? [].concat(a).map((c) => (c ? 'S' : 'B')).join(',') : [].concat(a).map((c) => q.options.cols[c]).join(', ');
  if (q.type === 'jodoh') return [].concat(a).map((r, i) => `${'ABCDE'[i]}-${r + 1}`).join(', ');
  if (q.type === 'isian') return [].concat(a).join('; '); if (q.type === 'uraian') return String(a || ''); return ''; }
function kolomTeks(q) { if (q.type === 'jodoh') return (q.options?.right || []).join(' | '); if (q.type === 'skala' || (q.type === 'kategori' && !BS0(q.options?.cols))) return (q.options?.cols || []).join(' | '); return ''; }
async function docxSoal(judul, sub, Q, petunjuk) { // Q: soal dalam bentuk aplikasi
  const B = [{ p: wP(wRun(judul), { st: 'Judul', sa: 60 }) }]; if (sub) B.push({ p: wP(wRun(sub, { c: '5B6475' }), { sa: 200 }) });
  if (petunjuk) for (const t of petunjuk) B.push({ p: wP(wMd(t, { c: '334155' }), { shd: 'EEF4FF', sa: 40, ind: 120 }) });
  const label = (k, v, c = '5B6475') => wP(wRun(k + ': ', { b: true, c }) + wRun(v, { c }), { ind: 360, sa: 40 });
  let bacaan = null, n = 0;
  for (const q of Q) {
    if ((q.stimulus || null) !== bacaan) { if (bacaan) B.push({ p: wP(wRun('Akhir bacaan', { i: true, c: '5B6475' }), { sb: 60, sa: 160 }) }); bacaan = q.stimulus || null;
      if (bacaan) { B.push({ p: wP(wRun('Bacaan:', { b: true, c: '0A3D91' }), { sb: 200, sa: 40 }) }); B.push(...await wTeks(bacaan, { shd: 'F6F8FC' })); } }
    n++; B.push(...await wTeks(q.stem, { sb: 160, ind: 360, hang: 360 }, wRun(`${n}. `, { b: true })));
    if (q.type !== 'pg') B.push({ p: label('Jenis', WJ[q.type] || q.type) });
    const kol = kolomTeks(q); if (kol && q.type !== 'jodoh') B.push({ p: label('Kolom', kol) });
    const O = Array.isArray(q.options) ? q.options : q.options?.rows || q.options?.left || [];
    for (const [i, x] of O.entries()) B.push(...await wTeks(x, { ind: 720, hang: 360, sa: 20 }, wRun(`${'ABCDE'[i]}. `)));
    if (q.type === 'jodoh') B.push({ p: wP(wRun('Pasangan: ', { b: true }) + wRun(q.options.right.map((r, i) => `${i + 1}) ${r}`).join(' | ')), { ind: 360, sb: 60, sa: 40 }) });
    const k = kunciTeks(q); if (k) B.push({ p: label('Kunci', k, '0A7A45') });
    if (q.topic) B.push({ p: label('Submateri', q.topic) }); if (q.element) B.push({ p: label('Materi', q.element) }); if (q.level) B.push({ p: label('Tingkat', q.level) });
    if (q.explain) B.push({ p: wP(wRun('Pembahasan: ', { b: true, c: '5B6475' }) + wMd(q.explain, { c: '5B6475' }), { ind: 360 }) });
  }
  if (bacaan) B.push({ p: wP(wRun('Akhir bacaan', { i: true, c: '5B6475' }), { sb: 60 }) });
  return docxBuat(B, judul);
}
