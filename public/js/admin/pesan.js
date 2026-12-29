// Pesan semangat dari guru: tampil acak setiap hari di beranda semua siswa.
'use strict';
R.pesan = async () => {
  loading('pesan'); const d = D.ps = await api('adm.pesan'), on = d.items.filter((x) => x.active).length;
  shell('pesan', `${head('Pesan semangat', 'Setiap hari tiap siswa mendapat satu pesan acak di berandanya.', btn('psEdit', 'Tulis pesan', 'plus'))}
  <div class="g3 psa"><section class="cd"><label class="sw"><input type="checkbox" role="switch" data-c="psOn" ${d.on ? 'checked' : ''}><i></i><b>${d.on ? 'Pesan aktif' : 'Pesan nonaktif'}</b></label><p class="mu">${!d.on ? 'Siswa tidak melihat pesan apa pun.' : !on ? 'Belum ada pesan yang dinyalakan, jadi siswa belum melihat apa-apa.' : `Dikirim ke ${d.siswa} siswa aktif. Siswa baru otomatis ikut. Satu pesan baru terulang setelah ${on} hari.`}</p>
  <form data-f="psDari" class="fm">${fld('Nama pengirim', `<input name="dari" maxlength="60" required value="${h(d.dari)}">`)}<button class="btn ghost" type="submit">Simpan nama</button></form></section>
  <section class="cd"><div class="eh"><h2>Contoh di beranda siswa</h2><button class="btn ghost sm" data-a="psAcak">${ic('refresh-cw', 16)}Acak</button></div><div id="psv">${psView()}</div></section></div>
  <h2 class="sec">Daftar pesan <small>${on} dari ${d.items.length} dinyalakan</small></h2>
  ${d.items.length ? `<ul class="psl">${d.items.map((x) => `<li class="${x.active ? '' : 'off'}"><p>${h(x.text)}</p><label class="sw"><input type="checkbox" role="switch" data-c="psTog" data-id="${x.id}" aria-label="Nyalakan pesan ini" ${x.active ? 'checked' : ''}><i></i></label>${ib('psEdit', 'Ubah pesan', 'pencil', `data-id="${x.id}"`)}${ib('psDel', 'Hapus pesan', 'trash-2', `data-id="${x.id}"`)}</li>`).join('')}</ul>` : empty('message-circle-heart', 'Belum ada pesan', 'Tulis pesan pertama untuk siswa.')}`);
};
const psView = () => { const L = D.ps.items.filter((x) => x.active); return L.length ? pesanHtml({ text: L[Math.floor(Math.random() * L.length)].text.replace(/\{nama\}/gi, 'Rafi'), dari: D.ps.dari }) : '<p class="mu">Nyalakan minimal satu pesan.</p>'; };
A.psAcak = () => { $('#psv').innerHTML = psView(); };
A.psEdit = (el) => { const x = D.ps.items.find((r) => r.id === +el.dataset.id); modal(x ? 'Ubah pesan' : 'Tulis pesan', `<form id="fps" data-f="psSave" class="fm"><input type="hidden" name="id" value="${x?.id || ''}">${fld('Isi pesan', `<textarea name="text" rows="4" maxlength="240" required>${h(x?.text || '')}</textarea>`, 'Maksimal 240 huruf. Tulis {nama} untuk menyebut nama depan siswa.')}<p class="mu">Pesan paling mengena jika menyebut usaha, misalnya "terus mencoba", bukan "kamu paling pintar".</p></form>`, { foot: '<button class="btn" type="submit" form="fps">Simpan pesan</button>' }); };
F.psSave = async (o) => { await api('adm.pesanSave', { id: +o.id || null, text: o.text }); closeModal(); toast('Pesan disimpan'); await R.pesan(); };
F.psDari = async (o) => { await api('adm.pesanSet', { dari: o.dari }); toast('Nama pengirim disimpan'); await R.pesan(); };
const psKeep = async (fn, el) => { const y = scrollY; await guard(fn, el); await R.pesan(); window.scrollTo(0, y); };
C.psOn = (el) => psKeep(() => api('adm.pesanSet', { on: el.checked }));
C.psTog = (el) => psKeep(() => api('adm.pesanSave', { id: +el.dataset.id, active: el.checked }));
A.psDel = async (el) => { const id = +el.dataset.id; if (await ask('Hapus pesan ini?', 'Jika hanya ingin menyembunyikan sementara, matikan saja sakelarnya.', 'Hapus', true)) psKeep(async () => { await api('adm.pesanDel', { id }); toast('Pesan dihapus'); }); };
