// Sunday 29 November 2026. Each story happened, or was first reported, on 29 Nov
// (checked against the article's own date: /2026/11/29/ in the URL, datePublished, or "on Sunday" in the text).
import {
  scene, rect, circle, poly, path, text, sea, flame, smoke, building, ship, plane, drone, missile,
  person, crowd, ballot, arrowLine, cloud, ball, trophy, flagStripes, house, water, coin, shield,
} from './pictos.mjs';

const W = 170, H = 72; // small panels

// ---------- lead drawings ----------
const artSpain = scene(400, 156, '#fbf3df',
  flagStripes(0, 0, 400, 30, ['#c60b1e', '#ffc400', '#ffc400', '#c60b1e']),
  text(200, 50, 'SEATS WITH ~98% COUNTED · 176 FOR MAJORITY', 11, '#3b2a12', 900),
  rect(20, 60, 133 * 1.3, 26, '#1d63b8', 3), text(20 + 133 * 0.65, 78, 'PP 133', 13, '#fff', 900),
  rect(20 + 133 * 1.3, 60, 52 * 1.3, 26, '#5bab3c', 3), text(20 + 133 * 1.3 + 52 * 0.65, 78, 'VOX 52', 12, '#fff', 900),
  rect(20, 92, 115 * 1.3, 26, '#d8262f', 3), text(20 + 115 * 0.65, 110, 'PSOE 115', 13, '#fff', 900),
  path('M249 56 L249 124', 'none', '#3b2a12', 2.5), text(300, 110, 'others', 10, '#5a4630', 700),
  rect(60, 128, 280, 22, '#3b2a12', 4), text(200, 144, 'PP + VOX 185 · TURNOUT ≈79%', 12, '#ffd166', 900));

const tanker = (x, y, s) => ship(x, y, s, '#2f3238', '#e9e9e9');
const artGulf = scene(300, 156, '#f1e2c4',
  rect(-60, 104, 420, 60, '#3f7fa8'), ...[0, 1, 2, 3, 4, 5, 6].map((i) => path(`M${i * 46} 116 q8 -5 16 0 t16 0`, 'none', '#5d9cc4', 2)),
  rect(0, 92, 120, 14, '#c8a76f'), rect(18, 70, 10, 24, '#9a9a9a'), rect(34, 62, 12, 32, '#8a8a8a'), circle(60, 86, 12, '#b0b0b0'),
  flame(40, 66, 1.4), smoke(46, 30, 1.1, '#555a60'), tanker(84, 112, 0.7),
  missile(150, 52, -25, 1), plane(234, 28, 0.9, '#6b7480'),
  text(60, 150, 'RAS ISA, YEMEN', 11, '#ffffff', 900),
  crowd(186, 100, 6, 16, 0.95, ['#4b5d33', '#56693a']), text(232, 150, 'PAKISTANI TROOPS', 11, '#ffffff', 900));

const artUkraine = scene(300, 156, '#e8eef3',
  rect(0, 0, 300, 156, '#e9edf2'),
  path('M0 40 L60 52 L95 44 L140 70 L180 64 L220 92 L260 98 L300 120 L300 156 L0 156 Z', '#ffd84a'),
  path('M0 0 L300 0 L300 120 L260 98 L220 92 L180 64 L140 70 L95 44 L60 52 L0 40 Z', '#d1d5db'),
  path('M0 40 L60 52 L95 44 L140 70 L180 64 L220 92 L260 98 L300 120', 'none', '#c0392b', 3.5),
  `<path d="M0 40 L60 52 L95 44 L140 70 L180 64 L220 92 L260 98 L300 120" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="5 4"/>`,
  text(90, 128, 'UKRAINE', 16, '#1d4f91', 900), text(210, 30, 'RUSSIAN-HELD', 12, '#4a4f57', 900),
  rect(150, 104, 140, 22, '#1d4f91', 4), text(220, 120, 'CEASEFIRE ON THIS LINE', 11, '#ffd84a', 900));

// ---------- small drawings ----------
const virus = (x, y, r, c) => Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4;
  return path(`M${x + Math.cos(a) * r} ${y + Math.sin(a) * r} L${x + Math.cos(a) * (r + 7)} ${y + Math.sin(a) * (r + 7)}`, 'none', c, 3) + circle(x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7), 3, c);
}).join('') + circle(x, y, r, c);
const artEbola = scene(W, H, '#fbeaea', virus(40, 36, 16, '#c0392b'), text(118, 34, '6,025', 22, '#8b1e1e', 900), text(118, 52, 'deaths · 12,254 cases', 9.5, '#5a1e1e', 700));
const artIsrael = scene(W, H, '#e9eef6', rect(40, 40, 90, 8, '#8a6d4b'), rect(48, 48, 6, 18, '#8a6d4b'), rect(116, 48, 6, 18, '#8a6d4b'),
  person(30, 62, 1, '#1f4e9a'), person(140, 62, 1, '#e07b25'), text(110, 26, 'NO DEAL', 16, '#b03030', 900));
