// Menyusun src/data-awal.js dari schema.sql dan seed.sql, supaya aplikasi bisa mengisi database sendiri
// saat pertama dibuka (untuk pemasangan lewat GitHub + dasbor Cloudflare, tanpa terminal).
import { readFileSync, writeFileSync } from 'node:fs';
const pecah = (sql) => { // memecah per pernyataan; titik koma di dalam tanda kutip tidak dihitung
  const out = []; let cur = '', q = false;
  for (let i = 0; i < sql.length; i++) {
    const c = sql[i];
    if (!q && c === '-' && sql[i + 1] === '-') { while (i < sql.length && sql[i] !== '\n') i++; continue; }
    if (c === "'") q = !q;
    if (!q && c === ';') { if (cur.trim()) out.push(cur.trim()); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) out.push(cur.trim()); return out;
};
const t = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const SKEMA = pecah(t('schema.sql')), ISI = pecah(t('seed.sql'));
writeFileSync(new URL('../src/data-awal.js', import.meta.url), `// Dibuat otomatis oleh tools/data-awal.mjs dari schema.sql dan seed.sql. Jangan disunting langsung.\nexport const SKEMA = ${JSON.stringify(SKEMA)};\nexport const ISI = ${JSON.stringify(ISI)};\n`);
console.log('skema', SKEMA.length, 'pernyataan; isi awal', ISI.length, 'pernyataan; terpanjang', (ISI.length ? Math.max(...ISI.map((s) => s.length)) : 0), 'karakter');
