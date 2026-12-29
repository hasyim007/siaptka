// Catatan aktivitas: siapa mengubah apa dan kapan. Khusus super admin. Kata sandi tidak pernah dicatat.
'use strict';
const AKT = { rows: [], habis: false, q: '' };
const aktRole = (r) => (r === 'admin' ? 'Super admin' : r === 'guru' ? 'Admin' : r === 'siswa' ? 'Siswa' : '-');
const aktIkon = (a) => (/Del|del$/.test(a) ? 'trash-2' : /restore|backup/.test(a) ? 'database-backup' : /recover|password|pwNew/.test(a) ? 'key-round' : /settings|gemini/.test(a) ? 'settings' : /attempt|token/.test(a) ? 'monitor-play' : /user|import/.test(a) ? 'users' : 'pencil');
function aktTabel() {
  const q = AKT.q.toLowerCase(), L = q ? AKT.rows.filter((r) => `${r.name} ${r.info}`.toLowerCase().includes(q)) : AKT.rows; let hari = '';
  return L.length ? `<ol class="akt">${L.map((r) => { const d = new Date(r.at).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), sep = d !== hari ? `<li class="akth">${h((hari = d))}</li>` : '';
    return `${sep}<li><i>${ic(aktIkon(r.act), 17)}</i><div><p>${h(r.info)}</p><small><b>${h(r.name)}</b> · ${aktRole(r.role)} · ${new Date(r.at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}${r.ip ? ` · IP ${h(r.ip)}` : ''}</small></div></li>`; }).join('')}</ol>` : empty('history', q ? 'Tidak ada yang cocok' : 'Belum ada aktivitas', q ? 'Coba kata lain.' : 'Perubahan data oleh admin akan tercatat di sini.');
}
R.aktivitas = async () => {
  loading('aktivitas'); AKT.rows = (await api('adm.audit')).rows; AKT.habis = AKT.rows.length < 200; AKT.q = '';
  shell('aktivitas', `${head('Catatan aktivitas', 'Siapa mengubah data apa, dan kapan. Disimpan 1 tahun. Kata sandi tidak pernah dicatat.')}
  <div class="cd"><div class="fil fsw"><label class="se">${ic('search', 18)}<input type="search" placeholder="Cari nama atau kegiatan" aria-label="Cari catatan" data-i="aktCari"></label></div><div id="aktl">${aktTabel()}</div>
  <p class="aktm" ${AKT.habis ? 'hidden' : ''}>${gbtn('aktLagi', 'Muat catatan lebih lama', 'chevron-down')}</p></div>`);
};
C.aktCari = (el) => { AKT.q = el.value.trim(); $('#aktl').innerHTML = aktTabel(); };
A.aktLagi = (el) => guard(async () => { const r = (await api('adm.audit', { before: AKT.rows.at(-1)?.id })).rows; AKT.rows.push(...r); AKT.habis = r.length < 200; $('#aktl').innerHTML = aktTabel(); if (AKT.habis) $('.aktm').hidden = true; }, el);
