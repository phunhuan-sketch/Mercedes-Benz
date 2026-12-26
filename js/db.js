/* =========================================================
   db.js – Lớp dữ liệu SQLite chạy trong trình duyệt (sql.js).
   - Mở trang qua http(s): dùng bản WebAssembly (sql-wasm).
   - Mở trực tiếp file://: dùng bản asm.js (không cần tải .wasm).
   - Cơ sở dữ liệu được lưu vào LocalStorage sau mỗi lần ghi.
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'mb_sqlite_db';
  const VERSION_KEY = 'mb_sqlite_seed_version';
  const BASE = 'vendor/sqljs/';
  let SQL = null;
  let db = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('Không tải được ' + src));
      document.head.appendChild(s);
    });
  }

  async function loadEngine() {
    if (location.protocol !== 'file:') {
      try {
        await loadScript(BASE + 'sql-wasm.js');
        return await window.initSqlJs({ locateFile: (f) => BASE + f });
      } catch (e) {
        console.warn('[DB] WebAssembly không khả dụng, chuyển sang asm.js', e);
      }
    }
    await loadScript(BASE + 'sql-asm.js');
    return await window.initSqlJs();
  }

  function toBase64(u8) {
    let s = '';
    const chunk = 0x8000;
    for (let i = 0; i < u8.length; i += chunk) s += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
    return btoa(s);
  }
  function fromBase64(b64) {
    const bin = atob(b64);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, toBase64(db.export()));
      localStorage.setItem(VERSION_KEY, String(window.Seed.VERSION));
      // db.export() tắt foreign_keys, bật lại sau mỗi lần xuất
      db.exec('PRAGMA foreign_keys = ON;');
      return true;
    } catch (e) {
      console.error('[DB] Không lưu được vào LocalStorage', e);
      window.dispatchEvent(new CustomEvent('db:quota', { detail: e }));
      return false;
    }
  }

  function createFresh() {
    db = new SQL.Database();
    window.Seed.apply(db);
    persist();
  }

  async function init() {
    SQL = await loadEngine();
    const saved = localStorage.getItem(STORAGE_KEY);
    const ver = localStorage.getItem(VERSION_KEY);
    const upgrade = {
      4: window.Seed.upgradeImages,
      5: (d) => { window.Seed.localizeImages(d); window.Seed.addShowroom(d); },
      6: window.Seed.addShowroom,
      7: window.Seed.swapEqs,
      8: () => {},
      9: () => {}
    }[ver]; // các bản này chỉ đổi ảnh, giữ nguyên dữ liệu người dùng
    if (saved && (upgrade || ver === String(window.Seed.VERSION))) {
      try {
        db = new SQL.Database(fromBase64(saved));
        db.exec('PRAGMA foreign_keys = ON;');
        db.exec('SELECT COUNT(*) FROM cars');
        if (upgrade) { upgrade(db); window.Seed.dealerPhotos(db); persist(); }
      } catch (e) {
        console.warn('[DB] Dữ liệu lưu bị lỗi, khởi tạo lại', e);
        createFresh();
      }
    } else {
      createFresh();
    }
    return api;
  }

  /* ---------- Helpers ---------- */
  function all(sql, params = []) {
    const st = db.prepare(sql);
    st.bind(params);
    const rows = [];
    while (st.step()) rows.push(st.getAsObject());
    st.free();
    return rows;
  }
  function get(sql, params = []) { return all(sql, params)[0] || null; }
  function value(sql, params = []) { const r = get(sql, params); return r ? Object.values(r)[0] : null; }
  function run(sql, params = [], save = true) {
    db.run(sql, params);
    const id = db.exec('SELECT last_insert_rowid()')[0].values[0][0];
    const changes = db.getRowsModified();
    if (save) persist();
    return { id, changes };
  }
  function tx(fn) {
    db.exec('BEGIN');
    try { const r = fn(); db.exec('COMMIT'); persist(); return r; }
    catch (e) { db.exec('ROLLBACK'); throw e; }
  }
  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    db.close();
    createFresh();
  }
  function exportFile() { return db.export(); }
  function importFile(u8) {
    const test = new SQL.Database(u8);
    test.exec('SELECT COUNT(*) FROM cars; SELECT COUNT(*) FROM dealers;');
    db.close(); db = test; db.exec('PRAGMA foreign_keys = ON;'); persist();
  }

  const api = { all, get, value, run, tx, reset, exportFile, importFile, persist };
  window.DB = api;
  window.DB.ready = null;
  window.DBInit = init;
})();
