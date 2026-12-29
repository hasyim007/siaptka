// Peta bank soal: berapa soal yang sudah ada untuk tiap kemampuan dan submateri Kerangka TKA, dan mana yang perlu ditambah.
'use strict';
const PS = { k: 'mtk', src: '', buka: new Set(), ubah: {} };
const PS_SRC = [['', 'Semua paket'], ['tka', 'Soal TKA'], ['akm', 'Soal ANBK'], ['lain', 'Ujian lainnya'], ['latihan', 'Latihan'], ['lms', 'Latihan dan kuis LMS']];
const PS_ST = { kosong: ['Belum ada', 'pqs0'], sedikit: ['Sangat kurang', 'pqs1'], kurang: ['Kurang', 'pqs2'], cukup: ['Cukup', 'pqs3'] };
const PS_TY = { pg: 'PG', mcma: 'PGK', kategori: 'B-S', jodoh: 'Jodoh', isian: 'Isian', uraian: 'Uraian' };
const psTarget = () => { try { return +localStorage.getItem('tka_target') || 10; } catch { return 10; } };
const psStatus = (n, t) => n === 0 ? 'kosong' : n < t / 2 ? 'sedikit' : n < t ? 'kurang' : 'cukup';
const psPlain = (s) => plain(String(s || '').replace(/\$([^$]+)\$/g, '$1').replace(/\[\[(\w+):[^\]]*\]\]/g, '[$1]')).slice(0, 150);
// soal satu mapel dibagi ke baris kemampuan (bahasa Indonesia: tingkat juga harus cocok bila diisi)
function psBagi(k, Q) {
  const R0 = kisiRows(k).map((r, i) => ({ ...r, i, q: [] })), LV = Object.values(LVE), semua = new Set(R0.flatMap((r) => r.tp)), lepas = [], luar = [];
  for (const q of Q) { if (!q.topic) { lepas.push(q); continue; } if (!semua.has(q.topic)) { luar.push(q); continue; }
    const r = R0.find((r) => r.tp.includes(q.topic) && (!r.lv || !LV.includes(q.level) || q.level === r.lv)) || R0.find((r) => r.tp.includes(q.topic)); r.q.push(q); }
  return { R0, lepas, luar };
}
R.petasoal = async () => {
  loading('petasoal'); PS.d = await api('adm.bank'); petaView();
};
function petaView() {
  const d = PS.d, t = psTarget(), src = (q) => !PS.src || q.kind === PS.src, adaLain = d.soal.some((q) => !kisiKey(q.subject));
  let body;
  if (PS.k === 'lain') body = psLain(d.soal.filter((q) => !kisiKey(q.subject) && src(q)));
  else {
    const Q = d.soal.filter((q) => kisiKey(q.subject) === PS.k && src(q)), { R0, lepas, luar } = psBagi(PS.k, Q), st = {}; R0.forEach((r) => { r.st = psStatus(r.q.length, t); st[r.st] = (st[r.st] || 0) + 1; });
    const cukup = st.cukup || 0, nP = new Set(Q.map((q) => q.packet_id)).size, G = [...new Set(R0.map((r) => r.el + (r.sub ? ': ' + r.sub : '')))], kurang = R0.filter((r) => r.st !== 'cukup');
    PS.rows = R0;
    body = !Q.length && !d.soal.length ? empty('map', 'Bank soal masih kosong', 'Buat paket di menu Soal TKA, lalu isi soalnya sendiri, dengan Gemini, atau lewat impor Excel dan Word. Peta ini akan terisi otomatis.', `<a class="btn" href="${U('soaltka')}">${ic('plus', 18)}Buat paket soal</a>`) : `
    <section class="psr">
      <div class="cd evk"><span>Soal ${KRK[PS.k].nama}</span><b>${Q.length}</b><small class="mu">${nP ? `di ${nP} paket` : 'Belum ada paket'}${PS.src ? `, ${PS_SRC.find((x) => x[0] === PS.src)[1]}` : ''}</small></div>
      <div class="cd evk"><span>Kemampuan dengan soal cukup</span><b>${cukup}<small> dari ${R0.length}</small></b><div class="evst" role="img" aria-label="${h(Object.keys(PS_ST).map((s) => `${PS_ST[s][0]} ${st[s] || 0}`).join(', '))}">${Object.keys(PS_ST).map((s) => st[s] ? `<i class="${PS_ST[s][1]}" style="flex:${st[s]}"></i>` : '').join('')}</div><ul class="evsl">${Object.keys(PS_ST).map((s) => st[s] ? `<li><i class="${PS_ST[s][1]}"></i>${PS_ST[s][0]} <b>${st[s]}</b></li>` : '').join('')}</ul></div>
      <div class="cd evk"><span>Belum dikelompokkan</span><b>${lepas.length + luar.length}<small> soal</small></b>${lepas.length + luar.length ? `<button type="button" class="lk" data-a="psKe" data-to="psg">${ic('tags', 15)}Kelompokkan ke submateri</button>` : '<small class="mu">Semua soal sudah punya submateri</small>'}</div>
    </section>
    ${kurang.length ? `<div class="cd psaj"><div>${ic('sparkles', 22)}<span><b>${kurang.length} kemampuan masih di bawah target ${t} soal.</b> Gemini bisa membuatkan soalnya sesuai kerangka, lalu guru memeriksa sebelum disimpan.</span></div><button class="btn" data-a="psAi">${ic('sparkles', 17)}Lengkapi dengan Gemini</button></div>` : `<div class="cd psaj ok"><div>${ic('circle-check', 22)}<span><b>Semua kemampuan sudah mencapai target ${t} soal.</b> Naikkan target jika ingin bank soal lebih kaya.</span></div></div>`}
    <p class="psleg"><span><b>PG</b> pilihan ganda</span><span><b>PGK</b> PG kompleks</span><span><b>B-S</b> benar-salah</span>${PS.k === 'mtk' ? `<span class="lv"><i class="v0"></i>Pemahaman<i class="v1"></i>Penerapan<i class="v2"></i>Penalaran</span>` : ''}</p>
    ${G.map((g) => `<section class="cd psg"><h2>${h(g)}</h2><ul class="pbsl">${R0.filter((r) => r.el + (r.sub ? ': ' + r.sub : '') === g).map((r) => psBaris(r, t)).join('')}</ul></section>`).join('')}
    ${psLepas(lepas, luar)}`;
  }
  shell('petasoal', `${head('Peta bank soal', 'Jumlah soal untuk tiap kemampuan dan submateri pada Kerangka TKA. Makin lengkap, makin akurat Evaluasi siswa dan latihan perbaikan.')}
  <div class="fil"><div class="seg" role="group" aria-label="Mata pelajaran">${[['mtk', 'Matematika'], ['bin', 'Bahasa Indonesia'], ...(adaLain ? [['lain', 'Mapel lain']] : [])].map(([k, n]) => `<button data-a="psMapel" data-k="${k}" class="${PS.k === k ? 'on' : ''}" aria-pressed="${PS.k === k}">${n}</button>`).join('')}</div><select data-c="psSrc" aria-label="Sumber soal">${opt(PS_SRC, PS.src)}</select>${PS.k !== 'lain' ? `<label class="pbtg">Target<select data-c="psTgt" aria-label="Target soal per kemampuan">${opt([5, 10, 15, 20, 30].map((n) => [n, `${n} soal per kemampuan`]), t)}</select></label>` : ''}</div>${body}`);
}
function psBaris(r, t) {
  const n = r.q.length, [lbl, kc] = PS_ST[r.st], ty = {}, lv = {}, tp = {}; r.q.forEach((q) => { ty[q.type] = (ty[q.type] || 0) + 1; if (q.level) lv[q.level] = (lv[q.level] || 0) + 1; tp[q.topic] = (tp[q.topic] || 0) + 1; });
  const LV = r.lv ? [r.lv] : [kPH, kPN, kPL], buka = PS.buka.has(r.i);
  return `<li class="psi s-${r.st}"><div class="psh"><span class="psd ${kc}" aria-hidden="true"></span><div class="pbn"><b>${h(r.t)}</b><span class="pstp">${r.tp.map((x) => `<span class="${tp[x] ? '' : 'nol'}">${h(x)} <b>${tp[x] || 0}</b></span>`).join('')}</span></div>
    <div class="psm"><div class="psb"><span class="${kc}" style="width:${Math.min(100, n / t * 100)}%"></span></div><span class="psc"><b>${n}</b>/${t} <em class="${kc}">${lbl}</em></span></div>
    <div class="psx">${n ? `<span class="psty">${Object.keys(PS_TY).filter((k) => ty[k]).map((k) => `<span title="${h(TYPE[k])}">${PS_TY[k]} <b>${ty[k]}</b></span>`).join('')}</span>${LV.length > 1 ? `<span class="pslv" title="${h(LV.map((x) => `${x} ${lv[x] || 0}`).join(', '))}" aria-label="${h(LV.map((x) => `${x} ${lv[x] || 0}`).join(', '))}">${LV.map((x, i) => `<i class="v${i}" style="flex:${lv[x] || 0}"></i>`).join('')}</span>` : ''}` : '<small class="mu">Belum ada soal</small>'}</div>
    <div class="pba">${n ? `<button type="button" class="ib" data-a="psBuka" data-i="${r.i}" aria-expanded="${buka}" title="${buka ? 'Tutup' : 'Lihat'} soal" aria-label="${buka ? 'Tutup' : 'Lihat'} soal ${h(r.t)}">${ic(buka ? 'chevron-up' : 'chevron-down', 18)}</button>` : ''}<button type="button" class="${r.st === 'cukup' ? 'btn ghost' : 'soft'} sm" data-a="psAi" data-i="${r.i}">${ic('sparkles', 15)}Buat soal</button></div></div>
    ${buka ? `<ol class="psq">${r.q.map((q) => `<li><a href="${U(`soal-${q.packet_id}`)}"><span>${h(psPlain(q.stem)) || '<i>Soal bergambar</i>'}</span><small>${h(q.title)}</small></a><span class="tag">${PS_TY[q.type] || TYPE[q.type]}</span>${q.level ? `<span class="tag">${h(q.level)}</span>` : ''}</li>`).join('')}</ol>` : ''}</li>`;
}
function psLepas(lepas, luar) {
  if (!lepas.length && !luar.length) return '';
  const T = krkTopik(KRK[PS.k].nama), L = [...lepas, ...luar], ub = Object.keys(PS.ubah).length;
  return `<section class="cd psgl" id="psg"><header class="eh"><div><h2>Belum dikelompokkan</h2><p class="mu">${lepas.length ? `${lepas.length} soal belum punya submateri` : ''}${lepas.length && luar.length ? ', ' : ''}${luar.length ? `${luar.length} soal memakai submateri di luar Kerangka TKA` : ''}. Pilih submateri tiap soal, atau biarkan Gemini mengusulkan.</p></div><div class="ac"><button type="button" class="btn ghost sm" data-a="psAiTopik">${ic('sparkles', 16)}Kelompokkan dengan Gemini</button><button type="button" class="btn sm" data-a="psSimpan" ${ub ? '' : 'disabled'}>${ic('check', 16)}Simpan${ub ? ` ${ub} perubahan` : ''}</button></div></header>
  <ol class="psq psgq">${L.map((q) => { const u = PS.ubah[q.id], v = u ? u.topic : q.topic || ''; return `<li><a href="${U(`soal-${q.packet_id}`)}"><span>${h(psPlain(q.stem)) || '<i>Soal bergambar</i>'}</span><small>${h(q.title)}</small></a><label class="sitp ${v ? '' : 'kosong'}">${ic('tag', 14)}<select data-c="psTp" data-id="${q.id}" aria-label="Submateri"><option value="">Pilih submateri</option>${[...new Set([...T, ...(q.topic && !T.includes(q.topic) ? [q.topic] : [])])].map((t) => `<option ${t === v ? 'selected' : ''}>${h(t)}${t === q.topic && !T.includes(t) ? ' (di luar kerangka)' : ''}</option>`).join('')}</select>${u?.ai ? `<span class="tag sai">${ic('sparkles', 12)}${u.yakin === 'rendah' ? 'ragu' : 'Gemini'}</span>` : ''}</label></li>`; }).join('')}</ol></section>`;
}
function psLain(Q) {
  const M = {}; for (const q of Q) { const s = q.subject || 'Tanpa mapel', t = q.topic || q.element || 'Belum dikelompokkan'; ((M[s] ??= {})[t] ??= []).push(q); }
  return Object.keys(M).length ? Object.entries(M).map(([s, T]) => `<section class="cd psg"><h2>${h(s)} <small class="mu">${Object.values(T).flat().length} soal</small></h2><ul class="pslain">${Object.entries(T).sort((a, b) => b[1].length - a[1].length).map(([t, L]) => `<li><span>${h(t)}</span><b>${L.length}</b></li>`).join('')}</ul></section>`).join('') : empty('map', 'Tidak ada soal mapel lain', 'Soal di luar Matematika dan Bahasa Indonesia akan tampil di sini.');
}
A.psMapel = (el) => { PS.k = el.dataset.k; PS.buka.clear(); PS.ubah = {}; petaView(); };
C.psSrc = (el) => { PS.src = el.value; petaView(); };
C.psTgt = (el) => { try { localStorage.setItem('tka_target', el.value); } catch {} petaView(); };
A.psBuka = (el) => { const i = +el.dataset.i; PS.buka.has(i) ? PS.buka.delete(i) : PS.buka.add(i); const y = scrollY; petaView(); scrollTo(0, y); };
A.psKe = (el) => $('#' + el.dataset.to)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
C.psTp = (el) => { const id = +el.dataset.id, q = PS.d.soal.find((x) => x.id === id); if ((el.value || null) === (q.topic || null)) delete PS.ubah[id]; else PS.ubah[id] = { topic: el.value || null }; const y = scrollY; petaView(); scrollTo(0, y); };
A.psAiTopik = (el) => guard(async () => {
  if (!await aiSiapCek()) return;
  const T = new Set(krkTopik(KRK[PS.k].nama)), L = PS.d.soal.filter((q) => kisiKey(q.subject) === PS.k && (!PS.src || q.kind === PS.src) && (!q.topic || !T.has(q.topic)));
  const H = await aiKelompok(L, KRK[PS.k].nama, (j, n) => { el.innerHTML = `${ic('loader', 16)}Mengelompokkan ${Math.min(j + 12, n)} dari ${n} soal`; });
  let n = 0; H.forEach((r, i) => { if (!r.ok) return; PS.ubah[L[i].id] = { topic: r.topik, level: L[i].level || r.level || undefined, ai: true, yakin: r.yakin }; n++; });
  petaView(); $('#psg')?.scrollIntoView({ block: 'start' }); toast(n ? `Gemini mengusulkan submateri untuk ${n} soal. Periksa, lalu tekan Simpan.` : 'Gemini belum menemukan submateri yang cocok.');
}, el);
A.psSimpan = (el) => guard(async () => {
  const items = Object.entries(PS.ubah).map(([id, u]) => ({ id: +id, topic: u.topic, ...(u.level ? { level: u.level } : {}) })); if (!items.length) return;
  const r = await api('adm.qTopik', { items }); for (const x of items) { const q = PS.d.soal.find((s) => s.id === x.id); if (q) { q.topic = x.topic; if (x.level) q.level = x.level; } }
  PS.ubah = {}; toast(`${r.n} soal dikelompokkan`); petaView();
}, el);
// Lengkapi dengan Gemini: pilih kemampuan dan paket tujuan, lalu lanjut ke pembuat soal Gemini di paket itu
A.psAi = (el) => {
  const t = psTarget(), R0 = PS.rows || [], satu = el.dataset.i != null ? +el.dataset.i : null, P = PS.d.paket.filter((p) => kisiKey(p.subject) === PS.k && !['akm', 'survei'].includes(p.kind)).sort((a, b) => ['tka', 'lain', 'latihan', 'lms'].indexOf(a.kind) - ['tka', 'lain', 'latihan', 'lms'].indexOf(b.kind)), nm = KRK[PS.k].nama;
  const pilih = satu != null ? [R0[satu]] : R0.filter((r) => r.st !== 'cukup'), kurang = (r) => Math.max(1, t - r.q.length);
  modal('Lengkapi bank soal dengan Gemini', `<form class="fm psf" data-f="psAiGo" id="fpsa"><fieldset class="pskl"><legend>Kemampuan yang dibuatkan soal</legend>${R0.map((r) => `<label class="ck"><input type="checkbox" name="k_${r.i}" data-c="psHitung" data-n="${kurang(r)}" ${pilih.includes(r) ? 'checked' : ''}><span>${h(r.t)}<small class="mu">${r.q.length} soal${r.q.length < t ? `, kurang ${t - r.q.length}` : ''}</small></span><i class="psd ${PS_ST[r.st][1]}"></i></label>`).join('')}</fieldset>
    <div class="fm two">${fld('Jumlah soal', `<input type="number" name="n" min="1" max="30" value="5">`, 'Paling banyak 30 sekali jalan')}${fld('Simpan ke paket', `<select name="p" data-c="psPk">${opt([['baru', '+ Paket baru'], ...P.map((p) => [p.id, `${p.title} (${p.n} soal${p.kind === 'lms' ? ', LMS' : ''})`])], P.find((p) => p.kind === 'tka')?.id ?? 'baru')}</select>`)}</div>
    <div id="psbaru" ${P.some((p) => p.kind === 'tka') ? 'hidden' : ''}>${fld('Nama paket baru', `<input name="judul" maxlength="120" value="${h(`Bank soal ${nm}`)}">`, 'Paket baru masuk ke menu Soal TKA')}</div>
    <p class="note">${ic('info', 15)}Setelah ini halaman paket terbuka dengan pembuat soal Gemini yang sudah terisi. Soal hasil Gemini tampil dulu untuk diperiksa sebelum disimpan.</p></form>`, { wide: true, foot: '<button class="btn ghost" data-a="close">Batal</button><button class="btn" type="submit" form="fpsa">Lanjut ke Gemini</button>' });
  C.psHitung();
};
C.psHitung = () => { const f = $('#fpsa'); if (!f) return; const n = [...f.querySelectorAll('[name^=k_]:checked')].reduce((s, x) => s + +x.dataset.n, 0); f.elements.n.value = Math.max(1, Math.min(30, n || 5)); };
C.psPk = (el) => { $('#psbaru').hidden = el.value !== 'baru'; };
F.psAiGo = async (o) => {
  const idx = Object.keys(o).filter((k) => k.startsWith('k_') && o[k]).map((k) => +k.slice(2)); if (!idx.length) throw new Error('Centang minimal satu kemampuan.');
  let pid = o.p === 'baru' ? null : +o.p;
  if (!pid) { const judul = String(o.judul || '').trim() || `Bank soal ${KRK[PS.k].nama}`; pid = (await save('packets', { title: judul, subject: KRK[PS.k].nama, kind: 'tka', duration: 75 })).id; }
  sessionStorage.setItem('tka_aipre', JSON.stringify({ p: pid, idx, n: Math.max(1, Math.min(30, +o.n || 5)) })); closeModal(); go('soal-' + pid);
};
