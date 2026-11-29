// Small flat vector drawings for the story panels. Each helper returns an SVG fragment;
// scene(w, h, bg, ...parts) wraps fragments into one <svg>. Coordinates are in the scene's own units.

export const scene = (w, h, bg, ...parts) =>
  `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">` +
  `<rect x="${-w}" y="${-h}" width="${w * 3}" height="${h * 3}" fill="${bg}"/>${parts.join('')}</svg>`;

export const rect = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
export const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
export const poly = (pts, fill) => `<polygon points="${pts}" fill="${fill}"/>`;
export const path = (d, fill, stroke = 'none', sw = 0) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const text = (x, y, s, size, fill, weight = 800, anchor = 'middle') =>
  `<text x="${x}" y="${y}" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;

export const sea = (y, w, h, c1 = '#2f6f9a', c2 = '#3f86b5') =>
  rect(-w, y, w * 3, h - y, c1) +
  Array.from({ length: Math.ceil(w / 8) }, (_, i) => i - Math.ceil(w / 24)).map((i) =>
    path(`M${i * 24} ${y + 6} q6 -4 12 0 t12 0`, 'none', c2, 2)).join('');

export const flame = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  path('M0 0 C-14 -10 -10 -26 -2 -36 C-2 -26 6 -24 6 -32 C14 -22 16 -8 0 0Z', '#e8452c') +
  path('M0 0 C-7 -6 -6 -15 -1 -21 C0 -14 5 -14 4 -18 C9 -12 8 -4 0 0Z', '#ffc93c') + '</g>';

export const smoke = (x, y, s = 1, c = '#5b5f66') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  circle(0, 0, 9, c) + circle(10, -8, 11, c) + circle(22, -18, 13, c) + circle(36, -26, 12, c) + '</g>';

export const building = (x, y, w, h, c = '#8a8f99', win = '#d9dde3') => {
  let s = rect(x, y - h, w, h, c);
  for (let yy = y - h + 6; yy < y - 8; yy += 10)
    for (let xx = x + 5; xx < x + w - 6; xx += 10) s += rect(xx, yy, 5, 5, win);
  return s;
};

export const ruin = (x, y, w, h, c = '#7b7f87') =>
  poly(`${x},${y} ${x},${y - h * 0.7} ${x + w * 0.25},${y - h} ${x + w * 0.45},${y - h * 0.55} ${x + w * 0.7},${y - h * 0.85} ${x + w},${y - h * 0.4} ${x + w},${y}`, c);

export const ship = (x, y, s = 1, hull = '#33363d', deck = '#e9e9e9') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  poly('-40,0 40,0 32,12 -34,12', hull) + rect(14, -12, 18, 12, deck) + rect(-30, -6, 40, 6, '#b03a2e') + rect(20, -20, 5, 8, hull) + '</g>';

export const plane = (x, y, s = 1, c = '#f4f6f8') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  path('M-30 0 L26 -4 Q34 0 26 4 Z', c) + poly('-4,-2 -16,-20 -8,-20 8,-2', c) + poly('-4,2 -16,20 -8,20 8,2', c) + poly('-28,-1 -34,-11 -29,-11 -22,-1', c) + '</g>';

export const drone = (x, y, s = 1, c = '#2b2d31') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  poly('-18,0 18,0 4,-4 -4,-4', c) + poly('-3,-2 -22,-14 -16,-14 4,-2', c) + poly('-3,2 -22,14 -16,14 4,2', c) + '</g>';

export const missile = (x, y, ang = -30, s = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})">` +
  rect(-20, -3, 34, 6, '#d7dade') + poly('14,-3 22,0 14,3', '#c0392b') + poly('-20,-3 -26,-8 -20,0 -26,8 -20,3', '#8a8f99') +
  path('M-22 0 L-44 0', 'none', '#f5b041', 4) + '</g>';

export const person = (x, y, s = 1, c = '#2c3e50') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` + circle(0, -26, 5, c) + path('M-7 0 L-6 -18 Q0 -22 6 -18 L7 0Z', c) + '</g>';

export const crowd = (x, y, n, gap, s, colors) =>
  Array.from({ length: n }, (_, i) => person(x + i * gap, y + (i % 2) * 3, s, colors[i % colors.length])).join('');

export const ballot = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  rect(-22, -24, 44, 30, '#f4f1ea') + rect(-22, -24, 44, 6, '#c9c2b2') + rect(-10, -23, 20, 3, '#333') +
  rect(-8, -42, 16, 20, '#ffffff') + path('M-4 -32 l3 3 l6 -7', 'none', '#2e86de', 2.5) + '</g>';

export const bars = (x, y, vals, w, maxH, colors) => {
  const m = Math.max(...vals.map(Math.abs));
  return vals.map((v, i) => rect(x + i * (w + 4), y - (Math.abs(v) / m) * maxH, w, (Math.abs(v) / m) * maxH, colors[i % colors.length])).join('');
};

export const arrowLine = (pts, c, sw = 4) => {
  const p = pts.split(' ').map((q) => q.split(',').map(Number));
  const [x1, y1] = p[p.length - 2], [x2, y2] = p[p.length - 1];
  const a = Math.atan2(y2 - y1, x2 - x1), L = sw * 3;
  const head = `${x2 + Math.cos(a) * L * 0.6},${y2 + Math.sin(a) * L * 0.6} ${x2 + Math.cos(a + 2.4) * L},${y2 + Math.sin(a + 2.4) * L} ${x2 + Math.cos(a - 2.4) * L},${y2 + Math.sin(a - 2.4) * L}`;
  return `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round"/>` + poly(head, c);
};

