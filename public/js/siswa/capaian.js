// Kemajuan belajar siswa: tiap kursus, nilai kuis, dan waktu belajar.
'use strict';
R.capaian = async () => {
  loading('capaian'); const d = await api('stu.home'); S.courses = d.courses; exCount(d.events); if (hasilTutup()) return hasilTutupPage('capaian'); const wk = last7(d.activity), min = wk.reduce((t, r) => t + r[1] + r[2], 0), dn = d.courses.reduce((t, c) => t + c.done, 0), tt = d.courses.reduce((t, c) => t + c.total, 0);
  shell('capaian', `${head('Kemajuan belajar', tt ? `${dn} dari ${tt} langkah sudah selesai.` : 'Belum ada materi yang dibuka guru.')}
  <div class="g3"><section class="cd"><h2>Nilai kuis</h2><p class="mu">${d.quiz.n ? `Rata-rata dari ${d.quiz.n} kuis yang lulus` : 'Belum ada kuis yang selesai'}</p>${gauge(d.quiz.avg, 'Rata-rata')}</section>
  <section class="cd"><h2>Waktu belajar 7 hari</h2><p class="mu">${min ? `Total ${fNum(min)} menit` : 'Waktumu mulai tercatat saat kamu belajar.'}</p>${stackChart(wk)}</section></div>
  <section class="cd cpl"><h2>Tiap kursus</h2><ul>${d.courses.map((c) => `<li><i>${ic(c.icon || 'book-open', 22)}</i><div><b>${h(c.title)}</b><small>${c.next ? 'Berikutnya: ' + h(c.next.title) : c.total ? 'Semua langkah selesai' : 'Materi segera hadir'}</small><div class="pr">${barP(pct(c.done, c.total), c.title)}<small>${c.done}/${c.total}</small></div></div><a class="soft sm" href="${U(c.next ? 'langkah-' + c.next.id : 'kursus-' + c.id)}">${c.next ? 'Lanjutkan' : 'Lihat'}</a></li>`).join('')}</ul></section>`);
};
