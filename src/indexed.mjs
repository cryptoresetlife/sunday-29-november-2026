// Repack a truecolour PNG as an 8-bit palette PNG (at most 256 colours).
// Used once after rendering: flat-colour news graphics survive this with no visible change
// and the file shrinks to about a third, which matters because ties break on file size.
import { inflateSync, deflateSync, crc32 } from 'node:zlib';

function readChunks(buf) {
  const chunks = [];
  let p = 8;
  while (p < buf.length) {
    const len = buf.readUInt32BE(p);
    const type = buf.toString('latin1', p + 4, p + 8);
    chunks.push({ type, data: buf.subarray(p + 8, p + 8 + len) });
    p += 12 + len;
  }
  return chunks;
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
}

// Decode 8-bit RGB or RGBA, non-interlaced, into an RGB byte array.
export function decodeRGB(buf) {
  const chunks = readChunks(buf);
  const ih = chunks.find((c) => c.type === 'IHDR').data;
  const w = ih.readUInt32BE(0), h = ih.readUInt32BE(4);
  const depth = ih[8], ctype = ih[9], interlace = ih[12];
  if (depth !== 8 || (ctype !== 2 && ctype !== 6) || interlace) throw new Error('unsupported PNG layout');
  const bpp = ctype === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(chunks.filter((c) => c.type === 'IDAT').map((c) => c.data)));
  const stride = w * bpp;
  const cur = Buffer.alloc(stride), prev = Buffer.alloc(stride);
  const rgb = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      let v = line[i];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1; else if (f === 4) v += paeth(a, b, c);
      cur[i] = v & 255;
    }
    for (let x = 0; x < w; x++) {
      rgb[(y * w + x) * 3] = cur[x * bpp];
      rgb[(y * w + x) * 3 + 1] = cur[x * bpp + 1];
      rgb[(y * w + x) * 3 + 2] = cur[x * bpp + 2];
    }
    cur.copy(prev);
  }
  return { w, h, rgb };
}

// Median cut over the colour histogram, weighted by pixel count.
function medianCut(hist, n) {
  let boxes = [hist];
  while (boxes.length < n) {
    let best = -1, bestScore = -1, bestAxis = 0;
    boxes.forEach((box, i) => {
      if (box.length < 2) return;
      for (let ax = 0; ax < 3; ax++) {
        let lo = 255, hi = 0, wsum = 0;
        for (const c of box) { lo = Math.min(lo, c[ax]); hi = Math.max(hi, c[ax]); wsum += c[3]; }
        const score = (hi - lo) * Math.sqrt(wsum);
        if (score > bestScore) { bestScore = score; best = i; bestAxis = ax; }
      }
    });
    if (best < 0 || bestScore <= 0) break;
    const box = boxes[best].sort((p, q) => p[bestAxis] - q[bestAxis]);
    const total = box.reduce((s, c) => s + c[3], 0);
    let acc = 0, cut = 1;
    for (let i = 0; i < box.length - 1; i++) { acc += box[i][3]; if (acc >= total / 2) { cut = i + 1; break; } }
    boxes.splice(best, 1, box.slice(0, cut), box.slice(cut));
  }
  return boxes.map((box) => {
    // The most common colour of the box is kept exact so flat fills stay true.
    let top = box[0];
    for (const c of box) if (c[3] > top[3]) top = c;
    return [top[0], top[1], top[2]];
  });
}

export function toIndexed(png) {
  const { w, h, rgb } = decodeRGB(png);
  const counts = new Map();
  for (let i = 0; i < rgb.length; i += 3) {
    const k = (rgb[i] << 16) | (rgb[i + 1] << 8) | rgb[i + 2];
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  const hist = [...counts].sort((a, b) => a[0] - b[0]).map(([k, n]) => [k >> 16, (k >> 8) & 255, k & 255, n]);
  // The most common exact colours (flat fills, region colours, text) are kept as they are;
  // the anti-aliased in-between shades share the remaining slots through median cut.
  let pal;
  if (hist.length <= 256) pal = hist.map((c) => c.slice(0, 3));
  else {
    const byCount = [...hist].sort((a, b) => b[3] - a[3]);
    const keep = byCount.slice(0, 150);
    pal = keep.map((c) => c.slice(0, 3)).concat(medianCut(byCount.slice(150), 106));
  }
  const lookup = new Map();
  const nearest = (k) => {
    let idx = lookup.get(k);
    if (idx !== undefined) return idx;
    const r = k >> 16, g = (k >> 8) & 255, b = k & 255;
    let bd = Infinity;
    pal.forEach((p, i) => {
      const d = 2 * (p[0] - r) ** 2 + 4 * (p[1] - g) ** 2 + 3 * (p[2] - b) ** 2;
      if (d < bd) { bd = d; idx = i; }
    });
    lookup.set(k, idx);
    return idx;
  };
  const rows = Buffer.alloc(h * (w + 1));
  for (let y = 0; y < h; y++) {
    rows[y * (w + 1)] = 0;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      rows[y * (w + 1) + 1 + x] = nearest((rgb[i] << 16) | (rgb[i + 1] << 8) | rgb[i + 2]);
    }
  }
  const chunk = (type, data) => {
    const head = Buffer.alloc(8);
    head.writeUInt32BE(data.length, 0);
    head.write(type, 4, 'latin1');
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])) >>> 0, 0);
    return Buffer.concat([head, data, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 3; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('PLTE', Buffer.from(pal.flat())),
    chunk('IDAT', deflateSync(rows, { level: 9, memLevel: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
