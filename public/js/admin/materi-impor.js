// Impor materi LMS dari Word (.docx) dan PowerPoint (.pptx): judul menjadi bab dan langkah, gambar, tabel, rumus, dan link video ikut.
'use strict';
const MI = { B: [], gambar: [], nama: '', jenis: '', mode: 'bab', ch: 0, bab: 0, lv: 0, L: [], pilih: 0 };
const MI_MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', bmp: 'image/bmp', webp: 'image/webp' };
const miPolos = (t) => String(t || '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
const miAlt = (t) => (/^(gambar|picture|image|content placeholder|grafik|foto)\s*\d*$|\.(png|jpe?g|gif|bmp|webp|emf|wmf)$/i.test(String(t || '').trim()) ? '' : String(t || '').replace(/[[\]\n]/g, ' ').trim().slice(0, 120));
const miUrlSaja = (t) => { const s = String(t || '').trim(), m = /^\[[^\]]*\]\((https?:\/\/[^)\s]+)\)$/.exec(s); return m ? m[1] : /^https?:\/\/\S+$/.test(s) ? s : ''; };
// ---------- Word ----------
async function miDocx(buf) {
  const { paragraf, gambar, fmt, styles } = await docxParagraf(buf, { materi: true }), S = {};
  if (styles) for (const st of styles.getElementsByTagNameNS(W_NS, 'style')) { if (wA(st, 'type') !== 'paragraph') continue; const nm = kids(st, 'name')[0], bo = kids(st, 'basedOn')[0], pp = kids(st, 'pPr')[0], ol = pp && kids(pp, 'outlineLvl')[0], np = pp && kids(pp, 'numPr')[0], ni = np && kids(np, 'numId')[0], nl = np && kids(np, 'ilvl')[0]; S[wA(st, 'styleId')] = { nm: (nm ? wA(nm, 'val') : '').toLowerCase(), bo: bo && wA(bo, 'val'), ol: ol ? +wA(ol, 'val') : null, num: ni ? { id: wA(ni, 'val'), lv: nl ? wA(nl, 'val') : '0' } : null }; }
  const nomorGaya = (id, d = 0) => { const x = S[id]; return !x || d > 6 ? null : x.num || (x.bo ? nomorGaya(x.bo, d + 1) : null); }; // daftar dari gaya, misalnya List Bullet
  const gaya = (id, d = 0) => { const x = S[id], nm = x ? x.nm : String(id || '').toLowerCase().replace(/(\D)(\d)$/, '$1 $2'); let m;
    if (/^toc\b|^daftar isi/.test(nm)) return -1; if ((m = /^(heading|judul)\s*(\d)$/.exec(nm))) return +m[2]; if (/^(title|judul)$/.test(nm)) return 0;
    if (x && x.ol != null && x.ol < 9) return x.ol + 1; return x && x.bo && d < 6 ? gaya(x.bo, d + 1) : null; };
  const B = [], hit = {};
  for (const x of paragraf) {
    if (x.tabel) { B.push({ k: 'tbl', t: x.teks }); continue; }
    let lv = x.ol != null && x.ol < 9 ? x.ol + 1 : gaya(x.sty); if (lv === -1) continue; // daftar isi dilewati
    const t = mdPara(x).replace(/\t+/g, ' ').replace(/[ \u00a0]+\n/g, '\n').trim(); if (!t) continue;
    if (lv != null) { const j = miPolos(t.replace(/\[\[gambar:\d+\]\]/g, '')); if (j) { B.push({ k: 'h', lv, t: j.slice(0, 150) }); } for (const g of t.matchAll(/\[\[gambar:(\d+)\]\]/g)) B.push({ k: 'img', g: +g[1] }); continue; }
    let pre = '';
    if (!x.num && x.sty) { const n = nomorGaya(x.sty); if (n && n.id !== '0') x.num = { ...n, fmt: fmt[n.id]?.[n.lv] || 'decimal' }; }
    if (x.num) { const f = x.num.fmt || 'decimal', kunci = x.num.id + ':' + x.num.lv; Object.keys(hit).forEach((k) => { const [id, l] = k.split(':'); if (id === x.num.id && +l > +x.num.lv) delete hit[k]; }); const n = (hit[kunci] = (hit[kunci] || 0) + 1);
      pre = f === 'bullet' || f === 'none' ? '- ' : /letter/i.test(f) ? `${String.fromCharCode((/upper/i.test(f) ? 64 : 96) + Math.min(n, 26))}. ` : /roman/i.test(f) ? `${['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][n - 1] || n}. ` : `${n}. `; }
    const bag = t.split(/\n?\[\[gambar:(\d+)\]\]\n?/);
    bag.forEach((s, i) => { if (i % 2) return B.push({ k: 'img', g: +s }); s = s.trim(); if (!s) return; const u = miUrlSaja(s); if (u && vidOk(u)) return B.push({ k: 'vid', u });
      B.push({ k: 'p', t: (i ? '' : pre) + s, li: !!pre && !i, sz: x.sz, tebal: x.tebal }); });
  }
  if (!B.some((b) => b.k === 'h')) miTebak(B); // dokumen tanpa gaya Judul: tebak dari huruf tebal dan ukuran
  gambar.forEach((g) => { g.alt = miAlt(g.alt); });
  return { B, gambar };
}
function miTebak(B) {
  const P = B.filter((b) => b.k === 'p'), hit = {}; P.forEach((b) => { if (b.sz > 0) hit[b.sz] = (hit[b.sz] || 0) + miPolos(b.t).length; });
  const badan = +Object.keys(hit).sort((a, b) => hit[b] - hit[a])[0] || 22;
  const calon = P.filter((b) => { const s = miPolos(b.t); return !b.li && s.length >= 2 && s.length <= 90 && !/[.,;:]$/.test(s) && !/\n/.test(b.t) && (b.tebal || b.sz >= badan + 4 || HEADING(s)); });
  if (calon.length < 2) return;
  const besar = [...new Set(calon.filter((b) => b.sz >= badan + 4).map((b) => b.sz))].sort((a, b) => b - a).slice(0, 2);
  for (const b of calon) { const i = besar.indexOf(b.sz); b.k = 'h'; b.lv = i >= 0 ? i + 1 : besar.length + 1; b.t = miPolos(b.t).slice(0, 150); }
}
// ---------- PowerPoint ----------
const A_NS = 'http://schemas.openxmlformats.org/drawingml/2006/main';
const miRels = async (z, path) => { const R = {}, x = await z.xml(path); if (!x) return R; const dir = path.replace(/_rels\/[^/]+$/, '');
  for (const r of x.getElementsByTagName('Relationship')) { const t = r.getAttribute('Target') || ''; R[r.getAttribute('Id')] = { t: r.getAttribute('TargetMode') === 'External' ? t : miJalur(dir, t), ext: r.getAttribute('TargetMode') === 'External', ty: (r.getAttribute('Type') || '').split('/').pop() }; } return R; };
