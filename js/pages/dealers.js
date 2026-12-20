/* Trang tìm đại lý */
App.start(() => {
  const { $, esc, repo, img, I, debounce } = App;
  const q = $('#dq'), citySel = $('#dcity');
  const cities = DB.all('SELECT city, COUNT(*) AS n FROM dealers GROUP BY city ORDER BY n DESC, city');
  citySel.innerHTML = '<option value="">Tất cả tỉnh/thành phố</option>' + cities.map((c) => `<option value="${esc(c.city)}">${esc(c.city)} (${c.n})</option>`).join('');
  $('#city-chips').innerHTML = `<label class="chip"><input type="radio" name="cchip" value="" checked><span>Tất cả</span></label>` +
    cities.map((c) => `<label class="chip"><input type="radio" name="cchip" value="${esc(c.city)}"><span>${esc(c.city)}</span></label>`).join('');

  const p = App.params();
  if (p.get('city')) citySel.value = p.get('city');
  if (p.get('q')) q.value = p.get('q');

  const dirUrl = (d) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(d.address)}`;
  const dealerImg = (d) => img(d.image, { id: 'd' + d.id, name: d.name }, 'showroom');

  function render() {
    const city = citySel.value, term = q.value.trim();
    document.querySelectorAll('input[name="cchip"]').forEach((r) => { r.checked = r.value === city; });
    const where = [], args = [];
    if (city) { where.push('city = ?'); args.push(city); }
    if (term) { where.push('(name LIKE ? OR address LIKE ?)'); args.push(`%${term}%`, `%${term}%`); }
    const rows = DB.all(`SELECT * FROM dealers ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY city, name`, args);
    const u = new URLSearchParams(); if (city) u.set('city', city); if (term) u.set('q', term);
    history.replaceState(null, '', u.toString() ? '?' + u : location.pathname);
    $('#dcount').textContent = `Tìm thấy ${rows.length} đại lý`;
    $('#dealer-grid').innerHTML = rows.length ? rows.map((d) => `<article class="dealer-card reveal">
      <img src="${dealerImg(d)}" alt="${esc(d.name)}" loading="lazy">
      <div class="dealer-body">
        <div class="car-line">${esc(d.city)}</div>
        <h3>${esc(d.name)}</h3>
        <div class="dealer-line">${I.pin}<span>${esc(d.address)}</span></div>
        <div class="dealer-line">${I.phone}<a href="tel:${esc(d.phone.replace(/\s/g, ''))}">${esc(d.phone)}</a></div>
        <div class="dealer-line">${I.clock}<span>${esc(d.hours)}</span></div>
        <div class="dealer-actions">
          <button class="btn btn-dark btn-sm" data-detail="${d.id}">Xem chi tiết</button>
          <a class="btn btn-outline btn-sm" href="${dirUrl(d)}" target="_blank" rel="noopener">Chỉ đường</a>
        </div>
      </div></article>`).join('')
      : `<div class="empty-state" style="grid-column:1/-1">${I.pin}<h3>Không tìm thấy đại lý phù hợp</h3><p>Hãy thử từ khoá khác hoặc chọn "Tất cả tỉnh/thành phố".</p></div>`;
    App.reveal($('#dealer-grid'));
  }

  $('#dealer-grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-detail]'); if (!b) return;
    const d = DB.get('SELECT * FROM dealers WHERE id = ?', [b.dataset.detail]);
    const tdCount = DB.value('SELECT COUNT(*) FROM test_drive WHERE dealer_id = ?', [d.id]);
    App.modal({
      title: esc(d.name), size: 'modal-lg',
      body: `<div class="grid grid-2" style="gap:26px">
        <div><img src="${dealerImg(d)}" alt="" style="border-radius:4px;margin-bottom:16px">
          <p>${esc(d.description || '')}</p>
          <div class="dealer-line">${I.pin}<span>${esc(d.address)}</span></div>
          <div class="dealer-line">${I.phone}<a href="tel:${esc(d.phone.replace(/\s/g, ''))}">${esc(d.phone)}</a></div>
          <div class="dealer-line">${I.clock}<span>${esc(d.hours)}</span></div>
          <p class="muted" style="font-size:13px;margin-top:12px">${tdCount} lượt đăng ký lái thử tại đại lý này.</p></div>
        <div><iframe class="map-frame" style="height:100%;min-height:320px" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
          title="Bản đồ ${esc(d.name)}" src="https://www.google.com/maps?q=${encodeURIComponent(d.address)}&output=embed"></iframe></div></div>`,
      footer: `<a class="btn btn-outline btn-sm" href="${dirUrl(d)}" target="_blank" rel="noopener">Chỉ đường</a><a class="btn btn-dark btn-sm" href="test-drive.html?dealer=${d.id}">Đăng ký lái thử tại đây</a>`
    });
  });
  citySel.addEventListener('change', render);
  $('#city-chips').addEventListener('change', (e) => { citySel.value = e.target.value; render(); });
  q.addEventListener('input', debounce(render, 200));
  render();
});
