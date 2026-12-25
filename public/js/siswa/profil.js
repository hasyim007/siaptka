// Profil siswa: data diri dan foto profil.
'use strict';
R.profil = async () => {
  const m = S.me; shell('profil', `${head('Profil', 'Jika ada data yang keliru, beri tahu guru atau admin.', '<button class="btn ghost" data-a="turUlang">' + ic('compass', 18) + 'Lihat panduan lagi</button>')}<section class="cd pf"><div class="pfo">${avatar(m, 132, true)}<label class="btn">${ic('camera', 18)}${m.photo ? 'Ganti foto' : 'Tambah foto'}<input type="file" accept="image/*" hidden data-c="pfPick"></label>${m.photo ? '<button class="btn ghost sm" data-a="pfDel">Hapus foto</button>' : ''}</div><dl>${[['Nama lengkap', m.name], ['Username', m.username], ['Kelas', m.class_name || '-'], ['NISN', m.nisn || '-'], ['Jenis kelamin', m.gender === 'P' ? 'Perempuan' : m.gender === 'L' ? 'Laki-laki' : '-'], ['Tempat, tanggal lahir', ttl(m) || '-']].map(([a, b]) => `<div><dt>${a}</dt><dd>${h(b)}</dd></div>`).join('')}</dl></section><button class="btn ghost" data-a="logout">${ic('log-out', 18)}Keluar</button>`);
};
let pfData = null;
C.pfPick = (el) => guard(async () => { const f = el.files[0]; el.value = ''; if (!f) return; pfData = await potong(f, 480, 480); modal('Pakai foto ini?', `<div class="pfv"><img src="${pfData}" alt="Pratinjau foto"><p class="mu">Pakai foto wajahmu yang jelas dan sopan. Guru dan admin bisa melihatnya.</p></div>`, { foot: '<button class="btn ghost" data-a="close">Batal</button><button class="btn" data-a="pfSave">Simpan foto</button>' }); });
const pfDone = async (data, msg) => { S.me = { ...S.me, photo: (await api('stu.photo', { data })).url }; keepBoot(); closeModal(); toast(msg); R.profil(); };
A.pfSave = (el) => guard(() => pfDone(pfData, 'Foto profil disimpan'), el);
A.pfDel = async () => { if (await ask('Hapus foto profil?', 'Fotomu diganti dengan huruf depan namamu.', 'Hapus', true)) guard(() => pfDone(null, 'Foto profil dihapus')); };
