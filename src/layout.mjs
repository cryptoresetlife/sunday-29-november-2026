// Turn one day's stories into a 1024x1024 HTML front page.
// Bands, top to bottom: masthead (date + deck) / key numbers / UTC timeline /
// 3 lead stories with large drawings + a numbered map / 2 rows of 6 stories with small drawings /
// a numbered list of every other story with its source / date check + how-sure key.

import { worldMap } from './worldmap.mjs';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Allow **bold** inside story text.
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

const REGION = {
  EUROPE: '#2f6db5', 'MIDDLE EAST': '#b8452f', AFRICA: '#c2861a', ASIA: '#7b4fb0',
  AMERICAS: '#2a8a55', OCEANIA: '#178a8f', WORLD: '#56606b', SPORT: '#c0396b', SCIENCE: '#178a8f',
};
const SURE = { CONFIRMED: '#1f7a46', OFFICIAL: '#1f5fa8', REPORTED: '#b7791f', CLAIM: '#8e3fa0', RESULT: '#1f7a46', PROJECTED: '#6b3fa0' };
const SURE_KEY = [['OFFICIAL', 'an authority’s own record'], ['CONFIRMED', '2+ outlets'], ['REPORTED', 'one outlet'], ['CLAIM', 'one side, unverified'], ['PROJECTED', 'partial count'], ['RESULT', 'final score or vote']];

