// Menentukan halaman yang dibuka dan menyiapkan data awal.
'use strict';
const OPEN = ['masuk', 'masukadmin', 'ujian', 'pasang', 'skor'], STU = ['beranda', 'belajar', 'kursus', 'langkah', 'simulasi', 'ujianlain', 'nilai', 'hasil', 'capaian', 'profil'];
let seq = 0;
async function route() {
  const [n, id] = pecah(cur()), me = ++seq; closeModal(); if (typeof L !== 'undefined') { clearInterval(L.t); L.res = null; L.pass = false; } if (typeof E !== 'undefined') clearInterval(E.tick);
  if (S.info.setup && n !== 'pasang' && n !== 'skor') return go('pasang'); if (!S.info.setup && n === 'pasang') return go('masukadmin');
  if (!S.me && !OPEN.includes(n)) return go(R[n] && !STU.includes(n) ? 'masukadmin' : 'masuk'); const home = S.me && (S.me.role === 'siswa' ? 'beranda' : 'dasbor');
  if (S.me && (n === 'masuk' || n === 'masukadmin' || !R[n])) return go(home); if (!R[n]) return go('masuk'); if (S.me && !OPEN.includes(n) && (S.me.role === 'siswa') !== STU.includes(n)) return go(home);
  try { await R[n](id); } catch (e) { if (me !== seq || e.status === 401) return; console.warn(e); const msg = empty(e.offline ? 'wifi-off' : 'circle-alert', e.offline ? 'Tidak ada internet' : 'Belum bisa dibuka', e.message, '<button class="btn" data-a="reload">Coba lagi</button>'); if ($('#main') && document.body.className === 'ap') $('#main').innerHTML = msg; else if (S.me) { shell('', msg); } else $('#app').innerHTML = msg; }
}
A.hard = () => location.reload();
A.reload = () => route();
if (window.DEMO) window.addEventListener('hashchange', route);
(async () => {
  const set = (b) => { S.info = b.info; S.me = b.me; if (!b.me) S.token = null; };
  if (!window.DEMO && location.hash.length > 1 && RUTE === 'masuk') { const r = decodeURIComponent(location.hash.slice(1)); if (PATH[pecah(r)[0]] != null) return location.replace(U(r)); } // tautan lama
  let old = null; try { old = window.DEMO ? null : JSON.parse(store.get('awal_' + AREA) || 'null'); } catch {}
  const t = carry.take('toast'); if (t) toast(...t);
  if (old && !!old.me === !!S.token) { set(old); S.courses = old.courses; S.ready = old.ready; route(); } // langsung tampil dari data sebelumnya, lalu dicocokkan
  try { let b = await api('pub.boot', { token: S.token });
    // pemasangan pertama: database sedang diisi soal dan materi awal secara bertahap
    while (b.info.isi != null && b.info.isi < 100) { $('#app').innerHTML = `<div class="boot"><div class="cd c" style="max-width:440px;margin:18vh auto;padding:28px"><h1 style="font-size:22px">Menyiapkan aplikasi</h1><p class="mu">Database baru sedang diisi soal, materi, dan simulasi awal. Ini hanya terjadi sekali.</p><div class="pbar" style="margin:16px 0 6px;width:100%;height:9px"><i style="width:${b.info.isi}%"></i></div><b>${b.info.isi}%</b></div></div>`; b = await api('pub.boot', { token: S.token }); }
    const was = !!S.me, role = S.me?.role; if (!old) set(b); else { S.info = b.info; if (was && !b.me) { const l = loginPage(); dropToken(); return go(l); } if (b.me) S.me = b.me; } if (!b.me && !old) store.del(TOKEN); keepBoot(); if (window.DEMO && !location.hash) location.hash = 'masuk'; else if (!old || (S.me && S.me.role !== role)) route(); }
  catch (e) { if (!old) $('#app').innerHTML = empty('wifi-off', 'Aplikasi belum bisa dibuka', e.message, '<button class="btn" data-a="hard">Muat ulang</button>'); }
})();

if (!window.DEMO && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
