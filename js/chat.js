/* =========================================================
   chat.js – Khung chat tư vấn xe.
   Gửi câu hỏi tới /api/chat (server.py). Khóa API không có ở đây.
   ========================================================= */
(function () {
  'use strict';
  const { $, esc, fmt, repo, thumb, I } = App;
  const KEY = 'mb_chat';
  const MAX_CHARS = 1000;
  const SUGGESTIONS = ['Tư vấn SUV 7 chỗ cho gia đình', 'Xe nào dưới 2,5 tỷ?', 'So sánh GLC và GLE', 'Xe điện nào đi xa nhất?'];
  const GREETING = 'Xin chào! Tôi là trợ lý AI của website. Bạn đang tìm mẫu xe nào, hoặc cho tôi biết ngân sách và nhu cầu để tôi gợi ý.';
  const PAGES = /^(?:car-detail\.html\?id=\d+|test-drive\.html(?:\?car=\d+)?|(?:cars|compare|electric|dealers|favorites|index)\.html)$/;
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>';

  // Mở bằng file:// hoặc máy chủ khác thì không có /api/chat, khi đó dẫn khách sang địa chỉ này
  const SITE = 'http://localhost:5520/';
  const START_HINT = 'Hãy bấm đúp file "chay-website.bat" trong thư mục website, chờ trang web tự mở';
  const fromFile = /^#chat=/.test(location.hash) ? location.hash.slice(6) : null;   // câu hỏi mang theo từ trang file://
  class NoServer extends Error {}

  let messages = [];
  try { messages = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) { /* lịch sử hỏng thì bắt đầu lại */ }
  let controller = null;

  const root = document.createElement('div');
  root.innerHTML = `
    <button class="chat-launcher" id="chat-open" aria-expanded="false" aria-controls="chat-panel">${ICON}<span>Tư vấn AI</span></button>
    <section class="chat-panel" id="chat-panel" role="dialog" aria-label="Trợ lý tư vấn AI" hidden>
      <header class="chat-head">
        <div><b>Trợ lý Mercedes-Benz</b><small>Tư vấn bằng AI</small></div>
        <button id="chat-reset" class="chat-reset">Chat mới</button>
        <button id="chat-close" class="chat-close" aria-label="Đóng khung chat">${I.close}</button>
      </header>
      <div class="chat-log" id="chat-log" role="log" aria-live="polite"></div>
      <form class="chat-form" id="chat-form">
        <textarea id="chat-input" rows="1" maxlength="${MAX_CHARS}" placeholder="Hỏi về xe, giá, đại lý…" aria-label="Câu hỏi của bạn"></textarea>
        <button class="chat-send" id="chat-send">Gửi</button>
      </form>
      <p class="chat-note">AI có thể trả lời sai, giá chỉ để tham khảo. Nội dung chat được gửi tới dịch vụ AI bên ngoài, vui lòng không nhập thông tin cá nhân.</p>
    </section>`;
  document.body.append(...root.children);
  const panel = $('#chat-panel'), log = $('#chat-log'), input = $('#chat-input'), send = $('#chat-send'), opener = $('#chat-open');

  /* ---------- Dữ liệu gửi kèm (chỉ xe và đại lý, không có dữ liệu khách hàng) ---------- */
  function catalog() {
    const line = (o) => Object.entries(o).filter(([, v]) => v != null && v !== '').map(([k, v]) => `${k}: ${v}`).join(' | ');
    const cars = repo.cars('', [], 'cars.line, cars.price').map((c) => {
      const s = DB.get('SELECT * FROM car_specs WHERE car_id = ?', [c.id]) || {};
      return '- ' + line({
        ID: c.id, Tên: c.name, Dòng: c.line, Kiểu: c.segment, 'Giá từ': fmt.price(c.price), 'Động cơ': c.engine, 'Công suất': c.power_hp + ' hp',
        'Nhiên liệu': c.fuel, 'Số chỗ': c.seats, 'Năm': c.year, 'Dẫn động': s.drivetrain, '0-100': s.acceleration, 'Tiêu thụ': s.consumption, 'Kích thước': s.dimensions,
        'Tầm hoạt động': c.range_km && c.range_km + ' km', Pin: c.battery_kwh && c.battery_kwh + ' kWh', 'Sạc': c.charge_time,
        'Phiên bản': repo.versions(c.id).map((v) => `${v.name} ${fmt.price(v.price)}`).join('; ')
      });
    });
    const dealers = repo.dealers().map((d) => '- ' + line({ Tên: d.name, 'Địa chỉ': d.address, 'Điện thoại': d.phone, Giờ: d.hours }));
    let viewing = '';
    const id = document.body.dataset.page === 'detail' || /car-detail/.test(location.pathname) ? Number(App.params().get('id')) : 0;
    const car = id && repo.car(id);
    if (car) {
      const s = car.specs;
      viewing = `\n\nKHÁCH ĐANG XEM: ${car.name} (ID ${car.id}). ${car.description || ''}\n` +
        line({ 'Mô-men xoắn': s.torque, 'Hộp số': s.gearbox, 'Tốc độ tối đa': s.top_speed, MBUX: s.f_mbux, 'Màn hình': s.f_display, 'Âm thanh': s.f_audio, 'Hỗ trợ lái': s.f_assist, 'An toàn': s.f_safety, 'Nội thất': s.f_interior });
    }
    return `XE (${cars.length} mẫu):\n${cars.join('\n')}\n\nĐẠI LÝ:\n${dealers.join('\n')}${viewing}`;
  }

  /* ---------- Hiển thị ---------- */
  // Mọi nội dung từ AI đều được escape trước; chỉ mở lại in đậm, danh sách và liên kết nội bộ.
  function inline(text) {
    return esc(text)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, link) => {
        const href = link.replace(/^(test-drive\.html\?)id=/, '$1car=');   // AI đôi khi viết nhầm tên tham số
        return PAGES.test(href) ? `<a href="${href}">${label}</a>` : label;
      })
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }
  function format(text) {
    let html = '', list = false;
    text.split('\n').forEach((raw) => {
      const t = raw.trim();
      const item = t.match(/^(?:[-*•]|\d+[.)])\s+(.*)/);
      if (item) { if (!list) { html += '<ul>'; list = true; } html += `<li>${inline(item[1])}</li>`; return; }
      if (list) { html += '</ul>'; list = false; }
      if (t) html += `<p>${inline(t.replace(/^#+\s*/, ''))}</p>`;
    });
    return html + (list ? '</ul>' : '');
  }
  function carCards(text) {
    const ids = [...new Set([...text.matchAll(/car-detail\.html\?id=(\d+)/g)].map((m) => Number(m[1])))].slice(0, 3);
    const cars = ids.map((id) => repo.car(id)).filter(Boolean);
    return cars.length ? `<div class="chat-cars">${cars.map((c) => `<a href="car-detail.html?id=${c.id}"><img src="${thumb(c)}" data-car="${c.id}" alt=""><span><b>${esc(c.name)}</b><small>Từ ${fmt.short(c.price)}</small></span></a>`).join('')}</div>` : '';
  }
  function bubble(role, html) {
    const el = document.createElement('div');
    el.className = `chat-msg chat-msg--${role}`;
    el.innerHTML = html;
    log.appendChild(el);
    return el;
  }
  const toBottom = () => { log.scrollTop = log.scrollHeight; };
  // Cuộn theo câu trả lời nhưng luôn giữ phần đầu của nó trong khung nhìn
  const follow = (el) => { log.scrollTop = Math.min(log.scrollHeight, el.offsetTop - 12); };

  function renderAll() {
    log.innerHTML = '';
    bubble('assistant', format(GREETING));
    messages.forEach((m) => bubble(m.role, m.role === 'user' ? esc(m.content) : format(m.content) + carCards(m.content)));
    if (!messages.length) {
      const s = document.createElement('div');
      s.className = 'chat-suggest';
      s.innerHTML = SUGGESTIONS.map((t) => `<button type="button">${esc(t)}</button>`).join('');
      log.appendChild(s);
    }
    toBottom();
  }
  const save = () => sessionStorage.setItem(KEY, JSON.stringify(messages.slice(-30)));
  function setBusy(on) { send.textContent = on ? 'Dừng' : 'Gửi'; send.classList.toggle('is-stop', on); log.setAttribute('aria-busy', on); }

  /* ---------- Gửi và nhận ---------- */
  async function* events(res) {
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    let buf = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return;
      buf += value;
      const parts = buf.split('\n\n');
      buf = parts.pop();
      for (const p of parts) if (p.startsWith('data: ')) yield JSON.parse(p.slice(6));
    }
  }

  /** Máy chủ của website có đang chạy không (tải thử một ảnh vì file:// không được gọi fetch sang đó) */
  const siteIsUp = () => new Promise((ok) => {
    const im = new Image(), t = setTimeout(() => ok(false), 3000);
    im.onload = () => { clearTimeout(t); ok(true); };
    im.onerror = () => { clearTimeout(t); ok(false); };
    im.src = `${SITE}assets/img/favicon.svg?${Date.now()}`;
  });
  /** Nội dung báo lỗi khi trang hiện tại không có máy chủ chat */
  async function noServerHTML(text) {
    if (location.href.startsWith(SITE)) return `<p>Máy chủ của website đã dừng. ${esc(START_HINT)}, rồi bấm "Hỏi lại".</p>`;
    if (!await siteIsUp()) return `<p>Chatbot chỉ chạy khi website được mở qua máy chủ. ${esc(START_HINT)}, rồi hỏi trong trang đó.</p>`;
    const page = location.pathname.split('/').pop() || 'index.html';
    return `<p>Trang này đang mở trực tiếp từ file nên không gọi được chatbot. Máy chủ đã chạy sẵn, bạn chỉ cần chuyển sang đó:</p>
      <p><a href="${esc(`${SITE}${page}${location.search}#chat=${encodeURIComponent(text)}`)}">Mở trang có chatbot</a></p>`;
  }

  async function ask(text) {
    if (controller) return;
    const ctl = controller = new AbortController();
    messages.push({ role: 'user', content: text }); save();
    renderAll(); setBusy(true);
    const el = bubble('assistant', '<span class="chat-typing" role="status">Đang trả lời…</span>');
    toBottom();
    let lastTop = log.scrollTop, answer = '', error = '', help = '', finished = false, truncated = false;
    try {
      if (location.protocol === 'file:') throw new NoServer();
      const res = await fetch('api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl.signal,
        body: JSON.stringify({ messages: messages.slice(-16), catalog: catalog() })
      });
      if (!/event-stream/.test(res.headers.get('Content-Type') || '')) {
        const data = await res.json().catch(() => null);
        if (!data || !data.error) throw new NoServer();
        throw new Error(data.error);
      }
      for await (const ev of events(res)) {
        if (ctl.signal.aborted) break;
        if (ev.thinking) $('.chat-typing', el).textContent = 'Đang suy nghĩ…';
        if (ev.text) { const top = log.scrollTop; answer += ev.text; el.innerHTML = format(answer); if (Math.abs(top - lastTop) < 4) follow(el); lastTop = log.scrollTop; }
        if (ev.error) throw new Error(ev.error);
        if (ev.done) { finished = true; truncated = ev.truncated; }
      }
      if (!finished && !ctl.signal.aborted) throw new Error('Câu trả lời bị ngắt giữa chừng. Bạn thử lại nhé.');
    } catch (e) {
      if (!ctl.signal.aborted) {
        if (e instanceof NoServer || (e instanceof TypeError && !answer)) help = await noServerHTML(text);
        else error = e instanceof TypeError ? 'Mất kết nối giữa chừng. Bạn thử lại nhé.' : e.message;
      }
    }
    if (ctl !== controller) return;            // đã bấm "Chat mới"
    controller = null; setBusy(false);
    if (truncated) answer += '\n\n(Câu trả lời dài nên bị cắt bớt.)';
    if (answer.trim()) { messages.push({ role: 'assistant', content: answer }); save(); el.innerHTML = format(answer) + carCards(answer); if (Math.abs(log.scrollTop - lastTop) < 4) follow(el); }
    else el.remove();
    if (error || help || !answer.trim()) {
      const q = messages[messages.length - 1];
      if (!answer.trim() && q && q.role === 'user') messages.pop();
      save();
      const er = bubble('error', `${help || `<p>${esc(error || 'Đã dừng trả lời.')}</p>`}<button type="button">Hỏi lại</button>`);
      $('button', er).addEventListener('click', () => ask(text));
      toBottom();
    }
  }

  /* ---------- Sự kiện ---------- */
  function toggle(open, focus = true) {
    panel.hidden = !open;
    opener.setAttribute('aria-expanded', open);
    document.body.classList.toggle('chat-is-open', open);
    sessionStorage.setItem(KEY + '_open', open ? '1' : '');
    if (open) { toBottom(); if (focus) input.focus(); } else if (focus) opener.focus();
  }
  function resize() { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight + 2, 120) + 'px'; }

  opener.addEventListener('click', () => toggle(true));
  $('#chat-close').addEventListener('click', () => toggle(false));
  $('#chat-reset').addEventListener('click', () => { if (controller) controller.abort(); controller = null; setBusy(false); messages = []; save(); renderAll(); input.focus(); });
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
  log.addEventListener('click', (e) => { const b = e.target.closest('.chat-suggest button'); if (b) ask(b.textContent); });
  input.addEventListener('input', resize);
  input.addEventListener('keydown', (e) => {   // isComposing: đang gõ dấu tiếng Việt
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!controller) $('#chat-form').requestSubmit(); }
  });
  $('#chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (controller) { controller.abort(); return; }
    const text = input.value.trim();
    if (!text) return;
    input.value = ''; resize(); ask(text);
  });

  document.addEventListener('db:ready', () => {
    renderAll();
    opener.classList.add('is-ready');
    if (sessionStorage.getItem(KEY + '_open') && matchMedia('(min-width: 641px)').matches) toggle(true, false);
    if (fromFile !== null) {
      history.replaceState(null, '', location.pathname + location.search);
      toggle(true);
      try { input.value = decodeURIComponent(fromFile).slice(0, MAX_CHARS); } catch (e) { /* liên kết hỏng thì để trống */ }
      resize();
    }
  });
})();