const artHormuz = scene(W, H, '#f3e2c0', sea(44, W, H), ship(60, 46, 0.8), flame(68, 36, 0.9), smoke(74, 14, 0.6, '#555'),
  ship(130, 54, 0.6), flame(136, 46, 0.6), text(140, 22, 'IRAN SAYS', 9.5, '#5a3a10', 900));
const artSwiss = scene(W, H, '#fdeeee', rect(14, 12, 48, 48, '#d52b1e', 4), rect(33, 20, 10, 32, '#fff'), rect(22, 31, 32, 10, '#fff'),
  text(118, 30, '54.3% YES', 15, '#1e6b3a', 900), rect(76, 40, 84, 10, '#e2b0b0', 3), rect(76, 40, 46, 10, '#1e6b3a', 3), text(118, 64, 'arms exports', 10, '#333', 700));
const artF1 = scene(W, H, '#eceff3', rect(-60, 50, 300, 22, '#4a4f57'), path('M-60 61 L240 61', 'none', '#fff', 1.5),
  poly('20,48 40,38 92,38 104,46 112,46 112,52 20,52', '#00a19c'), circle(36, 52, 7, '#111'), circle(98, 52, 7, '#111'), rect(52, 32, 12, 8, '#222', 2),
  text(140, 22, 'ANTONELLI', 10, '#0b5f5c', 900), text(140, 38, 'wins Qatar', 9.5, '#222', 700));
const artRial = scene(W, H, '#e7efe2', rect(14, 14, 142, 44, '#7fa66b', 4), rect(20, 20, 130, 32, '#a9c99a', 3), circle(46, 36, 11, '#7fa66b'),
  text(108, 42, '3,000,000', 15, '#22421a', 900), text(85, 68, 'rials per US dollar', 9, '#22421a', 700));
const artBangla = scene(W, H, '#efe6dc', crowd(12, 66, 7, 14, 0.85, ['#2c3e50', '#1e7b4a', '#7b241c']), flame(132, 60, 1.2), smoke(132, 30, 0.6), text(140, 16, '2 killed', 10, '#8b1e1e', 900));
const artKohlu = scene(W, H, '#e9e1d6', poly('0,72 40,30 80,56 120,24 170,60 170,72', '#8d7b68'), rect(70, 46, 26, 26, '#3a3029'),
  path('M120 16 L150 46', 'none', '#6b4a2b', 4), path('M110 22 Q122 8 136 14', 'none', '#555', 5), text(36, 18, '11 miners', 11, '#8b1e1e', 900));
const artTaiwan = scene(W, H, '#eef2f8', path('M118 14 Q132 20 130 40 Q126 58 116 62 Q108 50 110 30 Z', '#2a8a55'),
  path('M0 10 Q40 4 70 20 L76 40 L60 64 L0 66 Z', '#d6a5a0'), arrowLine('70,44 104,40', '#b03030', 3),
  text(36, 40, 'BEIJING', 10, '#6b1e1e', 900), text(140, 70, 'DPP 10/22', 9.5, '#1e5b3a', 900));
const artCygnus = scene(W, H, '#0f1a33', ...Array.from({ length: 14 }, (_, i) => circle((i * 37) % 170, (i * 23) % 60, 0.8, '#cdd6ea')),
  rect(78, 14, 12, 40, '#eef1f5', 3), poly('78,14 84,2 90,14', '#eef1f5'), poly('78,46 72,56 78,54', '#c9ced6'), poly('90,46 96,56 90,54', '#c9ced6'),
  flame(84, 70, 0.7), text(136, 34, 'NG-25', 13, '#ffd166', 900), text(136, 50, 'to the ISS', 9.5, '#fff', 700));
const artMoto = scene(W, H, '#e9e9ee', rect(-60, 56, 300, 16, '#555a60'), circle(50, 52, 11, '#222'), circle(100, 52, 11, '#222'),
  poly('46,46 70,30 96,34 104,48 60,50', '#d12e2e'), circle(76, 26, 7, '#ffd166'), text(140, 24, 'MÁRQUEZ', 10, '#222', 900), text(140, 40, '2nd · retires', 9.5, '#222', 700));
