// Jembatan Google Drive untuk SIAP TKA (versi 4: isi cadangan otomatis dikunci oleh aplikasi).
// 1) Ganti KUNCI_RAHASIA dengan kata acak yang panjang. 2) Jalankan izinkanAkses sekali.
// 3) Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// 4) Tempel ID deployment (AKfyc...) dan kunci ini di menu Sistem > Pengaturan > Google Drive.
// Memperbarui dari versi lama: ganti isi file ini, pertahankan KUNCI_RAHASIA, jalankan izinkanAkses lagi,
// lalu Deploy > Manage deployments > ikon pensil > Version: New version > Deploy. ID-nya tidak berubah.
var KUNCI_RAHASIA = 'GANTI-DENGAN-KATA-ACAK-YANG-PANJANG';
var NAMA_FOLDER = 'SIAP TKA - File Aplikasi';
var TANDA = 'File aplikasi SIAP TKA'; // ditulis di deskripsi file; hanya file bertanda ini yang dibaca aplikasi

function doPost(e) {
  try {
    var b = JSON.parse(e.postData.contents);
    if (KUNCI_RAHASIA.indexOf('GANTI') === 0) return out({ ok: false, error: 'KUNCI_RAHASIA belum diganti di Code.gs' });
    if (b.secret !== KUNCI_RAHASIA) return out({ ok: false, error: 'Kunci rahasia tidak cocok' });
    if (b.action === 'cek') return out(cek(b.folderId));
    var root = folder(DriveApp.getRootFolder(), NAMA_FOLDER);
    if (b.action === 'ping') return out({ ok: true, v: 4, folder: root.getName(), akun: akun() });
    if (b.action === 'jadwal') return out(aturJadwal(b));
    if (b.action === 'cadangan_sekarang') { simpanAlamat(b.url); return out(jalankanCadangan(true)); }
    if (b.action === 'upload') {
      var tujuan = b.folderId ? DriveApp.getFolderById(b.folderId) : folder(root, String(b.folder || 'Lainnya').replace(/[\/\\]/g, '-'));
      var f = tujuan.createFile(Utilities.newBlob(Utilities.base64Decode(b.data), b.mime, b.name));
      f.setDescription(TANDA);
      return out({ ok: true, v: 4, id: f.getId() });
    }
    if (b.action === 'get' || b.action === 'hapus') {
      var file = DriveApp.getFileById(b.id);
      if (file.getDescription() !== TANDA && !inside(file, root.getId())) return out({ ok: false, error: 'File bukan milik aplikasi' });
      if (b.action === 'hapus') { file.setTrashed(true); return out({ ok: true }); }
      if (file.isTrashed()) return out({ ok: false, error: 'File sudah dihapus' }); // tautan lama tidak bisa membuka file yang sudah dibuang // masuk Sampah, masih bisa dipulihkan 30 hari
      var blob = file.getBlob();
      return out({ ok: true, mime: blob.getContentType(), data: Utilities.base64Encode(blob.getBytes()) });
    }
    return out({ ok: false, error: 'Aksi tidak dikenal' });
  } catch (err) { return out({ ok: false, error: String(err.message || err) }); }
}
// Memastikan folder ada dan bisa ditulisi, dengan membuat lalu membuang satu file kecil.
function cek(id) {
  var d; try { d = DriveApp.getFolderById(id); } catch (err) { return { ok: false, error: 'Folder tidak ditemukan. Periksa ID-nya, atau bagikan folder itu ke ' + (akun() || 'akun Google sekolah') + ' sebagai Editor.' }; }
  try { d.createFile('uji-siap-tka.txt', 'uji').setTrashed(true); } catch (err) { return { ok: false, error: 'Folder "' + d.getName() + '" ditemukan, tetapi tidak bisa ditulisi. Ubah aksesnya menjadi Editor.' }; }
  return { ok: true, v: 4, folder: d.getName() };
}
function akun() { try { return Session.getEffectiveUser().getEmail(); } catch (err) { return ''; } }
function folder(parent, name) { var it = parent.getFoldersByName(name); return it.hasNext() ? it.next() : parent.createFolder(name); }
function inside(file, rootId) { var p = file.getParents(); while (p.hasNext()) { var d = p.next(), g = d.getParents(); if (d.getId() === rootId) return true; while (g.hasNext()) if (g.next().getId() === rootId) return true; } return false; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
// Jalankan fungsi ini SEKALI dari editor untuk memberi izin akses Drive, internet, dan jadwal.
function izinkanAkses() { ScriptApp.getProjectTriggers(); UrlFetchApp.getRequest('https://example.com'); Logger.log(folder(DriveApp.getRootFolder(), NAMA_FOLDER).getUrl() + ' ' + akun()); }

// ---------- cadangan otomatis ----------
// Aplikasi mengirim jadwal (hari, jam WIB, berapa file disimpan). Pemicu berjalan tiap jam dan hanya mencadangkan pada jam yang dipilih.
var FOLDER_CADANGAN = 'Cadangan Otomatis';
function props() { return PropertiesService.getScriptProperties(); }
function simpanAlamat(url) { if (url && /^https:\/\//.test(url)) props().setProperty('alamat', String(url).replace(/\/+$/, '')); }
function aturJadwal(b) {
  simpanAlamat(b.url);
  var p = props(); p.setProperty('jadwal', JSON.stringify({ on: !!b.on, hari: String(b.hari == null ? '*' : b.hari), jam: Number(b.jam) || 0, simpan: Math.max(1, Math.min(60, Number(b.simpan) || 8)) }));
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'cadanganTerjadwal') ScriptApp.deleteTrigger(t); });
  if (b.on) ScriptApp.newTrigger('cadanganTerjadwal').timeBased().everyHours(1).create();
  return { ok: true, v: 4 };
}
function cadanganTerjadwal() {
  var j = JSON.parse(props().getProperty('jadwal') || '{}'); if (!j.on) return;
  var now = new Date(), hari = Utilities.formatDate(now, 'Asia/Jakarta', 'u') % 7, jam = Number(Utilities.formatDate(now, 'Asia/Jakarta', 'H')), tgl = Utilities.formatDate(now, 'Asia/Jakarta', 'yyyy-MM-dd');
  if (jam !== j.jam || (j.hari !== '*' && Number(j.hari) !== hari) || props().getProperty('terakhir') === tgl) return;
  props().setProperty('terakhir', tgl); jalankanCadangan(false);
}
function panggil(nama, body) {
  var url = props().getProperty('alamat'); if (!url) throw new Error('Alamat aplikasi belum dikirim. Simpan pengaturan cadangan otomatis di aplikasi.');
  var r = UrlFetchApp.fetch(url + '/api/' + nama, { method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true });
  var o = JSON.parse(r.getContentText()); if (!o.ok) throw new Error(o.error || ('Gagal ' + nama)); return o.data;
}
function jalankanCadangan(manual) {
  var mulai = Date.now();
  try {
    var L = panggil('sys.backup', { secret: KUNCI_RAHASIA, list: 1 }), isi = { format: 'siap-tka-cadangan', version: 2, terkunci: true, created: new Date().toISOString(), school: L.school, app: L.app, otomatis: true, tables: {} }, n = 0;
    L.tables.forEach(function (t) {
      var rows = [], after = 0;
      var m = 0; // isi tiap potongan sudah dikunci oleh aplikasi; hanya aplikasi dengan APP_SECRET yang sama yang bisa membukanya
      for (var k = 0; k < 5000; k++) { var r = panggil('sys.backup', { secret: KUNCI_RAHASIA, table: t.name, after: after }); rows.push(r.kunci); m += r.n; after = r.last; if (r.done) break; }
      isi.tables[t.name] = { columns: t.cols, kunci: rows, n: m }; n += m;
    });
    var tujuan = folder(folder(DriveApp.getRootFolder(), NAMA_FOLDER), FOLDER_CADANGAN), nama = 'cadangan-siap-tka-' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd-HHmm') + '.json';
    var f = tujuan.createFile(nama, JSON.stringify(isi), 'application/json'); f.setDescription(TANDA);
    var j = JSON.parse(props().getProperty('jadwal') || '{}'), simpan = j.simpan || 8, semua = [], it = tujuan.getFiles();
    while (it.hasNext()) { var x = it.next(); if (/^cadangan-siap-tka-/.test(x.getName())) semua.push(x); }
    semua.sort(function (a, b) { return b.getDateCreated() - a.getDateCreated(); }); semua.slice(simpan).forEach(function (x) { x.setTrashed(true); }); // yang lama masuk Sampah Drive
    var hasil = { ok: true, name: nama, rows: n, size: f.getSize(), url: f.getUrl(), detik: Math.round((Date.now() - mulai) / 1000), manual: !!manual };
    try { panggil('sys.backupDone', { secret: KUNCI_RAHASIA, hasil: hasil }); } catch (e) {}
    return hasil;
  } catch (err) {
    var g = { ok: false, error: String(err.message || err), manual: !!manual };
    try { panggil('sys.backupDone', { secret: KUNCI_RAHASIA, hasil: g }); } catch (e) {}
    return g;
  }
}
