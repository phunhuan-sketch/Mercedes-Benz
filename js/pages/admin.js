/* =========================================================
   Trang quản trị – Dashboard, quản lý xe, khách hàng,
   báo giá, đại lý và dữ liệu SQLite.
   ========================================================= */
App.start(() => {
  const { $, $$, esc, fmt, img, I, R, debounce } = App;
  const SESSION = 'mb_admin_session';
  const CRED = { u: 'admin', p: 'admin123' }; // Đăng nhập minh hoạ – KHÔNG phải bảo mật thực tế
  const STATUS = ['Mới', 'Đã liên hệ', 'Hoàn thành'];
  const ST_CLS = { 'Mới': 'status-new', 'Đã liên hệ': 'status-contacted', 'Hoàn thành': 'status-done' };
  const SEGMENTS = ['Sedan', 'SUV', 'Coupe', 'Convertible'];
  const FUELS = ['Xăng', 'Hybrid', 'Điện'];
  const CONDITIONS = ['Mới', 'Xe lướt', 'Xe trưng bày'];
  const IMG_TYPES = [['thumb', 'Ảnh đại diện'], ['exterior', 'Ngoại thất'], ['interior', 'Nội thất'], ['cockpit', 'Khoang lái'], ['engine', 'Động cơ']];
  const content = $('#admin-content');
  const pad = (n, p = 'LT') => '#' + p + String(n).padStart(5, '0');
  const statusBadge = (s) => `<span class="status ${ST_CLS[s] || ''}">${esc(s)}</span>`;
  const statusSelect = (s, attrs) => `<select class="select" ${attrs}>${STATUS.map((x) => `<option ${x === s ? 'selected' : ''}>${x}</option>`).join('')}</select>`;

  $('#login-brand').innerHTML = App.STAR_SVG(40, '#000') + '<span class="brand-name">Mercedes-Benz</span>';
  $('#side-brand').innerHTML = App.STAR_SVG(34) + '<span class="brand-name">Mercedes-Benz</span>';
  $('#admin-menu').innerHTML = I.menu;
  $('#today').textContent = new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });

  /* ---------- Login ---------- */
  const loginForm = $('#login-form');
  App.clearErrorsOnInput(loginForm);
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = App.validateForm(loginForm, { username: [R.required('tên đăng nhập')], password: [R.required('mật khẩu')] });
    if (!ok) return;
    if (loginForm.username.value.trim() === CRED.u && loginForm.password.value === CRED.p) {
      sessionStorage.setItem(SESSION, '1');
      App.toast('Đăng nhập thành công. Xin chào Admin!', 'success');
      showAdmin();
    } else {
      const f = loginForm.password.closest('.field'); f.classList.add('has-error'); $('.field-error', f).textContent = 'Tên đăng nhập hoặc mật khẩu không đúng.';
      App.toast('Sai thông tin đăng nhập', 'error');
    }
  });
  $('#logout').addEventListener('click', () => { sessionStorage.removeItem(SESSION); location.reload(); });

  /* ---------- Tabs ---------- */
  const TABS = {
    dashboard: ['Dashboard', renderDashboard], cars: ['Quản lý xe', renderCars], testdrives: ['Khách hàng đăng ký lái thử', renderTestDrives],
    quotes: ['Yêu cầu báo giá', renderQuotes], dealers: ['Quản lý đại lý', renderDealers], data: ['Dữ liệu SQLite', renderData]
  };
  let current = 'dashboard';
  function go(tab) {
    if (!TABS[tab]) tab = 'dashboard';
    current = tab;
    $$('#admin-nav button').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === tab));
    $('#tab-title').textContent = TABS[tab][0];
    history.replaceState(null, '', '#' + tab);
    $('#admin-side').classList.remove('is-open');
    TABS[tab][1]();
    window.scrollTo(0, 0);
  }
  $('#admin-nav').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(b.dataset.tab); });
  $('#admin-menu').addEventListener('click', () => $('#admin-side').classList.toggle('is-open'));
  function pills() {
    $('#new-td').textContent = DB.value("SELECT COUNT(*) FROM test_drive WHERE status='Mới'") || '';
    $('#new-q').textContent = DB.value("SELECT COUNT(*) FROM quote_requests WHERE status='Mới'") || '';
  }
  function showAdmin() {
    $('#login-view').classList.add('hidden');
    $('#admin-view').classList.remove('hidden');
    pills();
    go(location.hash.slice(1) || 'dashboard');
  }

  /* =====================================================
     DASHBOARD
     ===================================================== */
  let chartDays = 14;
  function renderDashboard() {
    const v = (sql) => DB.value(sql) || 0;
    const stats = [
      ['Tổng số mẫu xe', v('SELECT COUNT(*) FROM cars'), `${v('SELECT COUNT(*) FROM car_versions')} phiên bản`],
      ['Tổng số dòng xe', v('SELECT COUNT(DISTINCT line) FROM cars'), `${v('SELECT COUNT(*) FROM cars WHERE is_electric=1')} mẫu xe điện`],
      ['Đăng ký lái thử', v('SELECT COUNT(*) FROM test_drive'), `${v("SELECT COUNT(*) FROM test_drive WHERE status='Mới'")} chưa xử lý`],
      ['Yêu cầu báo giá', v('SELECT COUNT(*) FROM quote_requests'), `${v("SELECT COUNT(*) FROM quote_requests WHERE status='Mới'")} chưa xử lý`],
      ['Đại lý', v('SELECT COUNT(*) FROM dealers'), `${v('SELECT COUNT(DISTINCT city) FROM dealers')} tỉnh/thành`],
      ['Xe được yêu thích', v('SELECT COUNT(*) FROM favorites'), 'trên trình duyệt này']
    ];
    const byStatus = DB.all('SELECT status, COUNT(*) n FROM test_drive GROUP BY status');
    const total = byStatus.reduce((s, r) => s + r.n, 0) || 1;
    const top = DB.all(`SELECT c.id, c.name, COUNT(t.id) n FROM test_drive t JOIN cars c ON c.id = t.car_id GROUP BY c.id ORDER BY n DESC LIMIT 5`);
    const topMax = top.length ? top[0].n : 1;
    const recent = DB.all('SELECT t.*, d.name dealer FROM test_drive t LEFT JOIN dealers d ON d.id=t.dealer_id ORDER BY t.created_at DESC, t.id DESC LIMIT 6');

    content.innerHTML = `
      <div class="stats">${stats.map((s) => `<div class="stat"><span>${s[0]}</span><strong>${s[1]}</strong><small>${s[2]}</small></div>`).join('')}</div>
      <div class="panel-grid">
        <div class="panel"><h3>Thống kê đăng ký lái thử theo ngày
          <select class="select" id="chart-range" style="width:auto;min-height:34px;font-size:13px">
            ${[7, 14, 30].map((d) => `<option value="${d}" ${d === chartDays ? 'selected' : ''}>${d} ngày gần nhất</option>`).join('')}</select></h3>
          <div class="chart-wrap"><canvas id="td-chart" role="img" aria-label="Biểu đồ số lượt đăng ký lái thử theo ngày"></canvas><div class="chart-tip" id="chart-tip"></div></div>
          <p class="muted" style="font-size:12px;margin:10px 0 0" id="chart-sum"></p></div>
        <div class="panel"><h3>Trạng thái xử lý</h3>
          <div class="bar-list">${STATUS.map((s) => { const n = (byStatus.find((r) => r.status === s) || { n: 0 }).n; return `<div class="row"><span>${statusBadge(s)}</span><b>${n}</b><div class="track"><i style="width:${(n / total) * 100}%"></i></div></div>`; }).join('')}</div>
          <h3 style="margin-top:28px">Mẫu xe được lái thử nhiều nhất</h3>
          <div class="bar-list">${top.map((r) => `<div class="row"><a href="car-detail.html?id=${r.id}" target="_blank">${esc(r.name)}</a><b>${r.n}</b><div class="track"><i style="width:${(r.n / topMax) * 100}%"></i></div></div>`).join('') || '<p class="muted">Chưa có dữ liệu</p>'}</div>
        </div>
      </div>
      <div class="panel"><h3>Đăng ký lái thử gần đây <button class="btn btn-outline btn-sm" data-goto="testdrives">Xem tất cả</button></h3>
        <div class="table-wrap" style="border:0"><table class="atable"><thead><tr><th>Mã</th><th>Khách hàng</th><th>Mẫu xe</th><th>Đại lý</th><th>Lịch hẹn</th><th>Trạng thái</th></tr></thead><tbody>
        ${recent.map((r) => `<tr><td>${pad(r.id)}</td><td><b>${esc(r.full_name)}</b><br><span class="muted">${esc(r.phone)}</span></td><td>${esc(r.car_label || '—')}</td><td>${esc(r.dealer || '—')}</td><td>${fmt.date(r.drive_date)}<br><span class="muted">${esc(r.time_slot)}</span></td><td>${statusBadge(r.status)}</td></tr>`).join('') || '<tr><td colspan="6" class="empty-row">Chưa có đăng ký</td></tr>'}
        </tbody></table></div></div>`;

    $('[data-goto]', content).addEventListener('click', () => go('testdrives'));
    $('#chart-range').addEventListener('change', (e) => { chartDays = +e.target.value; drawTdChart(); });
    drawTdChart();
  }

  let chartBars = [];
  function drawTdChart() {
    const canvas = $('#td-chart'); if (!canvas) return;
    const days = [];
    const now = new Date();
    for (let i = chartDays - 1; i >= 0; i--) { const d = new Date(now); d.setDate(now.getDate() - i); days.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`); }
    const rows = DB.all('SELECT substr(created_at,1,10) d, COUNT(*) n FROM test_drive WHERE substr(created_at,1,10) >= ? GROUP BY d', [days[0]]);
    const map = Object.fromEntries(rows.map((r) => [r.d, r.n]));
    const vals = days.map((d) => map[d] || 0);
    const sum = vals.reduce((a, b) => a + b, 0);
    $('#chart-sum').textContent = `Tổng ${sum} lượt đăng ký trong ${chartDays} ngày · trung bình ${(sum / chartDays).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} lượt/ngày`;

    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth, H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const P = { l: 34, r: 10, t: 16, b: 30 };
    const max = Math.max(4, Math.ceil(Math.max(...vals) / 2) * 2);
    const ch = H - P.t - P.b, cw = W - P.l - P.r;
    ctx.font = '11px "Be Vietnam Pro", Segoe UI, sans-serif';
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const y = P.t + ch - (ch * i) / steps;
      ctx.strokeStyle = i === 0 ? '#c9cacc' : '#eeeeef'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(P.l, Math.round(y) + .5); ctx.lineTo(W - P.r, Math.round(y) + .5); ctx.stroke();
      ctx.fillStyle = '#8d8f93'; ctx.fillText(String((max * i) / steps), P.l - 8, y);
    }
    const slot = cw / vals.length, bw = Math.max(4, Math.min(28, slot * 0.62));
    chartBars = [];
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    const labelEvery = Math.ceil(vals.length / 10);
    vals.forEach((v, i) => {
      const x = P.l + slot * i + (slot - bw) / 2;
      const h = (v / max) * ch;
      const y = P.t + ch - h;
      ctx.fillStyle = i === vals.length - 1 ? '#00adef' : '#111214';
      if (h > 0) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, bw, h, [3, 3, 0, 0]) : ctx.rect(x, y, bw, h); ctx.fill(); }
      chartBars.push({ x, y: P.t, w: bw, h: ch, v, d: days[i] });
      if (i % labelEvery === 0 || i === vals.length - 1) { ctx.fillStyle = '#8d8f93'; ctx.fillText(fmt.date(days[i]).slice(0, 5), x + bw / 2, H - P.b + 9); }
    });
    const tip = $('#chart-tip');
    canvas.onmousemove = (e) => {
      const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left;
      const b = chartBars.find((k) => mx >= k.x - 3 && mx <= k.x + k.w + 3);
      if (!b) { tip.style.opacity = 0; return; }
      tip.innerHTML = `<b>${b.v}</b> lượt · ${fmt.date(b.d)}`;
      tip.style.left = b.x + b.w / 2 + 'px'; tip.style.top = P.t + ch - (b.v / max) * ch + 'px'; tip.style.opacity = 1;
    };
    canvas.onmouseleave = () => { tip.style.opacity = 0; };
  }
  window.addEventListener('resize', debounce(() => { if (current === 'dashboard') drawTdChart(); }, 150));

  /* =====================================================
     QUẢN LÝ XE
     ===================================================== */
  const carFilter = { q: '', line: '', segment: '' };
  function renderCars() {
    const lines = DB.all('SELECT DISTINCT line FROM cars ORDER BY line').map((r) => r.line);
    content.innerHTML = `
      <div class="admin-toolbar">
        <input class="input grow" id="cq" type="search" placeholder="Tìm theo tên xe, phiên bản..." value="${esc(carFilter.q)}">
        <select class="select" id="cline"><option value="">Tất cả dòng xe</option>${lines.map((l) => `<option ${l === carFilter.line ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>
        <select class="select" id="cseg"><option value="">Tất cả phân khúc</option>${SEGMENTS.map((s) => `<option ${s === carFilter.segment ? 'selected' : ''}>${s}</option>`).join('')}</select>
        <button class="btn btn-dark btn-sm" id="add-car">+ Thêm xe mới</button>
      </div>
      <div class="table-wrap"><table class="atable"><thead><tr><th>Ảnh</th><th>Mẫu xe</th><th>Giá bán</th><th>Phiên bản</th><th>Hình ảnh</th><th>Nhiên liệu</th><th>Nổi bật</th><th></th></tr></thead><tbody id="car-rows"></tbody></table>
      <div class="table-foot" id="car-foot"></div></div>`;
    const draw = () => {
      const where = [], args = [];
      if (carFilter.q) { where.push('(c.name LIKE ? OR c.version LIKE ?)'); args.push(`%${carFilter.q}%`, `%${carFilter.q}%`); }
      if (carFilter.line) { where.push('c.line = ?'); args.push(carFilter.line); }
      if (carFilter.segment) { where.push('c.segment = ?'); args.push(carFilter.segment); }
      const rows = DB.all(`SELECT c.*, (SELECT url FROM car_images i WHERE i.car_id=c.id AND i.type='thumb' ORDER BY sort LIMIT 1) thumb,
        (SELECT COUNT(*) FROM car_versions v WHERE v.car_id=c.id) nv, (SELECT COUNT(*) FROM car_images i WHERE i.car_id=c.id) ni
        FROM cars c ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY c.line, c.price`, args);
      $('#car-rows').innerHTML = rows.map((c) => `<tr>
        <td><img src="${App.thumb(c)}" data-car="${c.id}" alt=""></td>
        <td><b>${esc(c.name)}</b><br><span class="muted">${esc(c.line)} · ${esc(c.segment)} · ${c.year} · ${esc(c.condition)}</span></td>
        <td><b>${fmt.price(c.price)}</b></td><td>${c.nv}</td><td>${c.ni}</td><td>${esc(c.fuel)}</td>
        <td><input type="checkbox" data-feature="${c.id}" ${c.is_featured ? 'checked' : ''} aria-label="Xe nổi bật" style="width:18px;height:18px;accent-color:#000"></td>
        <td><div class="actions"><a class="btn btn-outline btn-sm" href="car-detail.html?id=${c.id}" target="_blank">Xem</a>
          <button class="btn btn-dark btn-sm" data-edit="${c.id}">Sửa</button><button class="btn btn-outline btn-sm" data-del="${c.id}">Xoá</button></div></td></tr>`).join('')
        || '<tr><td colspan="8" class="empty-row">Không có mẫu xe phù hợp</td></tr>';
      $('#car-foot').textContent = `${rows.length} mẫu xe`;
    };
    draw();
    $('#cq').addEventListener('input', debounce((e) => { carFilter.q = e.target.value.trim(); draw(); }, 200));
    $('#cline').addEventListener('change', (e) => { carFilter.line = e.target.value; draw(); });
    $('#cseg').addEventListener('change', (e) => { carFilter.segment = e.target.value; draw(); });
    $('#add-car').addEventListener('click', () => carEditor(null));
    $('#car-rows').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-feature]'); if (!cb) return;
      DB.run('UPDATE cars SET is_featured = ? WHERE id = ?', [cb.checked ? 1 : 0, cb.dataset.feature]);
      App.toast(cb.checked ? 'Đã đánh dấu xe nổi bật (hiển thị trên trang chủ)' : 'Đã bỏ đánh dấu xe nổi bật', 'success');
    });
    $('#car-rows').addEventListener('click', async (e) => {
      const ed = e.target.closest('[data-edit]'); if (ed) { carEditor(+ed.dataset.edit); return; }
      const del = e.target.closest('[data-del]');
      if (del) {
        const c = DB.get('SELECT name FROM cars WHERE id=?', [del.dataset.del]);
        if (await App.confirm(`Xoá mẫu xe <b>${esc(c.name)}</b>? Toàn bộ phiên bản, hình ảnh và thông số của xe cũng sẽ bị xoá. Lịch sử đăng ký lái thử vẫn được giữ lại.`, 'Xoá xe')) {
          DB.run('DELETE FROM cars WHERE id = ?', [del.dataset.del]);
          App.fav.sync(); App.compare.sync();
          App.toast(`Đã xoá ${esc(c.name)}`, 'success');
          draw();
        }
      }
    });
  }

  function carEditor(id) {
    const car = id ? App.repo.car(id) : null;
    const c = car || { name: '', line: '', segment: 'Sedan', category: '', engine: '', power_hp: '', fuel: 'Xăng', seats: 5, year: new Date().getFullYear(), condition: 'Mới', color: '#8c9196', description: '', is_featured: 0, specs: {}, versions: [], images: [] };
    const S = c.specs || {};
    const lines = DB.all('SELECT DISTINCT line FROM cars ORDER BY line').map((r) => r.line);
    const inp = (name, val, type = 'text', extra = '') => `<input class="input" name="${name}" type="${type}" value="${esc(val ?? '')}" ${extra}>`;
    const sel = (name, opts, val) => `<select class="select" name="${name}">${opts.map((o) => `<option ${o == val ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
    const F = App.field;
    const specFields = [['s_engine', 'Động cơ', S.engine], ['s_displacement', 'Dung tích xi-lanh', S.displacement], ['s_max_power', 'Công suất cực đại', S.max_power], ['s_torque', 'Mô-men xoắn', S.torque],
      ['s_gearbox', 'Hộp số', S.gearbox], ['s_drivetrain', 'Hệ dẫn động', S.drivetrain], ['s_acceleration', 'Tăng tốc 0–100 km/h', S.acceleration], ['s_top_speed', 'Tốc độ tối đa', S.top_speed],
      ['s_consumption', 'Mức tiêu thụ nhiên liệu', S.consumption], ['s_dimensions', 'Kích thước (D x R x C)', S.dimensions], ['s_seats', 'Số chỗ ngồi (hiển thị)', S.seats]];
    const featFields = [['f_mbux', 'Hệ thống giải trí MBUX', S.f_mbux], ['f_display', 'Màn hình kỹ thuật số', S.f_display], ['f_audio', 'Hệ thống âm thanh', S.f_audio],
      ['f_assist', 'Hệ thống hỗ trợ lái', S.f_assist], ['f_safety', 'Hệ thống an toàn', S.f_safety], ['f_interior', 'Trang bị nội thất', S.f_interior]];

    const body = `<form id="car-form" novalidate>
      <div class="mtabs" role="tablist">${['Thông tin chung', 'Thông số kỹ thuật', 'Trang bị nổi bật', 'Giá & phiên bản', 'Hình ảnh'].map((t, i) => `<button type="button" data-mt="${i}" class="${i ? '' : 'is-active'}">${t}</button>`).join('')}</div>
      <div class="mpanel is-active" data-mp="0"><div class="form-grid">
        ${F('Tên xe', inp('name', c.name, 'text', 'placeholder="Mercedes-Benz C 200 Avantgarde"'), true, 'full')}
        ${F('Dòng xe', inp('line', c.line, 'text', 'list="line-list" placeholder="C-Class"') + `<datalist id="line-list">${lines.map((l) => `<option value="${esc(l)}">`).join('')}</datalist>`)}
        ${F('Phân khúc', sel('segment', SEGMENTS, c.segment))}
        ${F('Mô tả phân khúc', inp('category', c.category, 'text', 'placeholder="Sedan hạng sang cỡ nhỏ"'), false)}
        ${F('Nhiên liệu', sel('fuel', FUELS, c.fuel))}
        ${F('Động cơ', inp('engine', c.engine, 'text', 'placeholder="I4 2.0L Turbo"'))}
        ${F('Công suất (hp)', inp('power_hp', c.power_hp, 'number', 'min="50" max="2000"'))}
        ${F('Số chỗ ngồi', inp('seats', c.seats, 'number', 'min="2" max="9"'))}
        ${F('Năm sản xuất', inp('year', c.year, 'number', 'min="1990" max="2035"'))}
        ${F('Tình trạng xe', sel('condition', CONDITIONS, c.condition))}
        ${F('Màu xe (ảnh render)', inp('color', c.color || '#8c9196', 'color', 'style="padding:4px;height:46px"'), false)}
        ${F('Mô tả giới thiệu', `<textarea class="textarea" name="description">${esc(c.description || '')}</textarea>`, false, 'full')}
        <div class="field full"><label class="check"><input type="checkbox" name="is_featured" ${c.is_featured ? 'checked' : ''}> Hiển thị trong mục "Xe nổi bật" trên trang chủ</label></div>
        <div class="full form-grid" id="ev-fields" style="grid-column:1/-1">
          ${F('Quãng đường (km)', inp('range_km', c.range_km, 'number', 'min="0"'), false)}
          ${F('Dung lượng pin (kWh)', inp('battery_kwh', c.battery_kwh, 'number', 'min="0" step="0.1"'), false)}
          ${F('Thời gian sạc', inp('charge_time', c.charge_time), false, 'full')}
          ${F('Công nghệ nổi bật (xe điện)', inp('ev_tech', c.ev_tech), false, 'full')}
        </div>
      </div></div>
      <div class="mpanel" data-mp="1"><div class="form-grid">${specFields.map(([n, l, v]) => F(l, inp(n, v), false)).join('')}</div></div>
      <div class="mpanel" data-mp="2"><div class="form-grid">${featFields.map(([n, l, v]) => F(l, `<textarea class="textarea" name="${n}" style="min-height:70px">${esc(v || '')}</textarea>`, false)).join('')}</div></div>
      <div class="mpanel" data-mp="3">
        <p class="muted" style="margin-top:0;font-size:13px">Phiên bản đầu tiên là phiên bản mặc định – giá của nó được dùng làm giá hiển thị trên danh sách. Trang bị nổi bật ngăn cách bằng dấu chấm phẩy (;).</p>
        <div class="rows" id="ver-rows"></div>
        <button type="button" class="btn btn-outline btn-sm" id="add-ver" style="margin-top:12px">+ Thêm phiên bản</button>
      </div>
      <div class="mpanel" data-mp="4">
        <p class="muted" style="margin-top:0;font-size:13px">Nhập URL ảnh, tải ảnh từ máy (tự động nén) hoặc dùng ảnh render tự động theo kiểu dáng & màu xe. Cần ít nhất 1 ảnh đại diện.</p>
        <div class="rows" id="img-rows"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
          <button type="button" class="btn btn-outline btn-sm" id="add-img">+ Thêm ảnh bằng URL</button>
          <button type="button" class="btn btn-outline btn-sm" id="add-art">+ Thêm bộ ảnh render tự động</button>
        </div>
        <label class="drop" id="drop" style="display:block;margin-top:12px">Kéo thả ảnh vào đây hoặc bấm để chọn ảnh từ máy (JPG, PNG, WebP)<input type="file" id="img-file" accept="image/*" multiple hidden></label>
      </div>
    </form>`;

    App.modal({
      title: car ? `Sửa: ${esc(car.name)}` : 'Thêm xe mới', size: 'modal-lg', body,
      footer: '<button class="btn btn-outline btn-sm" data-close>Huỷ</button><button class="btn btn-dark btn-sm" type="submit" form="car-form">Lưu thông tin xe</button>',
      onOpen: (el, m) => {
        const form = $('#car-form', el);
        App.clearErrorsOnInput(form);
        $('.mtabs', el).addEventListener('click', (e) => {
          const b = e.target.closest('[data-mt]'); if (!b) return;
          $$('.mtabs button', el).forEach((x) => x.classList.toggle('is-active', x === b));
          $$('.mpanel', el).forEach((p) => p.classList.toggle('is-active', p.dataset.mp === b.dataset.mt));
        });
        const evToggle = () => { $('#ev-fields', el).style.display = form.fuel.value === 'Điện' ? '' : 'none'; };
        form.fuel.addEventListener('change', evToggle); evToggle();

        /* --- versions --- */
        const verRows = $('#ver-rows', el);
        const addVer = (v = {}) => {
          verRows.insertAdjacentHTML('beforeend', `<div class="row-item" data-vid="${v.id || ''}">
            <button type="button" class="btn btn-outline btn-sm row-del" title="Xoá phiên bản">×</button>
            <div class="ver-grid">
              <input class="input" data-k="name" placeholder="Tên phiên bản *" value="${esc(v.name || '')}">
              <input class="input" data-k="price" type="number" min="0" step="1000000" placeholder="Giá bán (VNĐ) *" value="${v.price || ''}">
              <input class="input" data-k="engine" placeholder="Động cơ" value="${esc(v.engine || '')}">
              <input class="input" data-k="power_hp" type="number" min="0" placeholder="hp" value="${v.power_hp || ''}">
            </div>
            <input class="input" data-k="highlights" placeholder="Trang bị nổi bật: Mâm 19 inch; Burmester; ..." value="${esc(v.highlights || '')}">
            <div class="muted" data-k="preview" style="font-size:12px">${v.price ? fmt.price(v.price) : ''}</div></div>`);
        };
        (c.versions.length ? c.versions : [{}]).forEach(addVer);
        $('#add-ver', el).addEventListener('click', () => addVer({ engine: form.engine.value, power_hp: form.power_hp.value }));
        verRows.addEventListener('input', (e) => { if (e.target.dataset.k === 'price') e.target.closest('.row-item').querySelector('[data-k="preview"]').textContent = e.target.value ? fmt.price(+e.target.value) : ''; });
        verRows.addEventListener('click', (e) => {
          const d = e.target.closest('.row-del'); if (!d) return;
          if ($$('.row-item', verRows).length <= 1) { App.toast('Mỗi xe cần ít nhất một phiên bản', 'error'); return; }
          d.closest('.row-item').remove();
        });

        /* --- images --- */
        const imgRows = $('#img-rows', el);
        const draft = () => ({ id: car ? car.id : 'new', name: form.name.value || 'Mẫu xe mới', segment: form.segment.value, color: form.color.value, fuel: form.fuel.value, line: form.line.value, engine: form.engine.value, battery_kwh: form.battery_kwh.value });
        const preview = (row) => {
          const url = row.dataset.url || 'art:' + row.querySelector('[data-k="type"]').value.replace('thumb', 'exterior');
          const im = row.querySelector('img'); im.dataset.fallback = ''; im.src = img(url, draft(), row.querySelector('[data-k="type"]').value.replace('thumb', 'exterior'));
        };
        const addImg = (x = {}) => {
          const isData = (x.url || '').startsWith('data:');
          imgRows.insertAdjacentHTML('beforeend', `<div class="row-item" data-url="${esc(x.url || '')}">
            <button type="button" class="btn btn-outline btn-sm row-del" title="Xoá ảnh">×</button>
            <div class="img-grid">
              <img alt="">
              <select class="select" data-k="type">${IMG_TYPES.map(([k, l]) => `<option value="${k}" ${k === (x.type || 'exterior') ? 'selected' : ''}>${l}</option>`).join('')}</select>
              <input class="input" data-k="url" placeholder="https://... hoặc art:exterior" value="${isData ? '' : esc(x.url || '')}" ${isData ? `readonly placeholder="Ảnh tải lên từ máy (${Math.round(x.url.length * 0.75 / 1024)} KB)"` : ''}>
              <input class="input" data-k="caption" placeholder="Chú thích" value="${esc(x.caption || '')}">
            </div></div>`);
          preview(imgRows.lastElementChild);
        };
        c.images.forEach(addImg);
        if (!c.images.length) addImg({ type: 'thumb', url: 'art:exterior', caption: 'Ảnh đại diện' });
        $('#add-img', el).addEventListener('click', () => { addImg({ type: 'exterior', url: '' }); imgRows.lastElementChild.querySelector('[data-k="url"]').focus(); });
        $('#add-art', el).addEventListener('click', () => {
          [['exterior', 'art:exterior'], ['exterior', 'art:exterior-rear'], ['interior', 'art:interior'], ['cockpit', 'art:cockpit'], ['engine', 'art:engine']]
            .forEach(([t, u]) => addImg({ type: t, url: u, caption: IMG_TYPES.find((k) => k[0] === t)[1] }));
          App.toast('Đã thêm 5 ảnh render tự động', 'success');
        });
        imgRows.addEventListener('input', debounce((e) => {
          const row = e.target.closest('.row-item');
          if (e.target.dataset.k === 'url') row.dataset.url = e.target.value.trim();
          if (e.target.dataset.k !== 'caption') preview(row);
        }, 300));
        imgRows.addEventListener('change', (e) => { if (e.target.dataset.k === 'type') preview(e.target.closest('.row-item')); });
        imgRows.addEventListener('click', (e) => { const d = e.target.closest('.row-del'); if (d) d.closest('.row-item').remove(); });
        ['color', 'segment', 'name'].forEach((n) => form[n].addEventListener('change', () => $$('.row-item', imgRows).forEach(preview)));

        const handleFiles = async (files) => {
          for (const f of [...files].filter((x) => x.type.startsWith('image/'))) {
            try { addImg({ type: imgRows.children.length ? 'exterior' : 'thumb', url: await compress(f), caption: f.name.replace(/\.[^.]+$/, '') }); }
            catch { App.toast(`Không đọc được ảnh ${esc(f.name)}`, 'error'); }
          }
          App.toast('Đã thêm ảnh tải lên', 'success');
        };
        const drop = $('#drop', el);
        $('#img-file', el).addEventListener('change', (e) => { handleFiles(e.target.files); e.target.value = ''; });
        drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('is-over'); });
        drop.addEventListener('dragleave', () => drop.classList.remove('is-over'));
        drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('is-over'); handleFiles(e.dataTransfer.files); });

        /* --- save --- */
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const showTab = (i) => $(`[data-mt="${i}"]`, el).click();
          const ok = App.validateForm(form, {
            name: [R.required('tên xe')], line: [R.required('dòng xe')], engine: [R.required('động cơ')],
            power_hp: [R.required('công suất'), (v) => (+v > 0 ? '' : 'Công suất phải lớn hơn 0.')],
            seats: [(v) => (+v >= 2 && +v <= 9 ? '' : 'Số chỗ từ 2 đến 9.')], year: [(v) => (+v >= 1990 && +v <= 2035 ? '' : 'Năm sản xuất không hợp lệ.')]
          });
          if (!ok) { showTab(0); App.toast('Vui lòng kiểm tra thông tin chung', 'error'); return; }
          const vers = $$('.row-item', verRows).map((r, i) => ({ id: r.dataset.vid ? +r.dataset.vid : null, sort: i, ...Object.fromEntries($$('[data-k]', r).filter((x) => x.tagName === 'INPUT').map((x) => [x.dataset.k, x.value.trim()])) }));
          const badVer = vers.find((v) => !v.name || !(+v.price > 0));
          if (badVer) { showTab(3); App.toast('Mỗi phiên bản cần có tên và giá bán lớn hơn 0', 'error'); return; }
          const imgs = $$('.row-item', imgRows).map((r, i) => ({ type: r.querySelector('[data-k="type"]').value, url: r.dataset.url, caption: r.querySelector('[data-k="caption"]').value.trim(), sort: i }));
          if (imgs.some((x) => !x.url)) { showTab(4); App.toast('Có ảnh chưa nhập URL – nhập URL hoặc xoá dòng đó', 'error'); return; }
          if (imgs.some((x) => !/^(https?:\/\/|data:image\/|art:|assets\/)/.test(x.url))) { showTab(4); App.toast('URL ảnh phải bắt đầu bằng http(s)://, assets/ hoặc art:', 'error'); return; }

          const g = (n) => form[n].value.trim();
          const isEv = g('fuel') === 'Điện';
          const vals = [g('name'), g('line'), g('segment'), g('category'), vers[0].name, +vers[0].price, g('engine'), +g('power_hp'), g('fuel'), +g('seats'), +g('year'), g('condition'), g('color'), g('description'),
            form.is_featured.checked ? 1 : 0, isEv ? 1 : 0, isEv && g('range_km') ? +g('range_km') : null, isEv && g('battery_kwh') ? +g('battery_kwh') : null, isEv ? g('charge_time') : null, isEv ? g('ev_tech') : null];
          try {
            const carId = DB.tx(() => {
              let cid = car ? car.id : null;
              if (cid) {
                DB.run(`UPDATE cars SET name=?,line=?,segment=?,category=?,version=?,price=?,engine=?,power_hp=?,fuel=?,seats=?,year=?,condition=?,color=?,description=?,is_featured=?,is_electric=?,range_km=?,battery_kwh=?,charge_time=?,ev_tech=? WHERE id=?`, [...vals, cid], false);
              } else {
                cid = DB.run(`INSERT INTO cars (name,line,segment,category,version,price,engine,power_hp,fuel,seats,year,condition,color,description,is_featured,is_electric,range_km,battery_kwh,charge_time,ev_tech) VALUES (${vals.map(() => '?').join(',')})`, vals, false).id;
              }
              const keep = vers.filter((v) => v.id).map((v) => v.id);
              DB.run(`DELETE FROM car_versions WHERE car_id = ? ${keep.length ? `AND id NOT IN (${keep.map(() => '?').join(',')})` : ''}`, [cid, ...keep], false);
              vers.forEach((v) => {
                const a = [v.name, +v.price, v.engine || g('engine'), +v.power_hp || +g('power_hp'), v.highlights, v.sort];
                if (v.id) DB.run('UPDATE car_versions SET name=?,price=?,engine=?,power_hp=?,highlights=?,sort=? WHERE id=?', [...a, v.id], false);
                else DB.run('INSERT INTO car_versions (name,price,engine,power_hp,highlights,sort,car_id) VALUES (?,?,?,?,?,?,?)', [...a, cid], false);
              });
              DB.run('DELETE FROM car_images WHERE car_id = ?', [cid], false);
              if (!imgs.some((x) => x.type === 'thumb')) imgs.unshift({ type: 'thumb', url: 'art:exterior', caption: 'Ảnh đại diện', sort: -1 });
              imgs.forEach((x) => DB.run('INSERT INTO car_images (car_id,type,url,caption,sort) VALUES (?,?,?,?,?)', [cid, x.type, x.url, x.caption, x.sort], false));
              DB.run(`INSERT OR REPLACE INTO car_specs (car_id,engine,displacement,max_power,torque,gearbox,drivetrain,acceleration,top_speed,consumption,dimensions,seats,f_mbux,f_display,f_audio,f_assist,f_safety,f_interior)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, [cid, ...specFields.map(([n]) => g(n)), ...featFields.map(([n]) => g(n))], false);
              return cid;
            });
            m.close();
            App.toast(car ? `Đã cập nhật <b>${esc(g('name'))}</b>` : `Đã thêm xe mới <b>${esc(g('name'))}</b> · <a href="car-detail.html?id=${carId}" target="_blank" style="text-decoration:underline">Xem</a>`, 'success', 4500);
            renderCars();
          } catch (err) {
            console.error(err);
            App.toast('Không lưu được: ' + esc(err.message), 'error', 5000);
          }
        });
      }
    });
  }

  function compress(file, max = 1280, q = 0.82) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onerror = reject;
      fr.onload = () => {
        const im = new Image();
        im.onerror = reject;
        im.onload = () => {
          const s = Math.min(1, max / Math.max(im.width, im.height));
          const cv = document.createElement('canvas');
          cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s);
          cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
          resolve(cv.toDataURL('image/jpeg', q));
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  /* =====================================================
     KHÁCH HÀNG LÁI THỬ
     ===================================================== */
  const tdF = { q: '', from: '', to: '', status: '', page: 1 };
  function renderTestDrives() {
    content.innerHTML = `
      <div class="admin-toolbar">
        <input class="input grow" id="tq" type="search" placeholder="Tìm theo tên, số điện thoại, email, mã..." value="${esc(tdF.q)}">
        <label class="inline">Đăng ký từ <input class="input" type="date" id="tfrom" value="${tdF.from}"></label>
        <label class="inline">đến <input class="input" type="date" id="tto" value="${tdF.to}"></label>
        <select class="select" id="tstatus"><option value="">Tất cả trạng thái</option>${STATUS.map((s) => `<option ${s === tdF.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
        <button class="btn btn-outline btn-sm" id="treset">Xoá lọc</button>
        <button class="btn btn-dark btn-sm" id="texport">Xuất CSV</button>
      </div>
      <div class="table-wrap"><table class="atable"><thead><tr><th>Mã</th><th>Khách hàng</th><th>Mẫu xe</th><th>Đại lý</th><th>Lịch hẹn</th><th>Ngày đăng ký</th><th>Trạng thái</th><th></th></tr></thead><tbody id="td-rows"></tbody></table>
      <div class="table-foot"><span id="td-count"></span><div class="pagination" id="td-pg" style="margin:0"></div></div></div>`;
    const query = () => {
      const where = [], args = [];
      if (tdF.q) { const n = tdF.q.replace(/^#?LT0*/i, ''); where.push('(t.full_name LIKE ? OR t.phone LIKE ? OR t.email LIKE ? OR t.id = ?)'); args.push(`%${tdF.q}%`, `%${tdF.q}%`, `%${tdF.q}%`, /^\d+$/.test(n) ? +n : -1); }
      if (tdF.from) { where.push('substr(t.created_at,1,10) >= ?'); args.push(tdF.from); }
      if (tdF.to) { where.push('substr(t.created_at,1,10) <= ?'); args.push(tdF.to); }
      if (tdF.status) { where.push('t.status = ?'); args.push(tdF.status); }
      return DB.all(`SELECT t.*, d.name dealer FROM test_drive t LEFT JOIN dealers d ON d.id = t.dealer_id ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY t.created_at DESC, t.id DESC`, args);
    };
    const PER = 10;
    const draw = () => {
      const rows = query();
      const pages = Math.max(1, Math.ceil(rows.length / PER));
      tdF.page = Math.min(tdF.page, pages);
      $('#td-rows').innerHTML = rows.slice((tdF.page - 1) * PER, tdF.page * PER).map((r) => `<tr>
        <td>${pad(r.id)}</td><td><b>${esc(r.full_name)}</b><br><span class="muted">${esc(r.phone)} · ${esc(r.email)}</span></td>
        <td>${esc(r.car_label || '—')}</td><td>${esc(r.dealer || '—')}<br><span class="muted">${esc(r.city || '')}</span></td>
        <td>${fmt.date(r.drive_date)}<br><span class="muted">${esc(r.time_slot)}</span></td><td>${fmt.dateTime(r.created_at)}</td>
        <td>${statusSelect(r.status, `data-status="${r.id}" aria-label="Trạng thái"`)}</td>
        <td><div class="actions"><button class="btn btn-outline btn-sm" data-view="${r.id}">Chi tiết</button><button class="btn btn-outline btn-sm" data-del="${r.id}">Xoá</button></div></td></tr>`).join('')
        || '<tr><td colspan="8" class="empty-row">Không có đăng ký phù hợp với bộ lọc</td></tr>';
      $('#td-count').textContent = `${rows.length} đăng ký`;
      $('#td-pg').innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button data-p="${i + 1}" class="${i + 1 === tdF.page ? 'is-active' : ''}">${i + 1}</button>`).join('') : '';
      return rows;
    };
    draw();
    $('#tq').addEventListener('input', debounce((e) => { tdF.q = e.target.value.trim(); tdF.page = 1; draw(); }, 200));
    $('#tfrom').addEventListener('change', (e) => { tdF.from = e.target.value; tdF.page = 1; draw(); });
    $('#tto').addEventListener('change', (e) => { tdF.to = e.target.value; tdF.page = 1; draw(); });
    $('#tstatus').addEventListener('change', (e) => { tdF.status = e.target.value; tdF.page = 1; draw(); });
    $('#treset').addEventListener('click', () => { Object.assign(tdF, { q: '', from: '', to: '', status: '', page: 1 }); renderTestDrives(); });
    $('#td-pg').addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b) { tdF.page = +b.dataset.p; draw(); } });
    $('#texport').addEventListener('click', () => {
      const rows = query();
      const head = ['Mã', 'Họ tên', 'Điện thoại', 'Email', 'Tỉnh/thành', 'Đại lý', 'Mẫu xe', 'Ngày lái thử', 'Khung giờ', 'Ghi chú', 'Trạng thái', 'Ngày đăng ký'];
      const csv = [head, ...rows.map((r) => [pad(r.id), r.full_name, r.phone, r.email, r.city, r.dealer, r.car_label, r.drive_date, r.time_slot, r.note, r.status, r.created_at])]
        .map((line) => line.map((x) => `"${String(x ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
      download(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }), `dang-ky-lai-thu-${App.todayISO()}.csv`);
      App.toast(`Đã xuất ${rows.length} dòng ra file CSV`, 'success');
    });
    const rowsEl = $('#td-rows');
    rowsEl.addEventListener('change', (e) => {
      const s = e.target.closest('[data-status]'); if (!s) return;
      DB.run('UPDATE test_drive SET status = ? WHERE id = ?', [s.value, s.dataset.status]);
      App.toast(`Đã cập nhật ${pad(s.dataset.status)} → <b>${esc(s.value)}</b>`, 'success'); pills();
    });
    rowsEl.addEventListener('click', async (e) => {
      const v = e.target.closest('[data-view]');
      if (v) { viewTestDrive(+v.dataset.view, draw); return; }
      const d = e.target.closest('[data-del]');
      if (d && await App.confirm(`Xoá đăng ký ${pad(d.dataset.del)}? Thao tác không thể hoàn tác.`, 'Xoá')) {
        DB.run('DELETE FROM test_drive WHERE id = ?', [d.dataset.del]); App.toast('Đã xoá đăng ký', 'success'); pills(); draw();
      }
    });
  }
  function viewTestDrive(id, after) {
    const r = DB.get('SELECT t.*, d.name dealer, d.address, d.phone dphone FROM test_drive t LEFT JOIN dealers d ON d.id=t.dealer_id WHERE t.id=?', [id]);
    App.modal({
      title: `Đăng ký lái thử ${pad(r.id)}`,
      body: `<dl class="detail-dl">
        <dt>Họ và tên</dt><dd>${esc(r.full_name)}</dd><dt>Số điện thoại</dt><dd><a href="tel:${esc(r.phone)}">${esc(r.phone)}</a></dd>
        <dt>Email</dt><dd><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></dd><dt>Tỉnh/thành phố</dt><dd>${esc(r.city || '—')}</dd>
        <dt>Đại lý</dt><dd>${esc(r.dealer || 'Đại lý đã bị xoá')}<br><span class="muted" style="font-weight:400">${esc(r.address || '')}</span></dd>
        <dt>Mẫu xe – phiên bản</dt><dd>${r.car_id ? `<a href="car-detail.html?id=${r.car_id}" target="_blank">${esc(r.car_label)}</a>` : esc(r.car_label || '—')}</dd>
        <dt>Lịch hẹn</dt><dd>${fmt.date(r.drive_date)} · ${esc(r.time_slot)}</dd><dt>Ghi chú</dt><dd>${esc(r.note || '—')}</dd>
        <dt>Ngày đăng ký</dt><dd>${fmt.dateTime(r.created_at)}</dd>
        <dt>Trạng thái</dt><dd>${statusSelect(r.status, 'id="dstatus" style="max-width:220px"')}</dd></dl>`,
      footer: '<button class="btn btn-outline btn-sm" data-close>Đóng</button><button class="btn btn-dark btn-sm" id="dsave">Lưu trạng thái</button>',
      onOpen: (el, m) => $('#dsave', el).addEventListener('click', () => {
        DB.run('UPDATE test_drive SET status=? WHERE id=?', [$('#dstatus', el).value, id]);
        App.toast('Đã cập nhật trạng thái', 'success'); pills(); m.close(); after && after();
      })
    });
  }

  /* =====================================================
     YÊU CẦU BÁO GIÁ
     ===================================================== */
  const qF = { q: '', status: '' };
  function renderQuotes() {
    content.innerHTML = `
      <div class="admin-toolbar">
        <input class="input grow" id="qq" type="search" placeholder="Tìm theo tên, số điện thoại, email, mẫu xe..." value="${esc(qF.q)}">
        <select class="select" id="qstatus"><option value="">Tất cả trạng thái</option>${STATUS.map((s) => `<option ${s === qF.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
      </div>
      <div class="table-wrap"><table class="atable"><thead><tr><th>Mã</th><th>Khách hàng</th><th>Mẫu xe – phiên bản</th><th>Tỉnh/thành</th><th>Ghi chú</th><th>Ngày gửi</th><th>Trạng thái</th><th></th></tr></thead><tbody id="q-rows"></tbody></table>
      <div class="table-foot" id="q-count"></div></div>`;
    const draw = () => {
      const where = [], args = [];
      if (qF.q) { where.push('(full_name LIKE ? OR phone LIKE ? OR email LIKE ? OR car_label LIKE ?)'); args.push(...Array(4).fill(`%${qF.q}%`)); }
      if (qF.status) { where.push('status = ?'); args.push(qF.status); }
      const rows = DB.all(`SELECT * FROM quote_requests ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC, id DESC`, args);
      $('#q-rows').innerHTML = rows.map((r) => `<tr><td>${pad(r.id, 'BG')}</td><td><b>${esc(r.full_name)}</b><br><span class="muted">${esc(r.phone)} · ${esc(r.email)}</span></td>
        <td>${r.car_id ? `<a href="car-detail.html?id=${r.car_id}" target="_blank">${esc(r.car_label)}</a>` : esc(r.car_label || '—')}</td><td>${esc(r.city || '—')}</td>
        <td style="max-width:240px">${esc(r.note || '—')}</td><td>${fmt.dateTime(r.created_at)}</td>
        <td>${statusSelect(r.status, `data-status="${r.id}" aria-label="Trạng thái"`)}</td>
        <td><div class="actions"><button class="btn btn-outline btn-sm" data-del="${r.id}">Xoá</button></div></td></tr>`).join('')
        || '<tr><td colspan="8" class="empty-row">Không có yêu cầu báo giá</td></tr>';
      $('#q-count').textContent = `${rows.length} yêu cầu`;
    };
    draw();
    $('#qq').addEventListener('input', debounce((e) => { qF.q = e.target.value.trim(); draw(); }, 200));
    $('#qstatus').addEventListener('change', (e) => { qF.status = e.target.value; draw(); });
    $('#q-rows').addEventListener('change', (e) => {
      const s = e.target.closest('[data-status]'); if (!s) return;
      DB.run('UPDATE quote_requests SET status=? WHERE id=?', [s.value, s.dataset.status]);
      App.toast(`Đã cập nhật ${pad(s.dataset.status, 'BG')} → <b>${esc(s.value)}</b>`, 'success'); pills();
    });
    $('#q-rows').addEventListener('click', async (e) => {
      const d = e.target.closest('[data-del]');
      if (d && await App.confirm(`Xoá yêu cầu báo giá ${pad(d.dataset.del, 'BG')}?`, 'Xoá')) { DB.run('DELETE FROM quote_requests WHERE id=?', [d.dataset.del]); App.toast('Đã xoá yêu cầu', 'success'); pills(); draw(); }
    });
  }

  /* =====================================================
     QUẢN LÝ ĐẠI LÝ
     ===================================================== */
  function renderDealers() {
    content.innerHTML = `
      <div class="admin-toolbar"><input class="input grow" id="dq" type="search" placeholder="Tìm đại lý theo tên, tỉnh/thành, địa chỉ..."><button class="btn btn-dark btn-sm" id="add-dealer">+ Thêm đại lý</button></div>
      <div class="table-wrap"><table class="atable"><thead><tr><th>Ảnh</th><th>Đại lý</th><th>Tỉnh/thành</th><th>Liên hệ</th><th>Lái thử</th><th></th></tr></thead><tbody id="d-rows"></tbody></table><div class="table-foot" id="d-count"></div></div>`;
    const draw = () => {
      const q = $('#dq').value.trim();
      const rows = DB.all(`SELECT d.*, (SELECT COUNT(*) FROM test_drive t WHERE t.dealer_id=d.id) n FROM dealers d ${q ? 'WHERE d.name LIKE ? OR d.city LIKE ? OR d.address LIKE ?' : ''} ORDER BY d.city, d.name`, q ? Array(3).fill(`%${q}%`) : []);
      $('#d-rows').innerHTML = rows.map((d) => `<tr><td><img src="${img(d.image, { id: 'd' + d.id, name: d.name }, 'showroom')}" alt=""></td>
        <td><b>${esc(d.name)}</b><br><span class="muted">${esc(d.address)}</span></td><td>${esc(d.city)}</td>
        <td>${esc(d.phone || '—')}<br><span class="muted">${esc(d.hours || '')}</span></td><td>${d.n}</td>
        <td><div class="actions"><button class="btn btn-dark btn-sm" data-edit="${d.id}">Sửa</button><button class="btn btn-outline btn-sm" data-del="${d.id}">Xoá</button></div></td></tr>`).join('')
        || '<tr><td colspan="6" class="empty-row">Không có đại lý</td></tr>';
      $('#d-count').textContent = `${rows.length} đại lý`;
    };
    draw();
    $('#dq').addEventListener('input', debounce(draw, 200));
    $('#add-dealer').addEventListener('click', () => dealerEditor(null, draw));
    $('#d-rows').addEventListener('click', async (e) => {
      const ed = e.target.closest('[data-edit]'); if (ed) { dealerEditor(+ed.dataset.edit, draw); return; }
      const del = e.target.closest('[data-del]');
      if (del) {
        const d = DB.get('SELECT name FROM dealers WHERE id=?', [del.dataset.del]);
        if (await App.confirm(`Xoá đại lý <b>${esc(d.name)}</b>? Các đăng ký lái thử liên quan sẽ được giữ lại nhưng không còn gắn đại lý.`, 'Xoá đại lý')) {
          DB.run('DELETE FROM dealers WHERE id=?', [del.dataset.del]); App.toast('Đã xoá đại lý', 'success'); draw();
        }
      }
    });
  }
  function dealerEditor(id, after) {
    const d = id ? DB.get('SELECT * FROM dealers WHERE id=?', [id]) : { name: 'Mercedes-Benz ', city: '', address: '', phone: '', hours: 'Thứ 2 – Chủ nhật: 8:00 – 18:00', image: '', description: '' };
    const cities = DB.all('SELECT DISTINCT city FROM dealers ORDER BY city').map((r) => r.city);
    const F = App.field;
    const v = (x) => esc(x || '');
    App.modal({
      title: id ? 'Sửa thông tin đại lý' : 'Thêm đại lý mới',
      body: `<form id="dealer-form" novalidate><div class="form-grid">
        ${F('Tên đại lý', `<input class="input" name="name" value="${v(d.name)}">`, true, 'full')}
        ${F('Tỉnh/thành phố', `<input class="input" name="city" list="city-list" value="${v(d.city)}"><datalist id="city-list">${cities.map((c) => `<option value="${esc(c)}">`).join('')}</datalist>`)}
        ${F('Số điện thoại', `<input class="input" name="phone" value="${v(d.phone)}" placeholder="028 3822 6666">`)}
        ${F('Địa chỉ', `<input class="input" name="address" value="${v(d.address)}">`, true, 'full')}
        ${F('Giờ hoạt động', `<input class="input" name="hours" value="${v(d.hours)}">`, true, 'full')}
        ${F('URL hình ảnh', `<input class="input" name="image" value="${d.image && d.image.startsWith('art:') ? '' : v(d.image)}" placeholder="Để trống để dùng ảnh minh hoạ tự động">`, false, 'full')}
        ${F('Giới thiệu', `<textarea class="textarea" name="description">${v(d.description)}</textarea>`, false, 'full')}
      </div></form>`,
      footer: '<button class="btn btn-outline btn-sm" data-close>Huỷ</button><button class="btn btn-dark btn-sm" type="submit" form="dealer-form">Lưu đại lý</button>',
      onOpen: (el, m) => {
        const form = $('#dealer-form', el);
        App.clearErrorsOnInput(form);
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const ok = App.validateForm(form, {
            name: [R.required('tên đại lý'), (x) => (x.trim().length >= 4 ? '' : 'Tên đại lý quá ngắn.')], city: [R.required('tỉnh/thành phố')],
            phone: [R.required('số điện thoại'), (x) => (/^[0-9+\s().-]{8,16}$/.test(x.trim()) ? '' : 'Số điện thoại không hợp lệ.')],
            address: [R.required('địa chỉ')], hours: [R.required('giờ hoạt động')],
            image: [(x) => (!x.trim() || /^(https?:\/\/|assets\/)/.test(x.trim()) ? '' : 'URL ảnh phải bắt đầu bằng http(s):// hoặc assets/')]
          });
          if (!ok) return;
          const g = (n) => form[n].value.trim();
          const vals = [g('name'), g('city'), g('address'), g('phone'), g('hours'), g('image') || 'art:showroom', g('description')];
          if (id) DB.run('UPDATE dealers SET name=?,city=?,address=?,phone=?,hours=?,image=?,description=? WHERE id=?', [...vals, id]);
          else DB.run('INSERT INTO dealers (name,city,address,phone,hours,image,description) VALUES (?,?,?,?,?,?,?)', vals);
          App.toast(id ? 'Đã cập nhật đại lý' : 'Đã thêm đại lý mới', 'success');
          m.close(); after();
        });
      }
    });
  }

  /* =====================================================
     DỮ LIỆU SQLITE
     ===================================================== */
  function renderData() {
    const tables = ['cars', 'car_versions', 'car_images', 'car_specs', 'dealers', 'test_drive', 'quote_requests', 'favorites'];
    const size = (localStorage.getItem('mb_sqlite_db') || '').length;
    content.innerHTML = `
      <div class="panel" style="margin-bottom:20px"><h3>Các bảng dữ liệu</h3>
        <div class="table-wrap" style="border:0"><table class="atable"><thead><tr><th>Bảng</th><th>Số bản ghi</th><th>Mô tả</th></tr></thead><tbody>
        ${tables.map((t) => `<tr><td><code>${t}</code></td><td>${DB.value(`SELECT COUNT(*) FROM ${t}`)}</td><td class="muted">${{ cars: 'Thông tin xe', car_versions: 'Phiên bản xe', car_images: 'Hình ảnh xe', car_specs: 'Thông số kỹ thuật & trang bị', dealers: 'Thông tin đại lý', test_drive: 'Đăng ký lái thử', quote_requests: 'Yêu cầu báo giá', favorites: 'Danh sách xe yêu thích' }[t]}</td></tr>`).join('')}
        </tbody></table></div>
        <p class="muted" style="font-size:13px;margin:12px 0 0">Cơ sở dữ liệu SQLite (sql.js) đang lưu trong LocalStorage: khoảng ${(size * 0.75 / 1024).toFixed(0)} KB.</p></div>
      <div class="data-cards">
        <div class="panel"><h3>Sao lưu</h3><p class="muted" style="font-size:14px">Tải toàn bộ cơ sở dữ liệu về máy dưới dạng file <code>.sqlite</code> – mở được bằng DB Browser for SQLite.</p><button class="btn btn-dark btn-sm" id="dl-db">Tải file .sqlite</button></div>
        <div class="panel"><h3>Khôi phục từ file</h3><p class="muted" style="font-size:14px">Nhập file <code>.sqlite</code> đã sao lưu trước đó. Dữ liệu hiện tại sẽ bị thay thế.</p><label class="btn btn-outline btn-sm">Chọn file .sqlite<input type="file" id="ul-db" accept=".sqlite,.db,application/x-sqlite3" hidden></label></div>
        <div class="panel"><h3>Dữ liệu mẫu</h3><p class="muted" style="font-size:14px">Xoá toàn bộ thay đổi và khởi tạo lại dữ liệu mẫu ban đầu.</p><button class="btn btn-danger btn-sm" id="reset-db">Khôi phục dữ liệu mẫu</button></div>
      </div>
      <div class="panel" style="margin-top:20px"><h3>Truy vấn SQL (chỉ đọc)</h3>
        <form id="sql-form" style="display:flex;gap:10px;flex-wrap:wrap"><input class="input grow" style="flex:1;min-width:240px;font-family:Consolas,monospace" id="sql" value="SELECT line, COUNT(*) AS so_mau, MIN(price) AS gia_thap_nhat FROM cars GROUP BY line ORDER BY gia_thap_nhat">
        <button class="btn btn-dark btn-sm" type="submit">Chạy</button></form>
        <div class="table-wrap" style="margin-top:14px;max-height:360px" id="sql-out"></div></div>`;

    $('#dl-db').addEventListener('click', () => { download(new Blob([DB.exportFile()], { type: 'application/x-sqlite3' }), `mercedes-benz-${App.todayISO()}.sqlite`); App.toast('Đã tạo file sao lưu', 'success'); });
    $('#ul-db').addEventListener('change', async (e) => {
      const f = e.target.files[0]; if (!f) return;
      if (!(await App.confirm(`Thay thế dữ liệu hiện tại bằng file <b>${esc(f.name)}</b>?`, 'Khôi phục'))) { e.target.value = ''; return; }
      try { DB.importFile(new Uint8Array(await f.arrayBuffer())); App.fav.sync(); App.compare.sync(); App.toast('Đã khôi phục dữ liệu từ file', 'success'); pills(); renderData(); }
      catch (err) { App.toast('File không hợp lệ: ' + esc(err.message), 'error', 5000); }
    });
    $('#reset-db').addEventListener('click', async () => {
      if (await App.confirm('Khôi phục dữ liệu mẫu? Mọi xe, đại lý, đăng ký và báo giá đã thêm/sửa sẽ bị xoá vĩnh viễn.', 'Khôi phục')) {
        DB.reset(); App.fav.sync(); App.compare.sync(); App.toast('Đã khôi phục dữ liệu mẫu', 'success'); pills(); renderData();
      }
    });
    $('#sql-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const sql = $('#sql').value.trim();
      const out = $('#sql-out');
      if (!/^(select|with|pragma\s+table_info)\b/i.test(sql) || /;\s*\S/.test(sql)) { out.innerHTML = '<p class="muted" style="padding:14px">Chỉ cho phép một câu lệnh SELECT.</p>'; return; }
      try {
        const rows = DB.all(sql);
        if (!rows.length) { out.innerHTML = '<p class="muted" style="padding:14px">Không có kết quả.</p>'; return; }
        const cols = Object.keys(rows[0]);
        out.innerHTML = `<table class="atable"><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(0, 200).map((r) => `<tr>${cols.map((c) => `<td>${esc(String(r[c] ?? 'NULL').slice(0, 120))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      } catch (err) { out.innerHTML = `<p style="padding:14px;color:var(--danger)">Lỗi: ${esc(err.message)}</p>`; }
    });
  }

  function download(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // Khởi động sau khi mọi hàm/biến đã được khai báo
  if (sessionStorage.getItem(SESSION)) showAdmin();
});