export const cloud = (x, y, s = 1, c = '#9aa3ad') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` + circle(-14, 0, 10, c) + circle(0, -8, 14, c) + circle(16, 0, 10, c) + rect(-24, 0, 50, 10, c, 5) + '</g>';

export const rain = (x, y, n, c = '#5dade2') =>
  Array.from({ length: n }, (_, i) => path(`M${x + i * 8} ${y + (i % 2) * 5} l-4 10`, 'none', c, 2)).join('');

export const bolt = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + poly('0,0 -8,16 -1,16 -6,30 10,10 2,10 7,0', '#f7dc6f') + '</g>';

export const ball = (x, y, r = 10) =>
  circle(x, y, r, '#fff') + poly(`${x},${y - r * 0.45} ${x + r * 0.43},${y - r * 0.14} ${x + r * 0.27},${y + r * 0.36} ${x - r * 0.27},${y + r * 0.36} ${x - r * 0.43},${y - r * 0.14}`, '#222') +
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#222" stroke-width="1"/>`;

export const trophy = (x, y, s = 1, c = '#f1c40f') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  path('M-14 -40 H14 V-28 Q14 -14 0 -12 Q-14 -14 -14 -28 Z', c) + path('M-14 -36 Q-24 -36 -22 -26 Q-20 -20 -12 -20', 'none', c, 3) +
  path('M14 -36 Q24 -36 22 -26 Q20 -20 12 -20', 'none', c, 3) + rect(-3, -12, 6, 6, c) + rect(-10, -6, 20, 6, c) + '</g>';

export const flagStripes = (x, y, w, h, colors, vertical = false) =>
  colors.map((c, i) => vertical ? rect(x + (i * w) / colors.length, y, w / colors.length, h, c) : rect(x, y + (i * h) / colors.length, w, h / colors.length, c)).join('');

export const pin = (x, y, c = '#e74c3c', s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` + path('M0 0 C-10 -14 -10 -26 0 -26 C10 -26 10 -14 0 0Z', c) + circle(0, -18, 4, '#fff') + '</g>';

export const house = (x, y, s = 1, c = '#d0b48c', roof = '#a0522d') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` + rect(-14, -18, 28, 18, c) + poly('-18,-18 0,-32 18,-18', roof) + rect(-4, -10, 8, 10, '#6b4a2b') + '</g>';

export const water = (x, y, w, h, c = '#7fb3d5') => rect(x, y, w, h, c) + path(`M${x} ${y} q${w / 8} -5 ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0`, 'none', '#d6eaf8', 2);

export const tank = (x, y, s = 1, c = '#5d6d3e') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` + rect(-26, -10, 52, 10, c, 4) + rect(-14, -18, 26, 9, c, 3) + rect(10, -16, 26, 3, c) +
  Array.from({ length: 5 }, (_, i) => circle(-20 + i * 10, -3, 3.5, '#2d3320')).join('') + '</g>';

export const coin = (x, y, r, label, c = '#f0b429') =>
  circle(x, y, r, c) + `<circle cx="${x}" cy="${y}" r="${r * 0.8}" fill="none" stroke="#b7791f" stroke-width="2"/>` + text(x, y + r * 0.35, label, r, '#7b4a00');

export const shield = (x, y, s = 1, c = '#2e86de') =>
  `<g transform="translate(${x} ${y}) scale(${s})">` + path('M0 -30 L22 -22 V-6 Q22 12 0 22 Q-22 12 -22 -6 V-22 Z', c) + '</g>';

export const handshake = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  path('M-36 4 L-14 -8 L4 2 L-4 10 Z', '#f0c39a') + path('M36 4 L14 -8 L-6 -4 L2 10 Z', '#c68b59') +
  rect(-46, -6, 14, 18, '#34495e', 2) + rect(32, -6, 14, 18, '#7f8c8d', 2) + '</g>';

export const gavel = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  `<g transform="rotate(-35)">` + rect(-18, -8, 36, 14, '#8e5b34', 3) + rect(-3, 6, 6, 34, '#a66b3d', 2) + '</g>' + rect(-30, 26, 44, 8, '#6d4024', 2) + '</g>';
