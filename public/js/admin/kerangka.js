// Kerangka TKA per mapel: definisi, muatan, kompetensi, matriks asesmen, dan contoh soal (= paket bawaan ujian TKA).
// Data kerangkanya ada di kisi.js. Ringkasan ditulis dengan bahasa sendiri. Naskah resmi dibuka lewat tautan Pusmendik.
'use strict';
const KT = [['definisi', 'Definisi'], ['muatan', 'Muatan'], ['kompetensi', 'Kompetensi'], ['matriks', 'Matriks Asesmen'], ['soal', 'Contoh Soal']];
const krkPage = (k) => async (tab) => {
  const rute = 'kerangka' + k, K = KRK[k]; tab = KT.some((x) => x[0] === tab) ? tab : 'definisi'; loading(rute); let isi, act = '';
  const nav = `<nav class="ktab" aria-label="Bagian kerangka">${KT.map(([id, t]) => `<a href="${U(`${rute}-${id}`)}" class="${id === tab ? 'on' : ''}" ${id === tab ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
  if (tab === 'matriks' || tab === 'soal') {
    const p = (await api('adm.packets')).find((x) => x.def && x.kind === 'tka' && K.re.test(x.subject)); D.p = p ? await api('adm.packet', { id: p.id }) : null; const Q = D.p?.questions || [];
    if (tab === 'soal') {
      if (!p) isi = empty('library', 'Belum ada paket bawaan', 'Buka satu paket di menu Soal TKA, lalu tekan tanda bintang untuk menjadikannya bawaan.', `<a class="btn" href="${U('soaltka')}">Buka Soal TKA</a>`);
      else { const ct = {}; Q.forEach((q) => { ct[q.type] = (ct[q.type] || 0) + 1; });
        isi = `<section class="cd kpk"><div><h2>${h(p.title)}</h2><p>${Q.length} soal, ${h(p.duration)} menit. ${Object.entries(ct).map(([t, n]) => `${TYPE[t]} ${n}`).join(', ')}.</p><p class="mu">Paket ini otomatis dipakai setiap kali Bapak atau Ibu membuat ujian TKA baru.</p></div><div class="row wrap"><a class="btn" href="${U('soal-' + p.id)}">${ic('pencil', 18)}Ubah soal</a><a class="btn ghost" href="${U('ujian')}">${ic('calendar', 18)}Buat ujian</a></div></section><div class="kno" aria-label="Lompat ke nomor">${Q.map((q, i) => `<button data-a="krkNo" data-id="${q.id}">${i + 1}</button>`).join('')}</div><div class="kqs">${Q.map((q, i) => { const sama = q.grp && Q[i - 1]?.grp === q.grp; return qReview(sama ? { ...q, stimulus: `*Bacaan sama dengan soal ${Q.findIndex((x) => x.grp === q.grp) + 1}.*` } : q, null, i + 1, { score: 1 }).replace(/<span class="tag ok">.*?<\/span>/, `<span class="tag">${TYPE[q.type]}</span>`); }).join('')}</div>`; }
    } else isi = `<div class="tw"><table class="lt kmx"><thead><tr><th>Kemampuan yang diuji</th><th>Contoh soal nomor</th><th>Bab di LMS</th></tr></thead>${K.matriks.map(([el, sub, rows]) => `<tbody><tr class="gr"><th colspan="3">${el}${sub ? `<small>${sub}</small>` : ''}</th></tr>${rows.map(([t, tp, bab]) => { const no = Q.map((q, i) => krkCocok(q, tp, el) ? i + 1 : 0).filter(Boolean); return `<tr><td>${t}</td><td data-l="Contoh soal nomor">${no.join(', ') || '-'}</td><td data-l="Bab di LMS">${bab}</td></tr>`; }).join('')}</tbody>`).join('')}</table></div>`;
  } else { const [a, L, c] = K[tab]; isi = `<div class="kis"><p class="lead">${a}</p><dl>${L.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>${c ? `<p class="ktip">${ic('lightbulb', 20)}<span>${c}</span></p>` : ''}</div>`; }
  act = `<a class="btn ghost" href="${K.url}" target="_blank" rel="noopener">${ic('external-link', 18)}Naskah resmi</a>`;
  shell(rute, `${head('Kerangka TKA ' + K.nama, 'SD/MI/sederajat', act)}${nav}${isi}<p class="mu ksrc">Ringkasan dari kerangka asesmen TKA yang diterbitkan Pusmendik.${tab === 'soal' && /Sesuai Kerangka/.test(D.p?.packet.title) ? ' Bentuk soal dan kemampuan tiap nomor mengikuti contoh resmi, sedangkan kalimat, angka, dan bacaannya dibuat baru.' : ''}</p>`);
  const on = $('.ktab .on'); if (on) on.parentElement.scrollLeft = on.offsetLeft - 40; if (tab === 'soal' && D.p) bindReview($('#main'), D.p.questions, {});
};
R.kerangkamtk = krkPage('mtk'); R.kerangkabin = krkPage('bin');
A.krkNo = (el) => $('#rv' + el.dataset.id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
