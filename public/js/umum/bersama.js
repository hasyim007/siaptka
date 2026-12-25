// Alat yang dipakai beberapa halaman.
'use strict';
const TIPE = { materi: ['book-open', 'Materi'], contoh: ['lightbulb', 'Contoh'], latihan: ['square-pen', 'Latihan'], kuis: ['clipboard-check', 'Kuis'] };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const barP = (p, l) => `<div class="pb" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${h(l || 'Kemajuan')}"><i style="width:${p}%"></i></div>`;
const last7 = (rows, n = 7) => Array.from({ length: n }, (_, i) => { const d = new Date(Date.now() - (n - 1 - i) * DAY), r = rows.find((x) => x.day === ymd(d)); return [d.toLocaleDateString('id-ID', { weekday: 'short' }), r?.learn || 0, r?.exam || 0]; });
const sState = { done: ['check', 'Selesai'], run: ['play', 'Sedang dikerjakan'], open: ['play', 'Siap dikerjakan'], lock: ['lock', 'Terkunci'], wait: ['clock', 'Belum dibuka'] };
const exLogo = () => `<img src="${h(S.info.logo || IMG('logo-sekolah.webp'))}" alt="">`;
A.eye = (el) => { const i = el.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; el.innerHTML = ic(i.type === 'password' ? 'eye' : 'eye-off', 18); el.title = i.type === 'password' ? 'Tampilkan' : 'Sembunyikan'; el.setAttribute('aria-label', el.title); i.focus(); };
function qrSvg(text, px = 120) { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg class="qr" width="${px}" height="${px}" viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges" role="img" aria-label="Kode QR"><rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`; }

const pesanHtml = (p) => `<figure class="psn"><i>${ic('message-circle-heart', 26)}</i><div><blockquote>${h(p.text)}</blockquote><figcaption>${h(p.dari)}</figcaption></div></figure>`; // pesan semangat dari guru
