/* Trang chủ */
App.start(() => {
  const { $, $$, esc, fmt, repo, thumb, img, I } = App;
  const photo = CarPhotos.path; // ảnh theo số trong photos.js

  /* ---------- Banner chuyển ảnh ---------- */
  const slides = [
    { img: photo(65), cap: 'Mercedes-AMG GT 63 4MATIC+ Coupé' },
    { img: photo(76), cap: 'Mercedes-AMG G 63' },
    { img: photo(71), cap: 'Mercedes-AMG SL 43' },
    { img: photo(22), cap: 'Mercedes-Benz S 450 4MATIC' }
  ];
  const host = $('#hero-slides'), dots = $('#hero-dots'), cap = $('#hero-caption');
  host.innerHTML = slides.map((s, i) => `<div class="hero-slide" style="background-image:url('${s.img}')" role="img" aria-label="${esc(s.cap)}" data-i="${i}"></div>`).join('');
  dots.innerHTML = slides.map((s, i) => `<button aria-label="Ảnh ${i + 1}" data-i="${i}"></button>`).join('');
  let cur = -1, timer;
  const go = (i) => {
    cur = (i + slides.length) % slides.length;
    $$('.hero-slide', host).forEach((el, k) => el.classList.toggle('is-active', k === cur));
    $$('button', dots).forEach((el, k) => el.classList.toggle('is-active', k === cur));
    cap.textContent = slides[cur].cap;
    clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000);
  };
  dots.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  $('#hero-prev').addEventListener('click', () => go(cur - 1));
  $('#hero-next').addEventListener('click', () => go(cur + 1));
  go(0);

  /* ---------- Dòng xe ---------- */
  const lineGrid = $('#line-grid');
  lineGrid.innerHTML = Seed.LINES.map((L, idx) => {
    const ph = L.lines.map(() => '?').join(',');
    const cars = repo.cars(`cars.line IN (${ph})`, L.lines, 'cars.is_featured DESC, cars.price ASC');
    if (!cars.length) return '';
    const rep = cars[0];
    const minP = Math.min(...cars.map((c) => c.price));
    const hps = cars.map((c) => c.power_hp || 0);
    const fuels = [...new Set(cars.map((c) => c.fuel))].join(' / ');
    return `<article class="car-card line-card reveal reveal-delay-${idx % 4}">
      <a class="car-media" href="car-detail.html?id=${rep.id}"><img src="${thumb(rep)}" data-car="${rep.id}" alt="${esc(L.name)}" width="600" height="400" loading="lazy">
        <div class="car-tags"><span class="tag">${cars.length} mẫu</span></div></a>
      <div class="car-body">
        <div class="car-line">${esc(L.segment)}</div>
        <h3 class="car-title">${esc(L.name)}</h3>
        <div class="line-meta">
          <div><span>Giá tham khảo từ</span>${fmt.short(minP)}</div>
          <div><span>Công suất</span>${Math.min(...hps)}${Math.max(...hps) !== Math.min(...hps) ? '–' + Math.max(...hps) : ''} hp</div>
          <div><span>Loại động cơ</span>${esc(fuels)}</div>
          <div><span>Phân khúc</span>${esc([...new Set(cars.map((c) => c.segment))].join(', '))}</div>
        </div>
        <div class="car-actions">
          <a class="btn btn-dark btn-sm" href="car-detail.html?id=${rep.id}">Khám phá ngay</a>
          <a class="btn btn-outline btn-sm" href="cars.html?line=${encodeURIComponent(L.lines.join(','))}">Tất cả mẫu</a>
        </div>
      </div></article>`;
  }).join('');

  /* ---------- Xe nổi bật ---------- */
  let featured = repo.cars('cars.is_featured = 1', [], 'cars.price ASC').slice(0, 4);
  if (featured.length < 4) featured = featured.concat(repo.cars('cars.is_featured = 0', [], 'cars.price DESC').slice(0, 4 - featured.length));
  $('#featured-grid').innerHTML = featured.map((c, i) => App.carCard(c, { cls: `reveal reveal-delay-${i}` })).join('');

  /* ---------- Công nghệ ---------- */
  const sCar = repo.cars("cars.line='S-Class'")[0];
  const eCar = repo.cars("cars.line='EQS'")[0];
  // Ảnh thứ n thuộc một loại của mẫu xe; không có thì dùng ảnh render
  const carPhoto = (car, type, art, n = 0) => {
    if (!car) return photo(20);
    const list = repo.car(car.id).images.filter((x) => x.type === type);
    return img((list[n] || list[0] || { url: art }).url, car);
  };
  const techs = [
    ['Mercedes-Benz Intelligent Drive', 'Tập hợp các hệ thống hỗ trợ lái bán tự động: giữ khoảng cách DISTRONIC, đánh lái chủ động, chuyển làn tự động và phanh khẩn cấp. Xe "nhìn" xung quanh bằng radar, camera và cảm biến siêu âm để chủ động bảo vệ bạn.', photo(106)],
    ['Hệ thống MBUX', 'Mercedes-Benz User Experience – hệ thống thông tin giải trí trí tuệ nhân tạo, hiểu giọng nói tự nhiên với "Hey Mercedes", học thói quen người lái và hỗ trợ Head-up Display thực tế tăng cường.', carPhoto(sCar, 'cockpit', 'art:cockpit')],
    ['Công nghệ an toàn chủ động', 'PRE-SAFE® dự đoán va chạm, căng đai, đóng cửa sổ và phát "âm hồng" bảo vệ thính giác. Active Brake Assist, Blind Spot Assist, túi khí hàng ghế sau giúp mọi hành trình an tâm.', photo(42)],
    ['Công nghệ động cơ điện EQ', 'Nền tảng điện EVA2 với pin dung lượng lớn đến 108 kWh, sạc nhanh DC 200 kW, phục hồi năng lượng thông minh và quãng đường đến 769 km cho một lần sạc.', carPhoto(eCar, 'exterior', 'art:engine', 4)],
    ['Hệ thống hỗ trợ lái xe thông minh', 'Camera 360°, đỗ xe tự động INTELLIGENT PARK PILOT, nắp ca-pô trong suốt cho xe SUV, đánh lái bánh sau đến 10° giúp quay đầu dễ dàng như một chiếc xe nhỏ gọn.', photo(114)]
  ];
  const list = $('#tech-list'), timg = $('#tech-img');
  list.innerHTML = techs.map((t, i) => `<li class="tech-item ${i === 0 ? 'is-open' : ''}"><button aria-expanded="${i === 0}" data-i="${i}"><span><span class="num">0${i + 1}</span>${esc(t[0])}</span></button><div class="tech-desc"><p>${esc(t[1])}</p></div></li>`).join('');
  timg.src = techs[0][2];
  list.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('.tech-item', list).forEach((li) => { li.classList.remove('is-open'); $('button', li).setAttribute('aria-expanded', 'false'); });
    b.parentElement.classList.add('is-open'); b.setAttribute('aria-expanded', 'true');
    timg.style.opacity = 0;
    setTimeout(() => { timg.src = techs[+b.dataset.i][2]; timg.style.opacity = 1; }, 250);
  });

  /* ---------- Dịch vụ ---------- */
  const services = [
    [I.steering, 'Đăng ký lái thử', 'Đặt lịch trải nghiệm mẫu xe yêu thích tại đại lý gần nhất, hoàn toàn miễn phí.', 'test-drive.html', 'Đặt lịch ngay'],
    [I.store, 'Tìm đại lý', `${App.repo.dealers().length} đại lý và xưởng dịch vụ ủy quyền trên toàn quốc.`, 'dealers.html', 'Tìm đại lý'],
    [I.wrench, 'Dịch vụ bảo dưỡng', 'Bảo dưỡng định kỳ với phụ tùng chính hãng và kỹ thuật viên được đào tạo bởi Mercedes-Benz.', '#maintenance', 'Xem gói bảo dưỡng'],
    [I.support, 'Hỗ trợ khách hàng', 'Hỗ trợ 24/7, cứu hộ khẩn cấp, tư vấn tài chính và bảo hiểm.', '#support', 'Liên hệ hỗ trợ']
  ];
  $('#service-grid').innerHTML = services.map((s, i) => `<a class="service-card reveal reveal-delay-${i}" href="${s[3]}" ${s[3].startsWith('#') ? `data-service="${s[3].slice(1)}"` : ''}>
      ${s[0]}<h3>${s[1]}</h3><p>${s[2]}</p><span class="link-arrow">${s[4]}</span></a>`).join('');
  $('#service-grid').addEventListener('click', (e) => {
    const a = e.target.closest('[data-service]'); if (!a) return;
    e.preventDefault();
    if (a.dataset.service === 'maintenance') {
      App.modal({
        title: 'Dịch vụ bảo dưỡng',
        body: `<p class="muted" style="margin-top:0">Lịch bảo dưỡng định kỳ theo hệ thống ASSYST PLUS – xe tự nhắc khi đến hạn.</p>
          <table class="spec-table"><tbody>
          <tr><th>Bảo dưỡng A</th><td>Mỗi 10.000 km hoặc 1 năm: thay dầu, lọc dầu, kiểm tra 40 hạng mục.</td></tr>
          <tr><th>Bảo dưỡng B</th><td>Mỗi 20.000 km hoặc 2 năm: thêm lọc gió điều hoà, dầu phanh, cập nhật phần mềm.</td></tr>
          <tr><th>Xe điện Mercedes-EQ</th><td>Kiểm tra pin cao áp, hệ thống làm mát, lọc HEPA mỗi 25.000 km hoặc 2 năm.</td></tr>
          <tr><th>Bảo hành</th><td>3 năm không giới hạn km; pin cao áp 8 năm hoặc 160.000 km.</td></tr></tbody></table>`,
        footer: '<button class="btn btn-outline btn-sm" data-close>Đóng</button><a class="btn btn-dark btn-sm" href="dealers.html">Chọn đại lý dịch vụ</a>'
      });
    } else {
      App.modal({
        title: 'Hỗ trợ khách hàng',
        body: `<div class="account-menu">
          <a href="tel:18001234"><span>📞 Hotline tư vấn & hỗ trợ (demo)</span><span>1800 1234</span></a>
          <a href="mailto:tuvan@mercedes-demo.vn"><span>✉ Email hỗ trợ</span><span>tuvan@mercedes-demo.vn</span></a>
          <a href="dealers.html"><span>📍 Đại lý gần bạn</span><span>Xem bản đồ</span></a>
          <a href="#" data-quote=""><span>💬 Yêu cầu báo giá & tư vấn tài chính</span><span>Gửi yêu cầu</span></a></div>
          <p class="notice" style="margin-top:18px">Hotline và email là thông tin minh hoạ của bản demo.</p>`
      });
    }
  });

  $('#ev-cta').style.backgroundImage = `url('${photo(104)}')`;
});