const miJalur = (dir, t) => { if (t[0] === '/') return t.slice(1); const P = (dir + t).split('/'), o = []; for (const s of P) { if (s === '..') o.pop(); else if (s && s !== '.') o.push(s); } return o.join('/'); };
const miAttr = (el, nama) => [...(el?.attributes || [])].find((a) => a.localName === nama)?.value;
const miDesc = (el, tag) => el ? [...el.getElementsByTagNameNS('*', tag)] : [];
async function miPptx(buf) {
  const z = await bukaZip(buf), pres = await z.xml('ppt/presentation.xml'); if (!pres) throw new Error('Isi PowerPoint tidak ditemukan. Pastikan file berformat .pptx.');
  const PR = await miRels(z, 'ppt/_rels/presentation.xml.rels'), gambar = [], B = [], cy0 = +miAttr(miDesc(pres, 'sldSz')[0], 'cy') || 6858000;
  const slides = miDesc(pres, 'sldId').map((e) => PR[e.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id')]?.t).filter(Boolean);
  let no = 0, lewat = 0;
  for (const path of slides) {
    const doc = await z.xml(path); no++; if (!doc) continue; const root = doc.documentElement; if (miAttr(root, 'show') === '0') { lewat++; continue; } // slide tersembunyi
    const R = await miRels(z, path.replace(/([^/]+)$/, '_rels/$1.rels')), lay = Object.values(R).find((r) => r.ty === 'slideLayout'), ld = lay && await z.xml(lay.t), lt = ld ? miAttr(ld.documentElement, 'type') || '' : '';
    const item = []; let judul = '', urut = 0;
    const teks = (tx, isi) => { // txBody -> baris Markdown
      const out = [], hit = {};
      for (const p of kids(tx, 'p')) { const pPr = kids(p, 'pPr')[0], lvl = +(miAttr(pPr, 'lvl') || 0); let s = '';
        const run = (el) => { for (const r of el.childNodes) { if (r.nodeType !== 1) continue; const t = r.localName;
          if (t === 'r' || t === 'fld') { if (t === 'fld' && /slidenum|datetime/i.test(miAttr(r, 'type') || '')) continue; const rp = kids(r, 'rPr')[0], x = (kids(r, 't')[0]?.textContent || '').replace(/\u00a0/g, ' '); if (!x) continue;
            const hl = rp && kids(rp, 'hlinkClick')[0], url = hl && R[miAttr(hl, 'id')]?.t; let y = x;
            if (url && /^https:\/\//.test(url)) { const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(x); y = m[2] ? `${m[1]}[${m[2].replace(/[[\]]/g, ' ')}](${url.replace(/[()\s]/g, encodeURIComponent)})${m[3]}` : x; }
            else if (rp && /^(1|true)$/.test(miAttr(rp, 'b') || '')) { const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(x); y = m[2] ? `${m[1]}**${m[2]}**${m[3]}` : x; }
            else if (rp && /^(1|true)$/.test(miAttr(rp, 'i') || '')) { const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(x); y = m[2] ? `${m[1]}*${m[2]}*${m[3]}` : x; }
            s += y; }
          else if (t === 'br') s += '\n';
          else if (t === 'AlternateContent') { const ch = kids(r, 'Choice')[0]; const om = miDesc(ch, 'oMath')[0]; if (om) { const tx2 = ommlTex(om).trim(); if (tx2) s += `$${tx2}$`; } else run(kids(r, 'Fallback')[0] || r); }
          else if (t === 'm' || t === 'oMath' || t === 'oMathPara') { const om = t === 'oMath' ? r : miDesc(r, 'oMath')[0]; const tx2 = om && ommlTex(om).trim(); if (tx2) s += `$${tx2}$`; } } };
        run(p); s = s.replace(/\*\*(\s*)\*\*/g, '$1').trim(); if (!s) continue;
        const bn = pPr && kids(pPr, 'buNone')[0], bc = pPr && kids(pPr, 'buChar')[0], ba = pPr && kids(pPr, 'buAutoNum')[0];
        let pre = ''; if (ba) { const ty = miAttr(ba, 'type') || 'arabicPeriod', k = lvl, n = (hit[k] = (hit[k] || +(miAttr(ba, 'startAt') || 1) - 1) + 1); Object.keys(hit).forEach((q) => { if (+q > k) delete hit[q]; }); pre = /alphaLc/.test(ty) ? `${String.fromCharCode(96 + Math.min(n, 26))}. ` : /alphaUc/.test(ty) ? `${String.fromCharCode(64 + Math.min(n, 26))}. ` : /roman/i.test(ty) ? `${['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][n - 1] || n}. ` : `${n}. `; }
        else if (bc || (isi && !bn)) pre = '- ';
        out.push({ t: pre + s, li: !!pre, auto: !bc && !ba }); }
      if (out.length === 1 && out[0].auto && out[0].li) { out[0].t = out[0].t.slice(2); out[0].li = false; } // satu kalimat di kotak isi: bukan daftar
      return out; };
    const posisi = (el) => { const off = miDesc(el, 'off')[0]; return off ? [+miAttr(off, 'y') || 0, +miAttr(off, 'x') || 0] : null; };
    const jalan = async (node) => { for (const el of node.childNodes) { if (el.nodeType !== 1) continue; const t = el.localName;
      if (t === 'grpSp') { await jalan(el); continue; }
      if (t === 'AlternateContent') { await jalan(kids(el, 'Choice')[0] || kids(el, 'Fallback')[0] || el); continue; }
      const nv = kids(el, 'nvSpPr')[0] || kids(el, 'nvPicPr')[0] || kids(el, 'nvGraphicFramePr')[0], ph = nv && miDesc(nv, 'ph')[0], pt = ph ? miAttr(ph, 'type') || 'body' : '', ps = posisi(kids(el, 'spPr')[0] || kids(el, 'xfrm')[0] || el);
      const kunci = pt === 'title' || pt === 'ctrTitle' ? [-1, 0] : ps || (ph ? [cy0 * 0.22, 0] : [cy0, 0]), u = urut++;
      if (/^(sldNum|dt|ftr|hdr)$/.test(pt)) continue;
      if (t === 'sp') { const tx = kids(el, 'txBody')[0]; if (!tx) continue; const L = teks(tx, ph && /^(body|obj)$/.test(pt));
        if (pt === 'title' || pt === 'ctrTitle') { if (!judul) { judul = miPolos(L.map((x) => x.t).join(' ')).slice(0, 150); continue; } }
        if (L.length) item.push({ kunci, u, L }); }
      else if (t === 'pic') { const nvp = kids(el, 'nvPicPr')[0], vf = miDesc(nvp, 'videoFile')[0] || miDesc(nvp, 'media')[0], lk = vf && R[miAttr(vf, 'link') || miAttr(vf, 'embed')];
        if (lk && lk.ext && vidOk(lk.t)) { item.push({ kunci, u, vid: lk.t }); continue; }
        const bl = miDesc(el, 'blip')[0], r = bl && R[miAttr(bl, 'embed')]; if (!r || r.ext) continue; const data = await z.bytes(r.t), ext = r.t.split('.').pop().toLowerCase(); if (!data || !MI_MIME[ext]) continue;
        const ket = (miAttr(miDesc(nvp, 'cNvPr')[0], 'descr') || '').trim(); gambar.push({ nama: r.t.split('/').pop(), mime: MI_MIME[ext], data, alt: miAlt(ket) }); item.push({ kunci, u, img: gambar.length - 1 }); }
      else if (t === 'graphicFrame') { const tbl = miDesc(el, 'tbl')[0];
        if (tbl) { const rows = kids(tbl, 'tr').map((tr) => kids(tr, 'tc').filter((tc) => !/^(1|true)$/.test(miAttr(tc, 'hMerge') || '') && !/^(1|true)$/.test(miAttr(tc, 'vMerge') || '')).map((tc) => { const tx = kids(tc, 'txBody')[0]; return tx ? teks(tx, false).map((x) => x.t).join(' ').replace(/\|/g, '/').replace(/\n/g, ' ') : ''; }));
          const n = Math.max(0, ...rows.map((r) => r.length)); if (n && rows.length) item.push({ kunci, u, tbl: rows.map((r) => `| ${Array.from({ length: n }, (_, j) => (r[j] ?? '').trim() || ' ').join(' | ')} |`).join('\n') }); continue; }
        const dm = miDesc(el, 'relIds')[0], dr = dm && R[miAttr(dm, 'dm')]; // SmartArt -> daftar poin
        if (dr) { const dx = await z.xml(dr.t); const L = miDesc(dx, 'pt').filter((p) => !miAttr(p, 'type') || miAttr(p, 'type') === 'node').map((p) => miDesc(p, 't').map((x) => x.textContent).join('').trim()).filter(Boolean); if (L.length) item.push({ kunci, u, L: L.map((t) => ({ t: '- ' + t, li: true })) }); } } } };
    const tree = miDesc(root, 'spTree')[0]; if (tree) await jalan(tree);
    item.sort((a, b) => (Math.abs(a.kunci[0] - b.kunci[0]) < cy0 * 0.04 ? a.kunci[1] - b.kunci[1] : a.kunci[0] - b.kunci[0]) || a.u - b.u);
    if (!judul && !item.length) continue;
    if (lt === 'title' && !B.length && judul) { B.push({ k: 'h', lv: 0, t: judul }); continue; } // slide sampul: judul dokumen saja
    if (judul) B.push({ k: 'h', lv: /^(title|secHead)$/.test(lt) || !item.length ? 1 : 2, t: judul, slide: no }); // slide pembatas: tata letak bagian, atau hanya berisi judul // slide tanpa judul: lanjutan langkah sebelumnya
    for (const it of item) { if (it.img != null) B.push({ k: 'img', g: it.img }); else if (it.vid) B.push({ k: 'vid', u: it.vid }); else if (it.tbl) B.push({ k: 'tbl', t: it.tbl });
      else { it.L.forEach((x) => { const u = miUrlSaja(x.t.replace(/^- /, '')); if (u && vidOk(u)) B.push({ k: 'vid', u }); else B.push({ k: 'p', t: x.t, li: x.li }); }); B.push({ k: 'br' }); } }
  }
  if (!B.length) throw new Error('Tidak ada isi yang bisa dibaca dari PowerPoint ini.');
  return { B, gambar, lewat };
}
// ---------- susun menjadi bab dan langkah ----------
function miTingkat() { const H = MI.B.filter((b) => b.k === 'h' && b.lv > 0), L = [...new Set(H.map((b) => b.lv))].sort((a, b) => a - b); return L.map((lv) => [lv, H.filter((b) => b.lv === lv).length]); }
function miAwal() { // pilihan bawaan: judul tunggal paling atas dianggap judul dokumen
  const T = miTingkat(); let i = 0; if (T.length > 1 && T[0][1] === 1) i = 1;
  if (MI.mode === 'kursus') { if (T.length - i === 1) { MI.bab = 0; MI.lv = T[i][0]; } else { MI.bab = T[i]?.[0] ?? 0; MI.lv = T[i + 1]?.[0] ?? 0; } } // satu tingkat judul saja: semua jadi langkah dalam satu bab
  else { if (T[i + 1] && T[i + 1][1] > T[i][1]) i++; MI.lv = T[i]?.[0] ?? 0; MI.bab = 0; } // ke satu bab: pakai tingkat judul yang lebih rinci
}
const miTipe = (j) => (/^(contoh|contoh soal|ayo mencoba|mari mencoba)\b/i.test(j) ? 'contoh' : 'materi');
function miBangun() {
  const bab = [], langkah = (judul) => ({ judul, tipe: miTipe(judul), isi: [], vid: [], on: true, g: 0, tbl: 0 });
  let b = null, s = null, judulDok = '', grup = ''; const pra = []; // pra: langkah sebelum judul bab pertama (impor kursus)
  const babBaru = (judul) => { b = { judul, L: pra.splice(0) }; bab.push(b); s = null; grup = ''; };
  const taruhL = (st) => { if (!b && MI.mode === 'kursus' && MI.bab) pra.push(st); else { if (!b) babBaru(MI.mode === 'kursus' ? judulDok || miNama() : ''); b.L.push(st); } s = st; };
  const pastikan = () => { if (!s) { taruhL(langkah(grup || (MI.mode === 'kursus' && b ? b.judul : '') || 'Pendahuluan')); grup = ''; } return s; };
  for (const x of MI.B) {
    if (x.k === 'h') {
      if (x.lv === 0) { judulDok = judulDok || x.t; continue; }
      if (MI.mode === 'kursus' && MI.bab && x.lv <= MI.bab) { babBaru(x.t); continue; }
      if (MI.lv && x.lv < MI.lv) { s = null; grup = x.t; continue; } // judul di atas tingkat langkah: dipakai bila langsung diikuti isi
      if (MI.lv && x.lv === MI.lv) { taruhL(langkah(x.t)); grup = ''; continue; }
      if (!MI.lv && !s) { grup = grup || x.t; continue; }
      pastikan().isi.push(`### ${x.t}`); continue; }
    if (x.k === 'br') { if (s) s.isi.push(''); continue; }
    const st = pastikan();
    if (x.k === 'vid') { if (!st.vid.includes(x.u)) st.vid.push(x.u); }
    else if (x.k === 'img') { const g = MI.gambar[x.g]; if (g) { st.isi.push(`![${g.alt || 'gambar'}](${g.url})`); st.g++; } }
    else if (x.k === 'tbl') { st.isi.push(x.t); st.tbl++; }
    else st.isi.push(x.li ? { li: x.t } : x.t);
  }
  if (pra.length) babBaru(judulDok || miNama());
  for (const bb of bab) for (const st of bb.L) { // gabungkan isi: poin daftar berurutan tanpa baris kosong
    let o = '', akhirLi = false; for (const p of st.isi) { if (p === '') { akhirLi = false; continue; } const li = typeof p === 'object', t = li ? p.li : p; o += o ? (li && akhirLi ? '\n' : '\n\n') : ''; o += t; akhirLi = li; }
    st.body = o.trim(); const kata = miPolos(st.body.replace(/!\[[^\]]*\]\([^)]+\)/g, '').replace(/[|#>-]/g, ' ')).split(' ').filter(Boolean).length;
    st.kata = kata; st.detik = st.vid.length ? 20 : Math.max(20, Math.min(300, Math.round(kata / 1.6 / 5) * 5)); if (!st.body && !st.vid.length) st.on = false; }
  MI.judulDok = judulDok; return bab.filter((bb) => bb.L.length || MI.mode === 'kursus');
}
const miNama = () => MI.nama.replace(/\.(docx|pptx)$/i, '').replace(/[_-]+/g, ' ').trim() || 'Materi baru';
// ---------- dialog ----------
A.miOpen = (el) => { const ch = +el.dataset.ch || 0; Object.assign(MI, { B: [], gambar: [], nama: '', mode: ch ? 'bab' : 'kursus', ch, L: [], pilih: 0 });
  const b = ch && D.m.chapters.find((x) => x.id === ch), sub = ch ? `Isi file masuk ke <b>${h(b?.title || '')}</b>, disusun sebelum latihan bab ini.` : 'Setiap Judul 1 menjadi bab baru dan setiap Judul 2 menjadi langkah. Bab yang sudah ada tidak berubah.';
  modal(ch ? 'Impor materi ke bab' : 'Impor materi dari file', `<div class="miw" id="miw" data-step="1"><p class="misub">${sub}</p>
  <div class="mi1"><label class="drop" id="midrop">${ic('cloud-upload', 34)}<b>Seret file Word atau PowerPoint ke sini</b><span>atau klik untuk memilih file .docx atau .pptx</span><input type="file" accept=".docx,.pptx,.doc,.ppt" data-c="miFile"></label>
  <div class="misrc"><article><i class="wd">${ic('file-text', 22)}</i><div><b>Word</b><span>${ch ? 'Setiap judul bergaya <b>Judul 2</b> (Heading 2) menjadi satu langkah.' : 'Gaya <b>Judul 1</b> dan <b>Judul 2</b> (Heading 1 dan 2) menjadi bab dan langkah.'} Gambar, tabel, rumus, daftar, dan link ikut.</span></div><button class="btn ghost sm" data-a="miTpl">${ic('download', 16)}Template Word</button></article>
  <article><i class="pp">${ic('presentation', 22)}</i><div><b>PowerPoint</b><span>Setiap slide menjadi satu langkah dengan judul slide sebagai judulnya.${ch ? '' : ' Slide pembatas bagian (Section Header) menjadi bab.'}</span></div></article></div>
  <p class="mihint">${ic('video', 15)}Link YouTube atau Google Drive yang ditulis sendirian di satu baris otomatis menjadi video langkah.</p></div>
  <div id="mipv"></div></div>`, { cls: 'xl', foot: '<button class="btn ghost" data-a="close">Batal</button><button class="btn ghost" id="miback" data-a="miBalik" hidden>Pilih file lain</button><button class="btn" id="migo" data-a="miGo" disabled>Pilih file dulu</button>' });
  const z = $('#midrop'); ['dragenter', 'dragover'].forEach((e) => z.addEventListener(e, (ev) => { ev.preventDefault(); z.classList.add('on'); })); ['dragleave', 'drop'].forEach((e) => z.addEventListener(e, (ev) => { ev.preventDefault(); z.classList.remove('on'); if (e === 'drop' && ev.dataTransfer.files[0]) miBaca(ev.dataTransfer.files[0]); }));
};
C.miFile = (el) => { const f = el.files[0]; el.value = ''; if (f) miBaca(f); };
A.miBalik = () => { $('#miw').dataset.step = '1'; $('#miw').closest('.dlg').classList.remove('mi2'); $('#mipv').innerHTML = ''; $('#miback').hidden = true; const g = $('#migo'); g.disabled = true; g.textContent = 'Pilih file dulu'; };
function miBaca(f) { guard(async () => {
  const nm = f.name.toLowerCase(); if (/\.(doc|ppt)$/.test(nm)) throw new Error(`File ${nm.endsWith('.doc') ? '.doc' : '.ppt'} versi lama belum bisa dibaca. Buka di ${nm.endsWith('.doc') ? 'Word' : 'PowerPoint'}, lalu Simpan Sebagai ${nm.endsWith('.doc') ? '.docx' : '.pptx'}.`);
  if (!/\.(docx|pptx)$/.test(nm)) throw new Error('Pilih file Word (.docx) atau PowerPoint (.pptx).'); if (f.size > 60e6) throw new Error('Ukuran file maksimal 60 MB.');
  const g = $('#migo'); g.disabled = true; g.textContent = 'Membaca file'; $('#mipv').innerHTML = `<div class="mild">${ic('loader', 20)}Membaca ${h(f.name)}</div>`;
  MI.gambar.forEach((x) => URL.revokeObjectURL(x.url));
  try { const r = nm.endsWith('.pptx') ? await miPptx(await f.arrayBuffer()) : await miDocx(await f.arrayBuffer()); Object.assign(MI, { B: r.B, nama: f.name, jenis: nm.endsWith('.pptx') ? 'ppt' : 'word', lewat: r.lewat || 0, gambar: r.gambar.map((x) => ({ ...x, url: URL.createObjectURL(new Blob([x.data], { type: x.mime })) })) }); }
  catch (e) { $('#mipv').innerHTML = ''; g.textContent = 'Pilih file dulu'; throw e; }
  if (!MI.B.some((b) => b.k !== 'h') ) { $('#mipv').innerHTML = ''; g.textContent = 'Pilih file dulu'; throw new Error('File ini belum berisi materi yang bisa dibaca.'); }
  miAwal(); MI.pilih = 0; MI.L = miBangun(); miTampil(); }); }
function miTampil() {
  const w = $('#miw'); w.dataset.step = '2'; $('#miback').hidden = false; w.closest('.dlg').classList.add('mi2');
  const T = miTingkat(), ppt = MI.jenis === 'ppt', nmT = (lv) => (ppt ? (lv === 1 ? 'Slide judul bagian' : 'Setiap slide') : `Judul ${lv}`);
  const L = MI.L.flatMap((b) => b.L), on = L.filter((s) => s.on), g = on.reduce((a, s) => a + s.g, 0), v = on.reduce((a, s) => a + s.vid.length, 0), t = on.reduce((a, s) => a + s.tbl, 0), nb = MI.L.filter((b) => b.L.some((s) => s.on)).length;
  const pilihLv = (nama, lv, ops) => `<label class="misel"><span>${nama}</span><select data-c="miLv" data-k="${ops.k}">${opt(ops.o, String(lv))}</select></label>`;
  const opLangkah = [...T.filter(([l]) => MI.mode !== 'kursus' || l > MI.bab).map(([l, n]) => [String(l), `${nmT(l)} (${n})`]), ['0', MI.mode === 'kursus' ? 'Satu langkah untuk setiap bab' : 'Seluruh file jadi satu langkah']];
  const kontrol = (MI.mode === 'kursus' ? pilihLv('Bab baru di', MI.bab, { k: 'bab', o: [...T.map(([l, n]) => [String(l), `${nmT(l)} (${n})`]), ['0', 'Semua jadi satu bab']] }) : `<label class="misel"><span>Masuk ke</span><select data-c="miCh">${opt(D.m.chapters.map((c, i) => [String(c.id), `Bab ${i + 1}. ${c.title}`]), String(MI.ch))}</select></label>`) + pilihLv('Langkah baru di', MI.lv, { k: 'lv', o: opLangkah });
  let k = 0; const daftar = MI.L.map((b, bi) => `${MI.mode === 'kursus' ? `<li class="mibab"><span>${ic('layers', 16)}Bab baru</span><input class="mibj" value="${h(b.judul)}" data-i="miBabJ" data-b="${bi}" aria-label="Judul bab"></li>` : ''}${b.L.map((s, si) => { const n = k++; return `<li class="mist ${s.on ? '' : 'off'} ${MI.pilih === n ? 'sel' : ''}" data-n="${n}">
    <label class="mick"><input type="checkbox" ${s.on ? 'checked' : ''} data-c="miOn" data-b="${bi}" data-s="${si}" aria-label="Sertakan langkah"></label>
    <div class="mimain"><input class="mititle" value="${h(s.judul)}" data-i="miJudul" data-b="${bi}" data-s="${si}" aria-label="Judul langkah"><div class="mimeta"><select data-c="miTipe" data-b="${bi}" data-s="${si}" aria-label="Jenis langkah">${opt([['materi', 'Materi'], ['contoh', 'Contoh']], s.tipe)}</select>${s.body ? `<span>${s.kata} kata</span>` : s.vid.length ? '' : '<span class="mikos">Kosong</span>'}${s.g ? `<span>${ic('image', 13)}${s.g}</span>` : ''}${s.tbl ? `<span>${ic('table', 13)}${s.tbl}</span>` : ''}${s.vid.length ? `<span class="vd">${ic('video', 13)}${s.vid.length}</span>` : ''}<span>${ic('clock', 13)}${s.detik} detik</span></div></div>
    <div class="miact">${si || bi ? ib('miGabung', 'Gabung ke langkah di atasnya', 'merge', `data-b="${bi}" data-s="${si}"`) : ''}<button class="ib mieye" data-a="miLihat" data-n="${n}" aria-label="Lihat isi">${ic('eye', 18)}</button></div></li>`; }).join('')}`).join('');
  $('#mipv').innerHTML = `<div class="mitop"><div class="mifile"><i class="${ppt ? 'pp' : 'wd'}">${ic(ppt ? 'presentation' : 'file-text', 20)}</i><div><b>${h(MI.nama)}</b><span>${MI.mode === 'kursus' ? `${nb} bab, ` : ''}${on.length} langkah, ${g} gambar, ${t} tabel, ${v} video${MI.lewat ? `. ${MI.lewat} slide tersembunyi dilewati` : ''}</span></div></div><div class="mictl">${kontrol}</div></div>
  ${T.length ? '' : `<p class="note">${ic('info', 16)}File ini tidak memakai gaya Judul${ppt ? '' : ' (Heading)'}, jadi semua isi menjadi satu langkah. Pecah sendiri dengan gaya Judul 2 di Word, atau ganti judul di bawah.</p>`}
  <div class="migrid"><ol class="milist">${daftar || '<li class="mu">Tidak ada langkah.</li>'}</ol><section class="miprev" id="miprev" aria-live="polite"></section></div>`;
  miLihat(); miTombol();
}
function miStep(n) { let k = 0; for (const b of MI.L) for (const s of b.L) if (k++ === n) return s; return null; }
function miLihat() { const s = miStep(MI.pilih) || miStep(0), el = $('#miprev'); if (!el) return; if (!s) { el.innerHTML = ''; return; }
  el.innerHTML = `<header><small>${s.tipe === 'contoh' ? 'Contoh' : 'Materi'}${s.on ? '' : ', tidak ikut diimpor'}</small><h3>${h(s.judul)}</h3></header>${s.vid.map((u) => `<div class="mivid">${ic('monitor-play', 18)}<span>${h(u)}</span></div>`).join('')}<div class="prose">${md(s.body) || '<p class="mu">Langkah ini belum berisi teks.</p>'}</div>`;
  $$('#mipv .mist').forEach((x) => x.classList.toggle('sel', +x.dataset.n === MI.pilih)); }
function miTombol() { const L = MI.L.flatMap((b) => b.L).filter((s) => s.on), nb = MI.L.filter((b) => b.L.some((s) => s.on)).length, g = $('#migo'); g.disabled = !L.length;
  const bab = MI.mode === 'bab' && D.m.chapters.findIndex((c) => c.id === MI.ch);
  g.textContent = !L.length ? 'Pilih minimal satu langkah' : MI.mode === 'kursus' ? `Buat ${nb} bab dan ${L.length} langkah` : `Masukkan ${L.length} langkah ke Bab ${bab + 1}`; }
const miRingkas = () => { const n = MI.L.flatMap((b) => b.L).filter((s) => s.on).length, nb = MI.L.filter((b) => b.L.some((s) => s.on)).length; const sp = $('#mipv .mifile span'); if (sp) sp.textContent = sp.textContent.replace(/^(\d+ bab, )?\d+ langkah/, `${MI.mode === 'kursus' ? nb + ' bab, ' : ''}${n} langkah`); };
C.miLv = (el) => { MI[el.dataset.k] = +el.value; if (MI.mode === 'kursus' && MI.lv && MI.lv <= MI.bab) MI.lv = miTingkat().map(([l]) => l).find((l) => l > MI.bab) || 0; MI.pilih = 0; MI.L = miBangun(); miTampil(); };
C.miCh = (el) => { MI.ch = +el.value; miTombol(); };
C.miOn = (el) => { const s = MI.L[+el.dataset.b].L[+el.dataset.s]; s.on = el.checked; el.closest('.mist').classList.toggle('off', !s.on); miRingkas(); miTombol(); miLihat(); };
C.miTipe = (el) => { MI.L[+el.dataset.b].L[+el.dataset.s].tipe = el.value; miLihat(); };
C.miJudul = (el) => { MI.L[+el.dataset.b].L[+el.dataset.s].judul = el.value; const p = $('#miprev h3'); if (p && +el.closest('.mist').dataset.n === MI.pilih) p.textContent = el.value; };
C.miBabJ = (el) => { MI.L[+el.dataset.b].judul = el.value; };
A.miLihat = (el) => { MI.pilih = +el.dataset.n; miLihat(); if (matchMedia('(max-width:860px)').matches) $('#miprev').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
A.miGabung = (el) => { const bi = +el.dataset.b, si = +el.dataset.s, b = MI.L[bi], s = b.L[si];
  let atas; if (si) atas = b.L[si - 1]; else { const pb = MI.L[bi - 1]; atas = pb?.L[pb.L.length - 1]; if (!atas) return; }
  atas.body = [atas.body, s.judul && s.judul !== atas.judul ? `### ${s.judul}` : '', s.body].filter(Boolean).join('\n\n'); atas.vid.push(...s.vid.filter((u) => !atas.vid.includes(u))); atas.g += s.g; atas.tbl += s.tbl; atas.kata += s.kata; atas.on = atas.on || s.on;
  atas.detik = atas.vid.length ? 20 : Math.max(20, Math.min(300, Math.round(atas.kata / 1.6 / 5) * 5)); b.L.splice(si, 1);
  if (!b.L.length && MI.mode === 'kursus') MI.L.splice(bi, 1); else if (!b.L.length) MI.L.splice(bi, 1);
  let k = 0, cari = 0; for (const bb of MI.L) for (const x of bb.L) { if (x === atas) cari = k; k++; } MI.pilih = cari; miTampil(); };
// ---------- simpan ----------
async function miUnggah(t, peta) {
  for (const g of MI.gambar) { if (!t.includes(g.url)) continue;
    if (!peta[g.url]) { const f = new File([g.data], g.nama || 'gambar.png', { type: g.mime === 'image/bmp' ? 'image/png' : g.mime }); try { peta[g.url] = await upload(f, 'Gambar Soal dan Materi', { max: 1200 }); } catch (e) { if (!/Drive/i.test(e.message)) throw e; peta[g.url] = await shrink(f, 1000); MI.tanpaDrive = true; } }
    t = t.split(g.url).join(peta[g.url]); }
  return t; }
A.miGo = (el) => guard(async () => {
  const L = MI.L.map((b) => ({ ...b, L: b.L.filter((s) => s.on) })).filter((b) => b.L.length); if (!L.length) throw new Error('Pilih minimal satu langkah.');
  if (L.some((b) => b.L.some((s) => !s.judul.trim()))) throw new Error('Masih ada langkah tanpa judul.'); if (MI.mode === 'kursus' && L.some((b) => !b.judul.trim())) throw new Error('Masih ada bab tanpa judul.');
  const peta = {}, total = L.reduce((a, b) => a + b.L.length, 0); let n = 0, chPertama = 0; MI.tanpaDrive = false; const lbl = (t) => { el.textContent = t; };
  el.disabled = true;
  try {
    for (const b of L) {
      const ch = MI.mode === 'kursus' ? (await save('chapters', { course_id: D.m.course.id, title: b.judul.trim().slice(0, 150) })).id : MI.ch; chPertama = chPertama || ch; const ids = [];
      for (const s of b.L) { lbl(`Menyimpan langkah ${++n} dari ${total}`); const body = await miUnggah(s.body, peta); if (body.length > 900000) throw new Error(`Langkah "${s.judul}" terlalu besar untuk disimpan karena gambarnya disimpan langsung di database. Sambungkan Google Drive di Pengaturan, atau bagi langkah ini menjadi beberapa bagian.`);
        ids.push((await save('steps', { chapter_id: ch, type: s.tipe, title: s.judul.trim().slice(0, 150), body, video: s.vid.join('\n'), min_seconds: s.detik, sort: 999 })).id); }
      if (MI.mode === 'bab') await taruh(ch, ids); }
  } catch (e) { el.disabled = false; miTombol(); if (n) { closeModal(); await route(); } throw n ? new Error(`${e.message} ${n - 1} langkah sebelumnya sudah tersimpan.`) : e; }
  closeModal(); toast(`${MI.mode === 'kursus' ? `${L.length} bab dan ` : ''}${total} langkah diimpor${MI.tanpaDrive ? '. Google Drive belum tersambung, jadi gambar disimpan langsung di database' : ''}`);
  await route(); const t = $(`[data-a="miOpen"][data-ch="${chPertama}"]`)?.closest('section'); t?.scrollIntoView({ block: 'start' });
});
// ---------- template Word ----------
A.miTpl = (el) => guard(async () => {
  const P = (t, o) => ({ p: wP(wMd(t), o) }), J = (t, st) => ({ p: wP(wRun(t), { st }) }), B = [J('Template materi SIAP TKA', 'Judul'),
    { p: wP(wMd('**Cara memakai.** Ketik judul bab dengan gaya **Judul 1** (Heading 1) dan judul setiap langkah dengan gaya **Judul 2** (Heading 2). Gaya ada di menu Home > Styles. Judul 3 menjadi subjudul di dalam langkah. Gambar, tabel, rumus (Insert > Equation), huruf tebal, daftar berpoin, dan link ikut terbawa. Hapus kotak ini sebelum mengimpor.'), { shd: 'EEF3FA', sa: 200 }) },
    J('Pecahan', 'Judul1'), J('Mengenal pecahan', 'Judul2'),
    P('Pecahan menyatakan **bagian dari keseluruhan**. Sebuah kue dipotong menjadi 4 bagian sama besar. Satu potong kue ditulis $\\frac{1}{4}$.'),
    P('Bagian-bagian pecahan:'), P('- Angka di atas disebut **pembilang**.', { sa: 20 }), P('- Angka di bawah disebut **penyebut**.'),
    J('Pecahan senilai', 'Judul2'), P('Pecahan senilai adalah pecahan yang nilainya sama walaupun angkanya berbeda.'),
    { p: wTabel(['| Pecahan | Dikali | Hasil |', '| 1/2 | 2/2 | 2/4 |', '| 1/3 | 3/3 | 3/9 |']) },
    J('Ingat', 'Judul3'), P('Pembilang dan penyebut harus dikali atau dibagi dengan bilangan yang **sama**.'),
    J('Contoh pecahan senilai', 'Judul2'), P('Tentukan dua pecahan yang senilai dengan $\\frac{2}{3}$.'), P('Jawab: $\\frac{2}{3} = \\frac{4}{6} = \\frac{6}{9}$'),
    J('Video: pecahan dalam kehidupan sehari-hari', 'Judul2'), P('Tempel link video YouTube atau Google Drive sendirian di satu baris, menggantikan baris ini. Link itu otomatis menjadi video langkah.'),
    J('Desimal', 'Judul1'), J('Mengenal bilangan desimal', 'Judul2'), P('Bilangan desimal ditulis dengan tanda koma, misalnya 0,5 dan 2,75.')];
  saveBlob('Template-Impor-Materi-Word.docx', docxBuat(B, 'Template materi')); }, el);
