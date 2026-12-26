/* =========================================================
   common.js – Thành phần dùng chung cho mọi trang:
   header, footer, toast, modal, tìm kiếm, yêu thích,
   so sánh, báo giá, kiểm tra form, hiệu ứng.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Icons ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>',
    compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3v18M16 3v18M3 8h5M16 16h5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 16v-3l2-5h14l2 5v3M3 16h18M6 16v2M18 16v2"/><circle cx="7" cy="13" r="1"/><circle cx="17" cy="13" r="1"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>',
    steering: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M3.5 10.5l6 1M20.5 10.5l-6 1M12 14.5V21"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M3 9l1.5-5h15L21 9M3 9v12h18V9M3 9h18M9 21v-6h6v6"/></svg>',
    support: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/><path d="M20 19c0 2-2 2.5-5 2.5"/></svg>',
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    screen: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><rect x="2" y="5" width="20" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    seat: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M7 3h5l1 9h5a2 2 0 0 1 2 2v3H8z"/><path d="M9 17v4M18 17v4"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.2V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2c-.2-1.6-1-2.7-2.7-2.9C16.6 5 12 5 12 5s-4.6 0-7.3.3C3 5.5 2.2 6.6 2 8.2 1.8 9.6 1.8 12 1.8 12s0 2.4.2 3.8c.2 1.6 1 2.7 2.7 2.9C7.4 19 12 19 12 19s4.6 0 7.3-.3c1.7-.2 2.5-1.3 2.7-2.9.2-1.4.2-3.8.2-3.8s0-2.4-.2-3.8zM10 15V9l5.2 3z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.7a5.8 5.8 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z"/></svg>',
    li: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>'
  };

  const STAR_SVG = (size = 40, color = '#fff') => `<svg class="brand-star" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="none" stroke="${color}" stroke-width="4"/>
    <path fill="${color}" d="M50 6 L55.5 46.8 L88.1 72 L50 56.5 L11.9 72 L44.5 46.8 Z"/></svg>`;

  /* ---------- Utils ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = {
    price: (v) => (v == null || v === '' ? 'Liên hệ' : Number(v).toLocaleString('vi-VN') + ' ₫'),
    short: (v) => {
      if (!v) return 'Liên hệ';
      if (v >= 1e9) return (v / 1e9).toLocaleString('vi-VN', { maximumFractionDigits: 3 }) + ' tỷ';
      return (v / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 0 }) + ' triệu';
    },
    date: (s) => { if (!s) return ''; const [d] = String(s).split(' '); const [y, m, dd] = d.split('-'); return `${dd}/${m}/${y}`; },
    dateTime: (s) => { if (!s) return ''; const [d, t] = String(s).split(' '); return fmt.date(d) + (t ? ' ' + t.slice(0, 5) : ''); }
  };
  const params = () => new URLSearchParams(location.search);
  const debounce = (fn, ms = 250) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  /* ---------- Data helpers ---------- */
  const THUMB_SQL = `(SELECT url FROM car_images i WHERE i.car_id = cars.id AND i.type='thumb' ORDER BY sort LIMIT 1) AS thumb`;
  const repo = {
    cars(where = '', p = [], order = 'cars.price ASC') {
      return DB.all(`SELECT cars.*, ${THUMB_SQL} FROM cars ${where ? 'WHERE ' + where : ''} ORDER BY ${order}`, p);
    },
    car(id) {
      const car = DB.get(`SELECT cars.*, ${THUMB_SQL} FROM cars WHERE id = ?`, [id]);
      if (!car) return null;
      car.versions = DB.all('SELECT * FROM car_versions WHERE car_id = ? ORDER BY sort, price', [id]);
      car.images = DB.all('SELECT * FROM car_images WHERE car_id = ? ORDER BY sort, id', [id]);
      car.specs = DB.get('SELECT * FROM car_specs WHERE car_id = ?', [id]) || {};
      return car;
    },
    versions(carId) { return DB.all('SELECT * FROM car_versions WHERE car_id = ? ORDER BY sort, price', [carId]); },
    dealers() { return DB.all('SELECT * FROM dealers ORDER BY city, name'); },
    cities() { return DB.all('SELECT DISTINCT city FROM dealers ORDER BY city').map((r) => r.city); }
  };

  function artInfo(car) {
    const eng = String(car.engine || '');
    const m = eng.match(/V12|V8|V6|I6|I4/);
    return {
      id: car.id, name: car.name, body: String(car.segment || 'sedan').toLowerCase(),
      color: car.color || '#9a9da1', fuel: car.fuel, badge: car.line,
      battery: car.battery_kwh ? `${car.battery_kwh} kWh` : '', engineLabel: m ? m[0] + (eng.includes('Bi-Turbo') ? ' BITURBO' : ' TURBO') : 'TURBO'
    };
  }
  function img(url, car, type) { return CarArt.resolve(url, artInfo(car || {}), type); }
  function thumb(car) { return img(car.thumb || 'art:exterior', car, 'exterior'); }
  /** Ảnh lỗi (mất mạng...) sẽ tự thay bằng ảnh render SVG */
  function onImgError(e) {
    const el = e.target;
    if (el.tagName !== 'IMG' || el.dataset.fallback === '1') return;
    el.dataset.fallback = '1';
    const id = el.dataset.car;
    const car = id ? DB.get('SELECT * FROM cars WHERE id=?', [id]) : null;
    el.src = CarArt.resolve('art:' + (el.dataset.type || 'exterior'), car ? artInfo(car) : { name: 'Mercedes-Benz' });
  }

  /* ---------- Favorites & compare (LocalStorage) ---------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  };
  const fav = {
    KEY: 'mb_favorites',
    list() { return store.get(this.KEY); },
    has(id) { return this.list().includes(Number(id)); },
    toggle(id) {
      id = Number(id);
      let l = this.list();
      const on = !l.includes(id);
      l = on ? [...l, id] : l.filter((x) => x !== id);
      store.set(this.KEY, l);
      try {
        if (on) DB.run('INSERT OR IGNORE INTO favorites (car_id) VALUES (?)', [id]);
        else DB.run('DELETE FROM favorites WHERE car_id = ?', [id]);
      } catch (e) { console.warn(e); }
      const car = DB.get('SELECT name FROM cars WHERE id=?', [id]);
      toast(on ? `Đã thêm <b>${esc(car && car.name)}</b> vào danh sách yêu thích` : 'Đã xoá khỏi danh sách yêu thích', on ? 'success' : 'info');
      refreshBadges();
      return on;
    },
    clear() { store.set(this.KEY, []); DB.run('DELETE FROM favorites'); refreshBadges(); },
    sync() {
      const ids = new Set(DB.all('SELECT id FROM cars').map((r) => r.id));
      const l = this.list().filter((x) => ids.has(x));
      store.set(this.KEY, l);
      DB.tx(() => { DB.run('DELETE FROM favorites', [], false); l.forEach((id) => DB.run('INSERT OR IGNORE INTO favorites (car_id) VALUES (?)', [id], false)); });
    }
  };
  const compare = {
    KEY: 'mb_compare', MAX: 3,
    list() { return store.get(this.KEY); },
    has(id) { return this.list().includes(Number(id)); },
    add(id) {
      id = Number(id);
      const l = this.list();
      if (l.includes(id)) return true;
      if (l.length >= this.MAX) { toast(`Chỉ so sánh tối đa ${this.MAX} mẫu xe. Hãy bỏ bớt một xe trước.`, 'error'); return false; }
      store.set(this.KEY, [...l, id]); refreshBadges(); return true;
    },
    remove(id) { store.set(this.KEY, this.list().filter((x) => x !== Number(id))); refreshBadges(); },
    toggle(id) {
      if (this.has(id)) { this.remove(id); toast('Đã bỏ xe khỏi danh sách so sánh', 'info'); return false; }
      if (this.add(id)) { toast(`Đã thêm vào so sánh (${this.list().length}/${this.MAX}) · <a href="compare.html" style="text-decoration:underline">Xem so sánh</a>`, 'success'); return true; }
      return false;
    },
    clear() { store.set(this.KEY, []); refreshBadges(); },
    sync() { const ids = new Set(DB.all('SELECT id FROM cars').map((r) => r.id)); store.set(this.KEY, this.list().filter((x) => ids.has(x))); }
  };

  function refreshBadges() {
    const f = fav.list().length, c = compare.list().length;
    $$('[data-badge="fav"]').forEach((b) => { b.textContent = f; b.classList.toggle('hidden', !f); });
    $$('[data-fav]').forEach((b) => {
      const on = fav.has(b.dataset.fav);
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
      b.title = on ? 'Bỏ yêu thích' : 'Thêm vào yêu thích';
      if (b.dataset.label === '1') b.querySelector('span').textContent = on ? 'Đã yêu thích' : 'Thêm vào yêu thích';
    });
    $$('[data-compare]').forEach((b) => {
      const on = compare.has(b.dataset.compare);
      b.classList.toggle('is-active', on);
      if (b.dataset.label !== '0') b.textContent = on ? '✓ Đang so sánh' : 'So sánh xe';
    });
    const bar = $('#compare-bar');
    if (bar) {
      bar.classList.toggle('is-visible', c > 0 && document.body.dataset.page !== 'compare' && document.body.dataset.page !== 'admin');
      $('#compare-count', bar).textContent = c;
    }
  }

  /* ---------- Car card ---------- */
  function carCard(car, opts = {}) {
    const tags = [];
    if (car.is_electric) tags.push('<span class="tag tag-ev">EQ · Điện</span>');
    else if (car.fuel === 'Hybrid') tags.push('<span class="tag">Hybrid</span>');
    if (car.condition && car.condition !== 'Mới') tags.push(`<span class="tag tag-light">${esc(car.condition)}</span>`);
    return `<article class="car-card ${opts.cls || ''}">
      <a class="car-media" href="car-detail.html?id=${car.id}" aria-label="${esc(car.name)}">
        <img src="${thumb(car)}" data-car="${car.id}" alt="${esc(car.name)}" loading="lazy" width="600" height="400">
        <div class="car-tags">${tags.join('')}</div>
      </a>
      <button class="fav-btn" data-fav="${car.id}" aria-label="Yêu thích">${I.heart}</button>
      <div class="car-body">
        <div class="car-line">${esc(car.line)} · ${esc(car.segment)}</div>
        <h3 class="car-title"><a href="car-detail.html?id=${car.id}">${esc(car.name)}</a></h3>
        <div class="car-version">Phiên bản: ${esc(car.version)}</div>
        <div class="car-price"><small>Giá tham khảo</small>${fmt.price(car.price)}</div>
        <div class="car-specs">
          <div><strong>${esc(shortEngine(car.engine))}</strong>Động cơ</div>
          <div><strong>${car.power_hp || '—'} hp</strong>Công suất</div>
          <div><strong>${car.year || '—'}</strong>Năm SX</div>
        </div>
        <div class="car-actions">
          <a class="btn btn-dark btn-sm" href="car-detail.html?id=${car.id}">Xem chi tiết</a>
          ${opts.noCompare ? '' : `<button class="btn btn-outline btn-sm compare-toggle" data-compare="${car.id}">So sánh xe</button>`}
        </div>
      </div>
    </article>`;
  }
  function shortEngine(e) { return String(e || '—').replace(/\s*\+.*$/, '').replace(/\(.*\)/, '').trim(); }

  /* ---------- Toast ---------- */
  function toast(msg, type = 'info', ms = 3200) {
    let stack = $('.toast-stack');
    if (!stack) { stack = document.createElement('div'); stack.className = 'toast-stack'; stack.setAttribute('aria-live', 'polite'); document.body.appendChild(stack); }
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<div>${msg}</div>`;
    stack.appendChild(t);
    setTimeout(() => { t.classList.add('is-out'); setTimeout(() => t.remove(), 320); }, ms);
  }

  /* ---------- Modal ---------- */
  function modal({ title, body, footer = '', size = '', onOpen, onClose } = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-head"><h3>${title}</h3><button class="modal-close" aria-label="Đóng">×</button></div>
      <div class="modal-body">${body}</div>${footer ? `<div class="modal-foot">${footer}</div>` : ''}</div>`;
    document.body.appendChild(wrap);
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => wrap.classList.add('is-open'));
    const close = () => {
      wrap.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => { wrap.remove(); if (!$('.modal-backdrop')) document.body.classList.remove('no-scroll'); }, 250);
      onClose && onClose();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) close(); });
    $('.modal-close', wrap).addEventListener('click', close);
    $$('[data-close]', wrap).forEach((b) => b.addEventListener('click', close));
    const api = { el: wrap, close };
    onOpen && onOpen(wrap, api);
    const first = $('input, select, textarea', wrap);
    if (first) setTimeout(() => first.focus(), 260);
    return api;
  }
  function confirmBox(message, okText = 'Xác nhận', danger = true) {
    return new Promise((resolve) => {
      let done = false;
      modal({
        title: 'Xác nhận thao tác', body: `<p style="margin:0">${message}</p>`,
        footer: `<button class="btn btn-outline btn-sm" data-close>Huỷ</button><button class="btn ${danger ? 'btn-danger' : 'btn-dark'} btn-sm" data-ok>${okText}</button>`,
        onOpen: (el, m) => { $('[data-ok]', el).addEventListener('click', () => { done = true; resolve(true); m.close(); }); },
        onClose: () => { if (!done) resolve(false); }
      });
    });
  }

  /* ---------- Validation ---------- */
  const valid = {
    phone: (v) => /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(String(v).replace(/[\s.-]/g, '')),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim()),
    name: (v) => String(v).trim().length >= 2 && !/\d/.test(v)
  };
  /** rules: { fieldName: [fn(value, form) => errorMessage|'' ] } */
  function validateForm(form, rules) {
    let ok = true, firstBad = null;
    Object.entries(rules).forEach(([name, checks]) => {
      const input = form.elements[name];
      if (!input) return;
      const field = input.closest('.field');
      const errEl = field && $('.field-error', field);
      let msg = '';
      for (const check of checks) { msg = check(input.value, form) || ''; if (msg) break; }
      if (field) field.classList.toggle('has-error', !!msg);
      if (errEl) errEl.textContent = msg;
      if (msg) { ok = false; firstBad = firstBad || input; }
    });
    if (firstBad) firstBad.focus();
    return ok;
  }
  const R = {
    required: (label) => (v) => (String(v).trim() ? '' : `Vui lòng nhập ${label}.`),
    select: (label) => (v) => (String(v).trim() ? '' : `Vui lòng chọn ${label}.`),
    phone: (v) => (valid.phone(v) ? '' : 'Số điện thoại không hợp lệ (VD: 0912345678 hoặc +84912345678).'),
    email: (v) => (valid.email(v) ? '' : 'Email không đúng định dạng (VD: ten@email.com).'),
    name: (v) => (valid.name(v) ? '' : 'Họ tên phải có ít nhất 2 ký tự và không chứa số.')
  };
  function clearErrorsOnInput(form) {
    form.addEventListener('input', (e) => {
      const f = e.target.closest('.field');
      if (f && f.classList.contains('has-error')) { f.classList.remove('has-error'); const er = $('.field-error', f); if (er) er.textContent = ''; }
    });
  }
  const field = (label, control, req = true, cls = '') => `<div class="field ${cls}"><label>${label}${req ? ' <span class="req">*</span>' : ''}</label>${control}<div class="field-error"></div></div>`;

  /* ---------- Quote request ---------- */
  function openQuote(carId, versionId) {
    const cars = repo.cars('', [], 'cars.line, cars.price');
    const cities = repo.cities();
    const body = `<form id="quote-form" novalidate>
      <p class="muted" style="margin-top:0">Để lại thông tin, tư vấn viên sẽ gửi báo giá chi tiết (giá lăn bánh, ưu đãi, trả góp) trong vòng 24 giờ làm việc.</p>
      <div class="form-grid">
        ${field('Họ và tên', '<input class="input" name="full_name" autocomplete="name" placeholder="Nguyễn Văn A">')}
        ${field('Số điện thoại', '<input class="input" name="phone" type="tel" autocomplete="tel" placeholder="0912 345 678">')}
        ${field('Email', '<input class="input" name="email" type="email" autocomplete="email" placeholder="ten@email.com">')}
        ${field('Tỉnh/thành phố', `<select class="select" name="city"><option value="">Chọn tỉnh/thành</option>${cities.map((c) => `<option>${esc(c)}</option>`).join('')}</select>`)}
        ${field('Mẫu xe', `<select class="select" name="car_id"><option value="">Chọn mẫu xe</option>${cars.map((c) => `<option value="${c.id}" ${c.id == carId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>`)}
        ${field('Phiên bản', '<select class="select" name="version_id"><option value="">Chọn phiên bản</option></select>')}
        ${field('Ghi chú', '<textarea class="textarea" name="note" placeholder="Màu sơn mong muốn, hình thức thanh toán..."></textarea>', false, 'full')}
      </div></form>`;
    modal({
      title: 'Nhận báo giá', body,
      footer: '<button class="btn btn-outline btn-sm" data-close>Huỷ</button><button class="btn btn-dark btn-sm" form="quote-form" type="submit">Gửi yêu cầu báo giá</button>',
      onOpen: (el, m) => {
        const form = $('#quote-form', el);
        const fill = () => {
          const vs = form.car_id.value ? repo.versions(form.car_id.value) : [];
          form.version_id.innerHTML = '<option value="">Chọn phiên bản</option>' + vs.map((v) => `<option value="${v.id}" ${v.id == versionId ? 'selected' : ''}>${esc(v.name)} – ${fmt.price(v.price)}</option>`).join('');
          if (!versionId && vs[0]) form.version_id.value = vs[0].id;
        };
        fill();
        form.car_id.addEventListener('change', () => { versionId = null; fill(); });
        clearErrorsOnInput(form);
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const ok = validateForm(form, {
            full_name: [R.required('họ và tên'), R.name], phone: [R.required('số điện thoại'), R.phone], email: [R.required('email'), R.email],
            city: [R.select('tỉnh/thành phố')], car_id: [R.select('mẫu xe')], version_id: [R.select('phiên bản')]
          });
          if (!ok) { toast('Vui lòng kiểm tra lại thông tin.', 'error'); return; }
          const car = cars.find((c) => c.id == form.car_id.value);
          const ver = form.version_id.options[form.version_id.selectedIndex].text.split(' – ')[0];
          const r = DB.run('INSERT INTO quote_requests (full_name,phone,email,city,car_id,version_id,car_label,note) VALUES (?,?,?,?,?,?,?,?)',
            [form.full_name.value.trim(), form.phone.value.replace(/[\s.-]/g, ''), form.email.value.trim(), form.city.value, Number(form.car_id.value), Number(form.version_id.value), `${car.name} – ${ver}`, form.note.value.trim()]);
          m.close();
          modal({
            title: 'Đã gửi yêu cầu', body: `<div class="success-box"><div class="check-circle">✓</div><h3>Cảm ơn ${esc(form.full_name.value.trim())}!</h3>
              <p class="muted">Yêu cầu báo giá <b>#BG${String(r.id).padStart(5, '0')}</b> cho <b>${esc(car.name)}</b> đã được ghi nhận. Chúng tôi sẽ liên hệ qua số ${esc(form.phone.value)}.</p></div>`,
            footer: '<button class="btn btn-dark btn-sm" data-close>Đóng</button>'
          });
          toast('Gửi yêu cầu báo giá thành công', 'success');
        });
      }
    });
  }

  /* ---------- Header & footer ---------- */
  const NAV = [
    ['home', 'index.html', 'Trang chủ'], ['cars', 'cars.html', 'Dòng xe'], ['electric', 'electric.html', 'Xe điện'],
    ['explore', 'index.html#technology', 'Khám phá'], ['services', 'index.html#services', 'Dịch vụ'], ['dealers', 'dealers.html', 'Liên hệ']
  ];
  function renderHeader(page) {
    const host = $('#site-header');
    if (!host) return;
    const activeMap = { 'car-detail': 'cars', compare: 'cars', 'test-drive': 'services', favorites: '' };
    const active = activeMap[page] !== undefined ? activeMap[page] : page;
    host.outerHTML = `<header class="site-header ${document.body.dataset.hero ? 'is-transparent' : ''}" id="site-header">
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="Mercedes-Benz – Trang chủ">${STAR_SVG(40)}<span class="brand-name">Mercedes-Benz</span></a>
        <nav class="main-nav" id="main-nav" aria-label="Điều hướng chính">
          ${NAV.map(([k, h, t]) => `<a href="${h}" class="${k === active ? 'is-active' : ''}">${t}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <button class="icon-btn" id="open-search" aria-label="Tìm kiếm">${I.search}</button>
          <a class="icon-btn" href="favorites.html" aria-label="Danh sách yêu thích">${I.heart}<span class="badge-count hidden" data-badge="fav">0</span></a>
          <button class="icon-btn" id="open-account" aria-label="Tài khoản">${I.user}</button>
          <a class="btn btn-primary btn-sm" href="test-drive.html">Đăng ký lái thử</a>
          <button class="icon-btn nav-toggle" id="nav-toggle" aria-label="Mở menu" aria-expanded="false">${I.menu}</button>
        </div>
      </div>
    </header>`;
    const header = $('#site-header');
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    $('#nav-toggle').addEventListener('click', (e) => {
      const nav = $('#main-nav'); const open = nav.classList.toggle('is-open');
      e.currentTarget.setAttribute('aria-expanded', open);
      e.currentTarget.innerHTML = open ? I.close : I.menu;
      document.body.classList.toggle('no-scroll', open);
    });
    $$('#main-nav a').forEach((a) => a.addEventListener('click', () => { $('#main-nav').classList.remove('is-open'); document.body.classList.remove('no-scroll'); }));
    $('#open-search').addEventListener('click', openSearch);
    $('#open-account').addEventListener('click', openAccount);
  }

  /* ---------- Google Maps (không cần khóa API) ---------- */
  // Google hay ghim sai khi địa chỉ có "Số", tên phường, "Q.", "TP." nên bỏ các phần này: "38 Tôn Đức Thắng, Hồ Chí Minh"
  const mapQuery = (d) => encodeURIComponent(d.address.split(',').map((x) => x.trim())
    .filter((x) => x && !/^(P\.|Phường|Quận \d)/i.test(x))
    .map((x) => x.replace(/^(Số|Q\.|Quận|TP\.)\s*/i, '')).join(', '));
  const maps = {
    view: (d) => `https://www.google.com/maps/search/?api=1&query=${mapQuery(d)}`,
    dir: (d) => `https://www.google.com/maps/dir/?api=1&destination=${mapQuery(d)}`,
    frame: (d, attrs = '') => `<iframe class="map-frame" ${attrs} loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"
      title="Bản đồ ${esc(d.name)}" src="https://www.google.com/maps?q=${mapQuery(d)}&hl=vi&z=15&output=embed"></iframe>`
  };
  /** Bản đồ nhỏ ở chân trang: showroom Quận 1, nếu đã bị xoá thì lấy đại lý đầu tiên */
  function footerMap() {
    const host = $('#footer-map');
    const d = host && DB.get("SELECT * FROM dealers ORDER BY name LIKE '%Quận 1' DESC, id LIMIT 1");
    if (d) host.innerHTML = `${maps.frame(d)}<a href="${maps.view(d)}" target="_blank" rel="noopener">${esc(d.name)} – mở Google Maps</a>`;
  }

  function renderFooter() {
    const host = $('#site-footer');
    if (!host) return;
    host.outerHTML = `<footer class="site-footer" id="contact">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="brand" href="index.html" style="color:#fff">${STAR_SVG(44)}<span class="brand-name" style="display:inline">Mercedes-Benz</span></a>
            <p>Mercedes-Benz – "The best or nothing". Hơn 135 năm tiên phong trong ngành công nghiệp ô tô, mang đến những chiếc xe sang trọng, an toàn và công nghệ dẫn đầu.</p>
            <div class="socials">
              <a href="https://www.facebook.com/MercedesBenz" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a>
              <a href="https://www.instagram.com/mercedesbenz/" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
              <a href="https://www.youtube.com/@MercedesBenz" target="_blank" rel="noopener" aria-label="YouTube">${I.yt}</a>
              <a href="https://www.tiktok.com/@mercedesbenz" target="_blank" rel="noopener" aria-label="TikTok">${I.tt}</a>
              <a href="https://www.linkedin.com/company/mercedes-benz_ag/" target="_blank" rel="noopener" aria-label="LinkedIn">${I.li}</a>
            </div>
          </div>
          <div><h4>Liên kết nhanh</h4><ul>
            <li><a href="cars.html">Danh sách dòng xe</a></li><li><a href="electric.html">Xe điện Mercedes-EQ</a></li>
            <li><a href="compare.html">So sánh xe</a></li><li><a href="favorites.html">Xe yêu thích</a></li>
            <li><a href="test-drive.html">Đăng ký lái thử</a></li><li><a href="dealers.html">Tìm đại lý</a></li></ul></div>
          <div><h4>Dòng xe</h4><ul>
            <li><a href="cars.html?line=C-Class">C-Class</a></li><li><a href="cars.html?line=E-Class">E-Class</a></li>
            <li><a href="cars.html?line=S-Class">S-Class</a></li><li><a href="cars.html?segment=SUV">SUV (GLC · GLE · GLS)</a></li>
            <li><a href="cars.html?line=AMG">Mercedes-AMG</a></li><li><a href="cars.html?fuel=Điện">Mercedes-EQ</a></li></ul></div>
          <div><h4>Liên hệ</h4><ul>
            <li class="dealer-line" style="color:inherit">${I.phone}<span>Hotline tư vấn: <a href="tel:18001234">1800 1234</a> (demo)</span></li>
            <li class="dealer-line" style="color:inherit">${I.mail}<span><a href="mailto:tuvan@mercedes-demo.vn">tuvan@mercedes-demo.vn</a></span></li>
            <li class="dealer-line" style="color:inherit">${I.clock}<span>Thứ 2 – Chủ nhật: 8:00 – 18:00</span></li>
            <li class="dealer-line" style="color:inherit">${I.pin}<span><a href="dealers.html">Xem hệ thống đại lý toàn quốc</a></span></li></ul>
            <div class="footer-map" id="footer-map"></div></div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Mercedes-Benz – Website demo giới thiệu sản phẩm. Giá bán chỉ mang tính tham khảo.</span>
          <nav><button class="linklike" data-policy="privacy">Chính sách bảo mật</button><button class="linklike" data-policy="terms">Điều khoản sử dụng</button><button class="linklike" id="open-credits">Nguồn ảnh</button><a href="admin.html">Quản trị</a></nav>
        </div>
      </div>
    </footer>
    <div class="compare-bar" id="compare-bar" role="region" aria-label="Danh sách so sánh">
      ${I.compare.replace('<svg', '<svg width="20" height="20"')}<span><b id="compare-count">0</b>/3 xe đang so sánh</span>
      <button class="linklike" id="compare-clear">Xoá</button>
      <a class="btn btn-primary btn-sm" href="compare.html">So sánh ngay</a>
    </div>`;
    $$('[data-policy]').forEach((b) => b.addEventListener('click', () => openPolicy(b.dataset.policy)));
    $('#open-credits').addEventListener('click', openCredits);
    $('#compare-clear').addEventListener('click', () => { compare.clear(); toast('Đã xoá danh sách so sánh', 'info'); });
  }

  /* ---------- Nguồn ảnh (bắt buộc với giấy phép CC BY / CC BY-SA) ---------- */
  function creditLinks(c) {
    return `<a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.author)} / Wikimedia Commons</a>, <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>${c.edited ? `, đã chỉnh sửa (${esc(c.edited)})` : ''}`;
  }
  function creditHTML(url) { const c = CarPhotos.credit(url) || CarPhotos.dealerCredit(url); return c ? 'Ảnh: ' + creditLinks(c) : ''; }
  function openCredits() {
    modal({
      title: 'Nguồn ảnh', size: 'modal-lg',
      body: `<p class="muted" style="margin-top:0">Ảnh xe, kể cả banner trang chủ, lấy từ Wikimedia Commons theo giấy phép tự do, được thu nhỏ và có thể bị cắt khung khi hiển thị. Ảnh đại diện là ảnh đã chỉnh sửa: xe được tách khỏi nền gốc, thay biển số, làm sạch chi tiết và đặt vào showroom dựng bằng đồ hoạ; ảnh dựng dùng cùng giấy phép với ảnh gốc.</p>
        ${CarPhotos.credits().map((c) => `<h4 style="margin:0 0 6px">${esc(c.name)}</h4><ul class="credit-list photo-credit">${c.items.map((x) => `<li>${esc(x.caption)}: ${creditLinks(x)}</li>`).join('')}</ul>`).join('')}
        <h4 style="margin:0 0 6px">Ảnh đại lý</h4><p class="muted" style="margin:0 0 6px">Ảnh minh hoạ, chụp showroom Mercedes-Benz ở nước khác.</p>
        <ul class="credit-list photo-credit">${CarPhotos.dealerCredits().map((x) => `<li>${esc(x.caption)}: ${creditLinks(x)}</li>`).join('')}</ul>`,
      footer: '<button class="btn btn-dark btn-sm" data-close>Đóng</button>'
    });
  }

  function openPolicy(type) {
    const content = type === 'privacy'
      ? `<p>Website demo này lưu dữ liệu <b>trên trình duyệt của bạn</b> (SQLite trong LocalStorage), trừ hai dịch vụ bên ngoài nêu dưới đây.</p>
         <ul><li><b>Trợ lý AI:</b> câu hỏi bạn gõ được gửi tới OpenRouter và nhà cung cấp model AI để trả lời. Đừng nhập thông tin cá nhân vào khung chat.</li>
         <li><b>Google Maps:</b> khi bản đồ hiện ra, trình duyệt kết nối tới Google theo chính sách riêng của Google.</li>
         <li>Thông tin đăng ký lái thử và yêu cầu báo giá không gửi đi đâu, chỉ dùng để minh hoạ chức năng.</li><li>Danh sách yêu thích và so sánh được lưu cục bộ để không mất khi tải lại trang.</li>
         <li>Bạn có thể xoá toàn bộ dữ liệu bằng cách xoá dữ liệu trang web trong trình duyệt hoặc dùng chức năng "Khôi phục dữ liệu mẫu" trong trang quản trị.</li></ul>`
      : `<ul><li>Giá bán, thông số và trang bị trên website chỉ mang tính tham khảo, có thể thay đổi theo thời điểm và đại lý.</li>
         <li>Website không xử lý thanh toán và không kết nối hệ thống bán hàng chính thức.</li><li>Hình ảnh minh hoạ có thể khác với xe thực tế.</li>
         <li>Trang quản trị dùng đăng nhập minh hoạ, không phải cơ chế bảo mật thực tế.</li></ul>`;
    modal({ title: type === 'privacy' ? 'Chính sách bảo mật' : 'Điều khoản sử dụng', body: content, footer: '<button class="btn btn-dark btn-sm" data-close>Đã hiểu</button>' });
  }

  function openAccount() {
    const f = fav.list().length, c = compare.list().length;
    const td = DB.value('SELECT COUNT(*) FROM test_drive');
    modal({
      title: 'Tài khoản của bạn',
      body: `<p class="muted" style="margin-top:0">Truy cập nhanh các tiện ích cá nhân được lưu trên trình duyệt này.</p>
        <nav class="account-menu">
          <a href="favorites.html"><span>❤ Danh sách xe yêu thích</span><span>${f} xe</span></a>
          <a href="compare.html"><span>⇄ So sánh xe</span><span>${c}/3 xe</span></a>
          <a href="test-drive.html"><span>🚘 Đăng ký lái thử</span><span>Đặt lịch</span></a>
          <a href="dealers.html"><span>📍 Tìm đại lý gần bạn</span><span>${DB.value('SELECT COUNT(*) FROM dealers')} đại lý</span></a>
          <a href="admin.html"><span>⚙ Trang quản trị (ADMIN)</span><span>${td} lượt lái thử</span></a>
        </nav>`
    });
  }

  /* ---------- Search overlay ---------- */
  let searchEl = null;
  function openSearch() {
    if (!searchEl) {
      searchEl = document.createElement('div');
      searchEl.className = 'search-overlay';
      searchEl.setAttribute('role', 'dialog');
      searchEl.innerHTML = `<button class="close-x" aria-label="Đóng">×</button><div class="container">
        <span class="eyebrow">Tìm kiếm mẫu xe</span>
        <input class="input-xl" type="search" placeholder="Nhập tên xe, dòng xe... (VD: GLC, EQS, AMG)" aria-label="Từ khoá tìm kiếm">
        <div class="search-suggest">${['C-Class', 'GLC', 'S-Class', 'AMG', 'EQS', 'Maybach', 'Cabriolet'].map((s) => `<button>${s}</button>`).join('')}</div>
        <div class="search-results"></div></div>`;
      document.body.appendChild(searchEl);
      const input = $('input', searchEl);
      const results = $('.search-results', searchEl);
      const doSearch = () => {
        const q = input.value.trim();
        if (!q) { results.innerHTML = ''; return; }
        const like = `%${q}%`;
        const rows = repo.cars('cars.name LIKE ? OR cars.line LIKE ? OR cars.version LIKE ? OR cars.segment LIKE ?', [like, like, like, like]);
        results.innerHTML = rows.length
          ? rows.slice(0, 8).map((c) => `<a href="car-detail.html?id=${c.id}"><img src="${thumb(c)}" data-car="${c.id}" alt=""><div><div style="font-size:18px">${esc(c.name)}</div><div class="s-price">${esc(c.line)} · ${esc(c.segment)} · ${c.power_hp} hp</div></div><div class="s-price">${fmt.price(c.price)}</div></a>`).join('')
            + (rows.length > 8 ? `<a href="cars.html?q=${encodeURIComponent(q)}" style="display:block;text-align:center;color:#a7a9ac">Xem tất cả ${rows.length} kết quả →</a>` : '')
          : `<p style="color:#a7a9ac">Không tìm thấy mẫu xe phù hợp với "<b>${esc(q)}</b>".</p>`;
      };
      input.addEventListener('input', debounce(doSearch, 150));
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { const q = input.value.trim(); if (q) location.href = `cars.html?q=${encodeURIComponent(q)}`; }
      });
      $$('.search-suggest button', searchEl).forEach((b) => b.addEventListener('click', () => { input.value = b.textContent; doSearch(); input.focus(); }));
      $('.close-x', searchEl).addEventListener('click', closeSearch);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && searchEl.classList.contains('is-open')) closeSearch(); });
    }
    searchEl.classList.add('is-open');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('input', searchEl).focus(), 50);
  }
  function closeSearch() { searchEl.classList.remove('is-open'); document.body.classList.remove('no-scroll'); }

  /* ---------- Effects ---------- */
  let revealObs = null;
  function reveal(root = document) {
    if (!('IntersectionObserver' in window)) { $$('.reveal', root).forEach((e) => e.classList.add('is-visible')); return; }
    revealObs = revealObs || new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); revealObs.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal:not(.is-visible)', root).forEach((e) => revealObs.observe(e));
  }
  function pageTransitions() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || /^https?:/.test(href)) return;
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return; // cùng trang, chỉ cuộn
      e.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(() => { location.href = href; }, 220);
    });
    window.addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('is-leaving'); });
  }
  function bindGlobalActions() {
    document.addEventListener('click', (e) => {
      const fb = e.target.closest('[data-fav]');
      if (fb) { e.preventDefault(); fav.toggle(fb.dataset.fav); return; }
      const cb = e.target.closest('[data-compare]');
      if (cb) { e.preventDefault(); compare.toggle(cb.dataset.compare); return; }
      const qb = e.target.closest('[data-quote]');
      if (qb) { e.preventDefault(); openQuote(qb.dataset.quote || null, qb.dataset.version || null); }
    });
    document.addEventListener('error', onImgError, true);
    window.addEventListener('db:quota', () => toast('Bộ nhớ trình duyệt đã đầy, dữ liệu mới có thể không được lưu. Hãy dùng ảnh nhỏ hơn.', 'error', 6000));
  }

  /* ---------- Bootstrap ---------- */
  function showLoader() {
    const l = document.createElement('div');
    l.className = 'app-loader';
    l.innerHTML = STAR_SVG(64, '#a7a9ac');
    document.body.appendChild(l);
    return l;
  }
  async function start(fn) {
    const page = document.body.dataset.page;
    const loader = showLoader();
    requestAnimationFrame(() => document.body.classList.add('is-ready'));
    renderHeader(page);
    renderFooter();
    pageTransitions();
    try {
      await window.DBInit();
      document.dispatchEvent(new Event('db:ready'));
      footerMap();
      fav.sync(); compare.sync();
      bindGlobalActions();
      await fn();
      refreshBadges();
      reveal();
      if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView({ behavior: 'smooth' }), 150); }
    } catch (err) {
      console.error(err);
      const main = $('#main');
      const dbFail = !window.DB || !window.initSqlJs;
      if (main) main.insertAdjacentHTML('afterbegin', `<div class="container" style="padding:140px 0 60px"><div class="empty-state"><h3>${dbFail ? 'Không khởi tạo được cơ sở dữ liệu' : 'Đã xảy ra lỗi khi tải trang'}</h3><p>${esc(err.message)}</p>${dbFail ? '<p>Hãy mở website qua một máy chủ tĩnh (VD: <code>python -m http.server</code>) hoặc dùng trình duyệt mới hơn.</p>' : '<p>Vui lòng tải lại trang.</p>'}</div></div>`);
    } finally {
      loader.classList.add('is-done');
      setTimeout(() => loader.remove(), 600);
    }
  }

  window.App = {
    I, STAR_SVG, $, $$, esc, fmt, params, debounce, todayISO, repo, img, thumb, creditHTML, maps, artInfo, shortEngine,
    fav, compare, refreshBadges, carCard, toast, modal, confirm: confirmBox, valid, validateForm, R, field,
    clearErrorsOnInput, openQuote, reveal, start, openSearch
  };
})();
