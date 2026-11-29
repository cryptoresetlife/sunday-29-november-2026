// Turn one day's stories into a 1024x1024 HTML front page.
// Bands, top to bottom: masthead (date) / 3 lead stories with large drawings /
// 2 rows of 6 stories with small drawings / regional columns of one-line briefs / source line.

import { worldMap } from './worldmap.mjs';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Allow **bold** inside story text.
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

const REGION = {
  EUROPE: '#2f6db5', 'MIDDLE EAST': '#b8452f', AFRICA: '#c2861a', ASIA: '#7b4fb0',
  AMERICAS: '#2a8a55', OCEANIA: '#178a8f', WORLD: '#56606b', SPORT: '#c0396b', SCIENCE: '#178a8f',
};

const css = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1024px;height:1024px;overflow:hidden;background:#f3f1ec;font-family:'Segoe UI',Arial,sans-serif;color:#15181d}
.mast{height:114px;background:#14213d;color:#fff;display:flex;align-items:center;padding:0 18px;gap:16px;position:relative}
.cal{width:94px;height:90px;background:#fff;border-radius:8px;overflow:hidden;text-align:center;flex:none}
.cal .dow{background:#d63a2f;color:#fff;font-weight:800;font-size:15px;letter-spacing:1px;padding:3px 0}
.cal .dn{font-size:46px;font-weight:900;color:#15181d;line-height:46px;margin-top:2px}
.cal .mo{font-size:13px;font-weight:800;color:#15181d}
.mt{flex:1;min-width:0;white-space:nowrap}
.kick{font-size:14px;font-weight:800;letter-spacing:2px;color:#f6c443}
.h1{font-family:Georgia,"Times New Roman",serif;font-size:43px;font-weight:700;line-height:50px}
.sub{font-size:14px;color:#c9d2e3;margin-top:1px}
.deck{font-family:Georgia,serif;font-style:italic;font-size:14.5px;color:#ffd9a8;margin-top:2px;white-space:normal;line-height:17px}
.tl{display:flex;align-items:center;gap:14px;background:#e4dfd3;padding:4px 14px;font-size:12px;white-space:nowrap;overflow:hidden}
.tl b{color:#9c2b20}
.tl .lab{font-weight:800;letter-spacing:1px;color:#14213d}
.lead .pic,.mid .pic{position:relative}
.badge{position:absolute;left:5px;top:5px;font-size:9px;font-weight:800;letter-spacing:.6px;color:#fff;padding:1px 5px;border-radius:3px}
.lead .badge{font-size:10.5px;padding:2px 6px}
.src{color:#777;font-size:10px}
.check{position:absolute;left:12px;right:12px;bottom:6px;border:1.5px solid #b23a2e;background:#fbefe9;border-radius:4px;padding:3px 8px;font-size:10.8px;line-height:13.5px;color:#3a2a25}
.check .k{background:#b23a2e;color:#fff;font-weight:800;font-size:9.5px;letter-spacing:.8px;padding:1px 5px;border-radius:2px;margin-right:4px}
.globe{width:220px;height:104px;flex:none}
.lead{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:10px;padding:10px 12px 0}
.card{background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.15)}
.lead .pic{height:142px}
.pic{overflow:hidden}
.pic svg{width:100%;height:100%;display:block}
.tag{font-size:11.5px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;display:flex;align-items:center;gap:5px}
.num{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:50%;color:#fff;font-size:10.5px;font-weight:800;flex:none}
.lead .tx{padding:6px 10px 8px}
.lead h2{font-family:Georgia,serif;font-size:22px;line-height:24px;margin:2px 0 3px}
.lead .card:first-child h2{font-size:25px;line-height:27px}
.lead p{font-size:12.5px;line-height:15.5px;color:#333}
.mid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;padding:9px 12px 0}
.mid .pic{height:66px}
.mid .tx{padding:4px 7px 6px}
.mid h3{font-family:Georgia,serif;font-size:15.5px;line-height:17px;margin:1px 0 2px}
.mid p{font-size:11.5px;line-height:13.5px;color:#3a3a3a}
.mid .tag{font-size:10px;letter-spacing:.3px}
.regions{display:grid;gap:8px;padding:9px 12px 0}
.col .hd{color:#fff;font-weight:800;font-size:13px;letter-spacing:1px;padding:3px 7px;display:flex;justify-content:space-between}
.col .it{font-size:11.6px;line-height:13.6px;padding:3px 0 0;display:flex;gap:4px}
.col .it .num{width:15px;height:15px;font-size:9px;margin-top:0}
`;

export function page(day) {
  const s = day.stories;
  let n = 0;
  const lead = s.filter((x) => x.size === 'lead');
  const mid = s.filter((x) => x.size === 'mid');
  const brief = s.filter((x) => x.size === 'brief');
  const regions = [...new Set(brief.map((x) => x.region))];
  const regionCount = new Set(s.map((x) => x.region)).size;
  const SURE = { CONFIRMED: '#1f7a46', OFFICIAL: '#1f5fa8', REPORTED: '#b7791f', CLAIM: '#b23a2e', RESULT: '#1f7a46', PROJECTED: '#6b3fa0' };
  const badge = (x) => (x.sure ? `<span class="badge" style="background:${SURE[x.sure]}">${x.sure}</span>` : '');
  const src = (x) => (x.src ? ` <span class="src">${esc(x.src)}</span>` : '');
  const tag = (x) => `<div class="tag" style="color:${REGION[x.region]}"><span class="num" style="background:${REGION[x.region]}">${++n}</span>${esc(x.place)}</div>`;

  const leadHtml = lead.map((x) =>
    `<div class="card"><div class="pic">${x.art}${badge(x)}</div><div class="tx">${tag(x)}<h2>${esc(x.head)}</h2><p>${rich(x.text)}${src(x)}</p></div></div>`).join('');
  const midHtml = mid.map((x) =>
    `<div class="card"><div class="pic">${x.art}${badge(x)}</div><div class="tx">${tag(x)}<h3>${esc(x.head)}</h3><p>${rich(x.text)}${src(x)}</p></div></div>`).join('');
  const colHtml = regions.map((r) => {
    const items = brief.filter((x) => x.region === r);
    return `<div class="col"><div class="hd" style="background:${REGION[r]}"><span>${r}</span><span>${items.length}</span></div>` +
      items.map((x) => `<div class="it"><span class="num" style="background:${REGION[r]}">${++n}</span><span><b>${esc(x.place)}</b> ${rich(x.text)}</span></div>`).join('') + '</div>';
  }).join('');

  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
.regions{grid-template-columns:repeat(${regions.length},1fr)}</style></head><body>
<div class="mast"><div class="cal"><div class="dow">${day.dow.toUpperCase()}</div><div class="dn">${day.dayNum}</div><div class="mo">${day.monthYear.toUpperCase()}</div></div>
<div class="mt"><div class="kick">ONE DAY OF WORLD NEWS · ${s.length} STORIES · ${regionCount} REGIONS</div>
<div class="h1">${esc(day.title)}</div>
<div class="deck">${esc(day.deck)}</div></div>
<div class="globe">${worldMap(s.map((x, i) => x.at && [...x.at, REGION[x.region], x.size === 'brief' ? '' : i + 1]).filter(Boolean))}</div></div>
<div class="tl"><span class="lab">${esc(day.dow.toUpperCase())} IN UTC</span>${day.timeline.map(([h, w]) => `<span><b>${esc(h)}</b> ${esc(w)}</span>`).join('')}</div>
<div class="lead">${leadHtml}</div>
<div class="mid">${midHtml}</div>
<div class="regions">${colHtml}</div>
<div class="check"><span class="k">DATE CHECK</span>${rich(day.check)}</div>
</body></html>`;
}
