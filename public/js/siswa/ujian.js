// Menu Ujian: pilih tes, konfirmasi data dan token, konfirmasi tes, pengerjaan (layar penuh), selesai.
'use strict';
const E = {}; // keadaan ujian
function exPage(body, { user = false, cls = '' } = {}) {
  document.body.className = 'ex ' + cls;
  $('#app').innerHTML = `<header class="exh"><div class="exf" aria-hidden="true"><i></i><i></i><i></i></div><div class="exb">${exLogo()}<div><b>${h(S.info.school.toUpperCase())}</b><span>${h(String(E.ev || 'SIMULASI TKA DAN AN').toUpperCase())}</span></div></div>${user && S.me ? `<div class="exu"><span>${h(S.me.username)} - ${h(S.me.name)}</span>${S.me.photo ? avatar(S.me, 28, true) : `<i>${ic('graduation-cap', 20)}</i>`}</div>` : ''}</header><main class="exm">${body}</main>`;
  window.scrollTo(0, 0);
}
const wm = '<svg class="wm" viewBox="0 0 400 300" aria-hidden="true"><path d="M200 70C150 30 80 26 20 46v190c60-20 130-16 180 24 50-40 120-44 180-24V46c-60-20-130-16-180 24z"/><path d="M200 70v190M50 96c40-10 84-6 120 14M50 136c40-10 84-6 120 14M50 176c40-10 84-6 120 14M350 96c-40-10-84-6-120 14M350 136c-40-10-84-6-120 14M350 176c-40-10-84-6-120 14" class="ln"/></svg>';

