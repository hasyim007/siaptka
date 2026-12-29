-- SIAP TKA: HAPUS SEMUA TABEL DATABASE (D1)
-- ============================================================
-- PERINGATAN: semua data hilang dan tidak bisa dikembalikan, yaitu akun admin/guru/siswa, kelas,
-- soal, materi, ujian, nilai, pengaturan, dan catatan aktivitas.
-- Unduh dulu cadangannya: menu Cadangan data > Unduh cadangan.
--
-- Cara menjalankan (dasbor Cloudflare):
--   1. Storage & Databases > D1 > pilih database SIAP TKA > tab Console.
--   2. Tempel seluruh isi file ini, lalu klik Execute.
--   3. Mulai ulang Worker supaya ingatannya bersih: Workers & Pages > Worker SIAP TKA > Settings >
--      Variables and Secrets > Add, tipe Text, nama SEGARKAN, nilai 1 > Deploy.
--      (Lain kali cukup ubah nilainya: 2, 3, dst. Atau unggah ulang kode lewat GitHub.)
--   4. Buka situsnya. Tabel dibuat ulang otomatis dan halaman pemasangan admin pertama muncul
--      (perlu kode APP_SECRET).
--
-- Atau lewat terminal: npx wrangler d1 execute siap-tka --remote --file=drop-schema.sql
-- ============================================================

PRAGMA defer_foreign_keys = on;

-- tabel anak dulu, tabel induk terakhir
DROP TABLE IF EXISTS attempts;
DROP TABLE IF EXISTS event_sessions;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS progress;
DROP TABLE IF EXISTS steps;
DROP TABLE IF EXISTS chapters;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS packets;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS activity;
DROP TABLE IF EXISTS goals;
DROP TABLE IF EXISTS presence;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS audit;
DROP TABLE IF EXISTS pakai;
DROP TABLE IF EXISTS coba;
DROP TABLE IF EXISTS login_ip;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS classes;
DROP TABLE IF EXISTS settings;
