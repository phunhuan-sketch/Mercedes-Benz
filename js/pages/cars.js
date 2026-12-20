/* Trang danh sách xe: lọc, tìm kiếm, sắp xếp, phân trang bằng truy vấn SQLite */
App.start(() => {
  const { $, $$, esc, debounce, repo } = App;
  const PER_PAGE = 6;

  const PRICE = { lt2: ['Dưới 2 tỷ', 0, 2e9], '2to4': ['2 – 4 tỷ', 2e9, 4e9], '4to8': ['4 – 8 tỷ', 4e9, 8e9], gt8: ['Trên 8 tỷ', 8e9, 1e13] };
  const POWER = { lt250: ['Dưới 250 hp', 0, 249], '250to400': ['250 – 400 hp', 250, 400], '401to600': ['401 – 600 hp', 401, 600], gt600: ['Trên 600 hp', 601, 9999] };
  const SORTS = {
    default: 'cars.is_featured DESC, cars.price ASC', price_asc: 'cars.price ASC', price_desc: 'cars.price DESC',
    name_asc: 'cars.name COLLATE NOCASE ASC', name_desc: 'cars.name COLLATE NOCASE DESC', power_desc: 'cars.power_hp DESC'
  };

  /* ----- Build filter controls from DB ----- */
  const distinct = (col) => DB.all(`SELECT ${col} AS v, COUNT(*) AS n FROM cars GROUP BY ${col} ORDER BY ${col}`);
  const chip = (name, value, label, type = 'checkbox') => `<label class="chip"><input type="${type}" name="${name}" value="${esc(value)}"><span>${esc(label)}</span></label>`;
  const check = (name, value, label, n) => `<label class="check"><input type="checkbox" name="${name}" value="${esc(value)}"> ${esc(label)} <span class="muted" style="margin-left:auto;font-size:12px">${n}</span></label>`;

  $('#f-line').innerHTML = DB.all('SELECT line AS v, COUNT(*) AS n, MIN(price) AS p FROM cars GROUP BY line ORDER BY p').map((r) => check('line', r.v, r.v, r.n)).join('');
  $('#f-segment').innerHTML = ['Sedan', 'SUV', 'Coupe', 'Convertible'].map((s) => chip('segment', s, s)).join('');
  $('#f-price').innerHTML = Object.entries(PRICE).map(([k, v]) => chip('price', k, v[0], 'radio')).join('');
  $('#f-fuel').innerHTML = ['Xăng', 'Hybrid', 'Điện'].map((s) => chip('fuel', s, s)).join('');
  $('#f-power').innerHTML = Object.entries(POWER).map(([k, v]) => chip('power', k, v[0])).join('');
  $('#f-seats').innerHTML = distinct('seats').map((r) => chip('seats', r.v, r.v + ' chỗ')).join('');
  $('#f-condition').innerHTML = distinct('condition').map((r) => check('condition', r.v, r.v, r.n)).join('');

  const form = $('#filter-form'), qInput = $('#q'), sortSel = $('#sort');
  let page = 1;

  /* ----- State <-> URL ----- */
  function readURL() {
    const p = App.params();
    const multi = (k) => (p.get(k) ? p.get(k).split(',') : []);
    $$('input', form).forEach((i) => { i.checked = false; });
    const set = (name, vals) => vals.forEach((v) => { const el = form.querySelector(`input[name="${name}"][value="${CSS.escape(v)}"]`); if (el) el.checked = true; });
    set('line', multi('line')); set('segment', multi('segment')); set('fuel', multi('fuel')); set('power', multi('power'));
    set('seats', multi('seats')); set('condition', multi('condition')); set('price', multi('price'));
    qInput.value = p.get('q') || '';
    sortSel.value = SORTS[p.get('sort')] ? p.get('sort') : 'default';
    set('order', [sortSel.value]);
    page = Math.max(1, parseInt(p.get('page'), 10) || 1);
  }
  function state() {
    const vals = (n) => $$(`input[name="${n}"]:checked`, form).map((i) => i.value);
    return {
      q: qInput.value.trim(), line: vals('line'), segment: vals('segment'), fuel: vals('fuel'), power: vals('power'),
      seats: vals('seats'), condition: vals('condition'), price: vals('price'), sort: sortSel.value
    };
  }
  function writeURL(s) {
    const p = new URLSearchParams();
    Object.entries(s).forEach(([k, v]) => {
      if (Array.isArray(v) ? v.length : v && !(k === 'sort' && v === 'default')) p.set(k, Array.isArray(v) ? v.join(',') : v);
    });
    if (page > 1) p.set('page', page);
    history.replaceState(null, '', p.toString() ? '?' + p : location.pathname);
  }

  /* ----- Query ----- */
  function query(s) {
    const where = [], args = [];
    const inList = (col, vals) => { where.push(`${col} IN (${vals.map(() => '?').join(',')})`); args.push(...vals); };
    if (s.q) { where.push('(cars.name LIKE ? OR cars.version LIKE ? OR cars.line LIKE ?)'); args.push(`%${s.q}%`, `%${s.q}%`, `%${s.q}%`); }
    if (s.line.length) inList('cars.line', s.line);
    if (s.segment.length) inList('cars.segment', s.segment);
    if (s.fuel.length) inList('cars.fuel', s.fuel);
    if (s.seats.length) inList('cars.seats', s.seats.map(Number));
    if (s.condition.length) inList('cars.condition', s.condition);
    if (s.price.length && PRICE[s.price[0]]) { where.push('cars.price >= ? AND cars.price < ?'); args.push(PRICE[s.price[0]][1], PRICE[s.price[0]][2]); }
    if (s.power.length) {
      where.push('(' + s.power.filter((k) => POWER[k]).map(() => 'cars.power_hp BETWEEN ? AND ?').join(' OR ') + ')');
      s.power.filter((k) => POWER[k]).forEach((k) => args.push(POWER[k][1], POWER[k][2]));
    }
    return repo.cars(where.join(' AND '), args, SORTS[s.sort] || SORTS.default);
  }

  /* ----- Render ----- */
  function render() {
    const s = state();
    const rows = query(s);
    const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
    if (page > pages) page = pages;
    writeURL(s);
    const slice = rows.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    $('#result-count').textContent = rows.length
      ? `Hiển thị ${(page - 1) * PER_PAGE + 1}–${(page - 1) * PER_PAGE + slice.length} trong ${rows.length} mẫu xe`
      : '';
    $('#car-grid').innerHTML = slice.length
      ? slice.map((c, i) => App.carCard(c, { cls: `reveal reveal-delay-${i % 3}` })).join('')
      : `<div class="empty-state" style="grid-column:1/-1">${App.I.car}<h3>Không tìm thấy mẫu xe phù hợp</h3><p>Thử bỏ bớt bộ lọc hoặc thay đổi từ khoá tìm kiếm.</p><button class="btn btn-dark btn-sm" id="empty-clear">Xoá tất cả bộ lọc</button></div>`;
    const ec = $('#empty-clear'); if (ec) ec.addEventListener('click', clearAll);

    // Pagination
    const pg = $('#pagination');
    if (pages <= 1) pg.innerHTML = '';
    else {
      let html = `<button data-p="${page - 1}" ${page === 1 ? 'disabled' : ''} aria-label="Trang trước">‹</button>`;
      for (let i = 1; i <= pages; i++) html += `<button data-p="${i}" class="${i === page ? 'is-active' : ''}" aria-label="Trang ${i}">${i}</button>`;
      html += `<button data-p="${page + 1}" ${page === pages ? 'disabled' : ''} aria-label="Trang sau">›</button>`;
      pg.innerHTML = html;
    }

    // Active filter pills
    const pills = [];
    if (s.q) pills.push(['q', s.q, `Từ khoá: ${s.q}`]);
    const lbl = { price: (v) => PRICE[v] && PRICE[v][0], power: (v) => POWER[v] && POWER[v][0], seats: (v) => v + ' chỗ' };
    ['line', 'segment', 'price', 'fuel', 'power', 'seats', 'condition'].forEach((k) => s[k].forEach((v) => pills.push([k, v, lbl[k] ? lbl[k](v) : v])));
    $('#active-filters').innerHTML = pills.map(([k, v, t]) => `<button data-k="${k}" data-v="${esc(v)}" aria-label="Bỏ lọc ${esc(t)}">${esc(t)}</button>`).join('');

    App.refreshBadges();
    App.reveal($('#car-grid'));
  }

  function clearAll() {
    $$('input', form).forEach((i) => { i.checked = false; });
    qInput.value = ''; sortSel.value = 'default'; page = 1;
    render();
    App.toast('Đã xoá tất cả bộ lọc', 'info');
  }

  /* ----- Events ----- */
  form.addEventListener('change', (e) => {
    if (e.target.name === 'order') sortSel.value = e.target.value;
    page = 1; render();
  });
  // Cho phép bỏ chọn radio mức giá / thứ tự khi bấm lại
  form.addEventListener('click', (e) => {
    const r = e.target.closest('input[type="radio"]');
    if (r && r.dataset.was === '1') { r.checked = false; r.dataset.was = '0'; if (r.name === 'order') sortSel.value = 'default'; page = 1; render(); return; }
    if (r) $$(`input[name="${r.name}"]`, form).forEach((x) => { x.dataset.was = x === r ? '1' : '0'; });
  });
  sortSel.addEventListener('change', () => {
    $$('input[name="order"]', form).forEach((i) => { i.checked = i.value === sortSel.value; i.dataset.was = i.checked ? '1' : '0'; });
    page = 1; render();
  });
  qInput.addEventListener('input', debounce(() => { page = 1; render(); }, 200));
  $('#clear-filters').addEventListener('click', clearAll);
  $('#pagination').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-p]'); if (!b || b.disabled) return;
    page = +b.dataset.p; render();
    window.scrollTo({ top: $('.listing').offsetTop - 90, behavior: 'smooth' });
  });
  $('#active-filters').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'q') qInput.value = '';
    else { const el = form.querySelector(`input[name="${b.dataset.k}"][value="${CSS.escape(b.dataset.v)}"]`); if (el) el.checked = false; }
    page = 1; render();
  });
  const filters = $('#filters');
  $('#filters-open').addEventListener('click', () => filters.classList.add('is-open'));
  $('#filters-close').addEventListener('click', () => filters.classList.remove('is-open'));

  readURL();
  $$('input[type="radio"]:checked', form).forEach((r) => { r.dataset.was = '1'; });
  render();
});
