/* Trang danh sách xe yêu thích (LocalStorage + bảng favorites) */
App.start(() => {
  const { $, esc, fmt, repo, thumb, I } = App;
  const list = $('#fav-list');

  function render() {
    const ids = App.fav.list();
    const cars = ids.map((id) => repo.cars('cars.id = ?', [id])[0]).filter(Boolean);
    $('#fav-count').textContent = cars.length ? `${cars.length} mẫu xe trong danh sách quan tâm` : '';
    $('#fav-compare').disabled = cars.length < 2;
    $('#fav-clear').disabled = !cars.length;
    list.innerHTML = cars.length ? cars.map((c) => `<article class="fav-item reveal" data-id="${c.id}">
        <a href="car-detail.html?id=${c.id}"><img src="${thumb(c)}" data-car="${c.id}" alt="${esc(c.name)}"></a>
        <div>
          <div class="car-line">${esc(c.line)} · ${esc(c.segment)}</div>
          <h3><a href="car-detail.html?id=${c.id}">${esc(c.name)}</a></h3>
          <div class="muted" style="font-size:14px">Phiên bản ${esc(c.version)} · ${esc(App.shortEngine(c.engine))} · ${c.power_hp} hp · ${c.year}</div>
          <div class="car-price"><small>Giá tham khảo</small>${fmt.price(c.price)}</div>
        </div>
        <div class="fav-item-actions">
          <a class="btn btn-dark btn-sm" href="car-detail.html?id=${c.id}">Xem chi tiết</a>
          <button class="btn btn-outline btn-sm" data-quote="${c.id}">Đăng ký nhận báo giá</button>
          <button class="btn btn-outline btn-sm" data-remove="${c.id}">Xoá khỏi danh sách</button>
        </div></article>`).join('')
      : `<div class="empty-state">${I.heart}<h3>Danh sách yêu thích đang trống</h3><p>Bấm biểu tượng ♡ trên mỗi mẫu xe để lưu lại những chiếc xe bạn quan tâm.</p><a class="btn btn-dark btn-sm" href="cars.html">Khám phá các mẫu xe</a></div>`;
    $('#fav-total').innerHTML = cars.length ? `<span class="muted">Tổng giá tham khảo:</span> <b style="font-size:20px">${fmt.price(cars.reduce((s, c) => s + c.price, 0))}</b>` : '';
    App.reveal(list);
  }

  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-remove]'); if (!b) return;
    const item = b.closest('.fav-item');
    item.style.transition = 'opacity .3s, transform .3s'; item.style.opacity = 0; item.style.transform = 'translateX(30px)';
    setTimeout(() => { App.fav.toggle(b.dataset.remove); render(); }, 280);
  });
  $('#fav-clear').addEventListener('click', async () => {
    if (await App.confirm('Xoá toàn bộ danh sách xe yêu thích?', 'Xoá tất cả')) { App.fav.clear(); render(); App.toast('Đã xoá danh sách yêu thích', 'info'); }
  });
  $('#fav-compare').addEventListener('click', () => {
    const ids = App.fav.list().slice(0, 3);
    App.compare.clear(); ids.forEach((id) => App.compare.add(id));
    if (App.fav.list().length > 3) App.toast('Chỉ 3 xe đầu tiên được đưa vào so sánh', 'info');
    location.href = 'compare.html';
  });
  render();
});
