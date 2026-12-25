// Pemakaian paket gratis Cloudflare (perkiraan dari server sendiri). Khusus super admin.
'use strict';
const KUOTA = [['req', 'Permintaan ke server', 'Worker: setiap kali halaman meminta data'], ['rd', 'Baris database dibaca', 'D1: membuka daftar siswa, nilai, soal'], ['wr', 'Baris database ditulis', 'D1: menyimpan jawaban, kemajuan, perubahan data']];
const kuTgl = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
const kuBar = (v, m) => { const r = Math.min(1, v / m); return `<div class="dskb ${r > .8 ? 'hi' : r > .5 ? 'md' : ''}"><i style="width:${Math.max(r * 100, v ? 1 : 0)}%"></i></div>`; };
R.kuota = async () => {
  loading('kuota'); const p = await api('adm.pakai');
  const besok = new Date(Date.parse(p.day + 'T00:00:00Z') + DAY).toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
  const maks = Math.max(...KUOTA.map(([k]) => p[k] / p.batas[k]));
  const status = maks > .8 ? ['no', 'Hampir mencapai batas hari ini'] : maks > .5 ? ['wait', 'Lebih dari separuh batas hari ini'] : ['ok', 'Masih jauh dari batas'];
  shell('kuota', `${head('Pemakaian Cloudflare', 'Perkiraan pemakaian paket gratis hari ini. Hitungan diatur ulang setiap pukul 07.00 WIB.', gbtn('kuLagi', 'Muat ulang', 'refresh-cw'))}
  <section class="cd dask"><h2>${ic('gauge', 20)} Hari ini <span class="tag ${status[0]}">${status[1]}</span></h2><p class="mu">Diatur ulang ${besok} pukul 07.00 WIB.</p>
    ${KUOTA.map(([k, t, s]) => `<div class="dskr"><span>${t}<small>${s}</small></span>${kuBar(p[k], p.batas[k])}<b>${fNum(p[k])} <small>dari ${fNum(p.batas[k])}</small></b></div>`).join('')}</section>
  <section class="cd kut"><h2>7 hari terakhir</h2>${p.minggu.length ? `<div class="tw"><table class="lt"><thead><tr><th>Tanggal</th><th class="r">Permintaan</th><th class="r">Baris dibaca</th><th class="r">Baris ditulis</th><th class="r">Terpakai</th></tr></thead><tbody>${p.minggu.map((x) => { const r = Math.max(x.req / p.batas.req, x.rd / p.batas.rd, x.wr / p.batas.wr); return `<tr><td class="nmd">${kuTgl(x.day)}</td><td class="r" data-l="Permintaan">${fNum(x.req)}</td><td class="r" data-l="Baris dibaca">${fNum(x.rd)}</td><td class="r" data-l="Baris ditulis">${fNum(x.wr)}</td><td class="r" data-l="Terpakai">${fNum(r * 100, 1)}%</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="mu">Belum ada catatan.</p>'}</section>
  <section class="cd kuc"><h2>Cara membaca</h2><p>Angka di sini dihitung oleh aplikasi sendiri, jadi berupa perkiraan. Angka resminya ada di dash.cloudflare.com, menu Workers & Pages (permintaan) dan D1 (baris dibaca dan ditulis).</p><p>Jika salah satu batas terlampaui, aplikasi berhenti melayani sampai pukul 07.00 WIB berikutnya. Pada uji 120 siswa dengan ujian TKA dan belajar di LMS seharian, pemakaian hanya sekitar 12 persen.</p><p>Gambar dan tampilan halaman tidak dihitung, karena paket gratis Cloudflare tidak membatasinya.</p></section>`);
};
A.kuLagi = () => R.kuota();
