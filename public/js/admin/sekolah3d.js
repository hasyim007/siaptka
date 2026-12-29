// Sekolah 3D: gedung sekolah dengan ruang tunggu, lab komputer per kelas, ruang pengawas, dan ruang operator.
// Siswa di Beranda duduk di ruang tunggu, siswa yang belajar atau mengerjakan ujian duduk di lab kelasnya,
// pengawas berkeliling di lab kelasnya saat ujian berjalan, operator (super admin) duduk di ruang operator.
// Model dibuat di Blender (public/3d/sekolah.glb), ditampilkan dengan Three.js (public/vendor/three-sekolah.js).
'use strict';
const S3 = { d: null, lab: 'all', list: false, sel: null, seat: {}, ppl: {}, labs: {}, rooms: {}, t: null };
const S3_SUB = [[/matematika/i, '#3b82f6'], [/bahasa indonesia/i, '#f59e0b'], [/ipas|ipa|ips|sains/i, '#10b981'], [/pancasila|pkn/i, '#ef4444'], [/inggris/i, '#8b5cf6'], [/agama|pai|islam/i, '#14b8a6'], [/seni|sbdp/i, '#ec4899'], [/pjok|olahraga/i, '#f97316']];
const S3_UJIAN = '#e8573f', S3_SHIRT = ['#dbe9f7', '#f3e3c3', '#d9efe3', '#efd9e6', '#e4e0f5', '#f6e7d8'], S3_JIL = ['#8fb3d9', '#c98b8b', '#8fbf9f', '#b9a3d6', '#d9b26f'];
const s3Col = (sub) => (S3_SUB.find(([re]) => re.test(sub || '')) || [0, '#64a8e8'])[1];
const s3Dur = (ms) => { const m = Math.max(0, Math.round(ms / 60000)); return m < 1 ? 'baru saja' : m < 60 ? m + ' menit' : Math.floor(m / 60) + ' jam ' + (m % 60) + ' menit'; };
const s3Jam = (t) => { const d = new Date(t); return two(d.getHours()) + '.' + two(d.getMinutes()); };
const s3Sisa = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + two(s % 60); };
const s3Name = (n) => { const p = String(n).trim().split(/\s+/); return p[0].length < 3 && p[1] ? p[0] + ' ' + p[1] : p[0]; };
const S3_HAL = { beranda: 'Beranda', ujian: 'menu Ujian', simulasi: 'menu TKA dan AN', ujianlain: 'Ujian lainnya', nilai: 'Nilai ujian', hasil: 'Hasil ujian', capaian: 'Kemajuan belajar', profil: 'Profil' };
// jalur keliling pengawas di dalam lab (koordinat lab, x ke papan tulis negatif)
const S3_PATROL = [[-4.6, -4.7], [-4.6, 4.6], [-2.0, 4.6], [-2.0, -4.7], [0.4, -4.7], [0.4, 4.6], [2.8, 4.6], [2.8, -4.7], [5.4, -4.7], [5.4, 4.6]];

R.sekolah3d = async () => {
  loading('sekolah3d'); clearInterval(S3.t); s3Stop(); const gen = S3.gen = (S3.gen || 0) + 1;
  S3.d = await api('adm.live3d'); S3.sel = null; if (gen !== S3.gen) return;
  shell('sekolah3d', `${head('Sekolah 3D', 'Siapa saja yang sedang masuk: ruang tunggu, lab tiap kelas, ruang pengawas, dan ruang operator. Diperbarui setiap 10 detik.', `<button class="btn ghost" data-a="s3List" id="s3lb">${ic(S3.list ? 'box' : 'list', 18)}${S3.list ? 'Tampilan 3D' : 'Tampilan daftar'}</button>`)}
  <div class="s3bar" id="s3bar"></div>
  <div class="s3wrap" id="s3wrap" ${S3.list ? 'hidden' : ''}><div class="s3c" id="s3c"></div><div class="s3load" id="s3load">${ic('school', 28)}<span>Menyiapkan gedung sekolah...</span></div><div class="s3em" id="s3em" hidden></div><aside class="s3p" id="s3p" hidden></aside><div class="s3help">Geser untuk memutar, gulir atau cubit untuk mendekat. Klik tokoh untuk melihat detail. <span class="s3kred">Tokoh: Putu, Ayu, dan IBU dari “Sad Ripu” karya DewaMartika (CC BY 4.0), diubah menjadi guru dan diberi jilbab.</span></div></div>
  <div id="s3list" ${S3.list ? '' : 'hidden'}></div>`);
  s3Bar(); s3ListShow();
  if (!S3.list) await s3Start(gen); if (gen !== S3.gen) return;
  S3.t = setInterval(async () => {
    if (!/^sekolah3d/.test(cur())) { clearInterval(S3.t); s3Stop(); return; }
    if (document.hidden) return;
    try { S3.d = await api('adm.live3d'); s3Bar(); s3ListShow(); if (S3.r) s3Sync(); if (S3.sel) s3Panel(S3.sel); } catch {}
  }, 10000);
};
async function s3Start(gen = S3.gen) {
  try { if (!(await s3Init(gen))) return; $('#s3load')?.remove(); s3Sync(); s3Fly(S3.lab, true); }
  catch (e) { console.warn(e); const l = $('#s3load'); if (l) l.innerHTML = `${ic('circle-alert', 26)}<span>Perangkat atau browser ini belum bisa menampilkan gedung 3D. Daftarnya tetap bisa dilihat lewat tombol Tampilan daftar.</span>`; if (!S3.list && !S3.r3fail) { S3.r3fail = 1; A.s3List(); } }
}

