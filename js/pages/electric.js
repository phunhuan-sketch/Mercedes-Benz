/* Trang xe điện Mercedes-EQ */
App.start(() => {
  const { $, $$, esc, fmt, repo, thumb, I } = App;
  const SORT = { price_asc: 'cars.price ASC', price_desc: 'cars.price DESC', range_desc: 'cars.range_km DESC', power_desc: 'cars.power_hp DESC' };
  const maxRange = DB.value('SELECT MAX(range_km) FROM cars WHERE is_electric = 1') || 0;
  $('#max-range').textContent = maxRange + ' km';

  function render() {
    const body = $('input[name="body"]:checked').value;
    const rows = repo.cars('cars.is_electric = 1' + (body ? ' AND cars.segment = ?' : ''), body ? [body] : [], SORT[$('#ev-sort').value]);
    $('#ev-list').innerHTML = rows.length ? rows.map((c) => {
      const spec = DB.get('SELECT consumption FROM car_specs WHERE car_id = ?', [c.id]) || {};
      return `<article class="ev-card reveal">
        <div style="position:relative;background:#09090a;display:flex;align-items:center"><a class="car-media" style="display:block;width:100%" href="car-detail.html?id=${c.id}"><img src="${thumb(c)}" data-car="${c.id}" alt="${esc(c.name)}" loading="lazy">
          <div class="car-tags"><span class="tag tag-ev">EQ · Điện</span>${c.seats >= 7 ? '<span class="tag">7 chỗ</span>' : ''}</div></a>
        <button class="fav-btn" data-fav="${c.id}" aria-label="Yêu thích">${I.heart}</button></div>
        <div class="ev-card-body">
          <div class="car-line">${esc(c.line)} · ${esc(c.category || c.segment)}</div>
          <h3><a href="car-detail.html?id=${c.id}">${esc(c.name)}</a></h3>
          <div class="car-price"><small>Giá tham khảo</small>${fmt.price(c.price)}</div>
          <div class="ev-stats">
            <div><strong>${c.range_km} km</strong>Quãng đường (WLTP)</div>
            <div><strong>${c.battery_kwh} kWh</strong>Dung lượng pin</div>
            <div><strong>${c.power_hp} hp</strong>Công suất</div>
            <div><strong>${esc(spec.consumption || '—')}</strong>Tiêu thụ điện</div>
          </div>
          <div><div class="muted" style="font-size:12px;margin-bottom:6px">Quãng đường so với mẫu xa nhất</div><div class="range-bar"><i data-w="${Math.round((c.range_km / maxRange) * 100)}"></i></div></div>
          <div class="ev-tech">${I.bolt.replace('<svg', '<svg width="14" height="14" stroke="currentColor" style="display:inline;vertical-align:-2px"')} <b>Thời gian sạc:</b> ${esc(c.charge_time)}</div>
          <div class="ev-tech"><b>Công nghệ nổi bật:</b> ${esc(c.ev_tech)}</div>
          <div class="car-actions">
            <a class="btn btn-dark btn-sm" href="car-detail.html?id=${c.id}">Xem chi tiết</a>
            <a class="btn btn-outline btn-sm" href="test-drive.html?car=${c.id}">Lái thử</a>
            <button class="btn btn-outline btn-sm compare-toggle" data-compare="${c.id}">So sánh xe</button>
          </div>
        </div></article>`;
    }).join('') : `<div class="empty-state">${I.bolt}<h3>Chưa có mẫu xe điện phù hợp</h3></div>`;
    App.refreshBadges();
    App.reveal($('#ev-list'));
    setTimeout(() => $$('.range-bar i').forEach((i) => { i.style.width = i.dataset.w + '%'; }), 300);
  }
  $('#ev-filter').addEventListener('change', render);
  $('#ev-sort').addEventListener('change', render);
  render();

  /* ----- Calculator ----- */
  function calc() {
    const km = Math.max(0, +$('#km').value || 0), price = Math.max(0, +$('#kwh-price').value || 0), fuel = Math.max(0, +$('#fuel-price').value || 0);
    const gas = (km / 100) * 8 * fuel;
    const rows = DB.all('SELECT c.id, c.name, s.consumption FROM cars c JOIN car_specs s ON s.car_id = c.id WHERE c.is_electric = 1 ORDER BY c.price');
    $('#calc-table').innerHTML = `<thead><tr><th>Mẫu xe</th><th>Tiêu thụ</th><th>Điện năng/tháng</th><th>Chi phí sạc/tháng</th><th>Tiết kiệm so với xe xăng</th></tr></thead><tbody>` +
      rows.map((r) => {
        const kwh100 = parseFloat(String(r.consumption).replace(',', '.')) || 18;
        const kwh = (km / 100) * kwh100;
        const cost = kwh * price;
        return `<tr><td><a href="car-detail.html?id=${r.id}">${esc(r.name)}</a></td><td>${esc(r.consumption)}</td><td>${Math.round(kwh).toLocaleString('vi-VN')} kWh</td>
          <td><b>${Math.round(cost).toLocaleString('vi-VN')} ₫</b></td><td style="color:var(--success)">${Math.round(gas - cost).toLocaleString('vi-VN')} ₫</td></tr>`;
      }).join('') + '</tbody>';
  }
  $('#calc-form').addEventListener('input', calc);
  $('#calc-form').addEventListener('submit', (e) => e.preventDefault());
  calc();
});
