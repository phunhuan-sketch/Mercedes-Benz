/* Trang so sánh xe (tối đa 3 xe, lưu trong LocalStorage) */
App.start(() => {
  const { $, esc, fmt, repo, thumb } = App;
  const table = $('#compare-table');
  const optDiff = $('#opt-diff'), optOnly = $('#opt-only');

  // Cho phép thêm xe qua URL: compare.html?add=5
  const add = App.params().get('add');
  if (add) { App.compare.add(add); history.replaceState(null, '', location.pathname); }

  const num = (s) => { const m = String(s || '').replace(/\./g, '').replace(',', '.').match(/[\d.]+/); return m ? parseFloat(m[0]) : null; };
  const ROWS = [
    ['Giá bán tham khảo', (c) => fmt.price(c.price), 'min', (c) => c.price],
    ['Dòng xe', (c) => c.line], ['Phân khúc', (c) => `${c.segment} · ${c.category || ''}`],
    ['Phiên bản', (c) => c.version], ['Năm sản xuất', (c) => c.year],
    ['Động cơ', (c) => c.specs.engine || c.engine], ['Nhiên liệu', (c) => c.fuel],
    ['Dung tích xi-lanh', (c) => c.specs.displacement],
    ['Công suất', (c) => `${c.power_hp} mã lực`, 'max', (c) => c.power_hp],
    ['Mô-men xoắn', (c) => c.specs.torque, 'max', (c) => num(c.specs.torque)],
    ['Hộp số', (c) => c.specs.gearbox], ['Hệ dẫn động', (c) => c.specs.drivetrain],
    ['Tăng tốc 0–100 km/h', (c) => c.specs.acceleration, 'min', (c) => num(c.specs.acceleration)],
    ['Tốc độ tối đa', (c) => c.specs.top_speed, 'max', (c) => num(c.specs.top_speed)],
    ['Mức tiêu thụ', (c) => c.specs.consumption],
    ['Kích thước (D x R x C)', (c) => c.specs.dimensions], ['Số chỗ ngồi', (c) => `${c.seats} chỗ`],
    ['Quãng đường (xe điện)', (c) => (c.range_km ? c.range_km + ' km' : '—'), 'max', (c) => c.range_km],
    ['Trang bị an toàn', (c) => c.specs.f_safety], ['Hỗ trợ lái', (c) => c.specs.f_assist],
    ['Công nghệ nổi bật', (c) => c.specs.f_mbux], ['Màn hình', (c) => c.specs.f_display]
  ];

  function render() {
    const ids = App.compare.list();
    const cars = ids.map((id) => repo.car(id)).filter(Boolean);
    const all = repo.cars('', [], 'cars.line, cars.price');
    const slots = [0, 1, 2].map((i) => cars[i] || null);

    const head = `<thead><tr><th style="vertical-align:bottom">${cars.length}/3 xe được chọn</th>${slots.map((c, i) => `<td>${c
      ? `<div class="compare-slot filled"><img src="${thumb(c)}" data-car="${c.id}" alt="${esc(c.name)}"><h3>${esc(c.name)}</h3>
           <div class="muted" style="font-size:13px">${esc(c.version)}</div>
           <div style="display:flex;gap:8px;margin-top:auto"><a class="btn btn-dark btn-sm" style="flex:1" href="car-detail.html?id=${c.id}">Chi tiết</a>
           <button class="btn btn-outline btn-sm" data-remove="${c.id}" aria-label="Xoá ${esc(c.name)} khỏi so sánh">Xoá</button></div></div>`
      : `<div class="compare-slot"><div class="empty">${App.I.car.replace('<svg', '<svg width="44" height="44" style="margin:0 auto 10px;color:#a7a9ac"')}<div>Vị trí ${i + 1}<br>Chọn xe để so sánh</div></div>
           <select class="select" data-slot="${i}" aria-label="Chọn xe cho vị trí ${i + 1}"><option value="">+ Thêm xe</option>
           ${all.filter((x) => !ids.includes(x.id)).map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></div>`}</td>`).join('')}</tr></thead>`;

    if (!cars.length) {
      table.innerHTML = head + `<tbody><tr><td colspan="4"><div class="empty-state">${App.I.compare}<h3>Chưa có xe nào trong danh sách so sánh</h3>
        <p>Chọn xe ở các ô phía trên hoặc bấm "So sánh xe" trên trang danh sách xe.</p><a class="btn btn-dark btn-sm" href="cars.html">Chọn xe từ danh sách</a></div></td></tr></tbody>`;
      return;
    }

    const body = ROWS.map(([label, get, best, val]) => {
      const values = slots.map((c) => (c ? String(get(c) ?? '—') : ''));
      const filled = values.filter((v, i) => slots[i]);
      const diff = filled.length > 1 && new Set(filled).size > 1;
      if (optOnly.checked && !diff && filled.length > 1) return '';
      let bestIdx = -1;
      if (best && filled.length > 1) {
        const nums = slots.map((c) => (c ? val(c) : null));
        const valid = nums.filter((n) => n != null && !isNaN(n));
        if (valid.length > 1) {
          const target = best === 'min' ? Math.min(...valid) : Math.max(...valid);
          if (valid.filter((n) => n === target).length === 1) bestIdx = nums.indexOf(target);
        }
      }
      return `<tr class="${diff && optDiff.checked ? 'is-diff' : ''}"><th>${label}</th>${values.map((v, i) => `<td class="${i === bestIdx ? 'best' : ''}">${slots[i] ? esc(v || '—') : ''}</td>`).join('')}</tr>`;
    }).join('');
    table.innerHTML = head + `<tbody>${body || '<tr><td colspan="4" class="muted">Các xe đã chọn có thông số giống nhau.</td></tr>'}</tbody>`;
  }

  table.addEventListener('change', (e) => {
    const s = e.target.closest('select[data-slot]');
    if (s && s.value) {
      if (App.compare.add(s.value)) App.toast('Đã thêm xe vào so sánh', 'success');
      render();
    }
  });
  table.addEventListener('click', (e) => {
    const b = e.target.closest('[data-remove]');
    if (b) { App.compare.remove(b.dataset.remove); App.toast('Đã xoá xe khỏi danh sách so sánh', 'info'); render(); }
  });
  optDiff.addEventListener('change', render);
  optOnly.addEventListener('change', render);
  $('#clear-compare').addEventListener('click', async () => {
    if (!App.compare.list().length) { App.toast('Danh sách so sánh đang trống', 'info'); return; }
    if (await App.confirm('Xoá tất cả xe khỏi danh sách so sánh?', 'Xoá tất cả')) { App.compare.clear(); render(); App.toast('Đã xoá danh sách so sánh', 'info'); }
  });
  render();
});
