// Halaman masuk siswa.
'use strict';
R.masuk = () => loginView({ form: 'login', title: 'Login ke Akun Anda', sub: 'Masuk untuk mengakses pembelajaran dan aktivitas sekolah', catatan: ['key-round', 'Username dan password diberikan oleh wali kelas.'] });
F.login = async (o) => { $('#lerr').textContent = ''; try { const r = await api('auth.login', o); if (r.dua) { $('#lerr').textContent = 'Akun admin masuk lewat halaman admin.'; return; } S.token = r.token; store.set(TOKEN, r.token, o.keep); S.me = await api('auth.me'); if (S.me.role !== 'siswa' && !window.DEMO) { await api('auth.logout').catch(() => {}); dropToken(); $('#lerr').textContent = 'Akun admin masuk lewat halaman admin.'; return; } go(S.me.role === 'siswa' ? 'beranda' : 'dasbor'); } catch (e) { $('#lerr').textContent = e.message; } };
A.demoIn = (el) => guard(() => F.login({ username: el.dataset.u, password: el.dataset.p }), el);