// ---------- ringkasan dan daftar ----------
function s3Counts() { const r = S3.d.rows, n = (m) => r.filter((x) => x.mode === m).length; return { tunggu: n('tunggu'), lms: n('lms'), ujian: n('ujian'), tadi: n('tadi'), staf: S3.d.staff.length }; }
function s3Bar() {
  const d = S3.d, c = s3Counts(), per = (id) => d.rows.filter((r) => r.class_id === id && (r.mode === 'lms' || r.mode === 'ujian')).length, ex = new Set(d.exam_cls);
  const chip = (v, t, n, cls = '') => `<button role="tab" data-a="s3Lab" data-v="${v}" class="${String(S3.lab) === String(v) ? 'on' : ''} ${cls}">${t}${n ? `<b>${n}</b>` : ''}</button>`;
  $('#s3bar').innerHTML = `<div class="s3top"><div class="s3k"><span class="s3live"><i class="w"></i><b>${c.tunggu}</b> di ruang tunggu</span><span class="s3live"><i></i><b>${c.lms}</b> belajar</span><span class="s3live"><i class="u"></i><b>${c.ujian}</b> ujian</span><span><b>${c.tadi}</b> tadi hari ini</span><span><b>${c.staf}</b> guru dan operator</span></div>
  <label class="s3av">Siswi tanpa data agama<select data-c="s3AvDef" aria-label="Tampilan siswa perempuan yang agamanya belum diisi">${opt([['PJ', 'Berjilbab'], ['P', 'Tanpa jilbab']], d.avatar_p)}</select></label></div>
  <div class="s3labs" role="tablist" aria-label="Pilih ruang">${chip('all', 'Semua ruang')}${chip('tunggu', 'Ruang tunggu', c.tunggu)}${d.classes.map((k) => chip(k.id, `${ex.has(k.id) ? ic('file-pen', 14) : ''}Lab ${h(k.name)}`, per(k.id), ex.has(k.id) ? 'ux' : '')).join('')}${chip('guru', 'Ruang pengawas', d.staff.filter((x) => x.tugas === 'pengawas').length)}${chip('op', 'Ruang operator', d.staff.filter((x) => x.tugas === 'operator').length)}${chip('depan', 'Halaman depan')}</div><button type="button" class="s3atap ${s3AtapOn() ? 'on' : ''}" data-a="s3AtapT" aria-pressed="${s3AtapOn()}" title="Tampilkan atau sembunyikan atap ruang ujian">${ic('school', 15)}Atap ${s3AtapOn() ? 'aktif' : 'nonaktif'}</button><button type="button" class="s3atap ${s3Ringan() ? 'on' : ''}" data-a="s3RinganT" aria-pressed="${s3Ringan()}" title="Untuk laptop atau HP yang lambat: tanpa bayangan dan resolusi lebih rendah">${ic('gauge', 15)}Mode ringan ${s3Ringan() ? 'aktif' : 'nonaktif'}</button>`;
  const em = $('#s3em'); if (em) { const ada = c.tunggu + c.lms + c.ujian; em.hidden = ada > 0; em.innerHTML = `${ic('users', 20)}<div><b>Belum ada siswa yang masuk saat ini.</b><span>${c.tadi ? 'Tokoh pudar di lab adalah siswa yang sudah belajar tadi hari ini.' : 'Begitu siswa masuk, tokohnya muncul di ruang tunggu, lalu pindah ke lab saat belajar atau ujian.'}</span></div>`; }
}
const S3_ST = { tunggu: ['w', 'Di ruang tunggu'], lms: ['', 'Belajar'], ujian: ['u', 'Ujian'], tadi: ['t', 'Tadi'] };
function s3Doing(r) {
  if (r.mode === 'ujian') return `<span class="s3dot" style="--c:${S3_UJIAN}"></span>${h(r.ujian.title)}<small>${r.ujian.n} dari ${r.ujian.total} soal dijawab${r.ujian.locked ? ', terkunci' : `, sisa ${s3Sisa(r.ujian.sisa)}`}</small>`;
  if (r.mode === 'tunggu') return `${h(S3_HAL[r.page] || 'Beranda')}<small>Belum membuka materi atau ujian</small>`;
  return r.course ? `<span class="s3dot" style="--c:${s3Col(r.subject)}"></span>${h(r.course)}${r.step ? `<small>${h(r.step)}</small>` : ''}` : '<span class="muted">Daftar materi</span>';
}
function s3ListShow() {
  const el = $('#s3list'); if (!el) return; const d = S3.d, st = (r) => { const [k, t] = S3_ST[r.mode]; return `<span class="s3st ${k} ${r.mode !== 'tadi' ? 'on' : ''}">${r.mode !== 'tadi' ? '<i></i>' : ''}${t}${r.mode === 'tadi' ? `, pukul ${s3Jam(r.seen_at)}` : ''}</span>`; };
  const tbl = (rows) => `<div class="tw t2"><table class="lt s3t"><thead><tr><th>Siswa</th><th>Status</th><th>Sedang dibuka</th><th>Lama</th></tr></thead><tbody>${rows.map((r) => `<tr><td data-l="Siswa"><b>${h(r.name)}</b></td><td data-l="Status">${st(r)}</td><td data-l="Sedang dibuka">${s3Doing(r)}</td><td data-l="Lama">${r.mode === 'tadi' ? (r.menit ? r.menit + ' menit hari ini' : '-') : s3Dur(d.now - r.since)}</td></tr>`).join('')}</tbody></table></div>`;
  const L = S3.lab, semua = L === 'all' || L === 'depan', tg = semua || L === 'tunggu' ? d.rows.filter((r) => r.mode === 'tunggu') : [];
  let out = tg.length ? `<section class="s3lv"><header><h2>Ruang tunggu</h2><span>${tg.length} siswa</span></header>${tbl(tg)}</section>` : '';
  out += d.classes.filter((k) => semua || L === k.id).map((k) => { const rows = d.rows.filter((r) => r.class_id === k.id && r.mode !== 'tunggu').sort((a, b) => (a.mode === 'tadi') - (b.mode === 'tadi') || b.seen_at - a.seen_at); const pg = d.staff.filter((x) => x.class_id === k.id); if (!rows.length && !pg.length) return '';
    return `<section class="s3lv"><header><h2>Lab ${h(k.name)}</h2><span>${rows.filter((r) => r.mode === 'ujian').length} ujian, ${rows.filter((r) => r.mode === 'lms').length} belajar, ${rows.filter((r) => r.mode === 'tadi').length} tadi${pg.length ? `. Pengawas: ${pg.map((x) => h(x.name)).join(', ')}` : ''}</span></header>${rows.length ? tbl(rows) : ''}</section>`; }).join('');
  const sf = d.staff.filter((x) => semua || (L === 'op' ? x.tugas === 'operator' : L === 'guru' ? x.tugas !== 'operator' : false));
  if (sf.length) out += `<section class="s3lv"><header><h2>${L === 'op' ? 'Ruang operator' : L === 'guru' ? 'Ruang pengawas' : 'Guru dan operator yang sedang masuk'}</h2><span>${sf.length} orang</span></header><div class="tw t2"><table class="lt s3t"><thead><tr><th>Nama</th><th>Tugas</th><th>Posisi</th></tr></thead><tbody>${sf.map((x) => `<tr><td data-l="Nama"><b>${h(x.name)}</b></td><td data-l="Tugas">${s3Tugas(x)}</td><td data-l="Posisi">${s3Pos(x)}</td></tr>`).join('')}</tbody></table></div></section>`;
  el.innerHTML = out || (semua ? empty('school', 'Belum ada yang masuk hari ini', 'Begitu siswa masuk, namanya muncul di sini dan di gedung 3D.') : empty('school', 'Ruang ini sedang kosong', 'Pilih Semua ruang untuk melihat semua yang sedang masuk.'));
}
const s3Kls = (id) => S3.d.classes.find((k) => k.id === id)?.name || '';
const s3Tugas = (x) => x.role === 'admin' ? 'Operator' : x.class_id ? `Pengawas kelas ${h(s3Kls(x.class_id))}` : 'Guru';
const s3Pos = (x) => x.tugas === 'operator' ? 'Ruang operator' : x.tugas === 'awas' ? `Berkeliling di Lab ${h(s3Kls(x.class_id))}, ujian sedang berjalan` : 'Ruang pengawas';

A.s3List = async () => {
  if (!$('#s3lb')) return; // halaman sudah ditinggalkan
  S3.list = !S3.list; $('#s3lb').innerHTML = `${ic(S3.list ? 'box' : 'list', 18)}${S3.list ? 'Tampilan 3D' : 'Tampilan daftar'}`;
  $('#s3wrap').hidden = S3.list; $('#s3list').hidden = !S3.list;
  if (!S3.list && !S3.r) await s3Start(); else if (!S3.list) s3Resize();
};
A.s3Lab = (el) => { const v = el.dataset.v; S3.lab = /^\d+$/.test(v) ? +v : v; A.s3Close(); s3Bar(); s3ListShow(); $('#s3wrap')?.classList.toggle('s3dpn', S3.lab === 'depan'); s3Fly(S3.lab); };
C.s3AvDef = async (el) => guard(async () => { await api('adm.avatar', { default: el.value }); S3.d = await api('adm.live3d'); if (S3.r) s3Sync(); toast('Tampilan siswa perempuan tanpa data agama diganti.'); });
A.s3AtapT = () => { const on = !s3AtapOn(); try { localStorage.setItem('s3atap', on ? '1' : '0'); } catch {} if (S3.atapG) S3.atapG.visible = on; $('#s3wrap')?.classList.toggle('s3atapon', on); s3LabelAtap(on); s3Bar(); };
A.s3Close = () => { S3.sel = null; const p = $('#s3p'); if (p) p.hidden = true; s3Hi(); };

