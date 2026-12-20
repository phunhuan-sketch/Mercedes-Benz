/* =========================================================
   art.js – Tạo ảnh render SVG cho xe khi chưa có ảnh thật.
   URL dạng "art:<type>" trong bảng car_images sẽ được
   chuyển thành ảnh SVG (data URI) theo kiểu dáng & màu xe.
   ========================================================= */
(function () {
  'use strict';

  function shade(hex, pct) {
    const n = parseInt(hex.replace('#', ''), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = pct < 0 ? 0 : 255, p = Math.abs(pct);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const BODIES = {
    sedan: {
      body: 'M60,270 C60,250 70,238 95,232 L175,222 C205,195 245,172 300,168 L360,168 C400,170 430,190 462,218 L520,228 C548,233 560,245 562,262 L562,278 C562,284 557,288 550,288 L500,288 A42,42 0 0 0 416,288 L200,288 A42,42 0 0 0 116,288 L72,288 C64,288 60,282 60,276 Z',
      glass: 'M190,224 C215,200 250,182 298,180 L352,180 C385,182 410,198 440,222 Z', pillar: 322,
      wheels: [158, 458], wy: 290, wr: 36, belt: 'M100,240 L540,236', light: [538, 240], tail: [70, 246]
    },
    suv: {
      body: 'M55,262 C55,236 62,222 90,216 L150,208 C175,170 200,148 240,144 L420,142 C445,143 462,160 485,200 L528,212 C552,218 562,232 563,252 L563,280 C563,287 558,290 551,290 L506,290 A46,46 0 0 0 414,290 L206,290 A46,46 0 0 0 114,290 L68,290 C60,290 55,284 55,276 Z',
      glass: 'M168,206 C188,174 208,158 244,156 L418,155 C438,156 452,172 468,200 Z', pillar: 330,
      wheels: [160, 460], wy: 292, wr: 40, belt: 'M95,226 L545,222', light: [540, 228], tail: [64, 232]
    },
    coupe: {
      body: 'M60,272 C60,254 70,242 95,236 L185,226 C222,196 262,178 318,176 L352,177 C392,180 425,198 470,222 L525,232 C550,237 562,248 563,264 L563,280 C563,285 558,288 551,288 L500,288 A42,42 0 0 0 416,288 L200,288 A42,42 0 0 0 116,288 L72,288 C64,288 60,282 60,276 Z',
      glass: 'M205,226 C232,202 268,188 316,187 L345,188 C380,191 410,205 440,222 Z', pillar: null,
      wheels: [158, 458], wy: 290, wr: 36, belt: 'M100,244 L540,240', light: [540, 244], tail: [70, 250]
    },
    convertible: {
      body: 'M60,272 C60,254 70,242 95,236 L190,229 L415,226 L470,224 L525,232 C550,237 562,248 563,264 L563,280 C563,285 558,288 551,288 L500,288 A42,42 0 0 0 416,288 L200,288 A42,42 0 0 0 116,288 L72,288 C64,288 60,282 60,276 Z',
      glass: 'M418,226 L384,188 L392,186 L430,225 Z', pillar: null, seats: true,
      wheels: [158, 458], wy: 290, wr: 36, belt: 'M100,244 L540,240', light: [540, 244], tail: [70, 250]
    }
  };

  function wheel(cx, cy, r, id) {
    let spokes = '';
    for (let i = 0; i < 10; i++) {
      const a = (i * 36) * Math.PI / 180;
      spokes += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * r * 0.62).toFixed(1)}" y2="${(cy + Math.sin(a) * r * 0.62).toFixed(1)}" stroke="url(#rim${id})" stroke-width="${i % 2 ? 3 : 5}" stroke-linecap="round"/>`;
    }
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b0b0c"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.7}" fill="#1a1b1d" stroke="url(#rim${id})" stroke-width="3"/>${spokes}
      <circle cx="${cx}" cy="${cy}" r="${r * 0.16}" fill="#c9cbce"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.07}" fill="#222"/>`;
  }

  function star(cx, cy, r, color) {
    const p = (a) => `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
    const q = (a) => `${(cx + Math.cos(a) * r * 0.16).toFixed(1)},${(cy + Math.sin(a) * r * 0.16).toFixed(1)}`;
    const A = [-90, 30, 150].map((d) => d * Math.PI / 180);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${Math.max(1, r * 0.09)}"/>
      <polygon fill="${color}" points="${p(A[0])} ${q(A[0] + 1.047)} ${p(A[1])} ${q(A[1] + 1.047)} ${p(A[2])} ${q(A[2] + 1.047)}"/>`;
  }

  function frame(inner, label, sub, bg1, bg2, w = 600, h = 400) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
      <defs><radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></radialGradient></defs>
      <rect width="${w}" height="${h}" fill="url(#bg)"/>${inner}
      <text x="28" y="${h - 26}" font-family="Segoe UI,Arial" font-size="13" letter-spacing="3" fill="#a7a9ac">${esc(label).toUpperCase()}</text>
      ${sub ? `<text x="${w - 28}" y="38" text-anchor="end" font-family="Segoe UI,Arial" font-size="11" letter-spacing="3" fill="#6b6d71">${esc(sub).toUpperCase()}</text>` : ''}
    </svg>`;
  }

  function exterior(car, flip) {
    const b = BODIES[car.body] || BODIES.sedan;
    const c = car.color || '#9a9da1';
    const id = Math.abs(hash(car.name || 'x'));
    const seats = b.seats ? `<path d="M262,229 C262,205 278,200 288,204 L292,229 Z M322,229 C322,205 338,200 348,204 L352,229 Z" fill="#2a1d17"/>` : '';
    const car_ = `
      <defs>
        <linearGradient id="paint${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c, .45)}"/><stop offset=".38" stop-color="${c}"/><stop offset=".7" stop-color="${shade(c, -.35)}"/><stop offset="1" stop-color="${shade(c, -.6)}"/></linearGradient>
        <linearGradient id="glass${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a6470"/><stop offset=".5" stop-color="#14181d"/><stop offset="1" stop-color="#2c333b"/></linearGradient>
        <linearGradient id="rim${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2f3f4"/><stop offset="1" stop-color="#7d8085"/></linearGradient>
        <radialGradient id="shadow${id}"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="310" cy="${b.wy + b.wr - 2}" rx="280" ry="16" fill="url(#shadow${id})"/>
      ${seats}
      <path d="${b.body}" fill="url(#paint${id})"/>
      <path d="${b.glass}" fill="url(#glass${id})"/>
      ${b.pillar ? `<rect x="${b.pillar}" y="150" width="7" height="80" fill="${shade(c, -.55)}" clip-path="url(#gc${id})"/><clipPath id="gc${id}"><path d="${b.glass}"/></clipPath>` : ''}
      <path d="${b.belt}" stroke="${shade(c, .6)}" stroke-opacity=".55" stroke-width="1.5" fill="none"/>
      <path d="M110,262 L520,258" stroke="${shade(c, -.5)}" stroke-opacity=".6" stroke-width="1" fill="none"/>
      <rect x="${b.light[0] - 6}" y="${b.light[1] - 4}" width="24" height="7" rx="3" fill="#eaf6ff"/>
      <rect x="${b.tail[0] - 4}" y="${b.tail[1] - 3}" width="16" height="7" rx="3" fill="#c3121b"/>
      ${star(b.light[0] + 16, b.light[1] + 16, 6, '#e6e7e8')}
      ${wheel(b.wheels[0], b.wy, b.wr, id)}${wheel(b.wheels[1], b.wy, b.wr, id)}
      <path d="M40,${b.wy + b.wr + 6} L580,${b.wy + b.wr + 6}" stroke="#ffffff" stroke-opacity=".06"/>`;
    const g = `<g transform="${flip ? 'translate(600,0) scale(-1,1)' : ''} translate(0,-6)">${car_}</g>`;
    return frame(g, car.name, car.badge || '', '#3a3b3f', '#050506');
  }

  function interior(car) {
    const c = car.accent || '#00adef';
    const leather = car.leather || '#6b4a35';
    const inner = `
      <path d="M0,170 C150,120 450,120 600,170 L600,400 L0,400 Z" fill="#141416"/>
      <path d="M0,176 C150,128 450,128 600,176" stroke="${c}" stroke-width="2.5" fill="none" opacity=".9"/>
      <rect x="120" y="138" width="360" height="56" rx="10" fill="#0a0b0d" stroke="#3a3c40"/>
      <rect x="130" y="146" width="110" height="40" rx="6" fill="#1f3a52"/><rect x="250" y="146" width="100" height="40" rx="6" fill="#18222e"/><rect x="360" y="146" width="110" height="40" rx="6" fill="#20262f"/>
      <circle cx="185" cy="166" r="13" fill="none" stroke="${c}" stroke-width="2"/>
      <path d="M0,400 L40,240 C50,210 80,200 110,205 L190,220 C210,226 215,245 210,270 L190,400 Z" fill="${leather}"/>
      <path d="M600,400 L560,240 C550,210 520,200 490,205 L410,220 C390,226 385,245 390,270 L410,400 Z" fill="${leather}"/>
      <path d="M60,250 L190,262 M70,290 L195,300 M80,330 L195,340" stroke="${shade(leather, -.35)}" stroke-width="2"/>
      <path d="M540,250 L410,262 M530,290 L405,300 M520,330 L405,340" stroke="${shade(leather, -.35)}" stroke-width="2"/>
      <path d="M230,400 L250,250 L350,250 L370,400 Z" fill="#1b1c1f"/>
      <circle cx="300" cy="300" r="20" fill="#2a2b2f" stroke="#55575c"/>`;
    return frame(inner, car.name, 'Nội thất', '#2a2b2f', '#050506');
  }

  function cockpit(car) {
    const c = car.accent || '#00adef';
    const inner = `
      <rect x="40" y="70" width="520" height="120" rx="16" fill="#08090b" stroke="#35373b"/>
      <circle cx="160" cy="130" r="44" fill="none" stroke="#2b2e33" stroke-width="8"/>
      <path d="M128,160 A44,44 0 1 1 196,150" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="137" text-anchor="middle" font-family="Segoe UI,Arial" font-size="24" fill="#fff">88</text>
      <text x="160" y="153" text-anchor="middle" font-family="Segoe UI,Arial" font-size="9" fill="#a7a9ac">km/h</text>
      <rect x="240" y="86" width="300" height="88" rx="8" fill="#101826"/>
      <rect x="252" y="98" width="88" height="64" rx="6" fill="#1d3550"/><rect x="348" y="98" width="88" height="30" rx="6" fill="#243241"/><rect x="348" y="132" width="88" height="30" rx="6" fill="#2a2333"/><rect x="444" y="98" width="84" height="64" rx="6" fill="#1b2a24"/>
      <text x="262" y="118" font-family="Segoe UI,Arial" font-size="10" fill="#cfe9ff">MBUX</text>
      <path d="M262,148 C290,132 310,150 330,136" stroke="${c}" stroke-width="2" fill="none"/>
      <circle cx="300" cy="300" r="105" fill="none" stroke="#1c1d20" stroke-width="22"/>
      <circle cx="300" cy="300" r="105" fill="none" stroke="#34363b" stroke-width="2"/>
      <path d="M195,300 L262,300 M338,300 L405,300 M300,338 L300,405" stroke="#1c1d20" stroke-width="20"/>
      <circle cx="300" cy="300" r="40" fill="#141518" stroke="#3a3c41"/>
      ${star(300, 300, 18, '#d9dadb')}
      <rect x="232" y="290" width="14" height="20" rx="4" fill="#3a3c41"/><rect x="354" y="290" width="14" height="20" rx="4" fill="#3a3c41"/>`;
    return frame(inner, car.name, 'Khoang lái', '#1f2024', '#030304');
  }

  function engine(car) {
    let inner;
    if (car.fuel === 'Điện') {
      let cells = '';
      for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) {
        cells += `<rect x="${100 + k * 46}" y="${170 + r * 34}" width="40" height="28" rx="3" fill="${(r + k) % 3 ? '#0f3550' : '#145a80'}" stroke="#2a7fae" stroke-width="1"/>`;
      }
      inner = `<rect x="86" y="156" width="428" height="160" rx="12" fill="#081822" stroke="#00adef" stroke-opacity=".6"/>${cells}
        <circle cx="300" cy="96" r="44" fill="#121b22" stroke="#00adef" stroke-width="3"/><circle cx="300" cy="96" r="18" fill="#00adef" opacity=".85"/>
        <path d="M300,140 L300,156" stroke="#00adef" stroke-width="4"/>
        <text x="300" y="350" text-anchor="middle" font-family="Segoe UI,Arial" font-size="14" letter-spacing="4" fill="#6fd7ff">${esc(car.battery || '')}</text>`;
    } else {
      const label = car.engineLabel || 'TURBO';
      inner = `<rect x="130" y="120" width="340" height="190" rx="22" fill="#18191c" stroke="#3b3d42"/>
        <rect x="160" y="146" width="280" height="80" rx="12" fill="url(#cover)"/>
        <defs><linearGradient id="cover" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dadb"/><stop offset="1" stop-color="#6b6d71"/></linearGradient></defs>
        <text x="300" y="196" text-anchor="middle" font-family="Segoe UI,Arial" font-size="26" font-weight="600" letter-spacing="6" fill="#111">${esc(label)}</text>
        <g fill="#2a2c30">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${170 + i * 44}" y="244" width="30" height="46" rx="4"/>`).join('')}</g>
        <path d="M130,170 C90,170 80,200 60,220 M470,170 C510,170 520,200 540,220" stroke="#55575c" stroke-width="10" fill="none" stroke-linecap="round"/>
        <circle cx="96" cy="270" r="26" fill="none" stroke="#c3121b" stroke-width="6"/>`;
    }
    return frame(inner, car.name, car.fuel === 'Điện' ? 'Hệ truyền động điện' : 'Động cơ', '#26272b', '#040405');
  }

  function showroom(name, seed) {
    const h = Math.abs(hash(name + (seed || '')));
    const tone = ['#1d2a38', '#2a2420', '#202826', '#25222c'][h % 4];
    const inner = `
      <rect x="0" y="260" width="600" height="140" fill="#0d0d0f"/>
      <rect x="60" y="90" width="480" height="180" fill="#1a1b1e" stroke="#3a3c40"/>
      <rect x="60" y="78" width="480" height="18" fill="#d9dadb"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${78 + i * 76}" y="116" width="66" height="140" fill="${tone}" stroke="#4a4c51"/>`).join('')}
      <rect x="72" y="116" width="456" height="140" fill="url(#shine)" opacity=".35"/>
      <defs><linearGradient id="shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <rect x="520" y="30" width="8" height="230" fill="#a7a9ac"/>
      ${star(524, 46, 26, '#ffffff')}
      <text x="300" y="72" text-anchor="middle" font-family="Georgia,serif" font-size="16" letter-spacing="5" fill="#e6e7e8">MERCEDES-BENZ</text>`;
    return frame(inner, name, 'Showroom', '#3a3d44', '#060607');
  }

  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
  const cache = new Map();
  function toURI(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace(/\s{2,}/g, ' ')); }

  /** Chuyển url ảnh trong DB thành src dùng được. */
  function resolve(url, car, type) {
    if (url && !String(url).startsWith('art:')) return url;
    const t = (url && url.slice(4)) || type || 'exterior';
    const key = t + '|' + (car && (car.id + car.name + car.color + car.body));
    if (cache.has(key)) return cache.get(key);
    const c = car || {};
    let svg;
    if (t === 'interior') svg = interior(c);
    else if (t === 'cockpit') svg = cockpit(c);
    else if (t === 'engine') svg = engine(c);
    else if (t === 'exterior-rear') svg = exterior(c, true);
    else if (t === 'showroom') svg = showroom(c.name || 'Mercedes-Benz', c.id);
    else svg = exterior(c, false);
    const uri = toURI(svg);
    cache.set(key, uri);
    return uri;
  }

  window.CarArt = { resolve, star, shade };
})();
