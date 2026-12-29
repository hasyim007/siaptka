// Tampilan semua bentuk soal. Dipakai di ujian, latihan LMS, pembahasan, dan pratinjau guru.
'use strict';
const LET = 'ABCDEFGHIJ';
const TYPE = { pg: 'Pilihan ganda', mcma: 'Pilihan ganda kompleks', kategori: 'PG kompleks kategori', jodoh: 'Menjodohkan', isian: 'Isian singkat', uraian: 'Uraian', skala: 'Skala survei' };
const HOWTO = { pg: 'Pilih **satu** jawaban yang benar dengan mengeklik lingkaran di sebelah kiri pilihan.', mcma: 'Jawaban benar bisa **lebih dari satu**. Klik kotak di sebelah kiri setiap pilihan yang benar. Klik sekali lagi untuk membatalkan.', kategori: 'Tentukan satu jawaban untuk **setiap pernyataan** dengan mengeklik lingkaran pada kolom yang sesuai.', jodoh: 'Klik satu kotak di sebelah **kiri**, lalu klik pasangannya di sebelah **kanan**. Klik ulang kotak kiri untuk mengganti pasangan.', isian: 'Ketik jawaban singkat berupa angka atau beberapa kata pada kotak yang tersedia.', uraian: 'Tuliskan jawabanmu dengan kalimat sendiri pada kotak yang tersedia.', skala: 'Tidak ada jawaban benar atau salah. Pilih yang **paling sesuai** dengan dirimu untuk setiap pernyataan.' };
const isBlank = (a) => a == null || a === '' || (Array.isArray(a) && !a.length) || (typeof a === 'object' && !Array.isArray(a) && !Object.keys(a).length);
const isFull = (q, a) => !isBlank(a) && (q.type === 'kategori' || q.type === 'skala' ? Object.keys(a).length >= q.options.rows.length : q.type === 'jodoh' ? Object.keys(a).length >= q.options.left.length : true);
let qn = 0;
function qHtml(q, a, o = {}) { // o.ro = hanya baca, o.key = kunci jawaban
  const n = 'q' + (++qn), k = o.key, dis = o.ro ? 'disabled' : '', O = q.options, mark = (good, sel) => k == null ? '' : good ? 'good' : sel ? 'bad' : '';
  if (q.type === 'pg') return `<div class="op-list">${O.map((t, i) => `<label class="opt ${mark(+k === i, +a === i && a != null)}"><input type="radio" name="${n}" value="${i}" ${a != null && +a === i ? 'checked' : ''} ${dis}><span class="ot">${md(t)}</span></label>`).join('')}</div>`;
  if (q.type === 'mcma') { const A0 = [].concat(a ?? []).map(Number); return `<div class="op-list">${O.map((t, i) => `<label class="opt ${mark(k?.includes(i), A0.includes(i))}"><input type="checkbox" value="${i}" ${A0.includes(i) ? 'checked' : ''} ${dis}><span class="ot">${md(t)}</span></label>`).join('')}</div>`; }
  if (q.type === 'kategori' || q.type === 'skala') return `<table class="kat ${q.type} c${O.cols.length}"><thead><tr><th>Pernyataan</th>${O.cols.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${O.rows.map((r, i) => `<tr><td>${inline(r)}</td>${O.cols.map((c, j) => { const sel = a?.[i] != null && +a[i] === j; return `<td class="${q.type === 'skala' ? '' : mark(k != null && +k[i] === j, sel)}"><label><input type="radio" name="${n}_${i}" data-r="${i}" value="${j}" ${sel ? 'checked' : ''} ${dis} aria-label="${h(c)}"><span>${inline(c)}</span></label></td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
  if (q.type === 'jodoh') return `<div class="jd"><svg aria-hidden="true"></svg><div>${O.left.map((t, i) => `<button type="button" class="jl" data-l="${i}" ${dis}>${inline(t)}</button>`).join('')}</div><div>${O.right.map((t, i) => `<button type="button" class="jr" data-r="${i}" ${dis}>${inline(t)}</button>`).join('')}</div></div>${k ? `<p class="kunci">Kunci: ${O.left.map((l, i) => `${inline(l)} dengan ${inline(O.right[k[i]])}`).join('; ')}</p>` : ''}`;
  if (q.type === 'isian') return `<input class="isi" type="text" maxlength="200" placeholder="Ketik jawaban di sini" value="${h(a ?? '')}" ${dis} aria-label="Jawaban" autocomplete="off">${k ? `<p class="kunci">Jawaban yang diterima: ${h([].concat(k).join(' / '))}</p>` : ''}`;
  return `<textarea class="isi" rows="7" maxlength="4000" placeholder="Tuliskan jawabanmu di sini" ${dis} aria-label="Jawaban">${h(a ?? '')}</textarea>${k ? `<p class="kunci">Pedoman penilaian: ${h(k)}</p>` : ''}`;
}
function qBind(el, q, a, onChange) { // pasang interaksi, panggil onChange(jawaban)
  let cur = a && typeof a === 'object' ? (Array.isArray(a) ? [...a] : { ...a }) : a;
  if (q.type === 'jodoh') { bindJodoh(el, q, cur || {}, onChange); return; }
  el.addEventListener('change', (e) => { const t = e.target; if (t.matches('.isi')) return;
    if (q.type === 'pg') cur = +t.value; else if (q.type === 'mcma') cur = $$('input:checked', el).map((x) => +x.value); else { cur = { ...(cur || {}) }; cur[t.dataset.r] = +t.value; } onChange(cur); });
  el.addEventListener('input', (e) => { if (e.target.matches('.isi')) onChange(e.target.value); });
}
function bindJodoh(el, q, cur, onChange) {
  const box = $('.jd', el), svg = $('svg', box); let pickL = null;
  const draw = () => { if (!box.isConnected) return; const b = box.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`); svg.innerHTML = Object.entries(cur).map(([l, r]) => { const x = $(`[data-l="${l}"]`, box)?.getBoundingClientRect(), y = $(`[data-r="${r}"]`, box)?.getBoundingClientRect(); return x && y ? `<path d="M${x.right - b.left} ${x.top + x.height / 2 - b.top}L${y.left - b.left} ${y.top + y.height / 2 - b.top}"/>` : ''; }).join(''); $$('.jl', box).forEach((x) => { x.classList.toggle('pk', x.dataset.l === pickL); x.classList.toggle('on', cur[x.dataset.l] != null); }); $$('.jr', box).forEach((x) => x.classList.toggle('on', Object.values(cur).some((v) => +v === +x.dataset.r))); };
  if (onChange) box.addEventListener('click', (e) => { const l = e.target.closest('.jl'), r = e.target.closest('.jr'); if (l) { pickL = pickL === l.dataset.l ? null : l.dataset.l; if (pickL != null && cur[pickL] != null) { delete cur[pickL]; onChange({ ...cur }); } } else if (r && pickL != null) { cur[pickL] = +r.dataset.r; pickL = null; onChange({ ...cur }); } draw(); });
  new ResizeObserver(draw).observe(box); draw();
}
function qReview(q, a, no, extra = '') { // kartu pembahasan
  const s = extra.score; const tag = q.type === 'skala' ? '' : s == null ? '<span class="tag wait">Menunggu dinilai</span>' : s >= 1 ? '<span class="tag ok">Benar</span>' : s > 0 ? `<span class="tag part">Benar sebagian</span>` : isBlank(a) ? '<span class="tag">Tidak dijawab</span>' : '<span class="tag no">Belum benar</span>';
  return `<article class="rv" id="rv${q.id}"><header><b>Soal ${no}</b>${q.topic || q.element ? `<small>${h(q.topic || q.element)}</small>` : ''}${tag}</header>${q.stimulus ? `<div class="stim">${md(q.stimulus)}</div>` : ''}<div class="prose">${md(q.stem)}</div><div class="qz">${qHtml(q, a, { ro: true, key: q.type === 'skala' ? null : q.answer })}</div>${q.explain ? `<div class="exp">${ic('lightbulb', 18)}<div>${md(q.explain)}</div></div>` : ''}${extra.html || ''}</article>`;
}
const bindReview = (root, qs, ans) => qs.filter((q) => q.type === 'jodoh').forEach((q) => bindJodoh($('#rv' + q.id, root), q, { ...(ans[q.id] || {}) }, null));