const css = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1024px;height:1024px;overflow:hidden;background:#f3f1ec;font-family:'Segoe UI',Arial,sans-serif;color:#15181d}
.mast{height:96px;background:#14213d;color:#fff;display:flex;align-items:center;padding:0 16px;gap:16px}
.cal{width:84px;height:80px;background:#fff;border-radius:7px;overflow:hidden;text-align:center;flex:none}
.cal .dow{background:#d63a2f;color:#fff;font-weight:800;font-size:13.5px;letter-spacing:1px;padding:2px 0}
.cal .dn{font-size:40px;font-weight:900;color:#15181d;line-height:40px;margin-top:2px}
.cal .mo{font-size:12px;font-weight:800;color:#15181d}
.mt{flex:1;min-width:0;white-space:nowrap}
.kick{font-size:12.5px;font-weight:800;letter-spacing:1.6px;color:#f6c443;display:flex;justify-content:space-between}
.h1{font-family:Georgia,"Times New Roman",serif;font-size:44px;font-weight:700;line-height:48px}
.deck{font-family:Georgia,serif;font-style:italic;font-size:14.5px;color:#ffd9a8;white-space:nowrap;overflow:hidden}
.stats{display:grid;grid-template-columns:repeat(6,1fr);background:#fff;border-bottom:1px solid #d8d2c4}
.stat{padding:3px 10px 4px;border-left:1px solid #e3ddd0;line-height:1}
.stat:first-child{border-left:0}
.stat b{display:block;font-family:Georgia,serif;font-size:21px;color:#a3241b;line-height:23px}
.stat span{font-size:10.5px;color:#333;font-weight:600}
.tl{display:flex;align-items:center;gap:13px;background:#14213d;color:#e8ecf4;padding:3px 12px;font-size:11.5px;white-space:nowrap;overflow:hidden}
.tl b{color:#f6c443}
.tl .lab{font-weight:800;letter-spacing:1px;color:#fff}
.pic{position:relative;overflow:hidden}
.pic svg{width:100%;height:100%;display:block}
.badge{display:inline-block;font-size:8.5px;font-weight:800;letter-spacing:.5px;color:#fff;padding:1px 4px;border-radius:3px;vertical-align:1px}
.tag .pl{overflow:hidden;text-overflow:ellipsis;min-width:0}
.tag .badge{flex:none;margin-left:auto;font-size:8.5px;letter-spacing:.3px;padding:1px 4px}
.mid .tag{font-size:9.8px;letter-spacing:.2px}
.src{color:#7a7a7a;font-size:9.5px}
.card{background:#fff;border-radius:5px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.16)}
.tag{font-size:10.5px;font-weight:800;letter-spacing:.5px;text-transform:uppercase;display:flex;align-items:center;gap:4px;white-space:nowrap;overflow:hidden}
.num{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;color:#fff;font-size:9.5px;font-weight:800;flex:none}
.lead{display:grid;grid-template-columns:1.3fr 1fr 1fr 232px;gap:8px;padding:8px 12px 0}
.lead .pic{height:122px}
.lead .tx{padding:5px 9px 6px}
.lead h2{font-family:Georgia,serif;font-size:20px;line-height:22px;margin:2px 0 2px}
.lead .card:first-child h2{font-size:23px;line-height:25px}
.lead p{font-size:11.8px;line-height:14.5px;color:#333}
.map{padding:5px 6px}
.map .hd{font-size:10.5px;font-weight:800;letter-spacing:1px;color:#a3241b}
.map .key{display:grid;grid-template-columns:1fr 1fr;column-gap:6px;font-size:9.8px;line-height:12.2px;margin-top:3px}
.map .key span{white-space:nowrap;overflow:hidden}
.map .key i{font-style:normal;font-weight:800;display:inline-block;width:15px}
.map .foot{font-size:9px;color:#777;margin-top:2px}
.mid{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;padding:7px 12px 0}
.mid .pic{height:56px}
.mid .tx{padding:3px 6px 5px}
.mid h3{font-family:Georgia,serif;font-size:14.3px;line-height:15.8px;margin:1px 0 1px}
.mid p{font-size:10.8px;line-height:12.8px;color:#3a3a3a}
.also{margin:7px 12px 0;background:#fff;border-radius:5px;padding:4px 8px 5px;box-shadow:0 1px 2px rgba(0,0,0,.16)}
.also .hd{font-size:11.5px;font-weight:800;letter-spacing:1px;color:#a3241b}
.also .hd span{color:#555;font-weight:600;letter-spacing:0;margin-left:6px}
.also .cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:12px;margin-top:2px}
.also .it{font-size:11.4px;line-height:15px;white-space:nowrap;overflow:hidden;display:flex;gap:4px;align-items:center}
.also .it .t{overflow:hidden;text-overflow:ellipsis}
.also .it b,.also .it .badge,.also .it .num{flex:none}
.also .it .num{width:15px;height:15px;font-size:8.5px}
.foot2{position:absolute;left:12px;right:12px;bottom:5px}
.check{border:1.5px solid #b23a2e;background:#fbefe9;border-radius:4px;padding:2px 7px;font-size:10.4px;line-height:13px;color:#3a2a25}
.check .k{background:#b23a2e;color:#fff;font-weight:800;font-size:9.5px;letter-spacing:.8px;padding:1px 5px;border-radius:2px;margin-right:4px}
.key2{font-size:9.8px;color:#333;margin-top:3px;display:flex;gap:9px;align-items:center;white-space:nowrap}
.key2 b{letter-spacing:.8px}
`;

export function page(day) {
  const s = day.stories;
  let n = 0;
  const lead = s.filter((x) => x.size === 'lead');
  const mid = s.filter((x) => x.size === 'mid');
  const brief = s.filter((x) => x.size === 'brief');
  const regionCount = new Set(s.map((x) => x.region)).size;
  const badge = (x) => (x.sure ? `<span class="badge" style="background:${SURE[x.sure]}">${x.sure}</span>` : '');
  const src = (x) => (x.src ? ` <span class="src">${esc(x.src)}</span>` : '');
  const tag = (x) => `<div class="tag" style="color:${REGION[x.region]}"><span class="num" style="background:${REGION[x.region]}">${++n}</span><span class="pl">${esc(x.place)}</span>${badge(x)}</div>`;

  const leadHtml = lead.map((x) =>
    `<div class="card"><div class="pic">${x.art}</div><div class="tx">${tag(x)}<h2>${esc(x.head)}</h2><p>${rich(x.text)}${src(x)}</p></div></div>`).join('');
  const midHtml = mid.map((x) =>
    `<div class="card"><div class="pic">${x.art}</div><div class="tx">${tag(x)}<h3>${esc(x.head)}</h3><p>${rich(x.text)}${src(x)}</p></div></div>`).join('');

  // Map: numbered pins for the pictured stories, small dots for the listed ones.
  const pictured = [...lead, ...mid];
  const pins = s.map((x, i) => x.at && [...x.at, REGION[x.region], x.size === 'brief' ? '' : i + 1]).filter(Boolean);
  const keyHtml = pictured.map((x, i) => `<span><i style="color:${REGION[x.region]}">${i + 1}</i>${esc(x.pin || x.place)}</span>`).join('');
  const mapHtml = `<div class="card map"><div class="hd">WHERE IT HAPPENED</div>${worldMap(pins, 220, 112)}<div class="key">${keyHtml}</div>` +
    `<div class="foot">Pins match the picture numbers; dots = list below.</div></div>`;

  const per = Math.ceil(brief.length / 3);
  const cols = [0, 1, 2].map((c) => brief.slice(c * per, (c + 1) * per));
  const alsoHtml = cols.map((col) => '<div>' + col.map((x) =>
    `<div class="it"><span class="num" style="background:${REGION[x.region]}">${++n}</span><b>${esc(x.place)}</b>${['REPORTED', 'CLAIM', 'PROJECTED'].includes(x.sure) ? badge(x) : ''}<span class="t">${rich(x.text)}${src(x)}</span></div>`).join('') + '</div>').join('');

  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="mast"><div class="cal"><div class="dow">${day.dow.toUpperCase()}</div><div class="dn">${day.dayNum}</div><div class="mo">${day.monthYear.toUpperCase()}</div></div>
<div class="mt"><div class="kick"><span>THE WORLD IN ONE DAY</span><span>${s.length} STORIES · ${regionCount} REGIONS · ALL DATED ${esc(day.short.toUpperCase())}</span></div>
<div class="h1">${esc(day.title)}</div>
<div class="deck">${esc(day.deck)}</div></div></div>
<div class="stats">${day.stats.map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
<div class="tl"><span class="lab">${esc(day.dow.toUpperCase())} IN UTC</span>${day.timeline.map(([h, w]) => `<span><b>${esc(h)}</b> ${esc(w)}</span>`).join('')}</div>
<div class="lead">${leadHtml}${mapHtml}</div>
<div class="mid">${midHtml}</div>
<div class="also"><div class="hd">ALSO ON ${esc(day.dow.toUpperCase())} ${day.dayNum} ${esc(day.monthYear.split(' ')[0].toUpperCase())}<span>${brief.length} more stories, each with its source; badge if not yet confirmed</span></div><div class="cols">${alsoHtml}</div></div>
<div class="foot2"><div class="check"><span class="k">DATE CHECK</span>${rich(day.check)}</div>
<div class="key2"><b>HOW SURE:</b>${SURE_KEY.map(([k, t]) => `<span><span class="badge" style="background:${SURE[k]}">${k}</span> ${t}</span>`).join('')}<span style="margin-left:auto;color:#777">≈ = approximate time</span></div></div>
</body></html>`;
}
