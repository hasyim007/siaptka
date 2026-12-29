// Membuat tiga kunci acak untuk SIAP TKA di terminal: node tools/buat-kunci.mjs
// Kunci hanya ditampilkan di layar ini; tidak disimpan ke file dan tidak dikirim ke mana pun.
import { randomInt } from 'node:crypto';

const ABJAD = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'; // tanpa 0 O o 1 l I
const acak = (n) => Array.from({ length: n }, () => ABJAD[randomInt(ABJAD.length)]).join('');
function kunci(kelompok) {
  for (;;) {
    const k = Array.from({ length: kelompok }, () => acak(5)).join('-');
    if (/[A-Z]/.test(k) && /[a-z]/.test(k) && /[2-9]/.test(k)) return k;
  }
}

console.log(`
APP_SECRET     ${kunci(8)}
               Cloudflare > Workers & Pages > Worker SIAP TKA > Settings > Variables and Secrets (tipe Secret).
               Jangan diganti setelah aplikasi dipakai.

RECOVERY_CODE  ${kunci(5)}
               Cloudflare, tempat yang sama (tipe Secret). Simpan di buku catatan kepala sekolah.

KUNCI_RAHASIA  ${kunci(8)}
               Code.gs (ganti 'GANTI-DENGAN-KATA-ACAK-YANG-PANJANG') dan aplikasi:
               Pengaturan > Google Drive > Kunci rahasia (harus sama persis).

Jangan kirim kunci lewat chat atau simpan di GitHub.
`);
