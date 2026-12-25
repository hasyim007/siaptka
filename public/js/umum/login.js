// Tampilan login bersama untuk siswa dan admin: formulir di kiri, video siswa di kanan (di HP: di bawah).
'use strict';
function loginView({ admin, form, title, sub, other }) {
  const d = window.DEMO;
  document.body.className = 'lgb';
  $('#app').innerHTML = `<main class="lgn ${admin ? 'adm' : 'sis'}"><section class="lgf">
    <header>${logo(150)}<div><span class="kpj">Learning Management System</span><h2>${h(S.info.school)}</h2><p>${h(S.info.tagline)}</p><i></i></div></header>
    <form data-f="${form}"><h1>${title}</h1><p class="ls">${sub}</p>
      <label class="li">${ic('user', 22)}<input name="username" placeholder="Username" aria-label="Username" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
      <label class="li">${ic('lock', 22)}<input name="password" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" required><button type="button" data-a="eye" aria-label="Tampilkan" title="Tampilkan">${ic('eye', 21)}</button></label>
      <div class="lr"><label class="ck"><input type="checkbox" name="keep"> Ingat Saya</label><button type="button" class="lk" data-a="lupa">Lupa Password?</button></div>
      <p class="err" id="lerr" role="alert"></p>
      <button class="lb1" type="submit">${ic('log-in', 21)}Masuk</button><div class="lor"><span>atau</span></div>
      <a class="lb2" href="${U(other[0])}">${ic(other[1], 21)}${other[2]}</a>
      ${d ? `<p class="lde">Mode demo: ${admin ? 'username <b>admin</b>, password <b>Demo-Lokal-2027</b>' : '<button type="button" class="lk" data-a="demoIn" data-u="nara" data-p="siap123">coba sebagai siswa</button> atau <button type="button" class="lk" data-a="demoIn" data-u="admin" data-p="Demo-Lokal-2027">admin</button>'}</p>` : ''}
    </form><footer>© ${new Date().getFullYear()} ${h(S.info.school)}. Learning Management System.</footer></section>
  <div class="lga" aria-hidden="true"><video class="lgv" muted loop playsinline preload="auto" poster="${IMG('login-siswa.webp')}"><source src="${IMG('login-siswa.webm')}" type="video/webm"><source src="${IMG('login-siswa.mp4')}" type="video/mp4"></video>
    <svg class="lgc" viewBox="0 0 1000 1000" preserveAspectRatio="none"><defs><linearGradient id="lgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b74ee"/><stop offset=".5" stop-color="#8ccbff"/><stop offset="1" stop-color="#3f9cf6"/></linearGradient></defs><path fill="url(#lgg)" d="M0 0H452C300 80 158 165 152 285C148 400 204 470 212 600C220 770 245 900 168 1000H0Z"/><path fill="#fff" d="M0 0H385C245 80 120 175 114 285C110 400 158 480 165 600C172 770 190 900 112 1000H0Z"/></svg>
    <svg class="lgw" viewBox="0 0 1000 300" preserveAspectRatio="none"><path fill="#1a6ff0" d="M0 300C190 180 330 250 520 170C700 95 840 110 1000 0V300Z"/><path fill="#ffc22e" d="M330 300C520 170 690 205 1000 78V300Z"/><path fill="#0a4bc4" d="M450 300C620 205 780 225 1000 140V300Z"/></svg>
    ${[['k1', 'book-open'], ['k2', 'graduation-cap'], ['k3', 'monitor-play']].map(([c, i]) => `<span class="lgk ${c}">${ic(i, 40)}</span>`).join('')}</div></main>`;
  const v = $('.lgv'), hemat = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData; v.muted = true; if (!hemat) v.play().catch(() => {}); // jika diblokir browser, gambar diamnya tetap tampil
}
A.lupa = () => { const wa = (S.info.admin_wa || '').replace(/\D/g, '').replace(/^0/, '62'); modal('Lupa password?', `<p>${$('.lgn.adm') ? 'Hubungi super admin untuk dibuatkan password baru di menu Akun admin. Jika Anda super admin dan lupa password, pakai kode pemulihan yang dipasang di Cloudflare.' : 'Password hanya bisa diganti oleh sekolah. Hubungi guru atau admin, lalu sebutkan nama lengkap dan kelasmu.'}</p>`, { foot: `${$('.lgn.adm') ? '<button class="btn ghost" data-a="pulihBuka">Pakai kode pemulihan</button>' : ''}${wa ? `<a class="btn" href="https://wa.me/${h(wa)}" target="_blank" rel="noopener">Hubungi lewat WhatsApp</a>` : '<button class="btn" data-a="close">Mengerti</button>'}` }); };
// Pemulihan super admin: kode pemulihan (secret RECOVERY_CODE di Cloudflare) + kata sandi baru.
A.pulihBuka = () => modal('Pulihkan akun super admin', `<form id="fpl" data-f="pulih" class="fm"><p class="mu">Kode pemulihan dipasang oleh pengelola sekolah di Cloudflare (Settings, Variables and Secrets, nama RECOVERY_CODE). Lihat PANDUAN bagian Lupa kata sandi super admin.</p>
  ${fld('Username super admin', '<input name="username" required autocapitalize="none" autocomplete="username" spellcheck="false">')}${fld('Kode pemulihan', '<input name="code" type="password" required autocomplete="off">')}${fld('Kata sandi baru', '<input name="password" type="password" minlength="12" required autocomplete="new-password">', 'Minimal 12 karakter, campuran huruf dan angka. Verifikasi dua langkah akun ini ikut dimatikan.')}<p class="err" id="plerr" role="alert"></p></form>`, { foot: '<button class="btn ghost" data-a="close">Batal</button><button class="btn" type="submit" form="fpl">Pulihkan akun</button>' });
F.pulih = async (o) => { const e = $('#plerr'); e.textContent = ''; try { await api('auth.recover', o); } catch (x) { e.textContent = x.message; return; } closeModal(); toast('Akun dipulihkan. Silakan masuk dengan kata sandi baru.'); const u = $('[name=username]'); if (u) u.value = o.username.trim().toLowerCase(); $('[name=password]')?.focus(); };