// ---------- pustaka dan model ----------
function s3Lib() { if (window.T3) return Promise.resolve(); return new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/vendor/three-sekolah.js?v=3'; s.onload = ok; s.onerror = () => no(new Error('pustaka 3D gagal dimuat')); document.head.appendChild(s); }); }
async function s3Model() { if (window.SEKOLAH_GLB) return Uint8Array.from(atob(window.SEKOLAH_GLB), (c) => c.charCodeAt(0)).buffer; const r = await fetch('/3d/sekolah.glb?v=10'); if (!r.ok) throw new Error('model sekolah tidak ditemukan'); return r.arrayBuffer(); }

async function s3Init(gen) {
  const [, buf] = await Promise.all([s3Lib(), s3Model()]); const { THREE, OrbitControls, GLTFLoader, CSS2DRenderer, CSS2DObject, RoomEnvironment, MeshoptDecoder } = T3;
  const box = $('#s3c'); if (!box || gen !== S3.gen) return false; const hp = innerWidth < 700 || s3Ringan(), W = box.clientWidth, H = box.clientHeight; // mode ringan: tanpa bayangan dan halus tepi, resolusi 1x
  const r = new THREE.WebGLRenderer({ antialias: !hp, powerPreference: s3Ringan() ? 'low-power' : 'high-performance' });
  r.setPixelRatio(s3Ringan() ? 1 : Math.min(devicePixelRatio || 1, hp ? 1.5 : 2)); r.setSize(W, H); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
  r.shadowMap.enabled = !hp; r.shadowMap.type = THREE.PCFSoftShadowMap; box.appendChild(r.domElement);
  const lr = new CSS2DRenderer(); lr.setSize(W, H); lr.domElement.className = 's3lbl'; box.appendChild(lr.domElement);
  const sc = new THREE.Scene(); sc.background = s3Langit(THREE); sc.fog = new THREE.Fog('#c6d1d8', 150, 520);
  const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  new THREE.TextureLoader().load(window.SEKOLAH_LANGIT || '/3d/langit.jpg?v=2', (t) => { if (gen !== S3.gen) return; t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; sc.background = t; const e = pm.fromEquirectangular(t).texture; sc.environment = e; pm.dispose(); });
  sc.add(new THREE.HemisphereLight('#dfe9f5', '#8f9a78', 0.85));
  const sun = new THREE.DirectionalLight('#fff1db', 2.1); sun.position.set(10 + 0.63 * 110, 0.624 * 110, 0.463 * 110); sun.target.position.set(10, 0, 0); sun.castShadow = !hp; sun.shadow.mapSize.set(2048, 2048); // searah matahari di foto langit
  Object.assign(sun.shadow.camera, { left: -100, right: 100, top: 100, bottom: -100, near: 1, far: 260 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04; sc.add(sun, sun.target);
  const gl = await new Promise((ok, no) => { const ld = new GLTFLoader(); if (MeshoptDecoder) ld.setMeshoptDecoder(MeshoptDecoder); ld.parse(buf, '', ok, no); }); if (gen !== S3.gen) { r.dispose(); return false; }
  const tpl = (n) => gl.scene.getObjectByName(n);
  gl.scene.traverse((o) => { if (o.isMesh && /@UjungBlok$/.test(o.material.name)) o.material.aoMap = null; });
  gl.scene.traverse((o) => { if (o.isMesh && /^paving(@|$)/.test(o.material.name)) { const sp = tpl('PavingHalaman'); let ms = null; if (sp) sp.traverse((q) => { if (!ms && q.isMesh) ms = q.material; }); if (ms && ms.map && !o.material.userData.pv) { const m = o.material; for (const k of ['map', 'normalMap']) if (ms[k] && m[k]) { const t = ms[k].clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.copy(m[k].repeat).multiplyScalar(1.92 / 1.8); t.offset.copy(m[k].offset); t.needsUpdate = true; m[k] = t; } m.userData.pv = 1; } } if (o.isMesh && /^pohonKartu/.test(o.material.name)) { const m = o.material; m.color.set('#aebf9c'); m.alphaTest = 0.5; m.transparent = false; m.depthWrite = true; m.side = THREE.DoubleSide; } });
  gl.scene.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material.transparent) { o.material.depthWrite = false; o.castShadow = false; } } });
  S3.THREE = THREE;
  const cam = new THREE.PerspectiveCamera(innerWidth < 700 ? 52 : 40, W / H, 0.1, 700);
  const ctl = new OrbitControls(cam, r.domElement); Object.assign(ctl, { enableDamping: true, dampingFactor: 0.08, maxPolarAngle: 1.36, minDistance: 3, maxDistance: 190, screenSpacePanning: false });
  Object.assign(S3, { r, lr, sc, cam, ctl, tpl, THREE, CSS2DObject, labs: {}, rooms: {}, ppl: {}, seat: {} });

  // ----- tata letak: lobi, kolom ruang tunggu/pengawas/operator, lalu lab berpasangan -----
  const PX = 14.6, CZ = 1.75, LZ = CZ + 5.5, cls = S3.d.classes, pairs = Math.max(1, Math.ceil(cls.length / 2));
  const xr = -PX, x0 = xr - 7, x1 = (pairs - 1) * PX + 7, LOB = 12, xl = x0 - LOB;
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
  const slab = (w, d, hgt, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, hgt, d), m); b.position.set(x, y, z); b.receiveShadow = true; b.castShadow = hgt > 0.3; sc.add(b); return b; };
  const ground = new THREE.Mesh(new THREE.CircleGeometry(900, 72), s3Rumput(THREE, tpl('Rumput'), M('#7d9b55'), 900)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.12; ground.receiveShadow = true; sc.add(ground);
  slab(x1 - xl + 3, 2 * (LZ + 5.5) + 3, 0.1, (x1 + xl) / 2, -0.09, 0, M('#e6e1d8'));
  slab(x1 - x0, 2 * CZ, 0.06, (x1 + x0) / 2, -0.02, 0, M('#d4dbe3', { roughness: 0.6 })); slab(x1 - x0, 0.12, 0.065, (x1 + x0) / 2, -0.015, 0, M('#2f6fb3'));
  slab(LOB, 2 * LZ, 0.06, x0 - LOB / 2, -0.02, 0, M('#d9c4a6', { roughness: 0.7 }));
  slab(1.0, 3.4, 1.05, x0 - LOB + 3.2, 0.52, 0, M('#f4f1ec')); slab(1.15, 3.55, 0.06, x0 - LOB + 3.2, 1.07, 0, M('#c79a6b'));
  for (const z of [-LZ + 1.2, LZ - 1.2]) { const p = tpl('Planter').clone(); p.position.set(x0 - LOB / 2, 0, z); sc.add(p); }
  const tag = (g, html, y, cls2 = '') => { const el = document.createElement('div'); el.className = 's3lab ' + cls2; el.innerHTML = html; const o = new CSS2DObject(el); o.position.set(0, y, 0); g.add(o); return { el, o }; };
  // ruang tunggu (utara), ruang pengawas dan ruang operator (selatan)
  const wt = tpl('WaitRoom').clone(true); wt.position.set(xr, 0, -LZ); sc.add(wt);
  const gr = tpl('GuruRoom').clone(true); gr.position.set(xr - 3.6, 0, LZ); gr.rotation.y = Math.PI; sc.add(gr);
  const op = tpl('OpRoom').clone(true); op.position.set(xr + 3.6, 0, LZ); op.rotation.y = Math.PI; sc.add(op);
  const seatsOf = (g, pre, n) => Array.from({ length: n }, (_, i) => g.getObjectByName(pre + String(i).padStart(2, '0'))).filter(Boolean);
  S3.rooms = { tunggu: { g: wt, seats: seatsOf(wt, 'Wait_', 30), center: wt.position.clone(), north: true, ...tag(wt, '', 3.6) }, guru: { g: gr, seats: seatsOf(gr, 'Guru_', 8), center: gr.position.clone(), north: false, ...tag(gr, '', 3.6) }, op: { g: op, seats: seatsOf(op, 'Op_', 2), center: op.position.clone(), north: false, ...tag(op, '', 3.6) } };
  for (const [k, R0] of Object.entries(S3.rooms)) { R0.el.dataset.a = 's3Lab'; R0.el.dataset.v = k; }
  // lab tiap kelas
  cls.forEach((k, i) => {
    const north = i % 2 === 0, g = tpl('Lab').clone(true); g.position.set(Math.floor(i / 2) * PX, 0, north ? -LZ : LZ); g.rotation.y = north ? 0 : Math.PI; sc.add(g);
    const seats = [], screens = [];
    for (let j = 0; j < 24; j++) { const n = String(j).padStart(2, '0'); seats.push(g.getObjectByName('Seat_' + n)); const s = g.getObjectByName('Screen_' + n); s.material = s.material.clone(); s3Screen(s, null); screens.push(s); }
    const t = tag(g, '', 3.6); t.el.dataset.a = 's3Lab'; t.el.dataset.v = k.id; t.o.position.set(0.4, 3.6, -0.6);
    S3.labs[k.id] = { g, seats, screens, name: k.name, north, center: g.position.clone(), ...t };
  });
  // atap genteng di atas deret ruang ujian (bisa disembunyikan lewat tombol Atap)
  { const utara = [wt, ...Object.values(S3.labs).filter((L) => L.north).map((L) => L.g)], selatan = [gr, op, ...Object.values(S3.labs).filter((L) => !L.north).map((L) => L.g)];
    S3.atapG = s3Atap(THREE, sc, tpl, [utara, selatan]); S3.atapG.visible = s3AtapOn(); $('#s3wrap')?.classList.toggle('s3atapon', s3AtapOn()); s3LabelAtap(s3AtapOn()); }
  // halaman luar, seperti aslinya: gedung depan beratap genteng, halaman tengah dengan tugu, lalu gapura dan pagar di tepi jalan
  const nama = s3Nama(S3.d.school || 'SDN 01 Papahan'), depan = [];
  const pasang = (n, x) => { const g = tpl(n); if (!g) return null; const c = g.clone(true); c.position.set(x, 0, 0); sc.add(c); depan.push(c); return c; };
  pasang('GedungDepan', xl - 4.6); const hal = pasang('Halaman', xl - 11.6), gb = pasang('Gerbang', xl - 22.6);
  const fp = tpl('Flagpole').clone(); fp.position.set(xl - 14.8, 0, 0); fp.rotation.y = -Math.PI / 2; sc.add(fp);
  sc.updateMatrixWorld(true);
  s3Papan(THREE, sc, hal && hal.getObjectByName('TuguFace'), s3Tugu(THREE, nama));
  s3Papan(THREE, sc, gb && gb.getObjectByName('GateFace'), s3Gapura(THREE, nama));
  s3Kompleks(THREE, sc, tpl, xl, x1);
  S3.bounds = { x0: xl - 8, x1, LZ, depan: xl - 14 };

  // ----- interaksi -----
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2(); let down = null;
  r.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; S3.fly = null; });
  r.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; const b = r.domElement.getBoundingClientRect();
    pt.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(pt, cam);
    const hit = ray.intersectObjects(Object.values(S3.ppl).map((k) => k.g), true).find((x) => x.object.userData.pid);
    if (hit) s3Select(hit.object.userData.pid); else A.s3Close();
  });
  S3.ro = new ResizeObserver(s3Resize); S3.ro.observe(box);
  const clock = new THREE.Clock(); let last = 0; const loop = () => {
    if (S3.r !== r) { r.dispose(); return; } if (!document.body.contains(r.domElement)) return s3Stop(); requestAnimationFrame(loop); if (document.hidden) return;
    const t = clock.getElapsedTime(), dt = Math.min(0.1, t - last); last = t; s3Tick(t, dt); ctl.update(); r.render(sc, cam); lr.render(sc, cam); if (t - (S3.dc || 0) > 0.25) { S3.dc = t; s3Declutter(); }
  }; loop(); return true;
}
// label ruang yang bertumpuk: yang lebih penting (ujian, ada orang) tetap tampil, sisanya disembunyikan sampai kamera mendekat
function s3Declutter() {
  const pr = (e) => (e.classList.contains('ux') ? 2 : 0) + (/kosong/.test(e.textContent) ? 0 : 1), put = [];
  for (const e of [...document.querySelectorAll('#s3wrap .s3lab')].sort((a, b) => pr(b) - pr(a))) {
    if (e.style.display === 'none') continue; const r = e.getBoundingClientRect();
    const hit = put.some((q) => r.left < q.right + 4 && r.right > q.left - 4 && r.top < q.bottom + 2 && r.bottom > q.top - 2);
    e.classList.toggle('s3tt', hit); if (!hit) put.push(r);
  }
}
// Warna kulit sawo matang yang beragam
const S3KULIT = ['#a86f4b', '#9a6341', '#b57c55', '#8d5a3b', '#c08a62', '#a0694a'];
// Langit: gradasi biru ke putih di cakrawala
function s3Langit(THREE) {
  const c = document.createElement('canvas'); c.width = 2; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#6f9fd4'); g.addColorStop(0.45, '#a9c8e8'); g.addColorStop(0.62, '#d4e2ee'); g.addColorStop(1, '#e6ece8'); x.fillStyle = g; x.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// Rumput bertekstur dari model (ubin 2 m), cadangan warna polos
function s3Rumput(THREE, src, cad, rx = 260, ry = rx) {
  const m0 = src && src.isMesh ? src.material : src && (() => { let k; src.traverse((o) => { if (!k && o.isMesh) k = o.material; }); return k; })();
  if (!m0 || !m0.map) return cad; const m = m0.clone();
  for (const k of ['map', 'normalMap']) if (m[k]) { const t = m[k].clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.offset.set(0, 0); t.rotation = 0; t.repeat.set(rx, ry); t.anisotropy = 8; t.needsUpdate = true; m[k] = t; }
  m.roughness = 0.95; m.metalness = 0; return m;
}
// Halaman berpaving block di dalam pagar, dengan taman rumput berbingkai kanstin di bawah pohon dan sepanjang pagar
function s3Paving(THREE, sc, tpl, x0, x1, z0, z1, pohon) {
  const W = x1 - x0, H = z1 - z0, cad = new THREE.MeshStandardMaterial({ color: '#8d8a84', roughness: 0.9 });
  const pv = new THREE.Mesh(new THREE.PlaneGeometry(W, H), s3Rumput(THREE, tpl('PavingHalaman'), cad, W / 1.8, H / 1.8));
  pv.rotation.x = -Math.PI / 2; pv.position.set((x0 + x1) / 2, 0.0, (z0 + z1) / 2); pv.receiveShadow = true; pv.raycast = () => {}; sc.add(pv);
  const kan = new THREE.MeshStandardMaterial({ color: '#b9b6ae', roughness: 0.85 }), rum = (w, h) => s3Rumput(THREE, tpl('Rumput'), new THREE.MeshStandardMaterial({ color: '#6f9348' }), w / 2, h / 2);
  const bed = (cx, cz, w, h) => {
    const g = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, h), [kan, kan, rum(w, h), kan, kan, kan]); g.position.set(cx, 0.05, cz); g.receiveShadow = true; g.raycast = () => {}; sc.add(g);
    for (const [bw, bh, bx, bz] of [[w + 0.24, 0.12, cx, cz - h / 2 - 0.06], [w + 0.24, 0.12, cx, cz + h / 2 + 0.06], [0.12, h, cx - w / 2 - 0.06, cz], [0.12, h, cx + w / 2 + 0.06, cz]]) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.16, bh), kan); k.position.set(bx, 0.08, bz); k.receiveShadow = true; k.castShadow = true; k.raycast = () => {}; sc.add(k);
    }
  };
  for (const [x, z, k] of pohon) if (x > x0 + 3 && x < x1 - 3 && z > z0 + 3 && z < z1 - 3) bed(x, z, 4.4 * k + 1.2, 4.4 * k + 1.2);
  bed((x0 + x1) / 2 + 8, z0 + 1.0, W - 16 - 0.4, 1.6); bed((x0 + x1) / 2 + 8, z1 - 1.0, W - 16 - 0.4, 1.6); bed(x1 - 1.0, (z0 + z1) / 2, 1.6, H - 4.4);
}
// Atap genteng pelana untuk tiap deret ruang; teritis sisi lorong bertemu di tengah lorong
// label ruang: saat atap aktif menempel di atas genteng tepat di ruangnya, saat nonaktif di posisi biasa
function s3LabelAtap(on) {
  const h = (S3.atapG && S3.atapG.userData.h) || 3.6;
  for (const R of [...Object.values(S3.rooms || {}), ...Object.values(S3.labs || {})]) { if (!R.o) continue; if (R.o.userData.y0 == null) R.o.userData.y0 = R.o.position.y; R.o.position.y = on ? h + 0.5 : R.o.userData.y0; R.o.position.x = on ? 0 : (R.o.userData.x0 ?? (R.o.userData.x0 = R.o.position.x)); R.o.position.z = on ? 0 : (R.o.userData.z0 ?? (R.o.userData.z0 = R.o.position.z)); }
}
function s3Ringan() { try { return localStorage.getItem('s3ringan') === '1'; } catch { return false; } }
A.s3RinganT = () => { try { localStorage.setItem('s3ringan', s3Ringan() ? '0' : '1'); } catch {} toast(s3Ringan() ? 'Mode ringan aktif: tanpa bayangan, lebih hemat baterai' : 'Mode ringan dimatikan'); R.sekolah3d(); };
function s3AtapOn() { try { return localStorage.getItem('s3atap') !== '0'; } catch { return true; } }
function s3Atap(THREE, sc, tpl, deret) {
  const grp = new THREE.Group(); grp.name = 'AtapRuang'; sc.add(grp); sc.updateMatrixWorld(true);
  let mg = null; for (const n of ['Ruang_Kelas', 'GedungDepan']) { const t = tpl(n); if (t && !mg) t.traverse((o) => { if (!mg && o.isMesh && /^genteng/.test(o.material.name)) mg = o.material; }); }
  const mt = mg ? mg.clone() : new THREE.MeshStandardMaterial({ color: '#9c4a32', roughness: 0.8 }); mt.aoMap = null; mt.side = THREE.FrontSide;
  const plafon = new THREE.MeshStandardMaterial({ color: '#f1efe9', roughness: 0.9 }), lis = new THREE.MeshStandardMaterial({ color: '#ecebe6', roughness: 0.6 }), dinding = new THREE.MeshStandardMaterial({ color: '#efe6d2', roughness: 0.9 });
  const T = Math.tan((25 * Math.PI) / 180); grp.userData.h = 0;
  for (const gs of deret) {
    if (!gs.length) continue; const bb = new THREE.Box3(); for (const g of gs) { const sh = g.getObjectByName('LabShell') || g.getObjectByName('WaitShell') || g.getObjectByName('GuruShell') || g.getObjectByName('OpShell') || g; bb.union(new THREE.Box3().setFromObject(sh)); }
    const H = Math.min(bb.max.y, 3.6), zc = (bb.min.z + bb.max.z) / 2, hd = (bb.max.z - bb.min.z) / 2, s = Math.sign(zc) || 1; // s: arah ke luar
    const xa = bb.min.x - 0.6, xb = bb.max.x + 0.6, zo = zc + s * (hd + 0.8), zi = s * 0.05, hr = H + hd * T, he = hr - Math.abs(zo - zc) * T, hi = hr - Math.abs(zc - zi) * T; grp.userData.h = Math.max(grp.userData.h, hr);
    const bidang = (z0, y0, z1, y1, m, dy = 0) => { // persegi miring dari tepi (z0,y0) ke bubungan (z1,y1)
      const g = new THREE.BufferGeometry(), P = [xa, y0 + dy, z0, xb, y0 + dy, z0, xb, y1 + dy, z1, xa, y1 + dy, z1], L = Math.hypot(z1 - z0, y1 - y0);
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([xa, 0, xb, 0, xb, L, xa, L], 2));
      const up = (z1 - z0) * (dy ? -1 : 1) > 0; g.setIndex(up ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
      const me = new THREE.Mesh(g, m); me.castShadow = !dy; me.receiveShadow = true; me.raycast = () => {}; grp.add(me);
      if (me.geometry.attributes.normal.getY(0) * (dy ? -1 : 1) < 0) { g.setIndex(up ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]); g.computeVertexNormals(); }
    };
    for (const [z0, y0] of [[zo, he], [zi, hi]]) { bidang(z0, y0, zc, hr, mt); bidang(z0, y0, zc, hr, plafon, -0.1); }
    const bub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, xb - xa, 10), mt); bub.rotation.z = Math.PI / 2; bub.position.set((xa + xb) / 2, hr + 0.03, zc); bub.castShadow = true; bub.raycast = () => {}; grp.add(bub);
    for (const [z, y] of [[zo, he], [zi, hi]]) { const f = new THREE.Mesh(new THREE.BoxGeometry(xb - xa, 0.28, 0.05), lis); f.position.set((xa + xb) / 2, y - 0.1, z); f.raycast = () => {}; grp.add(f); }
    for (const x of [xa + 0.6, xb - 0.6]) { // dinding segitiga di kedua ujung
      const sh = new THREE.Shape(); sh.moveTo(bb.min.z, H); sh.lineTo(bb.max.z, H); const yz = (z) => hr - Math.abs(z - zc) * T - 0.1; sh.lineTo(bb.max.z, yz(bb.max.z)); sh.lineTo(zc, hr - 0.1); sh.lineTo(bb.min.z, yz(bb.min.z)); sh.closePath();
      const w = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false }), dinding); w.rotation.y = Math.PI / 2; w.position.set(x - 0.06, 0, 0); w.castShadow = true; w.receiveShadow = true; w.raycast = () => {}; grp.add(w);
      for (const [z0, y0] of [[zo, he], [zi, hi]]) { const L = Math.hypot(zc - z0, hr - y0), b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.25, L), lis); b.position.set(x + (x < (xa + xb) / 2 ? -0.62 : 0.62), (y0 + hr) / 2 - 0.08, (z0 + zc) / 2); b.rotation.x = Math.atan2(hr - y0, zc - z0) * -Math.sign(zc - z0) * (zc - z0 > 0 ? 1 : 1); b.raycast = () => {}; grp.add(b); }
    }
  }
  return grp;
}
// Papan nama ruang: pelat hijau tua bertulisan putih
function s3PapanRuang(THREE, teks) {
  return s3Kanvas(THREE, 640, 96, (x, w, h) => {
    x.fillStyle = '#1f5a3c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#e8e2cf'; x.lineWidth = 6; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; s3Pas(x, teks, w - 60, 54, 700, 'Poppins, system-ui, sans-serif'); x.fillText(teks, w / 2, h / 2 + 2);
  });
}
// tempel gambar di permukaan papan (menghadap -x lokal), ikut putaran bangunannya
function s3Label(THREE, root, awal, tex, dx = 0, dy = 0) {
  let f = null; root.traverse((o) => { if (!f && o.isMesh && o.name.startsWith(awal)) f = o; }); if (!f) return;
  f.geometry.computeBoundingBox(); const b = f.geometry.boundingBox, sz = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  const p = new THREE.Mesh(new THREE.PlaneGeometry(sz.z, sz.y), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
  p.position.set(b.min.x - 0.012 + dx, c.y + dy, c.z); p.rotation.y = -Math.PI / 2; p.raycast = () => {}; p.userData.lbl = true; f.add(p);
}
// Kompleks sekolah lengkap di sekeliling gedung yang ada: deret kelas dan kantor, perpustakaan, UKS, kantin, toilet, musala, lapangan, parkir, pohon, pagar keliling
function s3Kompleks(THREE, sc, tpl, xl, x1) {
  if (!tpl('Ruang_Kelas') || !tpl('UjungBlok')) return; const grp = new THREE.Group();
  const pasangK = (n, x, z, ry = 0, cermin = false, sk = 1) => { const t = tpl(n); if (!t) return null; const g = t.clone(true); g.position.set(x, 0, z); g.rotation.y = ry; if (cermin) g.scale.z = -1; if (sk !== 1) g.scale.multiplyScalar(sk); g.traverse((o) => { o.raycast = () => {}; }); grp.add(g); return g; };
  const ZW = 19, xs = xl - 6, N = Math.PI / 2;
  const deret = (isi, z, ry) => {
    isi.forEach(([n, teks], i) => { const g = pasangK(n, xs + 4 + 8 * i, z, ry); if (g) s3Label(THREE, g, 'RuangFace', s3PapanRuang(THREE, teks), -0.835, -0.06); });
    const a = xs, b = xs + 8 * isi.length;
    if (ry > 0) { pasangK('UjungBlok', a, z, ry); pasangK('UjungBlok', b, z, ry, true); } else { pasangK('UjungBlok', b, z, ry); pasangK('UjungBlok', a, z, ry, true); }
    return b;
  };
  const eN = deret([['Ruang_Kantor', 'KEPALA SEKOLAH'], ['Ruang_Kantor', 'RUANG GURU'], ['Ruang_Kelas', 'KELAS I'], ['Ruang_Kelas', 'KELAS II'], ['Ruang_Kelas', 'KELAS III']], -ZW, N);
  const eS = deret([['Ruang_Kelas', 'KELAS IV'], ['Ruang_Kelas', 'KELAS V'], ['Ruang_Kelas', 'KELAS VI'], ['Ruang_Pustaka', 'PERPUSTAKAAN'], ['Ruang_UKS', 'UKS']], ZW, -N);
  const ka = pasangK('Kantin', eN + 7.5, -17.5, N); if (ka) s3Label(THREE, ka, 'KantinFace', s3PapanRuang(THREE, 'KANTIN SEHAT'));
  const to = pasangK('Toilet', eN + 20, -17.5, N); if (to) s3Label(THREE, to, 'ToiletFace', s3PapanRuang(THREE, 'TOILET'));
  const mu = pasangK('Musala', eS + 7.2, 17.5, -N); if (mu) s3Label(THREE, mu, 'MusalaFace', s3PapanRuang(THREE, 'MUSALA'));
  const ujung = Math.max(x1 + 3, eN + 28, eS + 20), xL = ujung + 18.5; pasangK('Lapangan', xL, 0);
  const xg = xl - 22.6, xb = xL + 16.5 + 5, zF = 36;
  pasangK('Parkir', xg + 12, -20.5, N);
  const pohon = [[xg + 9, 24, 0.8], [xg + 17, 29, 0.6], [xL - 13, -14.5, 0.75], [xL + 4, -15, 0.7], [xL - 6, 15, 0.8], [xL + 12, 14.5, 0.65], [eN + 30, -27, 0.7], [eS + 17, 27, 0.75], [xb + 7, -20, 0.9], [xb + 9, 12, 0.8], [xg - 9, -44, 0.9], [xg + 30, -44, 0.85], [xg + 60, 45, 0.9]];
  for (const [x, z, k] of pohon) pasangK('PohonBesar', x, z, (x * 7 + z) % 6.28, false, k);
  s3Paving(THREE, sc, tpl, xg + 0.25, xb - 0.25, -zF + 0.25, zF - 0.25, pohon);
  const pg = (x, z, ry) => pasangK('PagarModul', x, z, ry);
  for (let z = 16 + 4; z <= zF; z += 4) { pg(xg, z, 0); pg(xg, -z + 4, 0); }
  for (let x = xg; x < xb; x += 4) { pg(x, -zF, -N); pg(x + 4, zF, N); }
  for (let z = -zF; z < zF; z += 4) pg(xb, z, Math.PI);
  for (const z of [-26, 26, -58, 58]) pasangK('TiangListrik', xg - 2.8, z);
  s3Gabung(THREE, grp, sc);
}
// gabungkan bangunan diam per bahan supaya ringan di HP (ribuan objek jadi puluhan)
function s3Gabung(THREE, grp, sc) {
  grp.updateMatrixWorld(true); const per = new Map(), lbl = [];
  grp.traverse((o) => { if (!o.isMesh) return; if (o.userData.lbl) { lbl.push(o); return; } const k = o.material.uuid; if (!per.has(k)) per.set(k, { m: o.material, l: [] }); per.get(k).l.push(o); });
  for (const p of lbl) sc.attach(p);
  const nm = new THREE.Matrix3(), v = new THREE.Vector3();
  for (const { m, l } of per.values()) {
    let nv = 0, ni = 0; for (const o of l) { const g = o.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
    const P = new Float32Array(nv * 3), Nn = new Float32Array(nv * 3), U = new Float32Array(nv * 2), U1 = l.some((o) => o.geometry.attributes.uv1) ? new Float32Array(nv * 2) : null, I = new Uint32Array(ni); let bv = 0, bi = 0;
    for (const o of l) {
      const g = o.geometry, pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv, u1 = g.attributes.uv1, mw = o.matrixWorld, flip = mw.determinant() < 0; nm.getNormalMatrix(mw);
      for (let i = 0; i < pa.count; i++) {
        v.fromBufferAttribute(pa, i).applyMatrix4(mw); P.set([v.x, v.y, v.z], (bv + i) * 3);
        if (na) { v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); Nn.set([v.x, v.y, v.z], (bv + i) * 3); }
        if (ua) { U[(bv + i) * 2] = ua.getX(i); U[(bv + i) * 2 + 1] = ua.getY(i); }
        if (U1 && u1) { U1[(bv + i) * 2] = u1.getX(i); U1[(bv + i) * 2 + 1] = u1.getY(i); }
      }
      const n = g.index ? g.index.count : pa.count, ix = (j) => (g.index ? g.index.getX(j) : j);
      for (let j = 0; j < n; j += 3) { const a = ix(j), b = ix(j + 1), c = ix(j + 2); I[bi++] = bv + a; I[bi++] = bv + (flip ? c : b); I[bi++] = bv + (flip ? b : c); }
      bv += pa.count;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); if (U1) g.setAttribute('uv1', new THREE.BufferAttribute(U1, 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere();
    const me = new THREE.Mesh(g, m); me.receiveShadow = true; me.castShadow = !m.transparent; me.raycast = () => {}; me.matrixAutoUpdate = false; sc.add(me);
  }
}
// nama sekolah untuk tugu dan gapura: "SDN 01 Papahan" -> "SD NEGERI 01 PAPAHAN"
function s3Nama(s) { return String(s).replace(/^\s*SDN\b/i, 'SD Negeri').replace(/^\s*SD N\b/i, 'SD Negeri').toUpperCase(); }
function s3Kanvas(THREE, w, hgt, draw) { const c = document.createElement('canvas'); c.width = w; c.height = hgt; draw(c.getContext('2d'), w, hgt); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function s3Pas(x, teks, maks, fs, berat, huruf) { x.font = `${berat} ${fs}px ${huruf}`; while (x.measureText(teks).width > maks && fs > 18) x.font = `${berat} ${(fs -= 3)}px ${huruf}`; return fs; }
function s3Tugu(THREE, nama) {
  return s3Kanvas(THREE, 1024, 380, (x, w, hgt) => {
    x.fillStyle = '#2b3036'; x.fillRect(0, 0, w, hgt); x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#f0c24f'; x.font = 'italic 700 92px Georgia, "Times New Roman", serif'; x.fillText('Selamat Datang', w / 2, 92);
    const i = nama.lastIndexOf(' '), a = i > 0 ? nama.slice(0, i) : nama, b = i > 0 ? nama.slice(i + 1) : '';
    x.fillStyle = '#ffffff'; s3Pas(x, a, 900, 76, 800, 'Poppins, system-ui, sans-serif'); x.fillText(a, w / 2, 200);
    if (b) { s3Pas(x, b, 900, 112, 800, 'Poppins, system-ui, sans-serif'); x.fillText(b, w / 2, 304); }
  });
}
function s3Gapura(THREE, nama) {
  return s3Kanvas(THREE, 1024, 180, (x, w, hgt) => {
    x.fillStyle = '#272c31'; x.fillRect(0, 0, w, hgt); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#e9e4da';
    const t = nama.replace(/^SD NEGERI\b/, 'SEKOLAH DASAR NEGERI'), i = t.lastIndexOf(' ');
    s3Pas(x, t.slice(0, i), 940, 46, 700, 'Poppins, system-ui, sans-serif'); x.fillText(t.slice(0, i), w / 2, 52);
    s3Pas(x, t.slice(i + 1), 940, 84, 800, 'Poppins, system-ui, sans-serif'); x.fillText(t.slice(i + 1), w / 2, 124);
  });
}
// tempel tulisan di depan papan (papan menghadap ke barat, sumbu -x)
function s3Papan(THREE, sc, papan, tex) {
  if (!papan) return; const bb = new THREE.Box3().setFromObject(papan), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
  const p = new THREE.Mesh(new THREE.PlaneGeometry(sz.z, sz.y), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }));
  p.position.set(bb.min.x - 0.012, c.y, c.z); p.rotation.y = -Math.PI / 2; p.raycast = () => {}; sc.add(p);
}
function s3Screen(s, col, dim) { const m = s.material; if (!col) { m.color.set('#1c2836'); m.emissive.set('#000000'); m.emissiveIntensity = 0; } else { m.color.set(col); m.emissive.set(col); m.emissiveIntensity = dim ? 0.15 : 0.85; } }
function s3Resize() { const b = $('#s3c'); if (!b || !S3.r) return; const W = b.clientWidth, H = b.clientHeight; if (!W || !H) return; S3.r.setSize(W, H); S3.lr.setSize(W, H); S3.cam.aspect = W / H; S3.cam.updateProjectionMatrix(); }
function s3Stop() { if (S3.ro) S3.ro.disconnect(); if (S3.r) { S3.r.dispose(); S3.r.forceContextLoss?.(); } S3.r = null; S3.ppl = {}; S3.labs = {}; S3.rooms = {}; }

// ----- kamera -----
function s3Fly(v, now) {
  if (!S3.r) return; const { THREE, cam, ctl } = S3, b = S3.bounds, hp = innerWidth < 700; let tg, pos;
  const L = S3.labs[v] || S3.rooms[v];
  if (v === 'depan' && b.depan != null) { tg = new THREE.Vector3(hp ? b.depan - 5 : b.depan, 1.6, 0); pos = hp ? new THREE.Vector3(b.depan - 34, 24, 22) : new THREE.Vector3(b.depan - 22, 12, 15); }
  else if (!L) { const cx = (b.x0 + b.x1) / 2, span = Math.max(b.x1 - b.x0, 2 * b.LZ + 12); tg = new THREE.Vector3(cx + 2, 0, 0); pos = new THREE.Vector3(cx - span * 0.22, span * 0.5 + 8, span * 0.6 + 10); if (hp) pos.add(new THREE.Vector3(0, span * 0.55, span * 0.45)); }
  else { const c = L.center, side = L.north ? 1 : -1, small = v === 'guru' || v === 'op'; tg = new THREE.Vector3(c.x + 0.5, 0.6, c.z); pos = new THREE.Vector3(c.x + (small ? 2.5 : 4.5), small ? 7 : 8.2, c.z + side * (small ? 7.5 : 9.2)); if (hp) pos.add(new THREE.Vector3(1.5, 5, side * 5)); }
  if (now) { cam.position.copy(pos); ctl.target.copy(tg); ctl.update(); return; }
  S3.fly = { p0: cam.position.clone(), t0: ctl.target.clone(), p1: pos, t1: tg, s: performance.now() };
}

// ----- tokoh: rangka sederhana (sendi panggul, lutut, bahu, siku) -----
function s3Rig(g) {
  const f0 = (s) => { let o = null; g.traverse((x) => { if (!o && x.name.endsWith(s)) o = x; }); return o; };
  // tokoh bertulang (kulit lentur): sudut sendi dihitung di kerangka dunia lalu diterjemahkan ke sumbu tulang
  const pb = f0('_Pelvis'), T = S3.THREE; let C = null, Ci = null; if (pb && pb.isBone) { C = pb.userData.q0 ? pb.userData.q0.clone() : pb.quaternion.clone(); Ci = C.clone().invert(); }
  const f = (s) => { const b = f0(s); if (!b || !b.isBone) return b; if (!b.userData.q0) b.userData.q0 = b.quaternion.clone(); const q0 = b.userData.q0, e = new T.Euler(), qe = new T.Quaternion();
    e._onChange(() => { qe.setFromEuler(e); b.quaternion.copy(q0).multiply(Ci).multiply(qe).multiply(C); }); return { rotation: e, position: b.position, get visible() { return b.visible; }, set visible(v) { b.visible = v; } }; };
  const r = { pel: f('_Pelvis'), head: f('_Head'), sk: f('_Skirt'), hipL: f('_HipL'), hipR: f('_HipR'), knL: f('_KneeL'), knR: f('_KneeR'), shL: f('_ShoulderL'), shR: f('_ShoulderR'), elL: f('_ElbowL'), elR: f('_ElbowR') };
  r.hipY = r.pel.position.y; return r;
}
const D2R = Math.PI / 180;
function s3Pose(r, mode, t = 0, ph = 0) {
  const P = (o, deg) => o.rotation.set(0, 0, -deg * D2R), sit = mode !== 'stand' && mode !== 'walk';
  if (r.sk) r.sk.visible = !sit; r.pel.position.y = sit ? 0.045 : r.hipY; r.pel.rotation.set(0, 0, 0); r.shL.rotation.x = r.shR.rotation.x = 0;
  if (sit) {
    const a = { desk: [80, 84, 48, 58], adesk: [82, 86, 40, 62], table: [84, 86, 30, 60], bench: [82, 84, 10, 72] }[mode] || [82, 84, 10, 72];
    P(r.hipL, a[0]); P(r.hipR, a[0]); P(r.knL, -a[1]); P(r.knR, -a[1]); r.pel.rotation.z = -(mode === 'desk' || mode === 'adesk' ? 6 : 2) * D2R;
    const typ = mode === 'desk' || mode === 'adesk' ? Math.sin(t * 8 + ph) * 3 : 0; P(r.shL, a[2] + typ); P(r.shR, a[2] - typ); P(r.elL, a[3]); P(r.elR, a[3]);
    if (mode === 'bench') { r.shL.rotation.x = -8 * D2R; r.shR.rotation.x = 8 * D2R; }
  } else if (mode === 'walk') {
    const s = Math.sin(t * 5.2 + ph), c = Math.cos(t * 5.2 + ph);
    P(r.hipL, 22 * s); P(r.hipR, -22 * s); P(r.knL, -Math.max(0, -c) * 34 - 3); P(r.knR, -Math.max(0, c) * 34 - 3); P(r.shL, -16 * s); P(r.shR, 16 * s); P(r.elL, 14); P(r.elR, 14); r.pel.position.y = r.hipY + Math.abs(c) * 0.015;
  } else { for (const o of [r.hipL, r.hipR, r.knL, r.knR]) P(o, 0); P(r.shL, 6); P(r.shR, 6); P(r.elL, 12); P(r.elR, 12); }
}
function s3Person(pid, av, adult, shirt, jil) {
  const { tpl, THREE } = S3, t0 = tpl((adult ? 'Adult_' : 'Kid_') + av); let kulitT = false; t0.traverse((o) => { if (o.isSkinnedMesh) kulitT = true; });
  const g = kulitT ? T3.SkeletonUtils.clone(t0) : t0.clone(true); if (kulitT) g.traverse((o) => { if (o.isSkinnedMesh) o.frustumCulled = false; });
  g.traverse((o) => { if (!o.isMesh || o.userData.ol) return; o.material = o.material.clone(); const n = o.material.name; if (shirt && n === 'shirtA') o.material.color.set(shirt); if (jil && n === 'jilbabA') o.material.color.set(jil); o.material.userData.c0 = o.material.color.clone(); o.userData.pid = pid; o.castShadow = true; });
  { const kulit = S3KULIT[Math.abs(String(pid).split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) % S3KULIT.length]; g.traverse((o) => { if (!o.isMesh) return; o.userData.pid = pid; if (o.material.name === 'skin') { o.material.color.set(kulit); o.material.userData.c0 = o.material.color.clone(); } }); }
  const el = document.createElement('button'); el.type = 'button'; el.className = 's3nm'; el.onclick = () => s3Select(pid);
  const lab = new S3.CSS2DObject(el); lab.position.set(0, adult ? 1.95 : 1.62, 0); g.add(lab);
  return { g, el, tag: lab, adult, rig: s3Rig(g), born: performance.now(), on: null, ph: (String(pid).split('').reduce((a, c) => a + c.charCodeAt(0), 0) * 1.37) % 6.28 };
}
function s3Fade(k, on) {
  if (k.on === on) return; k.on = on; const grey = new S3.THREE.Color('#c9cdd3');
  k.g.traverse((o) => { if (!o.isMesh) return; if (o.userData.ol) { o.visible = on; return; } const m = o.material; m.color.copy(m.userData.c0); if (!on) m.color.lerp(grey, 0.55); m.transparent = !on; m.opacity = on ? 1 : 0.38; m.depthWrite = on; m.needsUpdate = true; o.castShadow = on; });
  k.el.classList.toggle('tadi', !on);
}
function s3Drop(id) { const k = S3.ppl[id]; if (!k) return; k.g.removeFromParent(); k.tag.element.remove(); delete S3.ppl[id]; delete S3.seat[id]; }
// tempatkan tokoh pada kursi (posisi dan arah dari model Blender)
function s3Seat(k, room, seat, pose) { if (k.g.parent !== room.g) room.g.add(k.g); k.g.position.copy(seat.position); k.g.quaternion.copy(seat.quaternion); k.pose = pose; k.walk = null; }
function s3Assign(rows, room, key, prefer) { // kursi tetap selama halaman terbuka
  const used = new Set(), take = rows.slice(0, room.seats.length);
  for (const r of take) { const s = S3.seat[r.pid]; if (s && s.room === key && !used.has(s.i)) used.add(s.i); else delete S3.seat[r.pid]; }
  for (const r of take) if (!S3.seat[r.pid]) { let i = 0; while (used.has(i)) i++; used.add(i); S3.seat[r.pid] = { room: key, i }; }
  return { take, over: rows.length - take.length };
}
function s3Sync() {
  const d = S3.d, keep = new Set(), st = d.rows.map((r) => ({ ...r, pid: 's' + r.id })), stf = d.staff.map((x) => ({ ...x, pid: 'g' + x.id }));
  const ensure = (r, adult, shirt, jil) => { let k = S3.ppl[r.pid]; if (k && k.av !== r.av) { s3Drop(r.pid); k = null; } if (!k) { k = S3.ppl[r.pid] = s3Person(r.pid, r.av, adult, shirt, jil); k.av = r.av; } k.row = r; keep.add(r.pid); return k; };
  const nm = (k, r, extra = '') => { k.el.innerHTML = `${r.mode !== 'tadi' ? `<i class="${S3_ST[r.mode]?.[0] || ''}"></i>` : ''}${h(s3Name(r.name))}${extra}`; k.el.setAttribute('aria-label', r.name); };
  // lab: ujian dan belajar, lalu yang tadi belajar (pudar)
  for (const [id, L] of Object.entries(S3.labs)) {
    const rows = st.filter((r) => String(r.class_id) === id && r.mode !== 'tunggu').sort((a, b) => (a.mode === 'tadi') - (b.mode === 'tadi') || (b.mode === 'ujian') - (a.mode === 'ujian') || b.seen_at - a.seen_at);
    const { take, over } = s3Assign(rows, L, 'lab' + id);
    for (const r of take) { const k = ensure(r); const i = S3.seat[r.pid].i; s3Seat(k, L, L.seats[i], 'desk'); s3Fade(k, r.mode !== 'tadi');
      nm(k, r, r.mode === 'tadi' ? `<small>${s3Jam(r.seen_at)}</small>` : r.mode === 'ujian' ? `<small>${r.ujian.locked ? 'terkunci' : r.ujian.n + '/' + r.ujian.total}</small>` : ''); k.el.classList.toggle('ujian', r.mode === 'ujian'); }
    L.screens.forEach((s, i) => { const r = take.find((x) => S3.seat[x.pid]?.i === i); s3Screen(s, r ? (r.mode === 'ujian' ? S3_UJIAN : s3Col(r.subject)) : null, r && r.mode === 'tadi'); });
    const u = rows.filter((r) => r.mode === 'ujian').length, b = rows.filter((r) => r.mode === 'lms').length, ex = d.exam_cls.includes(+id);
    L.el.innerHTML = `<b>Lab ${h(L.name)}</b><span>${u ? `<i class="u"></i>${u} ujian` : ''}${u && b ? ', ' : ''}${b ? `<i></i>${b} belajar` : ''}${!u && !b ? (ex ? 'ujian dibuka' : 'kosong') : ''}${over > 0 ? `, +${over}` : ''}</span>`; L.el.classList.toggle('on', u + b > 0); L.el.classList.toggle('ux', ex);
  }
  // ruang tunggu
  const R0 = S3.rooms.tunggu, wr = st.filter((r) => r.mode === 'tunggu').sort((a, b) => a.since - b.since), aw = s3Assign(wr, R0, 'tunggu');
  for (const r of aw.take) { const k = ensure(r); s3Seat(k, R0, R0.seats[S3.seat[r.pid].i], 'bench'); s3Fade(k, true); nm(k, r); }
  R0.el.innerHTML = `<b>Ruang tunggu</b><span>${wr.length ? `<i class="w"></i>${wr.length} siswa` : 'kosong'}${aw.over > 0 ? `, +${aw.over}` : ''}</span>`; R0.el.classList.toggle('on', wr.length > 0);
  // guru: pengawas yang ujian kelasnya berjalan berkeliling di lab, yang lain di ruang pengawas; operator di ruang operator
  const look = (x, i) => [S3_SHIRT[(x.id + i) % S3_SHIRT.length], S3_JIL[x.id % S3_JIL.length]];
  const RG = S3.rooms.guru, RO = S3.rooms.op;
  const ag = s3Assign(stf.filter((x) => x.tugas === 'pengawas' || (x.tugas === 'awas' && !S3.labs[x.class_id])), RG, 'guru'), ao = s3Assign(stf.filter((x) => x.tugas === 'operator'), RO, 'op');
  for (const x of ag.take) { const [s, j] = look(x, 0); const k = ensure(x, true, s, j); s3Seat(k, RG, RG.seats[S3.seat[x.pid].i], 'table'); s3Fade(k, true); nm(k, { ...x, mode: 'lms' }); }
  for (const x of ao.take) { const k = ensure(x, true, '#2b3f63'); s3Seat(k, RO, RO.seats[S3.seat[x.pid].i], 'adesk'); s3Fade(k, true); nm(k, { ...x, mode: 'lms' }, '<small>operator</small>'); }
  for (const x of stf.filter((x) => x.tugas === 'awas' && S3.labs[x.class_id])) {
    const L = S3.labs[x.class_id], [s, j] = look(x, 0), k = ensure(x, true, s, j); delete S3.seat[x.pid];
    if (k.g.parent !== L.g) { L.g.add(k.g); k.walk = { i: 0, dir: 1, pause: 0, p: new S3.THREE.Vector3(5.4, 0, 4.7) }; k.g.position.copy(k.walk.p); k.g.quaternion.identity(); }
    k.pose = 'walk'; s3Fade(k, true); nm(k, { ...x, mode: 'lms' }, '<small>pengawas</small>'); k.el.classList.add('s3pg');
  }
  RG.el.innerHTML = `<b>Ruang pengawas</b><span>${ag.take.length ? `<i></i>${ag.take.length} guru` : 'kosong'}</span>`; RO.el.innerHTML = `<b>Ruang operator</b><span>${ao.take.length ? `<i></i>${ao.take.length} operator` : 'kosong'}</span>`;
  RG.el.classList.toggle('on', ag.take.length > 0); RO.el.classList.toggle('on', ao.take.length > 0);
  for (const id of Object.keys(S3.ppl)) if (!keep.has(id)) s3Drop(id);
  s3Hi();
}
function s3Tick(t, dt) {
  const { cam, ctl, THREE } = S3, now = performance.now();
  if (S3.fly) { const f = S3.fly, u = Math.min(1, (now - f.s) / 1100), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; cam.position.lerpVectors(f.p0, f.p1, e); ctl.target.lerpVectors(f.t0, f.t1, e); if (u >= 1) S3.fly = null; }
  const tgt = ctl.target, near = cam.position.distanceTo(tgt) < 30, wp = new THREE.Vector3();
  for (const L of [...Object.values(S3.labs), ...Object.values(S3.rooms)]) L.o.visible = !near || L.center.distanceTo(tgt) > 16;
  for (const k of Object.values(S3.ppl)) {
    const a = Math.min(1, (now - k.born) / 600); k.g.scale.setScalar(0.6 + 0.4 * (1 - Math.pow(1 - a, 3)));
    if (k.walk) { // pengawas berkeliling mengikuti lorong antarbaris meja
      const w = k.walk; if (w.pause > 0) { w.pause -= dt; s3Pose(k.rig, 'stand', t, k.ph); if (k.rig.head) k.rig.head.rotation.y = Math.sin(t * 0.8 + k.ph) * 0.5; }
      else { const [bx, by] = S3_PATROL[w.i], tp = new THREE.Vector3(bx, 0, -by), d = tp.clone().sub(w.p), L = d.length(), step = 0.8 * dt;
        if (L < step) { w.p.copy(tp); w.i += w.dir; if (w.i >= S3_PATROL.length || w.i < 0) { w.dir *= -1; w.i += 2 * w.dir; } if (Math.random() < 0.45) w.pause = 1.2 + Math.random() * 2; }
        else { w.p.addScaledVector(d, step / L); k.g.rotation.set(0, Math.atan2(d.z, -d.x), 0); }
        k.g.position.copy(w.p); s3Pose(k.rig, 'walk', t, k.ph); if (k.rig.head) k.rig.head.rotation.y = 0; }
    } else { s3Pose(k.rig, k.on === false ? 'bench' : k.pose, t, k.ph); if (k.rig.head) { const on = k.on; k.rig.head.rotation.y = on ? Math.sin(t * 0.7 + k.ph) * 0.12 : 0.2; k.rig.head.rotation.z = on && k.pose === 'desk' ? -0.12 + Math.sin(t * 1.3 + k.ph) * 0.03 : 0; } }
    k.tag.position.y = k.walk ? 1.95 : k.adult ? 1.45 : 1.2; k.g.getWorldPosition(wp); k.tag.visible = !!(near && wp.distanceTo(tgt) < 14) || S3.sel === k.row?.pid;
  }
}
function s3Select(pid) { S3.sel = pid; s3Panel(pid); s3Hi(); }
function s3Hi() { for (const k of Object.values(S3.ppl)) k.el.classList.toggle('sel', S3.sel === k.row?.pid); }
function s3Panel(pid) {
  const p = $('#s3p'); if (!p) return; const d = S3.d;
  if (String(pid).startsWith('g')) { const x = d.staff.find((s) => 'g' + s.id === pid); if (!x) { p.hidden = true; return; }
    p.hidden = false; p.innerHTML = `<header><div><b>${h(x.name)}</b><span>${s3Tugas(x)}</span></div><button class="ib" data-a="s3Close" aria-label="Tutup">${ic('x', 18)}</button></header><p class="s3st on"><i></i>Sedang masuk sejak pukul ${s3Jam(x.seen_at)}</p><dl><dt>Posisi</dt><dd>${s3Pos(x)}</dd>${x.role !== 'admin' && !x.class_id ? '<dt>Catatan</dt><dd>Belum ditetapkan sebagai pengawas kelas. Atur di menu Akun admin.</dd>' : ''}</dl>`; return; }
  const r = d.rows.find((x) => 's' + x.id === pid); if (!r) { p.hidden = true; return; }
  const pr = r.total ? Math.round((r.done / r.total) * 100) : 0, [k, t] = S3_ST[r.mode];
  p.hidden = false; p.innerHTML = `<header><div><b>${h(r.name)}</b><span>Kelas ${h(s3Kls(r.class_id) || '-')}</span></div><button class="ib" data-a="s3Close" aria-label="Tutup">${ic('x', 18)}</button></header>
  <p class="s3st ${k} ${r.mode !== 'tadi' ? 'on' : ''}">${r.mode !== 'tadi' ? '<i></i>' : ''}${r.mode === 'tadi' ? `Terakhir terlihat pukul ${s3Jam(r.seen_at)}` : `${t} sejak pukul ${s3Jam(r.since)}`}</p>
  <dl>${r.mode === 'ujian' ? `<dt>Ujian</dt><dd>${h(r.ujian.title)}</dd><dt>Soal dijawab</dt><dd><div class="pbar u"><i style="width:${r.ujian.total ? Math.round(r.ujian.n / r.ujian.total * 100) : 0}%"></i></div><small>${r.ujian.n} dari ${r.ujian.total} soal</small></dd><dt>${r.ujian.locked ? 'Status' : 'Sisa waktu'}</dt><dd>${r.ujian.locked ? 'Terkunci karena keluar layar. Buka kunci di Pantau ujian.' : s3Sisa(r.ujian.sisa)}</dd>`
    : r.mode === 'tunggu' ? `<dt>Halaman yang dibuka</dt><dd>${h(S3_HAL[r.page] || 'Beranda')}</dd><dt>Lama menunggu</dt><dd>${s3Dur(d.now - r.since)}</dd>`
    : `<dt>Sedang dibuka</dt><dd>${r.course ? `<span class="s3dot" style="--c:${s3Col(r.subject)}"></span>${h(r.course)}` : 'Daftar materi'}</dd>${r.step ? `<dt>Langkah</dt><dd>${h(r.step)}${r.mode === 'lms' ? `<small>${s3Dur(d.now - r.step_since)} di langkah ini</small>` : ''}</dd>` : ''}${r.total ? `<dt>Kemajuan kursus</dt><dd><div class="pbar"><i style="width:${pr}%"></i></div><small>${r.done} dari ${r.total} langkah selesai</small></dd>` : ''}<dt>${r.mode === 'lms' ? 'Lama sesi ini' : 'Belajar hari ini'}</dt><dd>${r.mode === 'lms' ? s3Dur(d.now - r.since) : (r.menit ? r.menit + ' menit' : '-')}</dd>`}</dl>
  <p class="s3av2">Tokoh mengikuti jenis kelamin${r.gender === 'P' ? ' dan agama' : ''} di Manajemen siswa${r.gender === 'P' && !r.religion ? '. Agama belum diisi.' : '.'}</p>`;
}
