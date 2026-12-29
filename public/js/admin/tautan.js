// Daftar tautan: alamat login siswa, login admin, halaman ujian, skor live, dan tautan lain yang dicatat sekolah.
'use strict';
const TL = { lain: [], skor: [] };
const TL_APP = () => [
  ['masuk', 'graduation-cap', 'Login siswa', 'Bagikan ke siswa dan orang tua. Untuk belajar, latihan, dan melihat nilai.', 'siswa'],
  ['ujian', 'clipboard-check', 'Halaman ujian', 'Untuk ujian dan simulasi TKA di lab. Siswa masuk, lalu memasukkan token dari pengawas.', 'siswa'],
  ['masukadmin', 'shield-check', 'Login admin dan guru', 'Hanya untuk guru dan admin. Jangan dibagikan ke siswa.', 'staf'],
];
const tlBaris = (ikon, nama, ket, url, tag, aksi = '') => `<li class="tlr"><i class="tli">${ic(ikon, 22)}</i><div class="tlb"><div class="tlh"><b>${h(nama)}</b>${tag ? `<span class="tag ${tag === 'staf' ? 'no' : 'ok'}">${tag === 'staf' ? 'Khusus guru dan admin' : 'Untuk siswa'}</span>` : ''}</div>${ket ? `<p>${h(ket)}</p>` : ''}<code>${h(url)}</code></div>
  <div class="tla"><button type="button" class="btn ghost sm" data-a="tlSalin" data-u="${h(url)}">${ic('copy', 16)}Salin</button><a class="btn ghost sm" href="${h(url)}" target="_blank" rel="noopener">${ic('external-link', 16)}Buka</a><button type="button" class="ib" data-a="tlQr" data-u="${h(url)}" data-n="${h(nama)}" aria-label="Kode QR ${h(nama)}" title="Kode QR">${ic('qr-code', 18)}</button>${aksi}</div></li>`;
R.tautan = async () => {
  loading('tautan'); Object.assign(TL, await api('adm.tautan')); const adm = S.me.role === 'admin';
  const lain = TL.lain.map((x, i) => tlBaris('link', x.n, x.k, x.u, '', adm ? `<button type="button" class="ib" data-a="tlUbah" data-i="${i}" aria-label="Ubah ${h(x.n)}" title="Ubah">${ic('pencil', 17)}</button><button type="button" class="ib" data-a="tlHapus" data-i="${i}" aria-label="Hapus ${h(x.n)}" title="Hapus">${ic('trash-2', 17)}</button>` : '')).join('');
  shell('tautan', `${head('Daftar tautan', 'Alamat penting aplikasi, siap disalin atau dibagikan sebagai kode QR.', adm ? btn('tlUbah', 'Tambah tautan', 'plus') : '')}
  <section class="cd tls"><h2>Tautan aplikasi</h2><ul class="tll">${TL_APP().map(([r, i, n, k, t]) => tlBaris(i, n, k, pubUrl(r), t)).join('')}</ul></section>
  ${TL.skor.length ? `<section class="cd tls"><h2>Skor live</h2><p class="mu">Dibuat dari menu Jadwal, token, dan nilai. Hanya ujian yang link skornya aktif.</p><ul class="tll">${TL.skor.map((e) => tlBaris('radio', e.title, e.starts ? 'Mulai ' + fTime(e.starts) : '', pubUrl('skor-' + e.live_key), '')).join('')}</ul></section>` : ''}
  <section class="cd tls"><h2>Tautan lain</h2>${lain ? `<ul class="tll">${lain}</ul>` : `<p class="mu">${adm ? 'Catat tautan lain di sini, misalnya folder Google Drive sekolah, Apps Script, dasbor Cloudflare, atau formulir pendaftaran. Tekan Tambah tautan.' : 'Belum ada tautan lain yang dicatat super admin.'}</p>`}</section>`);
};
A.tlSalin = async (el) => { try { await navigator.clipboard.writeText(el.dataset.u); toast('Tautan disalin'); } catch { modal('Salin tautan', `<input class="tlx" readonly value="${h(el.dataset.u)}"><p class="mu">Tekan tahan lalu pilih Salin.</p>`); $('.tlx')?.select(); } };
A.tlQr = (el) => guard(async () => { await pakaiQr(); modal('Kode QR: ' + el.dataset.n, `<div class="c tlq">${qrSvg(el.dataset.u, 260)}<code>${h(el.dataset.u)}</code><p class="mu">Pindai dengan kamera HP untuk membuka tautan. Bisa juga di-screenshot lalu dibagikan.</p></div>`); });
A.tlUbah = (el) => { const i = el.dataset.i == null ? -1 : +el.dataset.i, x = TL.lain[i] || { n: '', u: 'https://', k: '' };
  modal(i < 0 ? 'Tambah tautan' : 'Ubah tautan', `<form class="fm" data-f="tlSimpan" data-i="${i}">${fld('Nama', `<input name="n" required maxlength="80" value="${h(x.n)}" placeholder="Misalnya Folder Drive soal">`)}${fld('Alamat', `<input name="u" type="url" required maxlength="600" value="${h(x.u)}" placeholder="https://">`)}${fld('Keterangan (boleh kosong)', `<input name="k" maxlength="200" value="${h(x.k)}" placeholder="Untuk siapa atau kapan dipakai">`)}<button class="btn">${ic('check', 18)}Simpan</button></form>`); };
F.tlSimpan = async (o, f) => { const L = [...TL.lain], i = +f.dataset.i, x = { n: o.n, u: o.u, k: o.k }; if (i >= 0) L[i] = x; else L.push(x); TL.lain = (await api('adm.tautanSave', { lain: L })).lain; closeModal(); toast('Tautan disimpan'); R.tautan(); };
A.tlHapus = (el) => { const i = +el.dataset.i, x = TL.lain[i]; if (x) ask('Hapus tautan?', `"${x.n}" dihapus dari daftar. Alamatnya sendiri tidak terpengaruh.`, 'Hapus').then((y) => y && guard(async () => { TL.lain = (await api('adm.tautanSave', { lain: TL.lain.filter((_, j) => j !== i) })).lain; toast('Tautan dihapus'); R.tautan(); })); };