const artMerseyside = scene(W, H, '#2a6f3a', text(44, 28, 'ARSENAL', 11, '#fff', 900), text(44, 56, '2', 24, '#fff', 900),
  text(126, 28, 'MAN CITY', 11, '#fff', 900), text(126, 56, '2', 24, '#fff', 900), ball(85, 44, 7));

export const day = {
  dow: 'Sunday', dayNum: 29, monthYear: 'Nov 2026', dayOfYear: 333,
  title: 'Sunday 29 November 2026', short: '29 Nov 2026',
  deck: 'Spain swings right · Saudis hit Yemen port as Pakistan sends troops · Zelensky offers ceasefire line',
  timeline: [['08:00', 'Spain polls open'], ['≈14:30', 'Antonelli wins'], ['≈15:00', 'Swiss results'], ['15:47', 'Cygnus launch'], ['19:00', 'Spain polls close'], ['≈21:00', 'PP+Vox past 176']],
  check: 'Every story here happened or was first reported on **Sunday 29 November 2026** (any time zone). Left out as other days’ news: Afghan school blast, LA quake, Taiwan and Victoria polling (all Sat 28; only Sunday counts and reactions shown) · Black Friday (Fri 27). No markets open on a Sunday.',
  stories: [
    { size: 'lead', region: 'EUROPE', place: 'Spain', sure: 'PROJECTED', src: 'Interior Ministry via RTVE', at: [-3.7, 40.4], art: artSpain, head: 'Spain swings right: PP and Vox top 176',
      text: 'Feijóo’s PP wins the snap election; with Vox, set for a majority. Sánchez’s PSOE 2nd; turnout near record.' },
    { size: 'lead', region: 'MIDDLE EAST', place: 'Yemen · Saudi Arabia', sure: 'CONFIRMED', src: 'France 24, Al Jazeera, Euronews', at: [42.6, 15.3], art: artGulf, head: 'Saudis hit Yemen port; Pakistan sends troops',
      text: 'Coalition hits Ras Isa; Houthis threaten Jeddah and Saudi Red Sea ports.' },
    { size: 'lead', region: 'EUROPE', place: 'Kyiv · Ukraine', sure: 'CONFIRMED', src: 'Kyiv Independent, Al Jazeera', at: [30.5, 50.4], art: artUkraine, head: 'Zelensky ready for ceasefire on current front',
      text: 'He calls it "a very big compromise"; Russian strikes kill 3 in Odesa and Zaporizhzhia.' },

    { size: 'mid', region: 'AFRICA', place: 'DR Congo', sure: 'OFFICIAL', src: 'Al Jazeera', at: [23.6, -2.9], art: artEbola, head: 'Ebola deaths pass 6,000', text: 'Congo’s worst outbreak; 8 provinces hit.' },
    { size: 'mid', region: 'MIDDLE EAST', place: 'Tel Aviv · Israel', sure: 'CONFIRMED', src: 'France 24', at: [34.8, 32.1], art: artIsrael, head: 'Netanyahu–Eisenkot talks: no deal', text: 'Two-hour unity meeting fails; deadline 6 Dec.' },
    { size: 'mid', region: 'MIDDLE EAST', place: 'Strait of Hormuz', sure: 'CLAIM', src: 'IRGC via Al Jazeera', at: [56.3, 26.6], art: artHormuz, head: 'Iran: two tankers hit mines', text: 'One a supertanker on fire off Khasab; unconfirmed.' },
    { size: 'mid', region: 'EUROPE', place: 'Switzerland', sure: 'OFFICIAL', src: 'swissinfo', at: [7.4, 46.9], art: artSwiss, head: 'Swiss loosen arms-export rules', text: 'Fireworks ban passes; pension VAT rise fails.' },
    { size: 'mid', region: 'SPORT', place: 'Lusail · F1', sure: 'RESULT', src: 'Motorsport Week', at: [51.45, 25.5], art: artF1, head: 'Antonelli wins Qatar GP', text: 'Debris costs pole-sitter Russell; Piastri 3rd.' },
    { size: 'mid', region: 'MIDDLE EAST', place: 'Tehran · Iran', sure: 'CONFIRMED', src: 'Al Jazeera', at: [51.4, 35.7], art: artRial, head: 'Rial crashes past 3 million', text: 'Was 1.15m a year ago; inflation 88.7%.' },
    { size: 'mid', region: 'ASIA', place: 'Bangladesh', sure: 'CONFIRMED', src: 'Al Jazeera, Dawn', at: [90.4, 23.7], art: artBangla, head: 'Deadly clashes over Hasina return', text: 'Awami League calls 2-day lockdown.' },
    { size: 'mid', region: 'ASIA', place: 'Pakistan', sure: 'REPORTED', src: 'Dawn', at: [69.3, 29.9], art: artKohlu, head: 'Gunmen kill 11 coal miners', text: 'Workers seized on the road in Kohlu.' },
    { size: 'mid', region: 'ASIA', place: 'Beijing · Taiwan', sure: 'OFFICIAL', src: 'Al Jazeera', at: [116.4, 39.9], art: artTaiwan, head: 'China insists on “reunification”', text: 'After DPP doubles its local wins to 10 of 22.' },
    { size: 'mid', region: 'SCIENCE', place: 'Florida · Space', sure: 'CONFIRMED', src: 'Space.com', at: [-80.6, 28.5], art: artCygnus, head: 'Cygnus cargo ship launches', text: 'Falcon 9 sends 11,000 lb to the ISS.' },
    { size: 'mid', region: 'SPORT', place: 'Valencia · MotoGP', sure: 'RESULT', src: 'Al Jazeera', at: [-0.6, 39.5], art: artMoto, head: 'Márquez bows out in 2nd', text: 'Raúl Fernández wins; Aprilia take title.' },
    { size: 'mid', region: 'SPORT', place: 'London · EPL', sure: 'RESULT', src: 'Yahoo Sports', at: [-0.1, 51.55], art: artMerseyside, head: 'Arsenal and City draw 2-2', text: 'Timber’s 83rd-minute goal keeps Arsenal top.' },

    { size: 'brief', region: 'EUROPE', place: 'Crete', at: [25.1, 35.3], text: '2,500 migrants on island after 1,700 arrive' },
    { size: 'brief', region: 'EUROPE', place: 'Russia', at: [37.6, 55.7], text: 'Claims 1,017 drones downed, 2nd night over 1,000' },
    { size: 'brief', region: 'EUROPE', place: 'Poland', at: [19.9, 50.1], text: 'Cold snap: −17°C in the south' },
    { size: 'brief', region: 'MIDDLE EAST', place: 'Gaza', at: [34.45, 31.5], text: 'Israeli strikes kill 2 despite truce' },
    { size: 'brief', region: 'MIDDLE EAST', place: 'Iran · US', at: [-77, 38.9], text: 'Report: Iran used Starlink in attacks' },
    { size: 'brief', region: 'ASIA', place: 'Kazakhstan', at: [71.4, 51.1], text: 'Snap local elections; 58.6% turnout' },
    { size: 'brief', region: 'ASIA', place: 'S. Korea', at: [126.6, 37.4], text: 'Boats collide off Incheon; 1 missing' },
    { size: 'brief', region: 'ASIA', place: 'Karachi', at: [67, 24.9], text: 'Building collapse toll rises to 16' },
    { size: 'brief', region: 'AFRICA', place: 'Nigeria', at: [6.5, 9.6], text: 'Bandits kill 14 in Niger State village' },
    { size: 'brief', region: 'AFRICA', place: 'South Sudan', at: [31.6, 4.9], text: 'Kiir lifts state of emergency before vote' },
    { size: 'brief', region: 'AFRICA', place: 'ICC', at: [4.3, 52.1], text: 'HRW urges Africa to stand by the court' },
    { size: 'brief', region: 'AMERICAS', place: 'Mexico', at: [-93.2, 18.4], text: 'Pemex refining hits record 1.4m b/d' },
    { size: 'brief', region: 'AMERICAS', place: 'NFL', at: [-95.4, 29.8], text: 'Texans beat Ravens 26-23 in overtime' },
    { size: 'brief', region: 'SPORT', place: 'Davis Cup', at: [11.3, 44.5], text: 'Italy beat Spain 2-1: 4th title in a row' },
    { size: 'brief', region: 'SPORT', place: 'EPL', at: [-3, 53.4], text: 'Everton 1-1 Liverpool; Hull win 3-2 at Palace' },
    { size: 'brief', region: 'SPORT', place: 'Cricket', at: [172.6, -43.5], text: 'NZ lead India by 243 after day 3' },
    { size: 'brief', region: 'SPORT', place: 'Serie A', at: [13.2, 46.1], text: 'Udinese 1-0 Fiorentina' },
  ],
};
