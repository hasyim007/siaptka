// Alat bantu umum: API, tampilan, ikon, dialog, penulisan teks (Markdown + rumus + gambar).
'use strict';
// Transisi antarhalaman (CSS @view-transition) bisa dibatalkan browser, misalnya saat ukuran layar berubah. Itu wajar, jadi penolakannya diredam agar tidak muncul sebagai galat.
for (const ev of ['pagereveal', 'pageswap']) addEventListener(ev, (e) => { const v = e.viewTransition; if (v) for (const k of ['ready', 'finished', 'updateCallbackDone']) v[k]?.catch?.(() => {}); });
addEventListener('unhandledrejection', (e) => { if (/Transition was (aborted|skipped)/i.test(e.reason?.message || '')) e.preventDefault(); });
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ''}</svg>`;
const store = { mem: {}, get(k) { try { return sessionStorage.getItem(k) ?? localStorage.getItem(k) ?? this.mem[k] ?? null; } catch { return this.mem[k] ?? null; } }, set(k, v, keep) { this.mem[k] = v; try { (keep ? localStorage : sessionStorage).setItem(k, v); } catch {} }, del(k) { delete this.mem[k]; try { sessionStorage.removeItem(k); localStorage.removeItem(k); } catch {} } };
const S = { info: {}, me: null, token: store.get(TOKEN) };
const A = {}, F = {}, C = {}; // aksi klik, formulir, perubahan
const carry = { put(k, v) { store.set('bawa_' + k, JSON.stringify(v)); }, take(k) { const v = store.get('bawa_' + k); store.del('bawa_' + k); try { return JSON.parse(v); } catch { return null; } } }; // titipan data antarhalaman
const keepBoot = () => { if (!window.DEMO && S.info.app) store.set('awal_' + AREA, JSON.stringify({ info: S.info, me: S.me, courses: S.courses, ready: S.ready })); };
const loginPage = () => S.me ? (S.me.role === 'siswa' ? 'masuk' : 'masukadmin') : AREA === 'admin' ? 'masukadmin' : 'masuk';

async function api(name, body = {}) {
  let r; const init = { method: 'POST', headers: { 'content-type': 'application/json', ...(S.token ? { authorization: 'Bearer ' + S.token } : {}) }, body: JSON.stringify(body) };
  try { r = await (window.DEMO_FETCH || fetch)('/api/' + name, init); } catch { const e = new Error('Tidak ada koneksi internet. Periksa jaringanmu, lalu coba lagi.'); e.offline = true; throw e; }
  const o = await r.json().catch(() => ({ error: 'Server tidak merespons dengan benar.' }));
  if (!o.ok) { const e = new Error(o.error || 'Gagal'); e.status = r.status; if (r.status === 401 && S.token && name !== 'auth.login') { const l = loginPage(); dropToken(); if (name !== 'auth.me') { toast(e.message, 'bad'); go(l); } } throw e; }
  if ((name === 'stu.home' || name === 'ex.list') && S.info) { if (typeof o.data?.ujian === 'boolean') S.info.ujian_siswa = o.data.ujian ? '1' : '0'; if (typeof o.data?.hasil === 'boolean') S.info.hasil_siswa = o.data.hasil ? '1' : '0'; } // saklar menu Ujian dan Hasil dari admin
  return o.data;
}
function dropToken() { S.token = null; S.me = null; store.del(TOKEN); store.del('awal_' + AREA); }
function toast(m, kind = 'ok') { toast.last = [m, kind]; toast.at = Date.now(); const t = $('#toast'); t.innerHTML = `<div class="tst ${kind}">${ic(kind === 'bad' ? 'circle-alert' : 'circle-check')}<span>${h(m)}</span></div>`; clearTimeout(toast.t); toast.t = setTimeout(() => { t.innerHTML = ''; }, kind === 'bad' ? 6000 : 3200); }
const guard = async (fn, btn) => { if (btn) { if (btn.disabled) return; btn.disabled = true; btn.classList.add('busy'); } try { return await fn(); } catch (e) { console.warn(e); toast(e.message, 'bad'); } finally { if (btn) { btn.disabled = false; btn.classList.remove('busy'); } } };

// ---------- dialog ----------
let lastFocus = null;
function modal(title, body, { foot = '', wide = false, cls = '' } = {}) {
  lastFocus = document.activeElement;
  $('#layer').innerHTML = `<div class="ov" data-a="ovClose"><section class="dlg ${wide ? 'wide' : ''} ${cls}" role="dialog" aria-modal="true" aria-label="${h(title)}"><header><h2>${h(title)}</h2><button class="ib" data-a="close" aria-label="Tutup">${ic('x')}</button></header><div class="db">${body}</div>${foot ? `<footer>${foot}</footer>` : ''}</section></div>`;
  document.body.classList.add('lock'); setTimeout(() => $('#layer')?.contains(document.activeElement) ? 0 : ($('#layer .db input:not([type=hidden]),#layer .db select,#layer .db textarea') || $('#layer .dlg button'))?.focus({ preventScroll: true }), 30);
}
function closeModal() { $('#layer').innerHTML = ''; document.body.classList.remove('lock'); lastFocus?.focus?.({ preventScroll: true }); }
A.close = () => { if (modal.onNo) { const f = modal.onNo; modal.onNo = null; f(); } closeModal(); };
A.ovClose = (el, ev) => { if (ev.target === el && !$('form', el)) A.close(); };
function ask(title, text, yes = 'Lanjutkan', danger) { return new Promise((res) => { modal(title, `<p class="ask">${h(text)}</p>`, { foot: `<button class="btn ghost" data-a="close">Batal</button><button class="btn ${danger ? 'danger' : ''}" data-a="askYes">${h(yes)}</button>` }); modal.onNo = () => res(false); A.askYes = () => { modal.onNo = null; closeModal(); res(true); }; }); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#layer').innerHTML) A.close(); });
document.addEventListener('click', (e) => { const el = e.target.closest('[data-a]'); if (el && A[el.dataset.a]) { if (el.tagName === 'A') e.preventDefault(); A[el.dataset.a](el, e); } });
document.addEventListener('submit', (e) => { const f = e.target; if (!f.dataset.f) return; e.preventDefault(); const o = {}; for (const el of f.elements) { if (!el.name) continue; if (el.type === 'checkbox') o[el.name] = el.checked; else if (el.type === 'radio') { if (el.checked) o[el.name] = el.value; } else o[el.name] = el.value; } guard(() => F[f.dataset.f](o, f), $('[type=submit]', f) || $(`[form="${f.id}"]`)); });
document.addEventListener('change', (e) => { const el = e.target.closest('[data-c]'); if (el && C[el.dataset.c]) C[el.dataset.c](el, e); });
document.addEventListener('input', (e) => { const el = e.target.closest('[data-i]'); if (el && C[el.dataset.i]) C[el.dataset.i](el, e); });

// ---------- navigasi ----------
const R = {}; // rute
const go = (r) => { // pindah halaman; data login dibawa agar halaman berikutnya langsung tampil
  if (window.DEMO) { if (location.hash === '#' + r) route(); else location.hash = r; return; }
  const u = U(r); keepBoot(); if (toast.at && Date.now() - toast.at < 1500) carry.put('toast', toast.last); if (u === location.pathname + location.search) route(); else location.href = u;
};
A.go = (el) => { closeModal(); go(el.dataset.to); };
A.back = () => history.back();

// ---------- waktu & angka ----------
const DAY = 864e5, two = (n) => String(n).padStart(2, '0');
const fDate = (t, o = { day: 'numeric', month: 'short', year: 'numeric' }) => t ? new Date(t).toLocaleDateString('id-ID', o) : '-';
const fTime = (t) => t ? new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '-';
const fNum = (n, d = 1) => n == null ? '-' : Number(n).toLocaleString('id-ID', { maximumFractionDigits: d });
const ymd = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const plain = (s) => String(s ?? '').replace(/\[\[.*?\]\]/g, '').replace(/(\d?)\\frac\{(.*?)\}\{(.*?)\}/g, '$1 $2/$3').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/[*$\\{}^]|circ/g, '').replace(/\s+/g, ' ').trim();
const catTag = (c) => c ? `<span class="tag ${c.n === 2 ? ['no', 'ok'][c.i] : ['no', 'part', 'ok', 'top'][c.i]}">${h(c.t)}</span>` : '';
const initials = (n) => String(n || '?').split(/\s+/).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
// Lingkaran inisial hanya untuk tombol akun dan halaman profil; di daftar, siswa tanpa foto tampil tanpa lingkaran.
const avatar = (u, s = 40, tetap = false) => u?.photo ? `<img class="av" style="width:${s}px;height:${s}px" src="${h(u.photo)}" alt="">` : !tetap ? '' : `<span class="av" style="width:${s}px;height:${s}px;font-size:${Math.round(s * .36)}px">${h(initials(u?.name))}</span>`;
const ttl = (u) => [u.birthplace, u.birth ? fDate(u.birth, { day: 'numeric', month: 'long', year: 'numeric' }) : ''].filter(Boolean).join(', '); // tempat, tanggal lahir
const IMG = (f) => window.DEMO_IMG?.[f] || '/img/' + f; // gambar bawaan aplikasi
const logo = (s = 34) => `<img class="logo" style="width:${s}px;height:${s}px" src="${h(S.info.logo || IMG('logo-sekolah.webp'))}" alt="">`;

// ---------- rumus sederhana ----------
function tex(src) {
  let i = 0; const CM = { times: '×', div: '÷', circ: '°', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', cdot: '·', pi: 'π', angle: '∠', triangle: '△', quad: ' &nbsp; ', approx: '≈', pm: '±', ldots: '...', dots: '...' };
  const op = (c) => `<span class="op">${c}</span>`;
  const arg = () => { while (src[i] === ' ') i++; if (src[i] === '{') { i++; const r = run('}'); i++; return r; } if (src[i] === '\\') return cmd(); return h(src[i++] ?? ''); };
  const cmd = () => { i++; const m = /^[a-zA-Z]+/.exec(src.slice(i)); if (!m) return h(src[i++] ?? ''); i += m[0].length; const n = m[0];
    if (n === 'frac' || n === 'dfrac' || n === 'tfrac') { const a = arg(), b = arg(); return `<span class="fr"><span>${a}</span><span>${b}</span></span>`; }
    if (n === 'sqrt') return `<span class="sq">√<span>${arg()}</span></span>`; if (n === 'text' || n === 'mathrm') return arg(); if (n === 'left' || n === 'right') return '';
    return 'times div approx le leq ge geq ne neq pm'.split(' ').includes(n) ? op(CM[n]) : CM[n] ?? h(n); };
  const run = (end) => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; if (c === '\\') o += cmd(); else if (c === '^') { i++; const a = arg(); o += a === '°' ? a : `<sup>${a}</sup>`; } else if (c === '_') { i++; o += `<sub>${arg()}</sub>`; } else if (c === '{') { i++; o += run('}'); i++; } else if (c === '-') { i++; o += o && !/op">.<\/span>\s*$/.test(o) ? op('−') : '−'; } else if (c === '+' || c === '=' || c === '<' || c === '>') { i++; o += op(h(c)); } else { o += h(c); i++; } } return o; };
  return `<span class="tx">${run()}</span>`;
}
// ---------- gambar soal ----------
// Video dan dokumen dari tautan YouTube atau Google Drive
function embedUrl(u) { u = String(u || '').trim(); let m = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/.exec(u); if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1]; m = /drive\.google\.com\/(?:file\/(?:u\/\d+\/)?d\/|(?:open|uc)\?(?:.*&)?id=)([\w-]{15,})/.exec(u); if (m) return `https://drive.google.com/file/d/${m[1]}/preview`; m = /docs\.google\.com\/(presentation|document)\/d\/([\w-]{15,})/.exec(u); return m ? `https://docs.google.com/${m[1]}/d/${m[2]}/preview` : null; }
const vidList = (v) => String(v || '').split('\n').map((x) => x.trim()).filter(Boolean); // satu langkah bisa punya beberapa video, satu link per baris
const ytId = (u) => (/youtube-nocookie\.com\/embed\/([\w-]{11})/.exec(embedUrl(u) || '') || [])[1];
const player = (u) => { const e = embedUrl(u); return e ? `<div class="vid"><iframe src="${h(e)}" title="Video materi" allow="fullscreen; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" loading="lazy"></iframe></div>` : /^(\/f\/|data:video)/.test(u || '') ? `<div class="vid"><video src="${h(u)}" controls preload="metadata"></video></div>` : ''; };
const FIG = {
  video(p) { return player(p.join('|')) || '<p class="mu">Tautan video tidak dikenali.</p>'; },
  batang(p) { const d = pairs(p[1]); if (!d.length) return ''; const mx = Math.max(...d.map((x) => x[1])) || 1; const st = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000, 5000, 10000].find((s) => mx / s <= 6) || mx / 5; const top = Math.ceil(mx / st) * st, W = 420, H = 230, x0 = 44, y0 = 186, bw = (W - x0 - 10) / d.length; let g = '';
    for (let v = 0; v <= top + 1e-9; v += st) { const y = y0 - v / top * 160; g += `<path d="M${x0} ${y}H${W - 6}" stroke="${v ? '#dfe5ee' : '#5b667a'}"/><text x="${x0 - 7}" y="${y + 4}" text-anchor="end">${fNum(v)}</text>`; }
    d.forEach(([n, v], i) => { const hh = v / top * 160; g += `<rect x="${x0 + bw * i + bw * .2}" y="${y0 - hh}" width="${bw * .6}" height="${hh}" fill="#2a80c5"/><text x="${x0 + bw * (i + .5)}" y="${y0 + 18}" text-anchor="middle">${h(n)}</text>`; }); return fig(p[0], W, H - 16, g); },
  piktogram(p) { const d = pairs(p[2]); const st = '<path d="M12 2l3 6.6 7 .7-5.300 4.800 1.500 7L12 17.500 5.800 21.100l1.500-7L2 9.300l7-.7z" fill="#f0a020"/>'; return `<figure class="fig"><figcaption>${h(p[0])}</figcaption><table class="pik">${d.map(([n, v]) => `<tr><th>${h(n)}</th><td>${`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">${st}</svg>`.repeat(Math.min(40, Math.floor(v)))}${v % 1 ? `<svg width="11" height="22" viewBox="0 0 12 24" aria-hidden="true">${st}</svg>` : ''}</td></tr>`).join('')}</table><p>Keterangan: <svg width="18" height="18" viewBox="0 0 24 24" aria-label="satu gambar">${st}</svg> = ${h(p[1])}</p></figure>`; },
  persegipanjang(p) { return fig('', 300, 170, `<rect x="30" y="16" width="210" height="116" ${ST}/><path d="M30 28h12V16M240 120h-12v12" fill="none" stroke="#2a5f96"/><text x="135" y="155" text-anchor="middle">${h(p[0])}</text><text x="250" y="79">${h(p[1])}</text>`); },
  segitiga(p) { return fig('', 300, 180, `<path d="M30 140L250 140 110 16z" ${ST}/><path d="M110 16V140" stroke="#2a5f96" stroke-dasharray="5 4"/><path d="M110 128h12v12" fill="none" stroke="#2a5f96"/><text x="140" y="164" text-anchor="middle">${h(p[0])}</text><text x="118" y="96">${h(p[1])}</text>`); },
  balok(p) { return fig('', 330, 210, `<path d="M30 70h190v110H30z" ${ST}/><path d="M30 70l50-46h190l-50 46zM220 70l50-46v110l-50 46z" ${ST}/><path d="M30 180l50-46h190M80 134V24" fill="none" stroke="#2a5f96" stroke-dasharray="5 4"/><text x="125" y="200" text-anchor="middle">${h(p[0])}</text><text x="250" y="176">${h(p[1])}</text><text x="278" y="84">${h(p[2])}</text>`); },
  sudut(p) { const d = Math.max(5, Math.min(180, +p[0] || 0)), a = d * Math.PI / 180, X = 120, Y = 128, r = 38; return fig('', 260, 150, `<path d="M${X} ${Y}H236M${X} ${Y}L${(X + 108 * Math.cos(a)).toFixed(1)} ${(Y - 108 * Math.sin(a)).toFixed(1)}" fill="none" stroke="#2a5f96" stroke-width="2.500" stroke-linecap="round"/>${d === 90 ? `<path d="M${X + 20} ${Y}v-20h-20" fill="none" stroke="#2a5f96" stroke-width="1.500"/>` : `<path d="M${X + r} ${Y}A${r} ${r} 0 0 0 ${(X + r * Math.cos(a)).toFixed(1)} ${(Y - r * Math.sin(a)).toFixed(1)}" fill="none" stroke="#f0a020" stroke-width="3"/>`}`); },
  bangun(p) { const B = { persegi: '80 20 200 20 200 140 80 140', 'persegi panjang': '40 35 240 35 240 125 40 125', 'jajar genjang': '80 35 250 35 200 125 30 125', trapesium: '95 30 185 30 250 130 30 130', 'belah ketupat': '140 14 230 80 140 146 50 80', 'layang-layang': '140 12 205 60 140 150 75 60', 'segi enam': '95 20 185 20 230 80 185 140 95 140 50 80' }[String(p[0]).trim().toLowerCase()]; return B ? fig('', 280, 160, `<polygon points="${B}" ${ST}/>`) : ''; },
  kubus(p) { // tinggi tiap kolom; koma = ke kanan, titik koma = baris belakang ke depan
    const G = String(p[0]).split(';').map((r) => r.split(',').map((x) => Math.max(0, Math.min(6, +x || 0)))), a = 30, k = 15, n = G.length, w = Math.max(...G.map((r) => r.length)), t = Math.max(1, ...G.flat()), W = w * a + n * k + 40, H = t * a + n * k + 34; let g = '';
    G.forEach((r, i) => r.forEach((z, c) => { for (let j = 0; j < z; j++) { const x = 20 + c * a + (n - 1 - i) * k, y = H - 16 - (n - 1 - i) * k - (j + 1) * a; g += `<path d="M${x} ${y}h${a}v${a}h${-a}z" fill="#bcdcf6" stroke="#2a5f96" stroke-width="1.500"/><path d="M${x} ${y}l${k} ${-k}h${a}l${-k} ${k}z" fill="#e3f1fc" stroke="#2a5f96" stroke-width="1.500"/><path d="M${x + a} ${y}l${k} ${-k}v${a}l${-k} ${k}z" fill="#8fc1ec" stroke="#2a5f96" stroke-width="1.500"/>`; } })); return fig('', W, H, g); },
  pecahan(p) { const [a, b] = String(p[0]).split('/').map(Number); if (!(b > 0 && b <= 24)) return ''; const w = 280 / b; let g = ''; for (let i = 0; i < b; i++) g += `<rect x="${10 + i * w}" y="10" width="${w}" height="54" fill="${i < a ? '#8fc1ec' : '#fff'}" stroke="#2a5f96" stroke-width="1.500"/>`; return fig('', 300, 74, g); },
};
const ST = 'fill="#dcecfa" stroke="#2a5f96" stroke-width="2"';
const pairs = (s) => String(s || '').split(',').map((x) => { const k = x.lastIndexOf('='); return [x.slice(0, k).trim(), parseFloat(x.slice(k + 1).replace(',', '.'))]; }).filter((x) => x[0] && isFinite(x[1]));
const fig = (cap, W, H, g) => `<figure class="fig">${cap ? `<figcaption>${h(cap)}</figcaption>` : ''}<svg viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="${h(cap || 'Gambar soal')}">${g}</svg></figure>`;
// ---------- Markdown ----------
const okUrl = (u) => /^(\/f\/|https:\/\/|data:image\/)/.test(u) || String(u).startsWith('blob:' + location.origin + '/'); // blob: hanya untuk pratinjau gambar yang baru dipilih
function inline(s) {
  return String(s).split(/(\$[^$\n]+\$)/).map((x) => /^\$[^$]+\$$/.test(x) ? tex(x.slice(1, -1)) : h(x)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, a, u) => okUrl(u) ? `<img src="${u}" alt="${a}">` : '').replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')).join('')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(>])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>');
}
function md(t) {
  const L = String(t ?? '').replace(/\r/g, '').split('\n'); let o = '', p = [], i = 0; const flush = () => { if (p.length) o += `<p>${p.map(inline).join('<br>')}</p>`; p = []; };
  while (i < L.length) { const s = L[i].trim(); let m;
    if (!s) { flush(); i++; } else if ((m = /^\[\[(\w+):(.*)\]\]$/.exec(s)) && Object.hasOwn(FIG, m[1])) { flush(); o += FIG[m[1]](m[2].split('|').map((x) => x.trim())); i++; }
    else if (/^!\[[^\]]*\]\([^)\s]+\)$/.test(s)) { flush(); o += `<figure class="fig">${inline(s)}</figure>`; i++; }
    else if ((m = /^(#{2,4})\s+(.*)/.exec(s))) { flush(); o += `<h3>${inline(m[2])}</h3>`; i++; }
    else if (s[0] === '|') { flush(); const r = []; while (i < L.length && L[i].trim()[0] === '|') { const c = L[i].trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim()); if (!c.every((x) => /^:?-{2,}:?$/.test(x))) r.push(c); i++; } o += `<div class="scroll"><table class="tb"><thead><tr>${r[0].map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map((x) => `<tr>${x.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
    else if (/^(\d+\.|-)\s/.test(s)) { flush(); const ol = /^\d/.test(s), re = ol ? /^\d+\.\s+/ : /^-\s+/; let li = ''; while (i < L.length && re.test(L[i].trim())) { li += `<li>${inline(L[i].trim().replace(re, ''))}</li>`; i++; } o += ol ? `<ol>${li}</ol>` : `<ul>${li}</ul>`; }
    else if (s[0] === '>') { flush(); const q = []; while (i < L.length && L[i].trim()[0] === '>') { q.push(L[i].trim().replace(/^>\s?/, '')); i++; } o += `<blockquote>${md(q.join('\n'))}</blockquote>`; }
    else { p.push(L[i]); i++; } }
  flush(); return o;
}
// ---------- grafik ----------
function stackChart(rows, { a = 'Belajar', b = 'Ujian', unit = 'menit' } = {}) { // rows: [label, a, b]
  const mx = Math.max(10, ...rows.map((r) => r[1] + r[2])), st = [5, 10, 15, 20, 30, 60, 120, 240, 600, 1200, 3000].find((s) => mx / s <= 4) || mx / 4, top = Math.ceil(mx / st) * st;
  return `<div class="lg"><span><i class="k1"></i>${a}</span><span><i class="k2"></i>${b}</span></div><div class="sc" role="img" aria-label="${h(rows.map((r) => `${r[0]}: ${r[1]} ${unit} ${a.toLowerCase()}, ${r[2]} ${unit} ${b.toLowerCase()}`).join('; '))}"><div class="ax">${[4, 3, 2, 1, 0].map((k) => k * st <= top ? `<span style="bottom:${k * st / top * 100}%"><b>${fNum(k * st)}</b></span>` : '').join('')}</div><div class="bars">${rows.map((r) => `<div class="bar" tabindex="0"><div class="st"><u class="k2" style="height:${r[2] / top * 100}%"></u><u class="k1" style="height:${r[1] / top * 100}%"></u></div><small>${h(r[0])}</small><span class="tip"><b>${fNum(r[1])} ${unit}</b> ${a.toLowerCase()}<br><b>${fNum(r[2])} ${unit}</b> ${b.toLowerCase()}</span></div>`).join('')}</div></div>`;
}
function gauge(v, cap) { const P = 251.3, x = Math.max(0, Math.min(100, v || 0)), an = (x / 100 * 180 - 180) * Math.PI / 180; return `<div class="ga"><svg viewBox="0 0 200 122" role="img" aria-label="${v == null ? 'Belum ada nilai' : fNum(v)}"><path d="M20 104a80 80 0 0 1 160 0" fill="none" stroke="#f3e3c8" stroke-width="15" stroke-linecap="round"/>${v != null ? `<path d="M20 104a80 80 0 0 1 160 0" fill="none" stroke="#0a6cff" stroke-width="15" stroke-linecap="round" stroke-dasharray="${P * x / 100} 999"/>` : ''}<path d="M100 104L${100 + 50 * Math.cos(an)} ${104 + 50 * Math.sin(an)}" stroke="#0b1238" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="104" r="8" fill="#fff" stroke="#0b1238" stroke-width="4"/></svg><p>${h(cap)} <strong>${v == null ? '-' : fNum(v, 2)}</strong></p></div>`; }
function calendar(marks = {}, ym) { const t = new Date(), [y, m] = ym || [t.getFullYear(), t.getMonth()], f = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate(), lead = f.getDay(), today = ymd(t); let c = ''; for (let i = 0; i < lead; i++) c += '<i></i>'; for (let d = 1; d <= n; d++) { const k = `${y}-${two(m + 1)}-${two(d)}`, mk = marks[k]; c += `<span class="${k === today ? 'td ' : ''}${mk ? 'mk ' + mk[0] : ''}" ${mk ? `title="${h(mk[1])}"` : ''}>${d}</span>`; } return `<div class="cal"><header><button class="ib" data-a="cal" data-d="-1" aria-label="Bulan sebelumnya">${ic('chevron-left', 18)}</button><b>${BULAN[m]} ${y}</b><button class="ib" data-a="cal" data-d="1" aria-label="Bulan berikutnya">${ic('chevron-right', 18)}</button></header><div class="cg">${['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((x) => `<small>${x}</small>`).join('')}${c}</div></div>`; }
A.cal = (el) => { const [y, m] = calendar.ym || [new Date().getFullYear(), new Date().getMonth()]; const d = new Date(y, m + +el.dataset.d, 1); calendar.ym = [d.getFullYear(), d.getMonth()]; el.closest('.cal').outerHTML = calendar(calendar.marks, calendar.ym); };
const daysTo = (d) => d ? Math.ceil((new Date(d + 'T00:00:00') - new Date(new Date().toDateString())) / DAY) : null;

// ---------- kerangka halaman ----------
const NAV = {}; // diisi oleh siswa/menu.js atau admin/umum.js
const navGroups = () => (S.me.role === 'siswa' ? NAV.siswa() : NAV.staff()).map((g) => ({ ...g, items: g.items.filter((x) => !x[3] || S.me.role === 'admin') })).filter((g) => g.items.length);
const navOf = () => navGroups().flatMap((g) => g.items);
function shell(act, html) {
  const G = navGroups(), hm = G[0].items[0][0]; document.body.className = 'ap'; S.fold ??= {};
  if (S.me.role !== 'siswa' && !S.lemahTanya) { let l = null; try { l = sessionStorage.getItem('tka_lemah'); } catch {} if (l) { S.lemahTanya = 1; setTimeout(() => { if (!document.querySelector('#layer .dlg')) A.chPass(null, true); }, 600); } }
  const lk = ([k, i, t]) => `<a href="${U(`${k}`)}" class="${k === act ? 'on' : ''}" ${k === act ? 'aria-current="page"' : ''}>${ic(i)}<span>${h(t)}</span></a>`;
  const has = (g) => g.items.some((x) => x[0] === act), sis = S.me.role === 'siswa', my = sis && G.find(has);
  $('#app').innerHTML = `<div class="sh ${sis ? 'sis' : ''}"><aside class="sb"><a class="br" href="${U(`${hm}`)}">${logo()}<b>${h(S.info.app)}</b></a><nav aria-label="Menu utama">${G.filter((g) => !g.foot).map((g) => g.t ? `<details class="${sis ? 'bab' : ''} ${has(g) ? 'on' : ''}" data-g="${g.t}" ${S.fold[g.t] && !has(g) ? '' : 'open'}><summary>${sis ? `<i>${ic(g.i, 19)}</i><span><b>${h(g.t)}</b><small>${h(g.n)}</small></span>` : h(g.t)}${ic('chevron-down', 16)}</summary>${g.items.map(lk).join('')}</details>` : g.items.map(lk).join('')).join('')}</nav>${sis ? `<div class="aku ${act === 'profil' ? 'on' : ''}"><a href="${U('profil')}">${avatar(S.me, 38, true)}<span><b>${h(S.me.name)}</b><small>${h(S.me.class_name ? 'Kelas ' + S.me.class_name : S.me.username)}</small></span></a><button class="ib" data-a="logout" aria-label="Keluar" title="Keluar">${ic('log-out', 19)}</button></div>` : `<div class="sf"><small>${h(S.info.school)}</small></div>`}</aside>
  <div class="mn"><header class="tp"><a class="br m" href="${U(`${hm}`)}">${logo(30)}<b>${h(S.info.app)}</b></a><div class="qs"><label>${ic('search', 18)}<input type="search" placeholder="${S.me.role === 'siswa' ? 'Cari materi atau menu' : 'Cari siswa, paket soal, atau menu'}" data-i="quick" id="quick" autocomplete="off" aria-label="Cari"></label><div id="qr"></div></div><button class="me" data-a="meMenu" aria-label="Menu akun">${avatar(S.me, 34, true)}<span>${h(S.me.name.split(' ')[0])}</span>${ic('chevron-down', 16)}</button></header><main id="main">${my?.t && my.items.length > 1 ? `<nav class="tabs" aria-label="Menu ${h(my.t)}">${my.items.map(([k, , t]) => `<a href="${U(k)}" ${k === act ? 'class="on" aria-current="page"' : ''}>${h(t)}</a>`).join('')}</nav>` : ''}${html}</main></div>
  <nav class="bn" aria-label="Menu bawah">${G.map((g, n) => { const x = g.t ? [g.to, g.i, g.s || g.t] : g.items[0], on = has(g) ? 'on' : ''; return x[0] ? `<a href="${U(`${x[0]}`)}" class="${on} ${g.dot ? 'dot' : ''}">${ic(x[1], 22)}<span>${x[2]}</span></a>` : `<button data-a="navSheet" data-n="${n}" class="${on}">${ic(x[1], 22)}<span>${x[2]}</span></button>`; }).join('')}</nav></div>`;
  $$('.sb details').forEach((d) => d.addEventListener('toggle', () => { S.fold[d.dataset.g] = !d.open; })); $('.sb nav a.on')?.scrollIntoView({ block: 'nearest' }); { const t = $('.tabs .on'); if (t) t.parentElement.scrollLeft = t.offsetLeft - 40; }
  window.scrollTo(0, 0);
}
A.navSheet = (el) => { const g = navGroups()[+el.dataset.n], now = cur(); modal(g.t, `<div class="mlist">${g.items.map(([k, i, t]) => `<button data-a="go" data-to="${k}" class="${k === now ? 'on' : ''}">${ic(i)}${h(t)}</button>`).join('')}</div>`); };
A.meMenu = () => modal(S.me.name, `<div class="mlist"><p class="mu">${h(S.me.username)}, ${S.me.role === 'siswa' ? 'siswa ' + h(S.me.class_name || '') : roleName(S.me.role)}</p>${S.me.role === 'siswa' ? `<button data-a="go" data-to="profil">${ic('user')}Lihat profil</button>` : `<button data-a="chPass">${ic('key-round')}Ganti kata sandi</button><button data-a="duaBuka">${ic('shield-check')}Verifikasi dua langkah<small>${S.me.dua ? 'Aktif' : 'Belum aktif'}</small></button><button data-a="keluarSemua">${ic('monitor-smartphone')}Keluar dari semua perangkat</button>`}${pasangBisa() ? `<button data-a="pasangApp">${ic('monitor-smartphone')}Pasang di layar utama</button>` : ''}<button data-a="logout" class="red">${ic('log-out')}Keluar</button></div>`);
A.logout = async () => { const l = loginPage(); try { await api(S.me?.role === 'siswa' ? 'stu.here' : 'adm.here', { off: 1 }); } catch {} try { await api('auth.logout'); } catch {} try { for (const k of Object.keys(localStorage)) if (/^tka_ans_/.test(k)) localStorage.removeItem(k); } catch {} dropToken(); closeModal(); go(l); };
A.chPass = (el, lemah) => modal('Ganti kata sandi', `<form data-f="chPass" id="fcp" class="fm">${lemah ? '<p class="cwarn">Kata sandi Anda terlalu pendek atau mudah ditebak. Ganti sekarang agar akun sekolah tetap aman.</p>' : ''}${fld('Kata sandi lama', pwBox('old', 'required autocomplete="current-password"'))}${fld('Kata sandi baru', pwBox('new', 'minlength="12" required autocomplete="new-password"'), 'Minimal 12 karakter, campuran huruf dan angka atau simbol, tanpa kata umum seperti admin, sekolah, atau username. Contoh pola: Kopi-Sawah-Merah-27')}</form>`, { foot: '<button class="btn" type="submit" form="fcp">Ganti kata sandi</button>' });
F.chPass = async (o) => { const r = await api('auth.password', o); S.token = r.token; store.set(TOKEN, r.token); try { sessionStorage.removeItem('tka_lemah'); } catch {} closeModal(); toast('Kata sandi sudah diganti. Perangkat lain harus masuk lagi.'); };
A.keluarSemua = async () => { if (!(await ask('Keluar dari semua perangkat?', 'Akun ini akan keluar di semua HP, laptop, dan komputer, termasuk perangkat ini. Pakai ini jika lupa keluar di komputer sekolah atau warnet.', 'Keluar dari semua'))) return; guard(async () => { await api('auth.logoutAll'); const l = loginPage(); dropToken(); closeModal(); go(l); }); };
// Verifikasi dua langkah: kata sandi + kode 6 angka dari aplikasi authenticator (Google Authenticator, Microsoft Authenticator, dan sejenisnya).
async function pakaiQr() { if (typeof qrcode === 'function') return; const v = ($('script[src*="/js/umum/inti.js"]')?.src.split('?v=')[1]) || ''; await new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = '/js/umum/qr.js?v=' + v; sc.onload = ok; sc.onerror = no; document.head.append(sc); }); }
if (typeof qrSvg !== 'function') window.qrSvg = (text, px = 120) => { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" width="${px}" height="${px}" role="img" aria-label="Kode QR" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`; };
A.duaBuka = () => S.me.dua
  ? modal('Verifikasi dua langkah', `<form id="fdm" data-f="duaMati" class="fm"><p class="cok">${ic('shield-check', 18)}<span>Aktif. Setiap masuk, Anda mengetik kata sandi lalu kode 6 angka dari aplikasi authenticator.</span></p><p class="mu">Mematikan fitur ini membuat akun kembali hanya dilindungi kata sandi.</p>${fld('Kata sandi', pwBox('password', 'required autocomplete="current-password"'))}${fld('Kode dari aplikasi atau kode cadangan', '<input name="code" required inputmode="numeric" autocomplete="one-time-code" maxlength="12">')}</form>`, { foot: '<button class="btn ghost" data-a="close">Tutup</button><button class="btn red" type="submit" form="fdm">Matikan</button>' })
  : modal('Nyalakan verifikasi dua langkah', `<form id="fdb" data-f="duaBaru" class="fm"><p>Setelah menyala, orang yang mengetahui kata sandi Anda tetap tidak bisa masuk tanpa HP Anda.</p><ol class="dlk"><li>Pasang <b>Google Authenticator</b> atau <b>Microsoft Authenticator</b> dari Play Store atau App Store.</li><li>Ketik kata sandi Anda di bawah, lalu pindai kode QR yang muncul dengan aplikasi itu.</li><li>Ketik kode 6 angka yang tampil di aplikasi.</li></ol>${fld('Kata sandi', pwBox('password', 'required autocomplete="current-password"'))}</form>`, { foot: '<button class="btn ghost" data-a="close">Batal</button><button class="btn" type="submit" form="fdb">Lanjut</button>' });
F.duaBaru = async (o) => { const r = await api('auth.duaBaru', o); await pakaiQr();
  modal('Pindai kode QR', `<form id="fda" data-f="duaAktif" class="fm"><div class="dqr">${qrSvg(r.uri, 190)}<div><p>Di aplikasi authenticator, tekan <b>+</b> lalu <b>Pindai kode QR</b>. Jika tidak bisa memindai, pilih <b>Masukkan kunci</b> dan ketik:</p><code class="dkey">${h(r.rahasia)}</code></div></div>${fld('Kode 6 angka dari aplikasi', '<input name="code" required inputmode="numeric" autocomplete="one-time-code" maxlength="7" pattern="[0-9 ]{6,7}">')}</form>`, { foot: '<button class="btn ghost" data-a="close">Batal</button><button class="btn" type="submit" form="fda">Nyalakan</button>' }); };
F.duaAktif = async (o) => { const r = await api('auth.duaAktif', o); S.me.dua = true; DUA.kode = r.cadangan;
  modal('Simpan kode cadangan', `<p class="cok">${ic('shield-check', 18)}<span>Verifikasi dua langkah sudah menyala. Perangkat lain yang masih masuk dengan akun ini sudah dikeluarkan.</span></p><p>Jika HP hilang atau aplikasinya terhapus, masuk memakai salah satu kode di bawah. <b>Setiap kode hanya bisa dipakai sekali.</b> Cetak atau simpan di tempat aman, jangan di HP yang sama.</p><ul class="dcad">${r.cadangan.map((c) => `<li><code>${h(c)}</code></li>`).join('')}</ul>`, { foot: '<button class="btn ghost" data-a="duaUnduh">Unduh sebagai teks</button><button class="btn" data-a="close">Sudah saya simpan</button>' }); };
const DUA = {};
A.duaUnduh = () => { const t = `Kode cadangan verifikasi dua langkah\n${S.info.app} - ${S.info.school}\nAkun: ${S.me.username}\nDibuat: ${new Date().toLocaleString('id-ID')}\n\nSetiap kode hanya bisa dipakai sekali.\n\n${(DUA.kode || []).join('\n')}\n`; const a = document.createElement('a'), u = URL.createObjectURL(new Blob([t], { type: 'text/plain' })); a.href = u; a.download = `kode-cadangan-${S.me.username}.txt`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
F.duaMati = async (o) => { await api('auth.duaMati', o); S.me.dua = false; closeModal(); toast('Verifikasi dua langkah dimatikan'); };
const pwBox = (name, attr = '') => `<span class="pw"><input name="${name}" type="password" ${attr}><button type="button" class="ib" data-a="eye" aria-label="Tampilkan" title="Tampilkan">${ic('eye', 18)}</button></span>`; // kolom rahasia dengan tombol mata
const roleName = (r) => ({ admin: 'Super admin', guru: 'Admin' })[r] || 'Siswa';
const fld = (l, inp, hint) => `<label class="fl"><span>${l}</span>${inp}${hint ? `<small>${hint}</small>` : ''}</label>`;
const opt = (list, v) => list.map(([k, t]) => `<option value="${h(k)}" ${String(k) === String(v ?? '') ? 'selected' : ''}>${h(t)}</option>`).join('');
const head = (t, sub, act = '') => `<div class="hd"><div><h1>${h(t)}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="ac">${act}</div></div>`;
const empty = (i, t, s, act = '') => `<div class="em">${ic(i, 30)}<h3>${h(t)}</h3><p>${h(s)}</p>${act}</div>`;
const loading = (act) => { if (!$('.sh') || document.body.className !== 'ap') shell(act, '<div class="ld"></div>'); };
let quickData = null;
C.quick = async (el) => { const v = el.value.trim().toLowerCase(), box = $('#qr'); if (!v) { box.innerHTML = ''; return; }
  if (!quickData || quickData.id !== S.me.id) { quickData = { id: S.me.id, L: [] }; try { if (S.me.role === 'siswa') { const d = await api('stu.home'); quickData.L = d.courses.map((c) => [c.title, 'Kursus', 'kursus-' + c.id]); } else { const [u, p] = await Promise.all([api('adm.users'), api('adm.packets')]); quickData.L = [...u.users.map((x) => [x.name, 'Siswa', 'siswa-' + x.id]), ...p.map((x) => [x.title, 'Paket soal', 'soal-' + x.id])]; } } catch {} }
  const L = [...navOf().map((n) => [n[2], 'Menu', n[0]]), ...(S.me.role === 'admin' ? [['Pemakaian Cloudflare', 'Pengaturan', 'kuota']] : []), ...quickData.L].filter((x) => x[0].toLowerCase().includes(v)).slice(0, 7); if ($('#qr')) $('#qr').innerHTML = L.length ? L.map((x) => `<a href="${U(`${x[2]}`)}">${h(x[0])}<small>${x[1]}</small></a>`).join('') : '<p>Tidak ditemukan</p>'; };
document.addEventListener('click', (e) => { if (!e.target.closest('.qs') && $('#qr')) $('#qr').innerHTML = ''; });
// Perkecil foto sebelum diunggah
const readFile = (f) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(new Error('File tidak terbaca')); r.readAsDataURL(f); });
async function shrink(file, max = 1200, sq = false) { const src = await readFile(file); if (!/^image\/(png|jpeg|webp)/.test(file.type)) return src; const im = new Image(); await new Promise((ok, no) => { im.onload = ok; im.onerror = () => no(new Error('Gambar tidak terbaca')); im.src = src; }); const cv = document.createElement('canvas'), g = cv.getContext('2d'); if (sq) { const s = Math.min(im.width, im.height); cv.width = cv.height = max; g.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, max, max); } else { const k = Math.min(1, max / Math.max(im.width, im.height)); cv.width = im.width * k; cv.height = im.height * k; g.drawImage(im, 0, 0, cv.width, cv.height); } return cv.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', .86); }
async function potong(file, w, ht) { // potong tengah sesuai ukuran, sedikit condong ke atas supaya kepala tidak terpotong
  if (!/^image\//.test(file.type)) throw new Error('Pilih file gambar.'); if (file.size > 15e6) throw new Error('Ukuran foto maksimal 15 MB.'); const src = await readFile(file), im = new Image(); await new Promise((ok, no) => { im.onload = ok; im.onerror = () => no(new Error('Gambar tidak terbaca. Coba simpan sebagai JPG dulu.')); im.src = src; });
  const k = Math.max(w / im.width, ht / im.height), sw = w / k, sh = ht / k, cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = w; cv.height = ht; g.fillStyle = '#fff'; g.fillRect(0, 0, w, ht); g.drawImage(im, (im.width - sw) / 2, (im.height - sh) * .3, sw, sh, 0, 0, w, ht); return cv.toDataURL('image/jpeg', .88);
}
async function upload(file, folder, o = {}) { if (file.size > 10e6) throw new Error('Ukuran file maksimal 10 MB.'); const data = await shrink(file, o.max, o.sq); return (await api('adm.upload', { data, name: file.name, folder })).url; }
function download(name, text) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
const csv = (rows) => rows.map((r) => r.map((c) => { let s = String(c ?? ''); if (/^[=+@\t\r]/.test(s) || (/^-/.test(s) && !/^-\d+([.,]\d+)?$/.test(s))) s = "'" + s; return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(';')).join('\r\n');

// ---------- pasang aplikasi di layar utama (PWA) ----------
let pasangEv = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pasangEv = e; document.dispatchEvent(new Event('pasangsiap')); });
window.addEventListener('appinstalled', () => { pasangEv = null; $('.pwa')?.remove(); });
const sudahPasang = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const diIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const pasangBisa = () => !window.DEMO && !sudahPasang() && (location.protocol === 'https:' || location.hostname === 'localhost');
A.pasangApp = async () => {
  if (pasangEv) { const e = pasangEv; pasangEv = null; closeModal(); e.prompt(); try { const r = await e.userChoice; if (r.outcome === 'accepted') { toast('SIAP TKA dipasang di layar utama'); $('.pwa')?.remove(); } } catch {} return; }
  const ios = diIOS(), hp = /android|mobile/i.test(navigator.userAgent);
  modal('Pasang di layar utama', `<div class="pwal"><p>Setelah dipasang, SIAP TKA terbuka dari ikon di layar utama seperti aplikasi, tanpa mengetik alamat. Tidak perlu Play Store.</p>${ios ? `<ol><li>Buka halaman ini di <b>Safari</b>.</li><li>Tekan tombol <b>Bagikan</b> ${ic('share', 16)} di bawah layar.</li><li>Pilih <b>Tambahkan ke Layar Utama</b>, lalu <b>Tambah</b>.</li></ol>` : hp ? `<ol><li>Buka halaman ini di <b>Chrome</b>.</li><li>Tekan menu <b>titik tiga</b> ${ic('ellipsis-vertical', 16)} di kanan atas.</li><li>Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.</li></ol>` : `<ol><li>Buka halaman ini di <b>Chrome</b> atau <b>Edge</b>.</li><li>Tekan ikon pasang ${ic('download', 16)} di ujung kanan kolom alamat.</li><li>Pilih <b>Instal</b>.</li></ol>`}<p class="mu">Internet tetap dibutuhkan untuk belajar dan ujian.</p></div>`, { foot: '<button class="btn" data-a="close">Mengerti</button>' });
};
// kartu ajakan di beranda siswa (HP), bisa disembunyikan 30 hari
function pasangKartu(tempat) {
  if (!pasangBisa() || !tempat || $('.pwa')) return; let tutup = 0; try { tutup = +store.get('pwa_tutup') || 0; } catch {} if (Date.now() - tutup < 30 * 864e5) return;
  const hp = /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent) || diIOS(); if (!hp && !pasangEv) return;
  tempat.insertAdjacentHTML('afterbegin', `<section class="cd pwa"><img src="/img/ikon-pasang-192.png" alt=""><div><b>Pasang SIAP TKA di HP</b><span>Buka langsung dari layar utama seperti aplikasi.</span></div><div class="pwab"><button class="btn sm" data-a="pasangApp">Pasang</button><button class="ib" data-a="pasangTutup" aria-label="Sembunyikan">${ic('x', 18)}</button></div></section>`);
}
A.pasangTutup = () => { store.set('pwa_tutup', String(Date.now()), true); $('.pwa')?.remove(); };
