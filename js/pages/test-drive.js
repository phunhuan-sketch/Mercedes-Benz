/* Trang đăng ký lái thử */
App.start(() => {
  const { $, $$, esc, fmt, repo, thumb, R } = App;
  const form = $('#td-form');
  const p = App.params();
  const SLOTS = ['08:00 – 09:30', '09:30 – 11:00', '13:30 – 15:00', '15:00 – 16:30'];
  const MY_KEY = 'mb_my_test_drives';
  const dealers = repo.dealers();
  const cars = repo.cars('', [], 'cars.line, cars.price');

  /* ----- Options ----- */
  form.city.innerHTML = '<option value="">Chọn tỉnh/thành phố</option>' + repo.cities().map((c) => `<option>${esc(c)}</option>`).join('');
  const lines = [...new Set(cars.map((c) => c.line))];
  form.car_id.innerHTML = '<option value="">Chọn mẫu xe</option>' + lines.map((l) => `<optgroup label="${esc(l)}">${cars.filter((c) => c.line === l).map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</optgroup>`).join('');
  $('#slots').innerHTML = SLOTS.map((s) => `<label class="chip"><input type="radio" name="slot" value="${s}"><span>${s}</span></label>`).join('');

  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const maxD = new Date(); maxD.setDate(maxD.getDate() + 60);
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  form.drive_date.min = iso(tomorrow); form.drive_date.max = iso(maxD);

  function fillDealers(selected) {
    const list = form.city.value ? dealers.filter((d) => d.city === form.city.value) : dealers;
    form.dealer_id.innerHTML = `<option value="">${form.city.value ? 'Chọn đại lý' : 'Chọn đại lý (hoặc chọn tỉnh/thành trước)'}</option>` +
      list.map((d) => `<option value="${d.id}" ${d.id == selected ? 'selected' : ''}>${esc(d.name)}</option>`).join('');
    if (list.length === 1) form.dealer_id.value = list[0].id;
  }
  function fillVersions(selected) {
    const vs = form.car_id.value ? repo.versions(form.car_id.value) : [];
    form.version_id.innerHTML = '<option value="">Chọn phiên bản</option>' + vs.map((v) => `<option value="${v.id}" ${v.id == selected ? 'selected' : ''}>${esc(v.name)} – ${fmt.short(v.price)}</option>`).join('');
    if (!selected && vs[0]) form.version_id.value = vs[0].id;
  }

  /* ----- Prefill from URL ----- */
  let carId = p.get('car');
  if (!carId && p.get('fuel') === 'dien') { const ev = cars.find((c) => c.is_electric); carId = ev && ev.id; }
  if (carId && cars.some((c) => c.id == carId)) form.car_id.value = carId;
  fillVersions(p.get('version'));
  const pd = dealers.find((d) => d.id == p.get('dealer'));
  if (pd) form.city.value = pd.city;
  fillDealers(pd && pd.id);

  /* ----- Summary ----- */
  function summary() {
    const car = cars.find((c) => c.id == form.car_id.value);
    const imgEl = $('#sum-img');
    imgEl.src = car ? thumb(car) : CarArt.resolve('art:exterior', { name: 'Chọn mẫu xe', body: 'sedan', color: '#3a3b3f' });
    if (car) imgEl.dataset.car = car.id;
    $('#sum-name').textContent = car ? car.name : 'Chưa chọn xe';
    const vOpt = form.version_id.selectedOptions[0];
    $('#sum-ver').textContent = vOpt && vOpt.value ? vOpt.text.split(' – ')[0] : '—';
    const v = vOpt && vOpt.value ? DB.get('SELECT price FROM car_versions WHERE id=?', [vOpt.value]) : null;
    $('#sum-price').textContent = v ? 'Giá tham khảo: ' + fmt.price(v.price) : '';
    const d = dealers.find((x) => x.id == form.dealer_id.value);
    $('#sum-dealer').textContent = d ? d.name : '—';
    $('#sum-date').textContent = form.drive_date.value ? fmt.date(form.drive_date.value) : '—';
    $('#sum-slot').textContent = form.time_slot.value || '—';
  }

  form.city.addEventListener('change', () => { fillDealers(); summary(); });
  form.car_id.addEventListener('change', () => { fillVersions(); summary(); });
  form.addEventListener('change', (e) => {
    if (e.target.name === 'slot') { form.time_slot.value = e.target.value; const f = form.time_slot.closest('.field'); f.classList.remove('has-error'); $('.field-error', f).textContent = ''; }
    summary();
  });
  form.addEventListener('reset', () => setTimeout(() => { form.time_slot.value = ''; fillDealers(); fillVersions(); summary(); $$('.field.has-error', form).forEach((f) => { f.classList.remove('has-error'); $('.field-error', f).textContent = ''; }); }, 0));
  App.clearErrorsOnInput(form);
  summary();

  /* ----- Submit ----- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = App.validateForm(form, {
      full_name: [R.required('họ và tên'), R.name],
      phone: [R.required('số điện thoại'), R.phone],
      email: [R.required('email'), R.email],
      city: [R.select('tỉnh/thành phố')],
      dealer_id: [R.select('đại lý')],
      car_id: [R.select('dòng xe')],
      version_id: [R.select('phiên bản')],
      drive_date: [R.select('ngày lái thử'), (v) => (v < form.drive_date.min ? 'Ngày lái thử phải từ ngày mai trở đi.' : v > form.drive_date.max ? 'Chỉ nhận đăng ký trong vòng 60 ngày tới.' : '')],
      time_slot: [R.select('khung giờ')],
      agree: [() => (form.agree.checked ? '' : 'Vui lòng đồng ý để chúng tôi liên hệ xác nhận.')]
    });
    if (!ok) { App.toast('Vui lòng kiểm tra lại các trường được đánh dấu.', 'error'); return; }

    const phone = form.phone.value.replace(/[\s.-]/g, '');
    const dup = DB.get('SELECT id FROM test_drive WHERE phone = ? AND drive_date = ? AND time_slot = ?', [phone, form.drive_date.value, form.time_slot.value]);
    if (dup) { App.toast(`Số điện thoại này đã đăng ký khung giờ ${esc(form.time_slot.value)} ngày ${fmt.date(form.drive_date.value)} (mã #LT${String(dup.id).padStart(5, '0')}).`, 'error', 5000); return; }

    const car = cars.find((c) => c.id == form.car_id.value);
    const verName = form.version_id.selectedOptions[0].text.split(' – ')[0];
    const dealer = dealers.find((d) => d.id == form.dealer_id.value);
    const r = DB.run(`INSERT INTO test_drive (full_name,phone,email,city,dealer_id,car_id,version_id,car_label,drive_date,time_slot,note,status)
      VALUES (?,?,?,?,?,?,?,?,?,?,?, 'Mới')`, [form.full_name.value.trim(), phone, form.email.value.trim(), form.city.value, dealer.id, car.id,
      Number(form.version_id.value), `${car.name} – ${verName}`, form.drive_date.value, form.time_slot.value, form.note.value.trim()]);
    const mine = JSON.parse(localStorage.getItem(MY_KEY) || '[]'); mine.push(r.id); localStorage.setItem(MY_KEY, JSON.stringify(mine));

    const code = 'LT' + String(r.id).padStart(5, '0');
    App.modal({
      title: 'Đăng ký thành công',
      body: `<div class="success-box"><div class="check-circle">✓</div><h3>Cảm ơn ${esc(form.full_name.value.trim())}!</h3>
        <p class="muted">Mã đăng ký: <b>#${code}</b></p>
        <table class="spec-table" style="text-align:left"><tbody>
          <tr><th>Mẫu xe</th><td>${esc(car.name)} – ${esc(verName)}</td></tr>
          <tr><th>Đại lý</th><td>${esc(dealer.name)}<br><span class="muted" style="font-weight:400">${esc(dealer.address)}</span></td></tr>
          <tr><th>Thời gian</th><td>${fmt.date(form.drive_date.value)} · ${esc(form.time_slot.value)}</td></tr></tbody></table>
        <p class="muted" style="margin-top:14px">Tư vấn viên sẽ liên hệ qua số <b>${esc(phone)}</b> để xác nhận lịch hẹn. Vui lòng mang theo giấy phép lái xe hạng B trở lên.</p></div>`,
      footer: `<a class="btn btn-outline btn-sm" href="car-detail.html?id=${car.id}">Xem lại mẫu xe</a><button class="btn btn-dark btn-sm" data-close>Hoàn tất</button>`
    });
    App.toast('Đăng ký lái thử thành công', 'success');
    form.reset();
    renderMine();
  });

  /* ----- My bookings ----- */
  function renderMine() {
    const ids = JSON.parse(localStorage.getItem(MY_KEY) || '[]');
    if (!ids.length) return;
    const rows = DB.all(`SELECT t.*, d.name AS dealer FROM test_drive t LEFT JOIN dealers d ON d.id = t.dealer_id WHERE t.id IN (${ids.map(() => '?').join(',')}) ORDER BY t.id DESC`, ids);
    if (!rows.length) return;
    $('#my-bookings').classList.remove('hidden');
    const color = { 'Mới': 'var(--accent)', 'Đã liên hệ': 'var(--warn)', 'Hoàn thành': 'var(--success)' };
    $('#my-table').innerHTML = '<thead><tr><th>Mã</th><th>Mẫu xe</th><th>Đại lý</th><th>Lịch hẹn</th><th>Trạng thái</th></tr></thead><tbody>' +
      rows.map((r) => `<tr><td>#LT${String(r.id).padStart(5, '0')}</td><td>${esc(r.car_label)}</td><td>${esc(r.dealer || '—')}</td><td>${fmt.date(r.drive_date)} · ${esc(r.time_slot)}</td>
        <td><span style="color:${color[r.status] || 'inherit'};font-weight:600">● ${esc(r.status)}</span></td></tr>`).join('') + '</tbody>';
  }
  renderMine();
});