// Tahap ujian tampil penuh satu layar seperti aplikasi ujian sungguhan: menu siswa disembunyikan sejak tombol Kerjakan ditekan.
const TAHAP = ['Konfirmasi data', 'Konfirmasi tes', 'Kerjakan', 'Selesai'];
const exIn = (k, body) => { exPage(`<div class="exfl"><div class="exfb"><button class="exback" data-a="exKeluar">${ic('chevron-left', 18)}${k === 3 ? 'Ke beranda' : 'Kembali'}</button><ol class="tah" aria-label="Tahap ujian">${TAHAP.map((t, i) => `<li class="${i < k ? 'dn' : i === k ? 'cu' : ''}" ${i === k ? 'aria-current="step"' : ''}><i>${i < k ? ic('check', 14) : i + 1}</i><span>${t}</span></li>`).join('')}</ol></div><div class="ex exin">${body}</div></div>`, { user: true, cls: 'xf' }); };
A.exKeluar = () => { try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch {} E.wantEvent = null; go(E.done ? 'beranda' : 'ujian'); };
R.ujian = async (id) => {
  clearInterval(E.tick); const t = carry.take('ujian');
  if (S.me?.role === 'siswa' && (!id || id === S.me.username)) { E.wantEvent = t?.event; return t || id ? exConfirm() : exHub(); }
  exLoginPage(id);
};
// Daftar tes yang siap dikerjakan
async function exHub() {
  loading('ujian'); const { events } = await api('ex.list'); exCount(events); if (ujianTutup() && !events.some((e) => e.sessions.some((s) => s.state === 'run'))) return ujianTutupPage('ujian'); const all = events.flatMap((e) => e.sessions.map((s) => ({ s, e }))), ready = all.filter((x) => ['run', 'open'].includes(x.s.state)).sort((a, b) => (b.s.state === 'run') - (a.s.state === 'run')), next = all.filter((x) => ['lock', 'wait'].includes(x.s.state)).slice(0, 5), [f, ...more] = ready, inf = (x) => `${x.s.total} soal, ${h(x.s.duration)} menit`;
  shell('ujian', `${head('Kerjakan ujian', ready.length ? 'Pilih tes, isi data dan token, lalu kerjakan.' : 'Tes yang sudah dibuka guru akan muncul di sini.')}
  ${f ? `<section class="siap"><div><p>${f.s.state === 'run' ? 'Belum selesai dikerjakan' : 'Siap dikerjakan'}</p><h2>${h(f.s.title)}</h2><span>${h(f.e.title)}</span></div><dl><div><dt>Soal</dt><dd>${f.s.total}</dd></div><div><dt>Menit</dt><dd>${h(f.s.duration)}</dd></div></dl><button class="btn big" data-a="exOpen" data-e="${f.e.id}">${f.s.state === 'run' ? 'Lanjutkan tes' : 'Kerjakan'}</button></section>` : `<section class="cd">${empty('monitor-play', 'Belum ada tes yang siap', next.length ? 'Tes berikutnya terbuka sesuai jadwal dari guru.' : 'Kamu bisa melanjutkan belajar dulu.', `<a class="btn" href="${U('belajar')}">Lanjutkan belajar</a>`)}</section>`}
  <div class="g3 huj"><section class="cd"><h2>Siapkan dulu</h2><ul class="spk"><li>${ic('user', 18)}Nama lengkap dan tanggal lahirmu</li><li>${ic('key-round', 18)}Token dari guru atau pengawas</li><li>${ic('wifi', 18)}Internet menyala. Jika terputus, jawabanmu tetap tersimpan di perangkat ini.</li></ul></section>
  <section class="cd"><h2>${more.length ? 'Tes lain' : 'Berikutnya'}</h2><div class="ses">${[...more, ...next].map((x) => `<div class="s ${x.s.state}"><i>${ic(sState[x.s.state][0], 15)}</i><span><b>${h(x.s.title)}</b><small>${h(x.e.title)}, ${x.s.state === 'wait' && x.s.open_at ? 'dibuka ' + fTime(x.s.open_at) : inf(x)}</small></span>${['run', 'open'].includes(x.s.state) ? `<button class="soft sm" data-a="exOpen" data-e="${x.e.id}">${x.s.state === 'run' ? 'Lanjutkan' : 'Kerjakan'}</button>` : `<em>${sState[x.s.state][1]}</em>`}</div>`).join('') || '<p class="mu">Tidak ada tes lain.</p>'}</div></section></div>`);
}
A.exHub = () => { E.wantEvent = null; go('ujian'); };
// Login ujian: muncul saat kode QR kartu peserta dipindai atau siswa belum masuk
const exLoginPage = (id) => {
  E.preUser = id;
  exPage(`<form class="exc login" data-f="exLogin"><b class="t">Selamat Datang</b><p>Silakan login dengan menggunakan username dan password yang anda miliki</p>
  <label class="exi"><span class="i">${ic('user', 18)}</span><input name="username" placeholder="Username" autocomplete="username" autocapitalize="none" required value="${h(E.preUser || '')}" aria-label="Username"></label>
  <label class="exi"><span class="i">${ic('lock', 18)}</span><input name="password" type="password" placeholder="Password" autocomplete="current-password" required aria-label="Password"><button type="button" class="ey" data-a="eye" aria-label="Tampilkan password">${ic('eye', 18)}</button></label>
  <p class="exerr" id="exerr" role="alert"></p><button class="exbtn" type="submit">Login</button></form><p class="exnote">Halaman latihan milik sekolah, bukan situs resmi TKA. <a href="${U('masuk')}">Ke halaman siswa</a></p>${window.DEMO ? '<p class="exnote">Demo: username <b>nara</b>, password <b>siap123</b>, tanggal lahir <b>1 Januari 2015</b>, token <b>SIAP27</b></p>' : ''}`, { cls: 'xc' });
};
const exErr = (m) => { const e = $('#exerr'); if (e) e.textContent = m; else toast(m, 'bad'); };
F.exLogin = async (o) => {
  exErr(''); try { const r = await api('auth.login', o); if (r.dua) return exErr('Halaman ini khusus siswa.'); S.token = r.token; store.set(TOKEN, r.token); S.me = await api('auth.me'); if (S.me.role !== 'siswa') { await api('auth.logout').catch(() => {}); dropToken(); return exErr('Halaman ini khusus siswa.'); } await exConfirm(); } catch (e) { exErr(e.message); }
};
// 2. Konfirmasi data peserta
async function exConfirm() {
  const { events } = await api('ex.list'); exCount(events); E.opts = []; if (ujianTutup() && !events.some((e) => e.sessions.some((s) => s.state === 'run'))) return ujianTutupPage('ujian');
  for (const e of events) { const s = e.sessions.find((x) => x.state === 'run' || x.state === 'open'); if (s) E.opts.push({ e, s }); }
  if (E.wantEvent) E.opts.sort((a, b) => (b.e.id === E.wantEvent) - (a.e.id === E.wantEvent));
  if (!E.opts.length) { const w = events.flatMap((e) => e.sessions).find((s) => s.state === 'wait'); exIn(0, `<div class="exc"><h1>Belum ada tes</h1><p>${w ? `Tes ${h(w.title)} ${w.open_at ? 'dibuka ' + fTime(w.open_at) : 'belum dibuka'}.` : 'Semua tes sudah selesai atau belum dijadwalkan oleh guru.'}</p><button class="exbtn" data-a="exHub">Kembali</button></div>`); return; }
  exConfirmDraw(0);
}
function exConfirmDraw(i) {
  const { e, s } = E.opts[i], y = new Date().getFullYear(), g = S.me.gender === 'P' ? 'Perempuan' : S.me.gender === 'L' ? 'Laki-Laki' : '-'; E.sid = s.id; E.ev = e.sessions.some((x) => ['tka', 'akm', 'survei'].includes(x.kind)) ? 'Simulasi TKA dan AN' : e.title;
  exIn(0, `<div class="exg"><section class="exk tok">${wm}<p>Token : ${e.token ? `<b>${h(e.token)}</b><button class="exs" data-a="exTok">Refresh</button>` : (e.ulang ? '<span>Kamu melanjutkan tes yang terputus. Minta token kepada pengawas.</span>' : '<span>Minta token kepada pengawas</span>')}</p></section>
  <form class="exk kd" data-f="exConfirm">${wm}<h1>Konfirmasi data Peserta</h1>
  <div class="ro"><b>Username</b><span>${h(S.me.username)}</span></div><div class="ro"><b>Nama Peserta</b><span>${h(S.me.name)}</span></div><div class="ro"><b>Jenis Kelamin</b><span>${g}</span></div>
  <div class="ro"><b>Mata Ujian</b>${E.opts.length > 1 ? `<select data-c="exPick" aria-label="Mata Ujian">${E.opts.map((x, k) => `<option value="${k}" ${k === i ? 'selected' : ''}>${h(x.s.title)}</option>`).join('')}</select>` : `<span>${h(s.title)}</span>`}</div>
  <label class="ro"><b>Nama Peserta</b><input name="name" placeholder="Ketikkan Nama Peserta" autocomplete="off" required></label>
  <div class="ro bd"><b>Tanggal Lahir</b><div><select name="d" aria-label="Hari"><option value="">Hari</option>${Array.from({ length: 31 }, (_, k) => `<option>${k + 1}</option>`).join('')}</select><select name="m" aria-label="Bulan"><option value="">Bulan</option>${BULAN.map((b, k) => `<option value="${k + 1}">${b}</option>`).join('')}</select><select name="y" aria-label="Tahun"><option value="">Tahun</option>${Array.from({ length: 16 }, (_, k) => `<option>${y - 5 - k}</option>`).join('')}</select></div></div>
  <label class="ro tk"><b>Token</b><input name="token" placeholder="Ketikkan token di sini" autocomplete="off" autocapitalize="characters" maxlength="6" required></label>
  <p class="exerr" id="exerr" role="alert"></p><button class="exbtn" type="submit">Submit</button></form></div>`);
}
C.exPick = (el) => exConfirmDraw(+el.value);
A.exTok = (el) => guard(async () => { const { events } = await api('ex.list'); const cur = E.opts.find((x) => x.s.id === E.sid); const e = events.find((x) => x.id === cur.e.id); if (e?.token) $('.tok b').textContent = cur.e.token = e.token; }, el);
F.exConfirm = async (o) => {
  exErr(''); if (!o.d || !o.m || !o.y) return exErr('Tanggal lahir wajib dipilih.');
  try { exReady(await api('ex.confirm', { sid: E.sid, name: o.name, birth: `${o.y}-${two(o.m)}-${two(o.d)}`, token: o.token })); } catch (e) { exErr(e.message); }
};
// 3. Konfirmasi tes
function exReady(r) {
  E.aid = r.aid; const t = new Date();
  exIn(1, `<div class="exc"><h1>Konfirmasi Tes</h1><div class="ro"><b>Nama Tes</b><span>${h(r.title)}</span></div><div class="ro"><b>Status Tes</b><span>${r.resume ? 'Lanjutkan Tes' : 'Tes Baru'}</span></div><div class="ro"><b>Waktu Tes</b><span>${t.getDate()}/${t.getMonth() + 1}/${t.getFullYear()}, ${two(t.getHours())}.${two(t.getMinutes())}</span></div><div class="ro"><b>Alokasi Waktu Tes</b><span>${h(r.duration)} Menit</span></div><button class="exbtn" data-a="exStart">Mulai</button></div>`);
}
// pengaman: kode perangkat, layar penuh, batas keluar layar
const devId = () => { let d = store.get('siap_dev'); if (!d) { d = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)); store.set('siap_dev', d, true); } return d; };
const fsGo = () => { const d = document.documentElement; try { if (!document.fullscreenElement && d.requestFullscreen) d.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); } catch {} };
A.exStart = (el) => { fsGo(); return guard(async () => {
  const r = await api('ex.start', { aid: E.aid, dev: devId() }); Object.assign(E, { ...r, i: 0, dead: performance.now() + r.left, blur: r.blur || 0, net: true, fs: E.fs || 1, done: false, dirty: false });
  try { const loc = JSON.parse(store.get('tka_ans_' + r.aid) || 'null'); if (loc?.dirty) { E.answers = { ...E.answers, ...loc.answers }; E.flags = loc.flags || E.flags; E.dirty = true; } } catch {}
  clearInterval(E.tick); E.tick = setInterval(exTick, 500); E.lastSave = Date.now(); if (r.locked) exLocked(); else drawTest();
}, el); };
// 4. Pengerjaan
function drawTest() {
  const q = E.questions[E.i], n = E.questions.length, last = E.i === n - 1, svy = E.kind === 'survei';
  exPage(`<section class="exk test fs${E.fs}">${wm}<div class="tbar"><div class="tl"><h1>Soal nomor ${E.i + 1}</h1><p class="fz">Ukuran font soal: ${[0, 1, 2].map((k) => `<button data-a="exFs" data-k="${k}" class="f${k} ${E.fs === k ? 'on' : ''}" aria-label="Ukuran huruf ${['kecil', 'sedang', 'besar'][k]}" aria-pressed="${E.fs === k}">A</button>`).join('')}</p></div>
  <div class="tr"><div class="tb1"><button class="exs up" data-a="exInfo">INFORMASI SOAL</button><span class="sisa" id="sisa">Sisa Waktu : <b></b></span><button class="exs" data-a="exList">Daftar Soal ${ic('grid-2x2', 15)}</button></div><p>${h(E.title)}</p></div></div>
  <div class="qa ${q.stimulus ? 'two' : 'one'}">${`<div class="qs1" ${q.stimulus ? 'tabindex="0" aria-label="Bacaan"' : ''}>${q.stimulus ? md(q.stimulus) : ''}</div>`}<div class="qs2"><div class="prose">${md(q.stem)}</div><div class="qz" id="qz">${qHtml(q, E.answers[q.id])}</div></div></div>
  <p class="net" id="net" role="status"></p>
  <div class="tnav"><button class="nb prev" data-a="exGo" data-d="-1" ${E.i ? '' : 'disabled'}>${ic('chevron-left', 16)}<span>Soal <u>sebelumnya</u></span></button>${svy ? '<span></span>' : `<label class="nb ragu"><input type="checkbox" data-c="exFlag" ${E.flags[q.id] ? 'checked' : ''}><span>Ragu-ragu</span></label>`}${last ? `<button class="nb next" data-a="exEnd"><span>Selesai</span>${ic('check', 16)}</button>` : `<button class="nb next" data-a="exGo" data-d="1"><span>Soal <u>berikutnya</u></span>${ic('chevron-right', 16)}</button>`}</div></section>`, { user: true, cls: 'xt' });
  qBind($('#qz'), q, E.answers[q.id], (a) => { E.answers[q.id] = a; exDirty(); }); exTick(); netShow();
}
function exDirty() { E.dirty = true; exLocal(); clearTimeout(E.deb); E.deb = setTimeout(exSave, 1200); }
const exLocal = () => store.set('tka_ans_' + E.aid, JSON.stringify({ answers: E.answers, flags: E.flags, dirty: E.dirty }), true);
async function exSave() {
  if (E.done || E.saving) return; E.saving = true; const snap = JSON.stringify([E.answers, E.flags]); E.lastSave = Date.now();
  try { const r = await api('ex.save', { aid: E.aid, answers: E.answers, flags: E.flags, blur: E.blur, dev: devId() }); E.net = true; if (r.finished) { E.saving = false; return exFinish(); } E.used = r.used; E.max_blur = r.max_blur; if (r.locked && !E.locked) { E.locked = true; E.dead = performance.now() + r.left; E.saving = false; return exLocked(); } if (JSON.stringify([E.answers, E.flags]) === snap) { E.dirty = false; exLocal(); } E.dead = performance.now() + r.left; } catch (e) { E.net = !e.offline; if (e.status === 401) { clearInterval(E.tick); } } E.saving = false; netShow();
}
function netShow() { const n = $('#net'); if (n) n.innerHTML = E.net ? '' : `${ic('wifi-off', 16)} Internet terputus. Jawabanmu tetap tersimpan di perangkat ini dan akan dikirim otomatis. Jangan tutup halaman ini.`; }
function exTick() {
  if (E.done) return; const l = Math.max(0, Math.ceil((E.dead - performance.now()) / 1000)), b = $('#sisa b'); if (b) { b.textContent = `${two(Math.floor(l / 3600))}:${two(Math.floor(l / 60) % 60)}:${two(l % 60)}`; b.parentElement.classList.toggle('low', l <= 300); }
  if (l <= 0) { exFinish(true); return; } if (Date.now() - E.lastSave > (E.net ? (E.dirty ? 4000 : 30000) : 8000)) exSave(); if (Date.now() - (E.ping || 0) > 60000) { E.ping = Date.now(); api('stu.ping', { kind: 'exam' }).catch(() => {}); }
}
A.exFs = (el) => { E.fs = +el.dataset.k; const t = $('.test'); t.className = t.className.replace(/fs\d/, 'fs' + E.fs); $$('.fz button').forEach((b, k) => { b.classList.toggle('on', k === E.fs); b.setAttribute('aria-pressed', k === E.fs); }); };
A.exGo = (el) => { E.i = Math.max(0, Math.min(E.questions.length - 1, E.i + +el.dataset.d)); drawTest(); };
C.exFlag = (el) => { const id = E.questions[E.i].id; if (el.checked) E.flags[id] = 1; else delete E.flags[id]; exDirty(); };
A.exInfo = () => { const q = E.questions[E.i]; modal('Informasi soal', `<div class="prose"><p><strong>Bentuk soal:</strong> ${TYPE[q.type]}</p>${md(HOWTO[q.type])}${q.grp ? md('Soal ini termasuk **soal grup**. Beberapa soal memakai bacaan yang sama.') : ''}${E.full && (q.type === 'mcma' || q.type === 'kategori' || q.type === 'jodoh') ? md('Soal ini dihitung benar jika **semua** bagiannya tepat.') : ''}${E.minus ? md('Jawaban salah **mengurangi nilai**. Soal yang dikosongkan tidak mengurangi nilai.') : ''}${E.kind === 'survei' ? '' : md('Tandai **Ragu-ragu** jika kamu ingin memeriksa soal ini lagi nanti.')}</div>`, { cls: 'exd', foot: '<button class="exs" data-a="close">Tutup</button>' }); };
const short = (q, a) => isBlank(a) ? '' : q.type === 'pg' ? LET[a] : q.type === 'mcma' ? [...a].sort().map((x) => LET[x]).join('') : '✓';
A.exList = () => modal('Daftar soal', `<div class="nos">${E.questions.map((q, i) => { const a = E.answers[q.id], f = isFull(q, a); return `<button data-a="exJump" data-i="${i}" class="${E.flags[q.id] ? 'rg' : f ? 'ok' : isBlank(a) ? '' : 'hf'} ${i === E.i ? 'cu' : ''}" aria-label="Soal ${i + 1}, ${E.flags[q.id] ? 'ragu-ragu' : f ? 'sudah dijawab' : 'belum lengkap'}">${i + 1}${short(q, a) ? `<i>${short(q, a)}</i>` : ''}</button>`; }).join('')}</div><p class="lgd"><span><i class="ok"></i>Sudah dijawab</span><span><i class="rg"></i>Ragu-ragu</span><span><i></i>Belum dijawab</span></p>`, { cls: 'exd' });
A.exJump = (el) => { E.i = +el.dataset.i; closeModal(); drawTest(); };
A.exEnd = () => {
  const kos = E.questions.filter((q) => !isFull(q, E.answers[q.id])).length, rg = Object.keys(E.flags).length; exSave();
  exPage(`<div class="exc end"><h1>Konfirmasi Tes</h1>${kos || rg ? `<p class="warn">${kos ? `Masih ada <b>${kos} soal</b> yang belum dijawab lengkap. ` : ''}${rg ? `<b>${rg} soal</b> masih ditandai ragu-ragu.` : ''}</p>` : ''}<p>Terima kasih telah berpartisipasi dalam tes ini. Silakan tekan tombol <mark class="r">SELESAI TES</mark> untuk mengakhiri tes. Atau tekan tombol <mark class="g">KEMBALI</mark> untuk kembali ke halaman tes.</p><p class="exerr" id="exerr" role="alert"></p><div class="two"><button class="exbtn red" data-a="exFinish">SELESAI TES</button><button class="exbtn grn" data-a="exBack">KEMBALI</button></div></div>`, { user: true, cls: 'xc' });
};
A.exBack = () => drawTest();
A.exFinish = (el) => guard(() => exFinish(), el);
async function exFinish(auto) {
  if (E.done || E.fin) return; E.fin = true; clearTimeout(E.deb);
  try {
    const r = await api('ex.finish', { aid: E.aid, answers: E.answers, dev: devId() }); E.done = true; clearInterval(E.tick); store.del('tka_ans_' + E.aid); try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch {} closeModal(); E.nx = r.next; const n = r.next, can = n?.cont, svy = r.kind === 'survei' || r.kind === 'latihan';
    S.ready = can ? 1 : 0; exIn(3, `<div class="exc end"><h1>${auto === true ? 'Waktu habis' : 'Tes selesai'}</h1><p>${h(r.title)} sudah dikumpulkan.</p>${r.score != null && !svy ? (r.cat?.m === 'akm' ? `<div class="skor akm"><b>${h(r.cat.t)}</b><span>Tingkat kompetensi (${fNum(r.score, 2)}% benar)</span></div>` : `<div class="skor"><b>${fNum(r.score, 2)}</b><span>${r.pending ? 'Nilai sementara (0-100)' : 'Nilai (0-100)'}</span>${r.pending ? `<small class="pend">${r.pending} jawaban uraian masih dinilai guru. Nilai akhir bisa naik setelah dinilai.</small>` : catTag(r.cat)}</div>`) : ''}${can ? `<p>Tes berikutnya: <b>${h(n.title)}</b> (${h(n.duration)} menit).</p><button class="exbtn" data-a="exNext">Lanjut ke tes berikutnya</button>` : `<p>${n ? `Tes berikutnya, <b>${h(n.title)}</b>, dikerjakan pada hari ke-${h(n.day)}${n.state === 'wait' && n.open_at ? ', mulai ' + fTime(n.open_at) : ''}.` : 'Semua tes dalam rangkaian ini sudah selesai.'}</p>`}${r.keluar ? `<p class="exkel">${ic('log-out', 18)}<span>Demi keamanan akunmu, kamu dikeluarkan otomatis dari semua perangkat dalam <b id="exkd">20</b> detik. Nilai dan pembahasan bisa dilihat nanti setelah masuk lagi.</span></p><button class="exbtn" data-a="exKeluar2">Keluar sekarang</button>` : `${r.show && !svy && !hasilTutup() ? `<button class="exbtn out" data-a="go" data-to="hasil-${E.aid}">Lihat hasil</button>` : ''}<button class="exbtn out" data-a="exHub">Kembali ke menu ujian</button>`}</div>`); if (r.keluar) exKeluarHitung();
  } catch (e) { E.net = !e.offline; if ($('#exerr')) exErr(e.message + ' Jawabanmu masih tersimpan di perangkat ini.'); netShow(); if (auto) E.lastSave = Date.now(); }
  E.fin = false;
}
A.exNext = (el) => guard(async () => exReady(await api('ex.confirm', { sid: E.nx.id, cont: true })), el);
const testing = () => document.body.classList.contains('xt') && !E.done;
function exOut() { // keluar dari layar ujian: dicatat, diberi peringatan, terkunci bila melewati batas
  if (!testing() || E.locked || Date.now() - (E.lastOut || 0) < 1500) return; E.lastOut = Date.now(); E.blur++; E.used = (E.used || 0) + 1; E.lastSave = 0; exSave();
  const m = E.max_blur || 0, sisa = m - E.used; if (m && sisa <= 0) return;
  modal('Kamu keluar dari layar ujian', `<div class="exw">${ic('circle-alert', 40)}<p>Membuka aplikasi lain, pindah tab, atau keluar dari layar penuh dicatat dan dilihat pengawas.</p>${m ? `<p class="exw2">Tercatat <b>${E.used} dari ${m} kali</b>. ${sisa === 1 ? 'Sekali lagi keluar, tesmu terkunci' : `Jika mencapai ${m} kali, tesmu terkunci`} dan harus dibuka oleh pengawas.</p>` : `<p class="exw2">Tercatat <b>${E.used} kali</b>.</p>`}</div>`, { foot: '<button class="btn" data-a="exBackFs">Kembali mengerjakan</button>' });
}
A.exBackFs = () => { closeModal(); fsGo(); };
function exLocked() {
  E.locked = true; closeModal(); try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch {}
  exPage(`<div class="exc end lock">${ic('lock', 44)}<h1>Tes terkunci</h1><p>Kamu sudah keluar dari layar ujian <b>${h(E.used || E.max_blur)} kali</b>. Jawaban yang sudah kamu isi tetap tersimpan dan waktu tes tetap berjalan.</p><p><b>Angkat tangan dan panggil pengawas.</b> Setelah pengawas membuka kunci, tekan tombol di bawah.</p><p class="exerr" id="exerr" role="alert"></p><button class="exbtn" data-a="exUnlock">Lanjutkan tes</button></div>`, { cls: 'xc xl' });
}
A.exUnlock = (el) => { fsGo(); guard(async () => { const r = await api('ex.start', { aid: E.aid, dev: devId() }); if (r.locked) { try { document.exitFullscreen?.().catch(() => {}); } catch {} return exErr('Kunci belum dibuka pengawas. Panggil pengawas, lalu coba lagi.'); } Object.assign(E, { questions: r.questions, answers: { ...r.answers, ...E.answers }, used: r.used, max_blur: r.max_blur, locked: false, dead: performance.now() + r.left, blur: Math.max(E.blur, r.blur || 0) }); drawTest(); }, el); };
document.addEventListener('visibilitychange', () => { if (document.hidden) exOut(); });
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) exOut(); });
// salin, tempel, klik kanan, cetak, dan pilih teks dimatikan saat mengerjakan
for (const t of ['copy', 'cut', 'paste', 'contextmenu', 'dragstart', 'drop']) document.addEventListener(t, (e) => { if (testing()) { e.preventDefault(); if (t !== 'contextmenu' && t !== 'dragstart') toast('Menyalin dan menempel dimatikan selama ujian.', 'bad'); } });
document.addEventListener('selectstart', (e) => { if (testing() && !/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); });
document.addEventListener('keydown', (e) => { if (!testing()) return; const k = e.key.toLowerCase(); if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'v', 'a', 'p', 's', 'u'].includes(k) || k === 'f12' || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(k))) { e.preventDefault(); } if (k === 'printscreen') { try { navigator.clipboard?.writeText(''); } catch {} } }, true);
window.addEventListener('beforeunload', (e) => { if (testing() && E.dirty) { e.preventDefault(); e.returnValue = ''; } });
document.addEventListener('keydown', (e) => { if (!testing() || $('#layer').innerHTML || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowRight' && E.i < E.questions.length - 1) { E.i++; drawTest(); } if (e.key === 'ArrowLeft' && E.i) { E.i--; drawTest(); } });

// Setelah semua tes hari ini selesai, server sudah menghapus semua sesi siswa ini. Layar akhir tampil sebentar, lalu kembali ke halaman masuk.
function exKeluarHitung() { let n = 20; clearInterval(E.kel); E.kel = setInterval(() => { n--; const el = $('#exkd'); if (el) el.textContent = n; if (n <= 0 || !el) A.exKeluar2(); }, 1000); }
A.exKeluar2 = () => { clearInterval(E.kel); dropToken(); go('masuk'); };
