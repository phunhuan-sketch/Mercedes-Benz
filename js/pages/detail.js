/* Trang chi tiết xe */
App.start(() => {
  const { $, $$, esc, fmt, repo, img, I } = App;
  const root = $('#detail-root');
  const id = Number(App.params().get('id'));
  const car = id ? repo.car(id) : null;

  if (!car) {
    root.innerHTML = `<section class="page-hero"><div class="container"><h1>Không tìm thấy mẫu xe</h1><p>Mẫu xe bạn tìm có thể đã bị gỡ hoặc đường dẫn không đúng.</p>
      <a class="btn btn-primary" href="cars.html">Xem tất cả mẫu xe</a></div></section>`;
    return;
  }
  document.title = `${car.name} | Mercedes-Benz`;

  const GROUPS = [['exterior', 'Ngoại thất'], ['interior', 'Nội thất'], ['cockpit', 'Khoang lái'], ['engine', car.is_electric ? 'Pin & mô-tơ' : 'Động cơ']];
  const imgs = GROUPS.map(([k, label]) => ({ k, label, list: car.images.filter((x) => x.type === k) })).filter((g) => g.list.length);
  const heroSrc = (car.images.find((x) => x.type === 'exterior') || { url: car.thumb || 'art:exterior' }).url;
  const versions = car.versions.length ? car.versions : [{ id: '', name: car.version, price: car.price, engine: car.engine, power_hp: car.power_hp, highlights: '' }];
  const p = App.params();
  let ver = versions.find((v) => v.id == p.get('version')) || versions[0];
  const S = car.specs;

  const specRows = [
    ['Động cơ', S.engine || car.engine, 'engine'], ['Dung tích xi-lanh', S.displacement], ['Công suất cực đại', S.max_power || car.power_hp + ' mã lực', 'power'],
    ['Mô-men xoắn cực đại', S.torque], ['Hộp số', S.gearbox], ['Hệ dẫn động', S.drivetrain], ['Tăng tốc 0–100 km/h', S.acceleration],
    ['Tốc độ tối đa', S.top_speed], [car.is_electric ? 'Mức tiêu thụ điện' : 'Mức tiêu thụ nhiên liệu (kết hợp)', S.consumption],
    ['Kích thước D x R x C', S.dimensions], ['Số chỗ ngồi', S.seats || car.seats + ' chỗ'], ['Nhiên liệu', car.fuel], ['Năm sản xuất', car.year]
  ];
  const features = [
    [I.chip, 'Hệ thống giải trí MBUX', S.f_mbux], [I.screen, 'Màn hình kỹ thuật số', S.f_display], [I.sound, 'Hệ thống âm thanh', S.f_audio],
    [I.steering, 'Hệ thống hỗ trợ lái', S.f_assist], [I.shield, 'Hệ thống an toàn', S.f_safety], [I.seat, 'Trang bị nội thất', S.f_interior]
  ].filter((f) => f[2]);
  // Xe tương tự: ưu tiên cùng dòng xe, sau đó cùng phân khúc có giá gần nhất
  const relatedRows = DB.all(`SELECT cars.*, (SELECT url FROM car_images i WHERE i.car_id=cars.id AND i.type='thumb' ORDER BY sort LIMIT 1) AS thumb
     FROM cars WHERE id != ? AND (line = ? OR segment = ?) ORDER BY CASE WHEN line = ? THEN 0 ELSE 1 END, ABS(price - ?) LIMIT 3`,
  [car.id, car.line, car.segment, car.line, car.price]);

  root.innerHTML = `
  <section class="detail-hero">
    <div class="container">
      <div class="breadcrumb"><a href="index.html">Trang chủ</a><span>/</span><a href="cars.html">Dòng xe</a><span>/</span><a href="cars.html?line=${encodeURIComponent(car.line)}">${esc(car.line)}</a><span>/</span>${esc(car.name)}</div>
      <div class="detail-top">
        <div class="detail-image"><img src="${img(heroSrc, car, 'exterior')}" data-car="${car.id}" alt="${esc(car.name)}" id="hero-img"></div>
        <div class="detail-info">
          <span class="eyebrow">${esc(car.line)} · ${esc(car.category || car.segment)}</span>
          <h1>${esc(car.name)}</h1>
          <div class="muted" style="color:var(--silver)">Phiên bản: <strong style="color:#fff" id="d-version">${esc(ver.name)}</strong></div>
          <div class="detail-price" id="d-price">${fmt.price(ver.price)}</div>
          <div style="font-size:12px;color:var(--silver)">Giá bán lẻ đề xuất tham khảo, đã gồm VAT</div>
          <div class="detail-meta">
            <span>Năm SX: <strong>${car.year}</strong></span><span>Nhiên liệu: <strong>${esc(car.fuel)}</strong></span>
            <span>Công suất: <strong id="d-hp">${ver.power_hp || car.power_hp} hp</strong></span><span>Tình trạng: <strong>${esc(car.condition)}</strong></span>
          </div>
          <p style="color:rgba(255,255,255,.78)">${esc(car.description)}</p>
          <div class="detail-actions">
            <a class="btn btn-primary" id="btn-td" href="#">Đăng ký lái thử</a>
            <button class="btn btn-ghost-light" id="btn-quote" data-quote="${car.id}" data-version="${ver.id}">Nhận báo giá</button>
            <button class="btn btn-ghost-light" data-compare="${car.id}">So sánh xe</button>
            <button class="btn btn-ghost-light" data-fav="${car.id}" data-label="1">${I.heart.replace('<svg', '<svg width="18" height="18"')}<span>Thêm vào yêu thích</span></button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <nav class="detail-nav" aria-label="Mục lục"><div class="container">
    <a href="#versions">Phiên bản</a><a href="#gallery">Thư viện ảnh</a><a href="#specs">Thông số kỹ thuật</a><a href="#features">Trang bị nổi bật</a>
    ${car.is_electric ? '<a href="#ev">Pin & sạc</a>' : ''}<a href="#related">Xe tương tự</a>
  </div></nav>

  <section class="section-sm" id="versions">
    <div class="container">
      <div class="section-head reveal"><div><h2>Chọn phiên bản</h2><p>Chọn phiên bản để cập nhật giá bán, động cơ và trang bị tương ứng.</p></div></div>
      <div class="versions" id="version-list">
        ${versions.map((v) => `<button class="version-card ${v.id === ver.id ? 'is-selected' : ''}" data-v="${v.id}" aria-pressed="${v.id === ver.id}">
          <h4>${esc(v.name)}</h4><div class="price">${fmt.price(v.price)}</div>
          <div class="muted" style="font-size:13px;margin-top:6px">${esc(v.engine || car.engine)} · ${v.power_hp || car.power_hp} hp</div>
          ${v.highlights ? `<ul>${v.highlights.split(';').filter(Boolean).map((h) => `<li>${esc(h.trim())}</li>`).join('')}</ul>` : ''}
        </button>`).join('')}
      </div>
    </div>
  </section>

  <section class="section-sm section--soft" id="gallery">
    <div class="container">
      <div class="section-head reveal"><div><h2>Thư viện hình ảnh</h2><p>Bấm vào ảnh để phóng to. Dùng phím ← → để chuyển ảnh.</p></div></div>
      <div class="gallery-tabs" id="g-tabs">${imgs.map((g, i) => `<button data-g="${i}" class="${i === 0 ? 'is-active' : ''}">${g.label} (${g.list.length})</button>`).join('')}</div>
      <div class="gallery">
        <div class="gallery-main" id="g-main">
          <img id="g-img" alt="">
          <span class="gallery-label" id="g-label"></span>
          <button class="g-nav g-prev" id="g-prev" aria-label="Ảnh trước">‹</button>
          <button class="g-nav g-next" id="g-next" aria-label="Ảnh sau">›</button>
          <button class="g-zoom" id="g-zoom">⤢ Phóng to</button>
        </div>
        <p class="photo-credit" id="g-credit"></p>
        <div class="thumbs" id="g-thumbs"></div>
      </div>
    </div>
  </section>

  <section class="section-sm" id="specs">
    <div class="container">
      <div class="section-head reveal"><div><h2>Thông số kỹ thuật</h2><p>Phiên bản <b id="spec-ver">${esc(ver.name)}</b></p></div></div>
      <div class="spec-cols">
        ${[specRows.slice(0, 7), specRows.slice(7)].map((col) => `<table class="spec-table"><tbody>${col.map((r) => `<tr><th>${r[0]}</th><td ${r[2] ? `id="spec-${r[2]}"` : ''}>${esc(r[1] || '—')}</td></tr>`).join('')}</tbody></table>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--dark" id="features">
    <div class="container">
      <div class="section-head reveal"><div><span class="eyebrow">Trang bị</span><h2>Trang bị nổi bật</h2></div></div>
      <div class="feature-grid">${features.map((f, i) => `<div class="feature reveal reveal-delay-${i % 3}">${f[0]}<h4>${f[1]}</h4><p>${esc(f[2])}</p></div>`).join('')}</div>
    </div>
  </section>

  ${car.is_electric ? `<section class="section-sm" id="ev"><div class="container">
    <div class="section-head reveal"><div><span class="eyebrow" style="color:var(--accent)">Mercedes-EQ</span><h2>Pin & sạc</h2></div></div>
    <div class="ev-panel">
      <div class="ev-stat"><strong>${car.range_km || '—'} km</strong><span>Quãng đường (WLTP)</span></div>
      <div class="ev-stat"><strong>${car.battery_kwh || '—'} kWh</strong><span>Dung lượng pin khả dụng</span></div>
      <div class="ev-stat"><strong>${car.power_hp} hp</strong><span>Công suất</span></div>
      <div class="ev-stat"><strong>${esc((car.charge_time || '').split('·')[0].replace(/^DC\s*/, 'DC ').trim() || '—')}</strong><span>Sạc nhanh</span></div>
    </div>
    <p class="muted" style="margin-top:18px">Thời gian sạc: ${esc(car.charge_time || '')}<br>Công nghệ nổi bật: ${esc(car.ev_tech || '')}</p>
  </div></section>` : ''}

  <section class="section-sm section--soft" id="related">
    <div class="container">
      <div class="section-head reveal"><div><h2>Mẫu xe tương tự</h2></div><a class="link-arrow" href="cars.html?segment=${encodeURIComponent(car.segment)}">Xem thêm ${esc(car.segment)}</a></div>
      <div class="grid grid-3">${relatedRows.map((c) => App.carCard(c, { cls: 'reveal' })).join('')}</div>
    </div>
  </section>`;

  /* ----- Version selection ----- */
  const tdBtn = $('#btn-td');
  const updateVersion = (v, animate) => {
    ver = v;
    $('#d-version').textContent = v.name;
    $('#d-price').textContent = fmt.price(v.price);
    $('#d-hp').textContent = (v.power_hp || car.power_hp) + ' hp';
    $('#spec-ver').textContent = v.name;
    $('#spec-engine').textContent = v.engine || car.engine;
    $('#spec-power').textContent = (v.power_hp || car.power_hp) + ' mã lực';
    $('#btn-quote').dataset.version = v.id;
    tdBtn.href = `test-drive.html?car=${car.id}&version=${v.id}`;
    $$('.version-card').forEach((b) => { const on = b.dataset.v == v.id; b.classList.toggle('is-selected', on); b.setAttribute('aria-pressed', on); });
    if (animate) {
      const pr = $('#d-price'); pr.classList.remove('flash'); void pr.offsetWidth; pr.classList.add('flash');
      const u = new URL(location.href); u.searchParams.set('version', v.id); history.replaceState(null, '', u);
      App.toast(`Đã chọn phiên bản <b>${esc(v.name)}</b> – ${fmt.price(v.price)}`, 'info', 2200);
    }
  };
  $('#version-list').addEventListener('click', (e) => {
    const b = e.target.closest('.version-card'); if (!b) return;
    const v = versions.find((x) => String(x.id) === b.dataset.v);
    if (v && v.id !== ver.id) updateVersion(v, true);
  });
  updateVersion(ver, false);

  /* ----- Gallery & lightbox ----- */
  let g = 0, k = 0;
  const gImg = $('#g-img'), gThumbs = $('#g-thumbs');
  const cur = () => imgs[g].list[k];
  const srcOf = (x) => img(x.url, car, x.type);
  function showGallery() {
    if (!imgs.length) return;
    const it = cur();
    gImg.style.opacity = 0;
    setTimeout(() => { gImg.src = srcOf(it); gImg.alt = `${car.name} – ${it.caption || imgs[g].label}`; gImg.dataset.car = car.id; gImg.dataset.type = it.type; gImg.dataset.fallback = ''; gImg.style.opacity = 1; }, 120);
    $('#g-label').textContent = `${imgs[g].label} · ${k + 1}/${imgs[g].list.length}`;
    $('#g-credit').innerHTML = [esc(it.caption), App.creditHTML(it.url)].filter(Boolean).join(' · ');
    gThumbs.innerHTML = imgs[g].list.map((x, i) => `<button class="${i === k ? 'is-active' : ''}" data-k="${i}" aria-label="Ảnh ${i + 1}"><img src="${srcOf(x)}" data-car="${car.id}" data-type="${x.type}" alt="" loading="lazy"></button>`).join('');
    $$('#g-tabs button').forEach((b) => b.classList.toggle('is-active', +b.dataset.g === g));
    const single = imgs[g].list.length < 2;
    $('#g-prev').classList.toggle('hidden', single); $('#g-next').classList.toggle('hidden', single);
  }
  const step = (d) => { const n = imgs[g].list.length; k = (k + d + n) % n; showGallery(); if (lb.classList.contains('is-open')) showLb(); };
  $('#g-tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { g = +b.dataset.g; k = 0; showGallery(); } });
  gThumbs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { k = +b.dataset.k; showGallery(); } });
  $('#g-prev').addEventListener('click', (e) => { e.stopPropagation(); step(-1); });
  $('#g-next').addEventListener('click', (e) => { e.stopPropagation(); step(1); });

  const lb = $('#lightbox'), stage = $('#lb-stage'), lbImg = $('#lb-img');
  function showLb() { lbImg.src = srcOf(cur()); const it = cur(), cr = CarPhotos.credit(it.url); $('#lb-caption').textContent = `${car.name} · ${it.caption || imgs[g].label} ${k + 1}/${imgs[g].list.length}${cr ? ` · Ảnh: ${cr.author}, ${cr.license}` : ''} — bấm vào ảnh để phóng to`; stage.classList.remove('is-zoomed'); lbImg.style.transformOrigin = 'center'; }
  const openLb = () => { showLb(); lb.classList.add('is-open'); document.body.classList.add('no-scroll'); };
  const closeLb = () => { lb.classList.remove('is-open'); document.body.classList.remove('no-scroll'); };
  $('#g-main').addEventListener('click', openLb);
  $('#hero-img').addEventListener('click', () => { g = 0; k = 0; showGallery(); openLb(); });
  $('#hero-img').style.cursor = 'zoom-in';
  $('#lb-close').addEventListener('click', closeLb);
  $('#lb-prev').addEventListener('click', () => step(-1));
  $('#lb-next').addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  stage.addEventListener('click', (e) => {
    if (e.target !== lbImg) { closeLb(); return; }
    const r = lbImg.getBoundingClientRect();
    lbImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    stage.classList.toggle('is-zoomed');
  });
  stage.addEventListener('mousemove', (e) => {
    if (!stage.classList.contains('is-zoomed')) return;
    const r = stage.getBoundingClientRect();
    lbImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });
  showGallery();

  /* ----- Sticky nav highlight ----- */
  const links = $$('.detail-nav a');
  const obs = new IntersectionObserver((en) => en.forEach((x) => {
    if (x.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + x.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => { const s = document.getElementById(a.getAttribute('href').slice(1)); if (s) obs.observe(s); });
});
