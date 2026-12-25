// Foto resmi TKA: diunggah admin, dicetak di kartu peserta. Terpisah dari foto profil siswa.
'use strict';
const frKey = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
function frView(L) {
  const kos = L.filter((x) => !x.photo_tka), bisa = kos.filter((x) => x.photo).length;
  return `<div class="cd frk"><div><h2>${L.length - kos.length} dari ${L.length} siswa sudah punya foto resmi</h2><p class="mu">Unggah satu per satu, atau pilih banyak file sekaligus. Beri nama file sesuai username, NISN, atau nomor peserta, misalnya <b>${h(L[0]?.username || 'rafi')}.jpg</b>.</p></div><div class="row wrap"><label class="btn">${ic('upload', 18)}Unggah banyak foto<input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden data-c="frMany"></label>${bisa ? `<button class="btn ghost" data-a="frAll">Pakai foto profil (${bisa})</button>` : ''}</div><p id="frs" role="status"></p></div>
  <ul class="frl">${L.map((x) => `<li><div class="f34 ${x.photo_tka ? '' : 'k'}">${x.photo_tka ? `<img src="${h(x.photo_tka)}" alt="Foto resmi ${h(x.name)}">` : ic('user', 34)}</div><b>${h(x.name)}</b><small>${h([x.class_name, x.username].filter(Boolean).join(', '))}</small><div class="row"><label class="btn ghost sm">${x.photo_tka ? 'Ganti' : 'Unggah'}<input type="file" accept="image/jpeg,image/png,image/webp" hidden data-c="frOne" data-id="${x.id}" aria-label="Unggah foto resmi ${h(x.name)}"></label>${x.photo_tka ? ib('frDel', 'Hapus foto resmi ' + x.name, 'trash-2', `data-id="${x.id}"`) : x.photo ? `<button class="btn ghost sm" data-a="frPr" data-id="${x.id}">Dari profil</button>` : ''}</div></li>`).join('')}</ul>`;
}
const frUp = async (f, id) => api('adm.fotoTka', { id, data: await potong(f, 600, 800) });
const frRe = async () => { const y = scrollY; await R.kartuujian(); window.scrollTo(0, y); };
C.frOne = (el) => guard(async () => { const f = el.files[0]; if (!f) return; const l = el.closest('label'); l.classList.add('busy'); try { await frUp(f, +el.dataset.id); toast('Foto resmi disimpan'); await frRe(); } finally { l.classList.remove('busy'); } });
C.frMany = (el) => guard(async () => {
  const L = D.kl, files = [...el.files], gagal = []; let n = 0; if (!files.length) return; el.closest('label').classList.add('busy');
  for (const [i, f] of files.entries()) { const s = $('#frs'); if (s) s.textContent = `Mengunggah ${i + 1} dari ${files.length}...`; const k = frKey(f.name.replace(/\.[^.]+$/, '')), c = L.filter((x) => [x.username, x.nisn, x.exam_no, x.name].some((v) => v && frKey(v) === k)); if (c.length !== 1) { gagal.push([f.name, c.length ? 'cocok dengan lebih dari satu siswa' : 'tidak ada siswa yang cocok']); continue; } try { await frUp(f, c[0].id); n++; } catch (e) { gagal.push([f.name, e.message]); if (e.offline) break; } }
  await frRe(); toast(`${n} foto resmi disimpan`); if (gagal.length) modal('Foto yang belum tersimpan', `<ul class="kl">${gagal.map(([a, b]) => `<li><div><b>${h(a)}</b><br><small>${h(b)}</small></div></li>`).join('')}</ul>`, { foot: '<button class="btn" data-a="close">Tutup</button>' });
});
A.frPr = (el) => guard(async () => { await api('adm.fotoTka', { id: +el.dataset.id, profil: true }); toast('Foto profil dipakai di kartu'); await frRe(); }, el);
A.frAll = async (el) => { const ids = D.kl.filter((x) => !x.photo_tka && x.photo).map((x) => x.id); if (await ask(`Pakai foto profil untuk ${ids.length} siswa?`, 'Foto profil dipilih sendiri oleh siswa. Periksa hasilnya sebelum mencetak kartu.', 'Pakai')) guard(async () => { for (const id of ids) await api('adm.fotoTka', { id, profil: true }); toast(`${ids.length} foto dipakai`); await frRe(); }); };
A.frDel = async (el) => { if (await ask('Hapus foto resmi ini?', 'Kartu peserta siswa ini akan menampilkan kotak kosong 3 x 4.', 'Hapus', true)) guard(async () => { await api('adm.fotoTka', { id: +el.dataset.id, data: null }); toast('Foto resmi dihapus'); await frRe(); }); };
A.kuTab = (el) => { D.kt = el.dataset.k; R.kartuujian(); };
