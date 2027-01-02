let mainPanel = document.getElementById('mainPanel'); // refreshTab() briefly points this at an off-screen copy
const dateline = document.getElementById('dateline');

window.addEventListener('error', function(e) { showFatalError('Script error: ' + e.message); });
window.addEventListener('unhandledrejection', function(e) {
  showFatalError('Unhandled error: ' + (e.reason && e.reason.message ? e.reason.message : e.reason));
});
function showFatalError(msg) {
  const box = document.createElement('div');
  box.className = 'error-box';
  box.textContent = msg;
  mainPanel.prepend(box);
}

function el(tag, opts) {
  const node = document.createElement(tag);
  opts = opts || {};
  if (opts.className) node.className = opts.className;
  if (opts.text !== undefined) node.textContent = opts.text;
  if (opts.href !== undefined) { node.href = opts.href; node.target = '_blank'; node.rel = 'noopener'; }
  return node;
}
function svgIcon(pathData, viewBox) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', viewBox || '0 0 24 24');
  svg.setAttribute('width', '16'); svg.setAttribute('height', '16');
  svg.setAttribute('fill', 'none');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', pathData);
  if (pathData === ICONS.maple) { // solid Canadian maple leaf (official flag shape)
    svg.setAttribute('viewBox', '2735 350 4130 4130');
    path.setAttribute('fill', 'currentColor');
    svg.appendChild(path);
    return svg;
  }
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '2');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  return svg;
}
const ICONS = {
  check: 'M10 6h10M10 12h10M10 18h10M3.5 6l1.5 1.5L8 4.5M3.5 12l1.5 1.5L8 10.5M3.5 18l1.5 1.5L8 16.5',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  wallet: 'M4 7h14a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V7zM4 7l11-3v3M16 13.5h1.5',
  menu: 'M4 6h16M4 12h16M4 18h16',
  pulse: 'M2 12h4l2.5-7 4 14L15 9l2 3h5',
  themes: 'M4 4h16v4H4zM4 10h10v10H4zM16 10h4v10h-4z',
  sectors: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  watch: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-4.3-4.3',
  sources: 'M10 13a5 5 0 007.1 0l3-3a5 5 0 00-7.1-7.1l-1.5 1.5M14 11a5 5 0 00-7.1 0l-3 3a5 5 0 007.1 7.1l1.5-1.5',
  history: 'M12 8v5l3 3M3 12a9 9 0 109-9 9 9 0 00-9 9z',
  trophy: 'M8 21h8M12 17v4M6 4h12v3a6 6 0 01-12 0V4zM6 5H3v2a3 3 0 003 3M18 5h3v2a3 3 0 01-3 3',
  lightbulb: 'M9 18h6M10 21h4M12 3a6 6 0 00-3.75 10.68c.47.38.75.96.75 1.57V16h6v-.75c0-.6.28-1.19.75-1.57A6 6 0 0012 3z',
  chip: 'M6 6h12v12H6zM9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3',
  drill: 'M3 21l4-4M5 15l3-3 4 4-3 3-4-4zM10 12l7-7M16 5l3 3M9 9l2 2',
  people: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20a6 6 0 0112 0M17 11a2.5 2.5 0 100-5M21 20a5 5 0 00-4-4.9',
  tree: 'M12 3l-6 8h3l-4 6h14l-4-6h3zM12 17v4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  home: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
  film: 'M4 5h16v14H4zM8 5v14M16 5v14M4 9h4M4 15h4M16 9h4M16 15h4',
  parliament: 'M3 21h18M4 21v-7h5M20 21v-7h-5M9 21V9h6v12M10 9l2-6 2 6M12 11a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM11 21v-3h2v3M6 17h1M17 17h1',
  bank: 'M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M3 10l9-6 9 6M4 10h16',
  health: 'M4 12h3l2-4 4 8 2-4h5',
  cart: 'M3 4h2l2.4 12.4a2 2 0 002 1.6h7.2a2 2 0 002-1.96L19 8H6M9 21a1 1 0 100-2 1 1 0 000 2zM17 21a1 1 0 100-2 1 1 0 000 2z',
  flask: 'M9 3h6M10 3v5l-5 9a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-9V3',
  building: 'M4 21V7l8-4 8 4v14M9 21v-6h6v6M9 11h.01M15 11h.01M9 15h.01M15 15h.01',
  bolt: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z',
  car: 'M3 13l2-6a2 2 0 012-1h10a2 2 0 012 1l2 6M5 13h14v5H5zM7 18v2M17 18v2M5 15h.01M19 15h.01',
  signal: 'M4 20h2v-3H4zM9 20h2v-7H9zM14 20h2v-11h-2zM19 20h2v-15h-2z',
  gem: 'M6 3h12l3 6-9 12L3 9zM3 9h18M9 3l3 6 3-6',
  pie: 'M11 3.05A9 9 0 1020.95 13H11V3.05zM14 2.6a8 8 0 017.4 7.4H14V2.6z',
  coin: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v10M9.3 9.6c0-1.1 1-1.7 2.7-1.7s2.7.7 2.7 1.7-1.1 1.4-2.7 1.9-2.7 1.1-2.7 2 1.1 1.5 2.7 1.5 2.7-.6 2.7-1.5',
  maple: 'm4890 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z',
  bitcoin: 'M6 5h7a3.5 3.5 0 010 7H6zM6 12h8a3.5 3.5 0 010 7H6zM6 5v14M8.5 3v2M12 3v2M8.5 19v2M12 19v2',
  frontpage: 'M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M7 8h7v4H7zM7 15h7',
  newspaper: 'M4 4h13a2 2 0 012 2v13a1 1 0 01-1.4.9L14 18H4a2 2 0 01-2-2V6a2 2 0 012-2z M7 8h7M7 11h7M7 14h4M17 8v9'
};
function widgetIcon(key, bg, color) {
  const wrap = el('div', { className: 'w-icon' });
  wrap.style.background = bg;
  wrap.style.color = color;
  wrap.appendChild(svgIcon(ICONS[key]));
  return wrap;
}

function todayKey() {
  return new Date().toLocaleDateString('en-CA'); // local date, not UTC
}
function fmtDateHuman(key) {
  const d = new Date(key + 'T12:00:00');
  return d.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

/* --- direction inference --- */
const UP_WORDS = ['rose','gained','record','climbed','jumped','higher','surged','extended','rallied','advanced','popped'];
const DOWN_WORDS = ['fell','fall','fallen','dropped','slipped','declined','tumbled','lower','sank','sunk','down','pulled back','eased','slid','retreated'];
function inferDirection(note) {
  const t = (note || '').toLowerCase();
  const up = UP_WORDS.some(w => t.includes(w));
  const down = DOWN_WORDS.some(w => t.includes(w));
  if (up && !down) return 'up';
  if (down && !up) return 'down';
  return 'flat';
}
function sparkline(direction) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'spark');
  svg.setAttribute('width', '100%'); svg.setAttribute('height', '26');
  svg.setAttribute('viewBox', '0 0 120 26'); svg.setAttribute('preserveAspectRatio', 'none');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  let d, color;
  if (direction === 'up') { d = 'M2,21 C20,19 35,17 50,13 C65,9 80,8 100,4 C108,2.5 112,2 118,1'; color = 'var(--mint)'; }
  else if (direction === 'down') { d = 'M2,4 C20,6 35,9 50,12 C65,15 80,18 100,21 C108,22.5 112,23 118,24'; color = 'var(--pink-deep)'; }
  else { d = 'M2,13 C25,11 40,15 55,13 C70,11 85,15 100,13 C108,12 112,14 118,13'; color = 'var(--ink-faint)'; }
  path.setAttribute('d', d); path.setAttribute('fill', 'none');
  path.setAttribute('stroke', color); path.setAttribute('stroke-width', '2.5'); path.setAttribute('stroke-linecap', 'round');
  svg.appendChild(path);
  return svg;
}


/* --- Key Times: the moments that matter most on each tab (all times Eastern) --- */
const KT_ET = () => { // current Eastern time pieces
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { date: p.year + '-' + p.month + '-' + p.day, dow: p.weekday, min: (+p.hour % 24) * 60 + (+p.minute) };
};
const KT_MIN = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const KT_FMT = t => { let [h, m] = t.split(':').map(Number); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + String(m).padStart(2, '0') + ' ' + ap; };
const KT_IN = mins => mins < 60 ? mins + 'm' : Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm';
// U.S. exchange holidays / early closes (NYSE calendar). TSX keeps normal hours on U.S. Thanksgiving.
const US_MARKET_DAYS = { '2026-11-26': 'closed', '2026-11-27': 'early', '2026-12-24': 'early', '2026-12-25': 'closed', '2027-01-01': 'closed' };
const KEY_DATES = [
  { date: '2026-11-25', tabs: ['markets', 'government'], label: 'U.S. inflation (PCE), GDP and jobless claims · 8:30 AM', url: 'https://www.bea.gov/news/schedule' },
  { date: '2026-11-26', tabs: ['markets', 'crypto'], label: 'U.S. markets closed for Thanksgiving (TSX open normal hours)', url: 'https://www.nyse.com/trade/hours-calendars' },
  { date: '2026-11-27', tabs: ['markets', 'crypto'], label: 'U.S. markets close early at 1:00 PM', url: 'https://www.nyse.com/trade/hours-calendars' },
  { date: '2026-12-09', tabs: ['markets', 'crypto', 'government'], label: 'Bank of Canada rate decision 9:45 AM · U.S. Fed decision 2:00 PM', url: 'https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/' },
  { date: '2026-12-24', tabs: ['markets'], label: 'U.S. markets close early at 1:00 PM', url: 'https://www.nyse.com/trade/hours-calendars' },
  { date: '2026-12-25', tabs: ['markets'], label: 'Markets closed for Christmas', url: 'https://www.nyse.com/trade/hours-calendars' },
];
const KEY_TIMES = {
  markets: {
    title: 'Key Times Today · Stocks (ET)', weekdaysOnly: true,
    rows: [
      { from: '04:00', to: '09:30', label: 'Pre-market', why: 'Early trading on overnight news and earnings. Volume is thin, so swings can be exaggerated.' },
      { from: '08:30', label: 'Economic data', why: 'U.S. and Canadian jobs, inflation and GDP reports usually come out now and can move markets before the open.' },
      { from: '09:30', to: '10:30', label: 'Opening bell + first hour', why: 'The busiest, most volatile hour. Overnight news gets priced in.', key: true },
      { from: '11:30', to: '14:00', label: 'Midday lull', why: 'Trading slows down. Moves are usually smaller and mean less.' },
      { from: '15:00', to: '16:00', label: 'Power hour', why: 'Volume picks back up as big funds set positions before the close.', key: true },
      { from: '16:00', label: 'Closing bell (NYSE, Nasdaq, TSX)', why: "The day's official closing prices are set.", key: true },
      { from: '16:00', to: '20:00', label: 'After hours', why: 'Most big companies report earnings now. Thin trading, big reactions.' },
    ],
  },
  crypto: {
    title: 'Key Times · Crypto (ET, open 24/7)',
    rows: [
      { from: '03:00', to: '08:00', label: 'Europe trading', why: 'London opens. Activity picks up after the quiet overnight stretch.' },
      { from: '08:00', to: '12:00', label: 'U.S.–Europe overlap', why: 'Typically the busiest window of the day for crypto, with the most buyers and sellers.', key: true },
      { from: '09:30', label: 'U.S. stock open', why: 'Crypto often moves with tech stocks, especially on big market days.', key: true },
      { from: '16:00', label: 'U.S. stock close', why: 'Bitcoin and Ether ETF flows for the day get tallied after this.' },
      { from: '19:00', label: 'Daily candle close (00:00 UTC)', why: 'Most exchanges reset their 24-hour numbers here, so "today\'s change" restarts.', key: true },
      { from: '19:00', to: '03:00', label: 'Asia trading', why: 'Tokyo, Hong Kong and Singapore drive overnight moves.' },
    ],
    note: 'Weekends usually have fewer traders, so prices can jump more sharply. CME bitcoin futures pause from Friday 5 PM to Sunday 6 PM ET.',
  },
  government: {
    title: 'Key Times · Government & Central Banks (ET)', weekdaysOnly: true,
    rows: [
      { from: '08:30', label: 'Statistics Canada "The Daily" + U.S. data', why: 'Official numbers on jobs, inflation, GDP and trade are released.', key: true },
      { from: '09:45', label: 'Bank of Canada rate decisions', why: 'On scheduled dates only. Moves mortgage, loan and savings rates. Next: Wed Dec 9.', key: true },
      { from: '14:00', label: 'U.S. Federal Reserve decisions', why: 'On scheduled dates only; press conference at 2:30 PM. Next: Wed Dec 9.', key: true },
      { from: '14:15', to: '15:00', label: 'Question Period (House of Commons)', why: 'Mon–Thu on sitting days (Fri at 11:15 AM). Ministers answer on the day\'s big issues.' },
      { from: '16:00', label: 'Federal budgets and economic updates', why: 'Usually tabled after markets close, so the news lands after trading ends.' },
    ],
  },
};
function usMarketStatus(et) {
  const tag = US_MARKET_DAYS[et.date];
  if (et.dow === 'Sat' || et.dow === 'Sun') return 'U.S. and TSX stock markets are closed for the weekend · opens Monday 9:30 AM ET';
  if (tag === 'closed') return 'U.S. stock markets are closed today for a holiday';
  const close = tag === 'early' ? KT_MIN('13:00') : KT_MIN('16:00');
  if (et.min < KT_MIN('09:30')) return 'Stock markets open in ' + KT_IN(KT_MIN('09:30') - et.min) + ' (9:30 AM ET)';
  if (et.min < close) return 'Stock markets are open · close in ' + KT_IN(close - et.min) + (tag === 'early' ? ' (early 1:00 PM close today)' : ' (4:00 PM ET)');
  return 'Stock markets are closed for the day · opens next trading day 9:30 AM ET';
}
function buildKeyTimes(tab) {
  const cfg = KEY_TIMES[tab];
  if (!cfg) return el('div');
  const et = KT_ET();
  const weekend = et.dow === 'Sat' || et.dow === 'Sun';
  const widget = widgetShell('w-span-12 key-times', 'history', 'var(--sky-soft)', 'var(--sky)', cfg.title);
  const status = tab === 'crypto' ? 'Crypto trades around the clock · it is ' + KT_FMT(String(Math.floor(et.min / 60)) + ':' + String(et.min % 60).padStart(2, '0')) + ' ET'
    : tab === 'markets' ? usMarketStatus(et)
    : (weekend ? 'No scheduled releases on weekends' : 'Government releases happen on weekday mornings and afternoons');
  widget.appendChild(el('p', { className: 'kt-status', text: status }));
  const list = el('div', { className: 'kt-list' });
  let nextMarked = false;
  cfg.rows.forEach(r => {
    const a = KT_MIN(r.from), b = r.to ? KT_MIN(r.to) : a + 15;
    const inWin = b > a ? (et.min >= a && et.min < b) : (et.min >= a || et.min < b);
    const live = !(cfg.weekdaysOnly && weekend) && inWin;
    let next = false;
    if (!live && !nextMarked && !(cfg.weekdaysOnly && weekend) && a > et.min) { next = true; nextMarked = true; }
    const row = el('div', { className: 'kt-row' + (live ? ' now' : '') + (next ? ' next' : '') + (r.key ? ' key' : '') });
    row.appendChild(el('div', { className: 'kt-time', text: KT_FMT(r.from) + (r.to ? '–' + KT_FMT(r.to) : '') }));
    const body = el('div', { className: 'kt-body' });
    const t = el('p', { className: 'kt-label', text: r.label });
    if (live) t.appendChild(el('span', { className: 'kt-tag now', text: 'Now' }));
    else if (next) t.appendChild(el('span', { className: 'kt-tag', text: 'Next · in ' + KT_IN(a - et.min) }));
    body.appendChild(t);
    body.appendChild(el('p', { className: 'kt-why', text: r.why }));
    row.appendChild(body);
    list.appendChild(row);
  });
  widget.appendChild(list);
  const dates = KEY_DATES.filter(d => d.tabs.includes(tab) && d.date >= et.date).slice(0, 4);
  if (dates.length) {
    const dl = el('div', { className: 'kt-dates' });
    dl.appendChild(el('p', { className: 'kt-dates-title', text: 'Dates ahead' }));
    dates.forEach(d => {
      const row = el('a', { className: 'kt-date', href: d.url });
      row.appendChild(el('span', { className: 'kt-date-day', text: new Date(d.date + 'T12:00:00').toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' }) }));
      row.appendChild(el('span', { text: d.label }));
      dl.appendChild(row);
    });
    widget.appendChild(dl);
  }
  if (cfg.note) widget.appendChild(el('p', { className: 'live-updated', text: cfg.note }));
  return widget;
}
// Shown under live prices: when the numbers were last refreshed, with a warning if they are behind.
function freshness(ts, label) {
  if (!ts) return label;
  const mins = Math.round((Date.now() - ts) / 60000);
  const ago = mins < 1 ? 'just now' : mins < 60 ? mins + ' min ago' : Math.round(mins / 60) + ' h ago';
  return (mins > 45 ? 'Delayed · updated ' : 'Live · updated ') + ago;
}

/* --- live prices (prices.json, refreshed ~every 5 min; crypto refreshed straight from CoinGecko in the browser) --- */
let PRICES = null;
function liveSpark(points, up) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'spark');
  svg.setAttribute('width', '100%'); svg.setAttribute('height', '26');
  svg.setAttribute('viewBox', '0 0 120 26'); svg.setAttribute('preserveAspectRatio', 'none');
  const pts = (points || []).filter(v => typeof v === 'number');
  if (pts.length < 2) return sparkline(up === null ? 'flat' : (up ? 'up' : 'down'));
  const min = Math.min(...pts), max = Math.max(...pts), span = (max - min) || 1;
  const d = pts.map((v, i) => (i ? 'L' : 'M') + (2 + i * 116 / (pts.length - 1)).toFixed(1) + ',' + (23 - (v - min) / span * 21).toFixed(1)).join(' ');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d); path.setAttribute('fill', 'none');
  path.setAttribute('stroke', up === null ? 'var(--ink-faint)' : (up ? 'var(--mint)' : 'var(--pink-deep)'));
  path.setAttribute('stroke-width', '2.5'); path.setAttribute('stroke-linecap', 'round'); path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  return svg;
}
function fmtNum(v) {
  if (typeof v !== 'number') return '—';
  if (Math.abs(v) >= 1e12) return (v / 1e12).toFixed(2) + 'T';
  if (Math.abs(v) >= 1e9) return (v / 1e9).toFixed(1) + 'B';
  if (Math.abs(v) >= 1) return v.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: Math.abs(v) < 100 ? 2 : 0 });
  return v.toPrecision(4);
}
function pctPill(pct) {
  if (typeof pct !== 'number') return el('div', { className: 'delta-pill flat', text: '● —' });
  const cls = pct > 0.05 ? 'up' : pct < -0.05 ? 'down' : 'flat';
  return el('div', { className: 'delta-pill ' + cls, text: (pct > 0 ? '▲ +' : pct < 0 ? '▼ ' : '● ') + pct.toFixed(2) + '%' });
}
// Dec 28 (Jayden): prices on this site are shown in Canadian dollars. In prices.json, '$' means U.S. dollars and 'C$' Canadian.
function usdCad() { const m = PRICES && (PRICES.markets || []).find(x => x.symbol === 'CAD=X'); return m && m.price ? m.price : null; }
function cadPrice(p) { // { price, prefix } in C$; falls back to a clearly labelled US$ price if there's no exchange rate
  if (p.prefix !== '$' || typeof p.price !== 'number') return { price: p.price, prefix: p.prefix || '' };
  const r = usdCad(); return r ? { price: p.price * r, prefix: 'C$' } : { price: p.price, prefix: 'US$' };
}
function boardPrice(p) {
  if (typeof p.price !== 'number') return '—';
  if (p.symbol === 'CAD=X') return 'C$' + p.price.toFixed(4);
  const c = cadPrice(p), a = Math.abs(c.price), whole = a >= (c.prefix ? 10000 : 1000);
  const n = a >= 1e9 || a < 1 ? fmtNum(c.price) : c.price.toLocaleString('en-CA', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 });
  return c.prefix + n + (p.suffix || '');
}
const shortCo = n => (n || '').replace(/,? (Inc|Ltd|Corp|Corporation|Limited|plc|N\.V|S\.A|Holdings|Co)\.?$/i, '').replace(/,$/, '');
// "Bitcoin (BTC)" -> name + ticker
function splitTicker(n) { const m = (n || '').match(/^(.*) \(([^)]+)\)$/); return m ? [m[1], m[2]] : [n || '', '']; }
const BOARD_NAMES = { 'CAD=X': ['U.S. dollar', ''], 'CL=F': ['WTI crude', 'per barrel'], 'GC=F': ['Gold', 'per ounce'] };

/* --- Price board: one tabbed list instead of rows of cards (Dec 28). Tab and "Show all" survive the 3-minute refresh. --- */
const BOARD = {};
function boardRow(r, max) {
  const n = r.pct, cls = typeof n !== 'number' || Math.abs(n) < 0.005 ? 'flat' : n > 0 ? 'up' : 'down';
  const row = el('a', { className: 'pb-row', href: r.url || '#' });
  const name = el('span', { className: 'pb-name', text: r.name });
  if (r.tag) name.appendChild(el('small', { text: r.tag }));
  row.appendChild(name);
  if (max) { // sectors: a bar either side of zero
    const bar = el('span', { className: 'pb-bar ' + cls }), fill = el('i');
    fill.style.width = (Math.abs(n || 0) / max * 50).toFixed(1) + '%'; bar.appendChild(fill); row.appendChild(bar);
  } else {
    if (r.spark) { const sp = el('span', { className: 'pb-spark' }); sp.appendChild(liveSpark(r.spark, cls === 'flat' ? null : cls === 'up')); row.appendChild(sp); }
    row.appendChild(el('span', { className: 'pb-price', text: r.price }));
  }
  row.appendChild(el('span', { className: 'pb-pct ' + cls, text: typeof n === 'number' ? (cls === 'up' ? '+' : cls === 'down' ? '−' : '') + Math.abs(n).toFixed(2) + '%' : '—' }));
  return row;
}
// Tabs with a sliding underline, shared by the price lists and News. pick(key) shows that tab's content in body.
function tabStrip(tabs, label, body, pick) {
  const bar = el('div', { className: 'pb-tabs' }), ink = el('i', { className: 'pb-ink' }), btns = [];
  bar.setAttribute('role', 'tablist'); bar.setAttribute('aria-label', label); body.setAttribute('role', 'tabpanel');
  const moveInk = () => { const b = btns.find(x => x.getAttribute('aria-selected') === 'true'); if (b && b.offsetWidth) ink.style.transform = 'translateX(' + b.offsetLeft + 'px) scaleX(' + b.offsetWidth / 100 + ')'; };
  const mark = key => btns.forEach((b, i) => { const on = tabs[i].key === key; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  tabs.forEach((t, i) => {
    const b = el('button', { className: 'pb-tab', text: t.label }); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', body.id);
    b.onclick = () => {
      if (b.getAttribute('aria-selected') === 'true') return;
      pick(t.key); ink.classList.add('slide'); moveInk();
      if (body.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) body.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 180, easing: 'ease-out' });
    };
    b.onkeydown = e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const x = btns[(i + d + tabs.length) % tabs.length]; x.click(); x.focus(); e.preventDefault(); } };
    btns.push(b); bar.appendChild(b);
  });
  bar.appendChild(ink);
  if (window.ResizeObserver) new ResizeObserver(moveInk).observe(bar);
  return { bar, mark };
}
function buildPriceBoard(id, title, tabs, ts, summary) {
  tabs = tabs.filter(t => t.rows.length);
  const st = BOARD[id] || (BOARD[id] = { tab: '', all: false });
  const widget = widgetShell('w-span-12', 'pulse', 'var(--mint-soft)', 'var(--mint-deep)', title);
  widget.classList.add('price-board');
  if (summary) widget.appendChild(el('p', { className: 'pb-sum', text: summary }));
  const body = el('div', { className: 'pb-body' }); body.id = 'pb-' + id;
  const draw = () => {
    const t = tabs.find(x => x.key === st.tab) || tabs[0];
    strip.mark(t.key);
    body.innerHTML = '';
    const phone = window.matchMedia('(max-width: 700px)').matches, limit = phone ? 6 : 10;
    const max = t.bars ? Math.max(0.01, ...t.rows.map(r => Math.abs(r.pct || 0))) : 0;
    let cols;
    if (t.split) {
      cols = [['Biggest gains', t.rows.filter(r => r.pct > 0)], ['Biggest drops', t.rows.filter(r => r.pct < 0)]].filter(c => c[1].length);
    } else {
      const rows = st.all ? t.rows : t.rows.slice(0, limit), half = Math.ceil(rows.length / 2);
      cols = phone ? [['', rows]] : [['', rows.slice(0, half)], ['', rows.slice(half)]];
    }
    const grid = el('div', { className: 'pb-grid' });
    cols.forEach(([head, rows]) => {
      const c = el('div', { className: 'pb-col' });
      if (head) c.appendChild(el('div', { className: 'pb-head', text: head }));
      (t.split && !st.all ? rows.slice(0, phone ? 3 : 5) : rows).forEach(r => c.appendChild(boardRow(r, max)));
      grid.appendChild(c);
    });
    body.appendChild(grid);
    const hidden = t.split ? cols.some(c => c[1].length > (phone ? 3 : 5)) : t.rows.length > limit;
    if (hidden) {
      const more = el('button', { className: 'pb-more', text: st.all ? 'Show less' : 'Show all ' + t.rows.length });
      more.type = 'button'; more.onclick = () => { st.all = !st.all; draw(); }; body.appendChild(more);
    }
    if (t.note) body.appendChild(el('p', { className: 'live-updated', text: t.note }));
  };
  const strip = tabStrip(tabs, title, body, k => { st.tab = k; st.all = false; draw(); });
  widget.appendChild(strip.bar); widget.appendChild(body); draw();
  const note = el('p', { className: 'live-updated' }), r = usdCad();
  note.appendChild(document.createTextNode(freshness(ts, 'Live · updated ' + (PRICES.generated_at || '')) + (r ? ' · Prices in Canadian dollars (US$1 = C$' + r.toFixed(2) + ')' : '') + ' · '));
  (PRICES.sources || []).filter(src => id === 'crypto' ? /coingecko/i.test(src.title) : /yahoo/i.test(src.title)).forEach((src, i) => {
    if (i) note.appendChild(document.createTextNode(', '));
    note.appendChild(el('a', { href: src.url, text: src.title.split(' — ')[0] }));
  });
  widget.appendChild(note);
  return widget;
}
function marketsBoard() {
  const quote = p => { const b = BOARD_NAMES[p.symbol]; return { name: b ? b[0] : p.name, tag: b ? b[1] : '', price: boardPrice(p), pct: p.change_pct, url: p.url, spark: p.spark }; };
  return buildPriceBoard('markets', 'Live Markets', [
    { key: 'indexes', label: 'Overview', rows: PRICES.markets.map(quote) },
    { key: 'stocks', label: 'Big names', rows: (PRICES.stocks || []).map(p => ({ ...quote(p), tag: (p.symbol || '').replace(/\.TO$/, '') })) },
    { key: 'sectors', label: 'Sectors', bars: true, note: 'U.S. sectors, measured by the ETF (a fund that trades like a stock) that tracks each one.',
      rows: (PRICES.sectors || []).slice().sort((a, b) => (b.change_pct ?? 0) - (a.change_pct ?? 0)).map(s => ({ name: s.name, tag: s.symbol, pct: s.change_pct, url: s.url })) },
    { key: 'movers', label: 'Biggest moves', split: true, note: 'U.S.-listed companies worth US$2 billion or more.',
      rows: (PRICES.stock_movers || []).map(m => ({ name: shortCo(m.name), tag: m.symbol, price: boardPrice({ price: m.price, prefix: /\.TO$/.test(m.symbol || '') ? 'C$' : '$' }), pct: m.pct, url: m.url })) },
  ], PRICES.updated_ts);
}
function cryptoBoard() {
  const g = PRICES.crypto_global, coin = (c, pct) => { const [name, tag] = splitTicker(c.name); return { name, tag, price: boardPrice({ price: c.price, prefix: '$' }), pct, url: c.url, spark: c.spark }; };
  const sum = g ? 'All crypto is worth ' + boardPrice({ price: g.market_cap_usd, prefix: '$' }).replace(/T$/, ' trillion').replace(/B$/, ' billion') + ', ' + (Math.abs(g.market_cap_change_pct) < 0.05 ? 'flat' : (g.market_cap_change_pct > 0 ? 'up ' : 'down ') + Math.abs(g.market_cap_change_pct).toFixed(2) + '%') + ' over 24 hours. Bitcoin makes up ' + g.btc_dominance.toFixed(1) + '% of it.' : '';
  return buildPriceBoard('crypto', 'Live Crypto', [
    { key: 'coins', label: 'Top coins', rows: PRICES.crypto.map(c => coin(c, c.change_pct)), note: 'Lines show the past 7 days. Percentages cover the past 24 hours.' },
    { key: 'movers', label: 'Biggest moves', split: true, rows: (PRICES.crypto_movers || []).map(m => coin(m, m.pct)), note: 'Among the 100 largest coins, past 24 hours.' },
  ], PRICES.crypto_ts || PRICES.updated_ts, sum);
}
// Crypto write-ups quote U.S. dollars with a bare "$"; label them so they can't be read as the C$ prices above. (C$ and US$ are left alone.)
function labelUsd(v) {
  if (typeof v === 'string') return v.replace(/(^|[^A-Za-z$])\$(?=\d)/g, '$1US$$');
  if (Array.isArray(v)) return v.map(labelUsd);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'sources' ? x : labelUsd(x)]));
  return v;
}

// Mood meter: turns a % move into a plain-language level (1 big drop … 5 strong day).
const MOODS = [null,
  { label: 'Big drop', cls: 'down' }, { label: 'Slight dip', cls: 'down' }, { label: 'Calm', cls: 'flat' },
  { label: 'Slight gain', cls: 'up' }, { label: 'Strong day', cls: 'up' }];
function pulseHit(p) { // the live price behind a Pulse row (prices.json / CoinGecko)
  const first = (p.index || '').toLowerCase().split(' ')[0];
  return PRICES && first ? [].concat(PRICES.markets || [], PRICES.crypto || []).find(x => (x.name || '').toLowerCase().split(' ')[0] === first) : null;
}
// Dec 28: the first line of every Pulse row is written from the same live number as its bar and label, so they can't disagree.
function pulseNow(p) {
  const name = (p.index || '').toLowerCase(), g = PRICES && PRICES.crypto_global;
  if (name.includes('dominance')) return g ? 'Bitcoin makes up ' + g.btc_dominance.toFixed(1) + '% of the whole crypto market.' : '';
  const crypto = name.includes('market cap') || (PRICES && (PRICES.crypto || []).includes(pulseHit(p)));
  const h = name.includes('market cap') ? (g ? { price: g.market_cap_usd, prefix: '$', change_pct: g.market_cap_change_pct } : null) : pulseHit(p);
  if (!h || typeof h.change_pct !== 'number') return '';
  const n = h.change_pct, dir = Math.abs(n) < 0.05 ? 'Flat' : (n > 0 ? 'Up ' : 'Down ') + Math.abs(n).toFixed(2) + '%';
  const c = cadPrice(h);
  return dir + ' at ' + c.prefix + fmtNum(c.price) + (h.suffix || '') + (crypto ? ', over the past 24 hours.' : marketsOpenNow() ? ' so far today.' : ' in the latest session.');
}
// Plain, undated background for a Pulse row's pop-up, used when there's no current write-up.
const PULSE_ABOUT = {
  's&p': 'The S&P 500 tracks about 500 of the biggest U.S. companies, so it’s a good single snapshot of the U.S. market. Many Canadian RRSPs and TFSAs hold it through funds.',
  nasdaq: 'The Nasdaq is packed with technology companies, so it tends to swing more than other indexes when big tech stocks move.',
  dow: 'The Dow follows 30 large, well-known U.S. companies. It holds fewer tech stocks than the Nasdaq, so it often moves less.',
  's&p/tsx': 'Canada’s main index leans on banks, energy and mining rather than tech, so it doesn’t always move with Wall Street.',
  bitcoin: 'Bitcoin is the largest cryptocurrency, and most other coins tend to move in the same direction as it does.',
  ethereum: 'Ethereum is the second-largest cryptocurrency, and many crypto apps and tokens run on its network.',
  total: 'This is the combined value of all cryptocurrencies, so it shows how the whole market is doing rather than one coin.',
};
function pulseAbout(p) { return PULSE_ABOUT[(p.index || '').toLowerCase().split(' ')[0]] || ''; }
function marketsOpenNow() {
  const et = KT_ET(), tag = US_MARKET_DAYS[et.date];
  if (et.dow === 'Sat' || et.dow === 'Sun' || tag === 'closed') return false;
  return et.min >= 570 && et.min < (tag === 'early' ? 780 : 960);
}
// Builds one Market / Crypto Pulse row. The written note shows only while the write-up is current.
function pulseRow(p, fresh) {
  const mood = moodFor(p, inferDirection(p.note)), now = pulseNow(p), note = fresh || !now && !PRICES ? (p.note || '') : '';
  const chip = el('div', { className: 'pulse-chip pro-row' });
  const top = el('div', { className: 'pulse-chip-top' });
  top.appendChild(el('div', { className: 'idx', text: p.index || '' }));
  top.appendChild(el('div', { className: 'delta-pill ' + mood.cls, text: mood.label }));
  chip.appendChild(top);
  chip.appendChild(moodMeter(mood)); // level bars back (Nov 30, Jayden)
  if (now) chip.appendChild(el('div', { className: 'pulse-now', text: now }));
  if (note) { const n = noteWithCite((now && fresh && fresh.time ? 'At ' + fresh.time + ': ' : '') + note); chip.appendChild(n); }
  makePoppable(chip, p.index || '', mood.label, [now, note].filter(Boolean).join(' '), fresh ? p.detail : pulseAbout(p));
  return chip;
}
// One plain sentence on how the day is going, from live prices only (Dec 28).
function takeaway(kind) {
  if (!PRICES) return null;
  const find = s => (PRICES.markets || []).find(x => x.symbol === s);
  const g = PRICES.crypto_global, btc = (PRICES.crypto || []).find(x => /^bitcoin/i.test(x.name || ''));
  const pair = kind === 'crypto' ? [btc && ['Bitcoin', btc.change_pct], g && ['the whole crypto market', g.market_cap_change_pct]] : [find('^GSPTSE') && ['The TSX', find('^GSPTSE').change_pct], find('^GSPC') && ['the S&P 500', find('^GSPC').change_pct]];
  if (pair.some(x => !x || typeof x[1] !== 'number')) return null;
  const [a, b] = pair.map(x => x[1]), big = Math.max(Math.abs(a), Math.abs(b)), same = a * b > 0;
  const crypto = kind === 'crypto', open = crypto || marketsOpenNow();
  const mood = big < 0.5 ? 'A calm day' : !same ? 'A mixed day' : a > 0 ? (big >= 1.5 ? 'A strong day' : 'A good day') : (big >= 1.5 ? 'A rough day' : 'A slightly down day');
  const say = v => Math.abs(v) < 0.05 ? 'flat' : (v > 0 ? 'up ' : 'down ') + Math.abs(v).toFixed(1) + '%';
  const w = el('p', { className: 'takeaway' });
  w.appendChild(el('b', { text: mood + (crypto ? ' for crypto' : ' for stocks') + (crypto ? '. ' : open ? ' so far. ' : ' in the latest session. ') }));
  w.appendChild(document.createTextNode(pair[0][0] + ' is ' + say(a) + ' and ' + pair[1][0] + ' is ' + say(b) + (crypto ? ' over the past 24 hours.' : '.')));
  w.appendChild(el('small', { text: big < 0.5 ? 'Moves this small are normal day-to-day noise.' : big < 1.5 ? 'Moves like this are common and don’t say much on their own.' : crypto ? 'Swings this size happen often in crypto.' : 'That’s a bigger move than most days. One day still doesn’t make a trend.' }));
  return w;
}
// "Prices updated … · written analysis from …" at the top of Markets and Crypto. Says plainly when the write-up is too old to show.
function statusLine(data, kind) {
  const a = writeupAge(data && data.generated_at), old = !a || a.hours >= WRITEUP_MAX_H;
  const ts = PRICES && (kind === 'crypto' ? PRICES.crypto_ts || PRICES.updated_ts : PRICES.updated_ts);
  const m = ts ? Math.round((Date.now() - ts) / 60000) : null;
  const ago = m == null ? 'loading' : m < 2 ? 'updated just now' : m < 60 ? 'updated ' + m + ' min ago' : 'last updated ' + new Date(ts).toLocaleString('en-US', { timeZone: 'America/Toronto', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET';
  return el('p', { className: 'status-line', text: 'Prices ' + ago + ' · ' + (old ? 'Showing live numbers only. The written analysis returns with its next update' + (a ? ' (last one: ' + a.day + ').' : '.') : 'Written analysis from ' + a.label + ' ET') });
}
const WRITEUP_MAX_H = 20; // older than this, the notes, sectors and themes are hidden instead of sitting beside today's prices
function currentWriteup(data) { // returns { data, fresh }: fresh is null when the write-up is out of date
  const a = writeupAge(data && data.generated_at);
  if (a && a.hours < WRITEUP_MAX_H) return { data, fresh: { time: a.time } };
  return { data: { ...data, themes: [], sectors: [], categories: [], movers: [], sources: [] }, fresh: null };
}
function pulsePct(p, dir) {
  const name = (p.index || '').toLowerCase();
  if (PRICES) {
    if (name.includes('dominance')) return null;
    if (name.includes('market cap') && PRICES.crypto_global) return PRICES.crypto_global.market_cap_change_pct;
    const first = name.split(' ')[0];
    const hit = [].concat(PRICES.markets || [], PRICES.crypto || []).find(x => (x.name || '').toLowerCase().split(' ')[0] === first);
    // Futures (oil) trade overnight, so their live move can differ from the session the note describes.
    if (hit && typeof hit.change_pct === 'number' && !(hit.symbol || '').includes('=F')) return hit.change_pct;
  }
  if (dir === 'flat' || name.includes('dominance')) return null;
  const m = (p.note || '').match(/(\d+(?:\.\d+)?)\s*%/);
  if (!m || +m[1] > 20) return null;
  return dir === 'down' ? -m[1] : +m[1];
}
function moodFor(p, dir) {
  const pct = pulsePct(p, dir);
  let lvl;
  if (typeof pct === 'number') lvl = pct <= -1.5 ? 1 : pct <= -0.5 ? 2 : pct < 0.5 ? 3 : pct < 1.5 ? 4 : 5;
  else lvl = dir === 'up' ? 4 : dir === 'down' ? 2 : 3;
  return { level: lvl, ...MOODS[lvl] };
}
function moodMeter(mood) {
  const wrap = el('div', { className: 'mood' });
  const bar = el('div', { className: 'mood-bar' });
  for (let i = 1; i <= 5; i++) bar.appendChild(el('span', { className: i === mood.level ? 'on ' + mood.cls : '' }));
  wrap.appendChild(bar);
  const scale = el('div', { className: 'mood-scale' });
  ['Big drop', 'Calm', 'Big gain'].forEach(t => scale.appendChild(el('span', { text: t })));
  wrap.appendChild(scale);
  return wrap;
}

// Pulse first, then Themes, at the top of the Markets and Crypto tabs.
function moveToTop() {
  ['2', '1', 'w', '0'].forEach(n => { const w = mainPanel.querySelector('[data-top="' + n + '"]'); if (w) mainPanel.prepend(w); });
}

// Tap a card to pop it out big, with a plain-language "Why it matters" when the update includes one.
// Note text with the trailing "(Source; Source)." split off into small muted type.
function noteWithCite(text) {
  const d = el('div', { className: 'note' });
  const m = text.match(/^(.*?)\s*\(([^()]+)\)\.?\s*$/s);
  if (m && m[1].length > 20) {
    d.appendChild(document.createTextNode(m[1].replace(/[,;]$/, '') + '.'));
    d.appendChild(el('span', { className: 'cite', text: m[2] }));
  } else d.textContent = text;
  return d;
}
function makePoppable(card, title, label, text, detail) {
  card.classList.add('poppable');
  card.tabIndex = 0; card.setAttribute('role', 'button');
  card.setAttribute('aria-haspopup', 'dialog');
  const open = () => {
    const overlay = el('div', { className: 'info-overlay' });
    const box = el('div', { className: 'info-box card-pop' });
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    const h = el('h3', { text: title });
    if (label) h.appendChild(el('span', { className: 'pop-label', text: label }));
    box.appendChild(h);
    if (text) box.appendChild(el('p', { text: text }));
    if (detail) {
      box.appendChild(el('p', { className: 'pop-why-head', text: 'Why it matters' }));
      box.appendChild(el('p', { text: detail }));
    }
    const close = el('button', { className: 'info-btn info-close', text: 'Got it' });
    close.type = 'button';
    const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); card.focus({ preventScroll: true }); };
    const onKey = e => { if (e.key === 'Escape') shut(); };
    close.addEventListener('click', shut);
    overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
    document.addEventListener('keydown', onKey);
    box.appendChild(close); overlay.appendChild(box); document.body.appendChild(overlay); close.focus();
  };
  card.addEventListener('click', open);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
}

// "What does this mean?" button: keeps the explanation hidden until pressed, then shows it big.
function addInfoButton(widget, title, text) {
  const btn = el('button', { className: 'info-btn', text: 'What does this mean?' });
  btn.type = 'button';
  btn.addEventListener('click', () => {
    const overlay = el('div', { className: 'info-overlay' });
    const box = el('div', { className: 'info-box' });
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.appendChild(el('h3', { text: title }));
    box.appendChild(el('p', { text: text }));
    const close = el('button', { className: 'info-btn info-close', text: 'Got it' });
    close.type = 'button';
    const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') shut(); };
    close.addEventListener('click', shut);
    overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
    document.addEventListener('keydown', onKey);
    box.appendChild(close); overlay.appendChild(box); document.body.appendChild(overlay); close.focus();
  });
  widget.querySelector('.widget-head').appendChild(btn);
}

// Collapsed by default: a Show/Hide button in the header opens the list.
const NEWS_UI = { offAll: false, open: {}, tab: 'ca' };
// Canada vs U.S. label for a story (tags come from scripts/fetch-news.mjs). Dec 9, 2026.
function regionLabel(a) {
  if (!a || !a.region) return '';
  return a.region === 'ca' ? (a.canus ? 'Canada–U.S.' : 'Canada') : a.region === 'us' ? 'U.S.' : 'World';
}
function makeCollapsible(widget, body) {
  body.hidden = true;
  const btn = el('button', { className: 'info-btn', text: 'Show' });
  btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => {
    body.hidden = !body.hidden;
    btn.textContent = body.hidden ? 'Show' : 'Hide';
    btn.setAttribute('aria-expanded', String(!body.hidden));
  });
  widget.querySelector('.widget-head').appendChild(btn);
}

function widgetShell(spanClass, iconKey, iconBg, iconColor, title) {
  const widget = el('div', { className: 'widget ' + spanClass });
  const head = el('div', { className: 'widget-head' });
  const titleWrap = el('div', { className: 'widget-title' });
  titleWrap.appendChild(widgetIcon(iconKey, iconBg, iconColor));
  titleWrap.appendChild(el('h2', { text: title }));
  head.appendChild(titleWrap);
  // (Item counts beside section titles removed, Dec 30)
  widget.appendChild(head);
  return widget;
}

function buildFilterRow(container, items, onFilter) {
  const count = k => items.filter(x => (x.confidence === 'confirmed') === (k === 'confirmed')).length;
  const row = el('div', { className: 'filter-row' });
  const options = [
    { key: 'all', label: 'All' },
    { key: 'confirmed', label: count('confirmed') + ' confirmed', dot: 'var(--ring-conf)' },
    { key: 'developing', label: count('developing') + ' developing', dot: 'var(--ring-dev)' }
  ];
  options.forEach((opt, i) => {
    const chip = el('button', { className: 'chip' + (i === 0 ? ' active' : '') });
    if (opt.dot) { const d = el('span', { className: 'dot' }); d.style.background = opt.dot; chip.appendChild(d); }
    chip.appendChild(document.createTextNode(opt.label));
    chip.onclick = () => {
      row.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      onFilter(opt.key);
    };
    row.appendChild(chip);
  });
  container.appendChild(row);
}

function makeItem(titleText, bodyText, confidence, delayIndex, detail) {
  const conf = confidence === 'confirmed' ? 'confirmed' : 'developing';
  const item = el('div', { className: 'item' });
  item.dataset.confidence = conf;
  item.style.animationDelay = (delayIndex * 0.05) + 's';
  item.appendChild(el('div', { className: 'item-dot ' + conf }));
  const body = el('div', { className: 'item-body' });
  const titleP = el('p', { className: 'item-title', text: titleText });
  titleP.appendChild(el('span', { className: 'badge ' + conf, text: conf }));
  body.appendChild(titleP);
  body.appendChild(el('p', { className: 'item-summary', text: bodyText }));
  item.appendChild(body);
  makePoppable(item, titleText, conf === 'confirmed' ? 'Confirmed' : 'Developing', bodyText, detail);
  return item;
}

function buildRing(size, stroke, pct, fgVar, trackRgba) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const filledLen = (pct / 100) * c;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', size); svg.setAttribute('height', size);
  svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);

  const bgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  bgCircle.setAttribute('cx', size/2); bgCircle.setAttribute('cy', size/2); bgCircle.setAttribute('r', r);
  bgCircle.setAttribute('fill', 'none'); bgCircle.setAttribute('stroke', trackRgba); bgCircle.setAttribute('class', 'ring-track');
  bgCircle.setAttribute('stroke-width', stroke);
  svg.appendChild(bgCircle);

  const fgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  fgCircle.setAttribute('cx', size/2); fgCircle.setAttribute('cy', size/2); fgCircle.setAttribute('r', r);
  fgCircle.setAttribute('fill', 'none'); fgCircle.setAttribute('stroke', fgVar);
  fgCircle.setAttribute('stroke-width', stroke); fgCircle.setAttribute('stroke-linecap', 'round');
  fgCircle.setAttribute('stroke-dasharray', c);
  fgCircle.setAttribute('stroke-dashoffset', c);
  fgCircle.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(0.22,1,0.36,1)';
  svg.appendChild(fgCircle);

  requestAnimationFrame(() => requestAnimationFrame(() => {
    fgCircle.setAttribute('stroke-dashoffset', String(c - filledLen));
  }));

  return svg;
}

const SECTOR_PALETTE = [
  { bg: 'var(--pink-soft)', fg: 'var(--pink-deep)' },
  { bg: 'var(--mint-soft)', fg: 'var(--mint-deep)' },
  { bg: 'var(--lavender-soft)', fg: 'var(--lavender)' },
  { bg: 'var(--sky-soft)', fg: 'var(--sky)' }
];

// How much of today's themes is confirmed: a slim strip in the Themes header, one block per theme (replaced the big ring, Dec 28).
function buildConfidenceStrip(items) {
  const yes = items.filter(x => x.confidence === 'confirmed').length, no = items.length - yes;
  const strip = el('div', { className: 'conf-strip' }), txt = el('div', { className: 'conf-txt' });
  txt.appendChild(el('b', { text: Math.round(yes / items.length * 100) + '%' }));
  txt.appendChild(document.createTextNode(' confirmed'));
  strip.appendChild(txt);
  const bar = el('div', { className: 'conf-bar' });
  bar.setAttribute('role', 'img'); bar.setAttribute('aria-label', yes + ' confirmed, ' + no + ' developing');
  for (let k = 0; k < items.length; k++) bar.appendChild(el('i', { className: k < yes ? 'yes' : 'no' }));
  strip.appendChild(bar);
  strip.appendChild(el('span', { className: 'conf-key', text: yes + ' confirmed, ' + no + ' developing' }));
  return strip;
}


function buildCryptoLeaderboard(movers) {
  const sorted = movers.slice().sort((a, b) => b.pct - a.pct);
  const top = sorted[0];
  const rest = sorted.slice(1);
  const gaugeFill = (pct) => Math.max(5, Math.min(95, 50 + pct * 3));
  const fmtPct = (pct) => (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%';

  const widget = widgetShell('w-span-12', 'trophy', 'var(--peach-soft)', 'var(--lavender)', "Today's Biggest Movers");

  const feature = el('div', { className: 'leader-feature' });
  const ringWrap = el('div', { className: 'leader-ring-wrap' });
  ringWrap.appendChild(buildRing(84, 9, gaugeFill(top.pct), top.pct >= 0 ? 'var(--mint)' : 'var(--pink)', 'rgba(75,46,107,0.18)'));
  ringWrap.appendChild(el('div', { className: 'leader-ring-center', text: fmtPct(top.pct) }));
  feature.appendChild(ringWrap);
  const body = el('div', { className: 'leader-feature-body' });
  body.appendChild(el('div', { className: 'leader-feature-label', text: 'Top 24h gainer' }));
  body.appendChild(el('div', { className: 'leader-feature-name', text: top.name || '' }));
  body.appendChild(el('div', { className: 'leader-feature-note', text: top.note || '' }));
  feature.appendChild(body);
  widget.appendChild(feature);

  rest.forEach((s, i) => {
    const row = el('div', { className: 'leader-row' });
    row.style.animationDelay = Math.min(i * 0.03, 0.15) + 's';
    const miniWrap = el('div', { className: 'leader-ring-mini' });
    miniWrap.appendChild(buildRing(36, 4, gaugeFill(s.pct), s.pct >= 0 ? 'var(--mint)' : 'var(--pink)', 'rgba(90,93,104,0.18)'));
    miniWrap.appendChild(el('div', { className: 'leader-ring-mini-num', text: fmtPct(s.pct) }));
    row.appendChild(miniWrap);
    row.appendChild(el('div', { className: 'leader-row-name', text: s.name || '' }));
    widget.appendChild(row);
  });

  widget.appendChild(el('div', { className: 'leader-caption', text: '24-hour price change, gauge scaled for visibility — not to scale with the percentage itself.' }));
  return widget;
}

// Stale write-up guard (Dec 9, Jayden: "the information has to be reliable"): if the Markets/Crypto write-up is more than
// ~20 hours old, say so plainly at the top instead of presenting it as today's. Live prices on the page are unaffected.
function writeupAge(gen) {
  const m = String(gen || '').match(/^([A-Z][a-z]{2} \d{1,2}, \d{4}),? (\d{1,2}:\d{2} [AP]M)?/);
  if (!m) return null;
  const t = Date.parse(m[1] + ' ' + (m[2] || '12:00 PM') + ' EST');
  return isNaN(t) ? null : { t, day: m[1], time: m[2] || '', label: m[1].replace(/, \d{4}/, '') + (m[2] ? ', ' + m[2] : ''), hours: (Date.now() - t) / 3600000 };
}
function renderBriefing(data, dateKey) {
  dateline.textContent = 'Dispatch for ' + fmtDateHuman(dateKey);
  mainPanel.innerHTML = '';
  const written = data, cw = currentWriteup(data), fresh = cw.fresh; data = cw.data;

  const hasAny = [data.market_pulse, data.themes, data.sectors, data.watch_list, data.sources].some(a => Array.isArray(a) && a.length);
  if (!hasAny) {
    const w = el('div', { className: 'widget w-span-12' });
    w.appendChild(el('div', { className: 'error-box', text: 'Today’s update couldn’t load. Check your connection; this page tries again every 2 minutes.' }));
    mainPanel.appendChild(w);
    return;
  }

  // Live prices
  if (PRICES && Array.isArray(PRICES.markets) && PRICES.markets.length) {
    mainPanel.appendChild(marketsBoard());
  }

  // (Day/Crypto in 3 sentences removed, Nov 28)
  const week = buildWeekReview(data);
  if (week) mainPanel.appendChild(week);

  // Themes
  if (Array.isArray(data.themes) && data.themes.length) {
    const widget = widgetShell('w-span-12', 'themes', 'var(--lavender-soft)', 'var(--lavender)', "Today's Themes");
    widget.dataset.top = '2';
    const itemsWrap = el('div');
    widget.querySelector('.widget-head').appendChild(buildConfidenceStrip(data.themes)); widget.classList.add('has-conf');
    buildFilterRow(widget, data.themes, (key) => {
      itemsWrap.querySelectorAll('.item').forEach(it => {
        it.classList.toggle('filtered-out', key !== 'all' && it.dataset.confidence !== key);
      });
    });
    data.themes.forEach((t, i) => itemsWrap.appendChild(makeItem(t.title || '', t.summary || '', t.confidence, i, t.detail)));
    widget.appendChild(itemsWrap);
    collapseCard(widget, 'themes-markets');
    mainPanel.appendChild(widget);
  }

  // (Worth Researching removed from Markets, Nov 28)

  // Market pulse
  if (Array.isArray(data.market_pulse) && data.market_pulse.length) {
    const widget = widgetShell('w-span-8', 'pulse', 'var(--pink-soft)', 'var(--pink-deep)', 'Market Pulse');
    widget.dataset.top = '1';
    addInfoButton(widget, 'Market Pulse', 'A quick snapshot of how the major stock indexes and oil moved in the latest trading session: up, down or flat. The bar and label on each one show how big the move was: Big drop means it fell 1.5% or more, Calm means it barely moved (less than 0.5% either way), and Big gain means it rose 1.5% or more. The steps in between are a slight dip or slight gain.');
    const scroll = el('div', { className: 'pro-list' });
    data.market_pulse.forEach((p, i) => {
      const chip = pulseRow(p, fresh);
      scroll.appendChild(chip);
    });
    widget.appendChild(scroll);
    mainPanel.appendChild(widget);
  }

  // Sectors
  if (Array.isArray(data.sectors) && data.sectors.length) {
    const widget = widgetShell('w-span-12 sectors-float', 'sectors', 'var(--sky-soft)', 'var(--sky)', 'Sectors in Motion'); widget.dataset.motion = '1';
    const cloud = el('div', { className: 'pro-list' });
    data.sectors.forEach((s, i) => {
      const tag = el('div', { className: 'pro-row' });
      tag.appendChild(el('div', { className: 'idx', text: s.name || '' }));
      tag.appendChild(noteWithCite(s.note || ''));
      makePoppable(tag, s.name || '', '', s.note || '', s.detail);
      cloud.appendChild(tag);
    });
    widget.appendChild(cloud);
    mainPanel.appendChild(widget);
  }

  // (Best Performing Sector removed, Nov 28)

  // Sources
  if (Array.isArray(data.sources) && data.sources.length) {
    const widget = widgetShell('w-span-12', 'sources', 'var(--sky-soft)', 'var(--sky)', 'Sources');
    const list = el('div', { className: 'sources' });
    data.sources.forEach(s => {
      const a = el('a', { href: s.url || '#' });
      a.appendChild(el('span', { className: 'arrow', text: '↗' }));
      a.appendChild(document.createTextNode(s.title || s.url || ''));
      list.appendChild(a);
    });
    widget.appendChild(list);
    makeCollapsible(widget, list);
    mainPanel.appendChild(widget);
  }

  // History
  moveToTop();
  motionAboveThemes(); boardFirst();
  topLines(written, 'markets');
}
// Dec 30 (Jayden): Live Markets / Live Crypto is the first card on its tab.
function boardFirst() { const b = mainPanel.querySelector('.price-board'); if (b) mainPanel.prepend(b); }
function topLines(written, kind) {
  mainPanel.prepend(statusLine(written, kind));
  const t = kind === 'crypto' && takeaway(kind); if (t) mainPanel.prepend(t);
}
/* --- Daily Signal button (Dec 30, Jayden): in the header, on every tab. One tap gives the whole day in a few short blurbs:
   the biggest story, markets, crypto, and Canada only when something big happened. ---
   The top story and Canada blurb come from markets.json "daily_signal" (written with each update). Rate changes are read
   straight from canada.json, so they show up even if nobody has written about them yet. */
const DS_RATE_DAYS = 3; // how long a rate change stays in the summary
function signalBars() { const b = el('span', { className: 'ds-bars' }); b.setAttribute('aria-hidden', 'true'); for (let i = 0; i < 4; i++) b.appendChild(el('i')); return b; }
function dsDaysAgo(text) { // days since the first "Dec 9, 2026" style date in a line
  const m = String(text || '').match(/[A-Z][a-z]{2}\.? \d{1,2}, \d{4}/); if (!m) return Infinity;
  const t = Date.parse(m[0].replace('.', '') + ' 12:00'); return isNaN(t) ? Infinity : Math.round((Date.parse(KT_ET().date + 'T12:00') - t) / 864e5);
}
function dsRates() {
  const items = ((TAB_CONFIG.canada.data || {}).sections || []).flatMap(x => x.items || []), out = [];
  const boc = items.find(i => /^Bank of Canada rate/.test(i.name)), prime = items.find(i => /^Prime rate/.test(i.name));
  const ch = boc && String(boc.note).match(/(Raised|Cut) ([\d.]+) pts/);
  if (ch) { const d = dsDaysAgo(boc.note.slice(boc.note.indexOf(ch[0]))); if (d >= 0 && d <= DS_RATE_DAYS) out.push({ title: 'Bank of Canada ' + (ch[1] === 'Cut' ? 'cut' : 'raised') + ' its rate to ' + boc.value, summary: 'That’s ' + (ch[1] === 'Cut' ? 'down ' : 'up ') + ch[2] + ' percentage points. Variable mortgages and lines of credit usually follow.', url: boc.url, source: 'Bank of Canada' }); }
  if (prime && prime.delta && /up|down/.test(prime.delta.dir)) { const d = dsDaysAgo(prime.as_of); if (d >= 0 && d <= 7) out.push({ title: 'Prime rate is now ' + prime.value, summary: 'It went ' + prime.delta.dir + ' ' + prime.delta.value.replace('pts', 'percentage points') + ' in the latest weekly figures. Variable loans move with it.', url: prime.url, source: 'Bank of Canada' }); }
  return out;
}
function dsParts() {
  const m = TAB_CONFIG.markets.data || {}, age = writeupAge(m.generated_at), fresh = age && age.hours < WRITEUP_MAX_H;
  const ds = fresh && m.daily_signal || {}, theme = fresh && (m.themes || [])[0], news = ((TAB_CONFIG.news.data || {}).articles || [])[0];
  const ok = x => x && x.title ? x : null;
  const story = ok(ds.story) || (theme ? { title: theme.title, summary: String(theme.summary).replace(/\s*\([^()]*\)\.?\s*$/, '.').replace(/\.\.$/, '.') } : news ? { title: news.title, summary: news.snippet || '', url: news.url, source: news.source } : null);
  const line = kind => { const t = takeaway(kind); return t && { title: t.firstChild.textContent.trim().replace(/\.$/, ''), summary: t.childNodes[1].textContent.replace(/^the /, 'The ') }; };
  const canada = dsRates().concat(ok(ds.canada) || []);
  return { time: fresh ? age.label : '', groups: [['Biggest story', story ? [story] : [], 'top'], ['Canada', canada, 'ca'], ['Markets', [line('markets')].filter(Boolean)], ['Crypto', [line('crypto')].filter(Boolean)]].filter(g => g[1].length) };
}
function openSignal() {
  const { groups, time } = dsParts(), from = document.getElementById('dsBtn');
  const overlay = el('div', { className: 'info-overlay' }), box = el('div', { className: 'info-box ds-pop' });
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Daily Signal');
  const top = el('div', { className: 'ds-top' }); top.appendChild(signalBars()); top.appendChild(el('span', { text: 'Daily Signal' }));
  top.appendChild(el('small', { text: new Date().toLocaleDateString('en-CA', { timeZone: 'America/Toronto', weekday: 'short', month: 'short', day: 'numeric' }) })); box.appendChild(top);
  if (!groups.length) box.appendChild(el('p', { text: 'Today’s summary is still loading. Try again in a moment.' }));
  groups.forEach(([label, items, cls]) => {
    const g = el('section', { className: 'ds-part ' + (cls || '') }), l = el('p', { className: 'ds-label' });
    if (cls === 'ca') l.appendChild(svgIcon(ICONS.maple)); l.appendChild(document.createTextNode(label)); g.appendChild(l);
    items.forEach(x => {
      g.appendChild(el('h3', { text: x.title }));
      const p = el('p', { text: x.summary || '' });
      if (/^https:\/\//.test(x.url || '')) { p.appendChild(document.createTextNode(' ')); p.appendChild(el('a', { href: x.url, text: x.source || 'Source' })); }
      g.appendChild(p);
    });
    box.appendChild(g);
  });
  if (time) box.appendChild(el('p', { className: 'ds-foot', text: 'Prices are live. Stories written ' + time + ' ET.' }));
  const close = el('button', { className: 'info-btn info-close', text: 'Got it' }); close.type = 'button';
  const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); if (from) from.focus({ preventScroll: true }); };
  const onKey = e => {
    if (e.key === 'Escape') return shut();
    if (e.key !== 'Tab') return;
    const f = [...box.querySelectorAll('a, button')], a = f.indexOf(document.activeElement); e.preventDefault(); f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  };
  close.addEventListener('click', shut); overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
  document.addEventListener('keydown', onKey);
  box.appendChild(close); overlay.appendChild(box); document.body.appendChild(overlay); close.focus({ preventScroll: true }); box.scrollTop = 0;
}
(function () { const b = document.getElementById('dsBtn'); if (b) { b.prepend(signalBars()); b.onclick = openSignal; } })();
// "In Motion" (sectors / crypto categories) sits right above Today's Themes.
function motionAboveThemes() { const t = mainPanel.querySelector('[data-top="2"]'), m = mainPanel.querySelector('[data-motion="1"]'); if (m && t) t.before(m); }


function renderCrypto(data, dateKey) {
  dateline.textContent = 'Crypto dispatch for ' + fmtDateHuman(dateKey);
  mainPanel.innerHTML = '';
  const written = data, cw = currentWriteup(data), fresh = cw.fresh; data = labelUsd(cw.data);

  const hasAny = [data.market_pulse, data.themes, data.categories, data.watch_list, data.movers, data.sources].some(a => Array.isArray(a) && a.length);
  if (!hasAny) {
    const w = el('div', { className: 'widget w-span-12' });
    w.appendChild(el('div', { className: 'error-box', text: 'Today’s update couldn’t load. Check your connection; this page tries again every 2 minutes.' }));
    mainPanel.appendChild(w);
    return;
  }

  // Live prices
  if (PRICES && Array.isArray(PRICES.crypto) && PRICES.crypto.length) {
    mainPanel.appendChild(cryptoBoard());
  }

  // (Day/Crypto in 3 sentences removed, Nov 28)

  // Themes
  if (Array.isArray(data.themes) && data.themes.length) {
    const widget = widgetShell('w-span-12', 'themes', 'var(--lavender-soft)', 'var(--lavender)', "Today's Crypto Themes");
    widget.dataset.top = '2';
    const itemsWrap = el('div');
    widget.querySelector('.widget-head').appendChild(buildConfidenceStrip(data.themes)); widget.classList.add('has-conf');
    buildFilterRow(widget, data.themes, (key) => {
      itemsWrap.querySelectorAll('.item').forEach(it => it.classList.toggle('filtered-out', key !== 'all' && it.dataset.confidence !== key));
    });
    data.themes.forEach((t, i) => itemsWrap.appendChild(makeItem(t.title || '', t.summary || '', t.confidence, i, t.detail)));
    widget.appendChild(itemsWrap);
    collapseCard(widget, 'themes-crypto');
    mainPanel.appendChild(widget);
  }

  // (Worth Researching removed from Crypto, Nov 28)

  // Pulse (BTC / ETH / market cap / dominance)
  if (Array.isArray(data.market_pulse) && data.market_pulse.length) {
    const widget = widgetShell('w-span-8', 'pulse', 'var(--pink-soft)', 'var(--pink-deep)', 'Crypto Pulse');
    widget.dataset.top = '1';
    addInfoButton(widget, 'Crypto Pulse', 'A quick snapshot of where Bitcoin, Ethereum and the overall crypto market stand right now: up, down or flat. The bar and label on each one show how big the move was over the last 24 hours: Big drop means it fell 1.5% or more, Calm means it barely moved (less than 0.5% either way), and Big gain means it rose 1.5% or more. Crypto swings more than stocks, so big moves show up more often here.');
    const scroll = el('div', { className: 'pro-list' });
    data.market_pulse.forEach((p, i) => {
      const chip = pulseRow(p, fresh);
      scroll.appendChild(chip);
    });
    widget.appendChild(scroll);
    mainPanel.appendChild(widget);
  }

  // Categories
  if (Array.isArray(data.categories) && data.categories.length) {
    const widget = widgetShell('w-span-12 sectors-float', 'sectors', 'var(--sky-soft)', 'var(--sky)', 'Crypto Categories in Motion'); widget.dataset.motion = '1';
    const cloud = el('div', { className: 'pro-list' });
    data.categories.forEach((s, i) => {
      const tag = el('div', { className: 'pro-row' });
      tag.appendChild(el('div', { className: 'idx', text: s.name || '' }));
      tag.appendChild(noteWithCite(s.note || ''));
      makePoppable(tag, s.name || '', '', s.note || '', s.detail);
      cloud.appendChild(tag);
    });
    widget.appendChild(cloud);
    mainPanel.appendChild(widget);
  }

  // Biggest movers
  if (Array.isArray(data.movers) && data.movers.length) {
    const lb = buildCryptoLeaderboard(data.movers); collapseCard(lb, 'crypto-movers'); mainPanel.appendChild(lb);
  }

  // Sources
  if (Array.isArray(data.sources) && data.sources.length) {
    const widget = widgetShell('w-span-12', 'sources', 'var(--sky-soft)', 'var(--sky)', 'Sources');
    const list = el('div', { className: 'sources' });
    data.sources.forEach(s => {
      const a = el('a', { href: s.url || '#' });
      a.appendChild(el('span', { className: 'arrow', text: '↗' }));
      a.appendChild(document.createTextNode(s.title || s.url || ''));
      list.appendChild(a);
    });
    widget.appendChild(list);
    makeCollapsible(widget, list);
    mainPanel.appendChild(widget);
  }

  moveToTop();
  motionAboveThemes(); boardFirst();
  topLines(written, 'crypto');
}

const SOURCE_BADGES = { 'Federal Reserve': 'FED', 'Bank of Canada': 'BoC', 'Finance Canada': 'FIN CA', 'Statistics Canada': 'StatCan', 'U.S. SEC': 'SEC', 'WSJ Markets': 'WSJ', 'CNBC': 'CNBC', 'MarketWatch': 'MW', 'Globe and Mail': 'G&M' };
// Small photo beside a headline; falls back to a source badge if there's no image or it fails to load.
function newsThumb(a, official) {
  const wrap = el('div', { className: 'news-thumb-sm' + (official ? ' official' : '') });
  const badge = () => { wrap.innerHTML = ''; wrap.textContent = SOURCE_BADGES[a.source] || (a.source || '').slice(0, 4).toUpperCase(); };
  if (a.image) {
    const img = document.createElement('img');
    img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
    img.onerror = badge;
    img.src = a.image;
    wrap.appendChild(img);
  } else badge();
  return wrap;
}

// News tab age limits: headlines 4 days; slower sections stay longer.
const NEWS_DAYS = { headlines: 3.1, ticker: 0.6, debates: 3.1, official: 5, sector: 4, policy: 8 }; // tightened Dec 28 (same limits as scripts/fetch-news.mjs)
function freshOnly(list, when, days) { return (list || []).filter(a => { const t = when(a); return !t || Date.now() - t < (days || NEWS_DAYS.headlines) * 864e5; }); }
function renderNews(data, dateKey) {
  data = { ...data, articles: freshOnly(data.articles, a => a.ts), articles_ca: freshOnly(data.articles_ca, a => a.ts), articles_us: freshOnly(data.articles_us, a => a.ts), articles_world: freshOnly(data.articles_world, a => a.ts), official: freshOnly(data.official, a => a.ts, NEWS_DAYS.official), ticker: freshOnly(data.ticker, a => a.ts, NEWS_DAYS.ticker), debates: freshOnly(data.debates, a => a.ts, NEWS_DAYS.debates) };
  if (data.date_key) dateKey = data.date_key;
  dateline.textContent = 'News dispatch for ' + fmtDateHuman(dateKey) + ' · updated ' + (data.generated_at || '');
  mainPanel.innerHTML = '';

  if (!Array.isArray(data.articles) || !data.articles.length) {
    const w = el('div', { className: 'widget w-span-12' });
    w.appendChild(el('div', { className: 'error-box', text: 'Today’s update couldn’t load. Check your connection; this page tries again every 2 minutes.' }));
    mainPanel.appendChild(w);
    return;
  }

  // Dec 30 (Jayden): no random news. Only stories that can move a portfolio or a money decision, in three lists,
  // each with a line on why it matters to Canadians (rules in scripts/news-topics.mjs).
  NEWS_REGIONS.forEach(([key, , , title, sub]) => mainPanel.appendChild(newsSection(title, 'coin', sub, data[key], 6, data)));
  if (data.debates && data.debates.length) mainPanel.appendChild(newsSection('Controversial in Canada', 'maple', 'Money and policy stories Canadians disagree about. TDS doesn’t take a side.', data.debates, 5, data));

  // Industry Moves from Ottawa + Canada's Economic Policy (formerly the Government Decisions tab)
  buildGovWidgets(TODAYS_GOV_LIVE()).forEach(w => mainPanel.appendChild(w));

  // Official releases — Fed, Bank of Canada, Finance Canada, StatCan, SEC
  if (Array.isArray(data.official) && data.official.length) {
    const offWidget = widgetShell('w-span-12', 'bank', 'var(--sky-soft)', 'var(--sky)', 'Official releases', data.official.length);
    offWidget.classList.add('off-short');
    offWidget.appendChild(el('p', { className: 'item-summary gov-sub', text: 'Straight from the Bank of Canada, Finance Canada, StatCan, the Fed and the SEC.' }));
    const offList = el('div', { className: 'news-list' });
    const OFF_SHOW = 3; // newest few; the rest behind "Show more" (choice kept across auto-refreshes)
    data.official.forEach((a, i) => {
      const card = el('a', { className: 'news-card has-thumb', href: a.url || '#' });
      card.style.animationDelay = Math.min(i * 0.03, 0.15) + 's';
      card.appendChild(newsThumb(a, true));
      const body = el('div', { className: 'news-card-body' });
      const top = el('div', { className: 'news-card-top' });
      top.appendChild(el('span', { className: 'news-source', text: a.source || '' }));
      if (a.time) top.appendChild(el('span', { className: 'news-time', text: a.time }));
      body.appendChild(top);
      body.appendChild(el('p', { className: 'news-title', text: a.title || '' }));
      if (a.snippet) body.appendChild(el('p', { className: 'news-snippet', text: a.snippet }));
      card.appendChild(body);
      if (i >= OFF_SHOW && !NEWS_UI.offAll) card.hidden = true;
      offList.appendChild(card);
    });
    offWidget.appendChild(offList);
    if (data.official.length > OFF_SHOW) {
      const more = el('button', { className: 'info-btn off-more', text: NEWS_UI.offAll ? 'Show fewer' : 'Show ' + (data.official.length - OFF_SHOW) + ' more' }); more.type = 'button';
      more.onclick = () => { NEWS_UI.offAll = !NEWS_UI.offAll; [...offList.children].forEach((c, j) => { c.hidden = j >= OFF_SHOW && !NEWS_UI.offAll; }); more.textContent = NEWS_UI.offAll ? 'Show fewer' : 'Show ' + (data.official.length - OFF_SHOW) + ' more'; };
      offWidget.appendChild(more);
    }
    mainPanel.appendChild(offWidget);
  }

  // Throughout the day — a denser, hourly-ish ticker beneath the main headlines
  if (Array.isArray(data.ticker) && data.ticker.length) {
    const tickerWidget = widgetShell('w-span-12', 'pulse', 'var(--pink-soft)', 'var(--pink-deep)', 'Throughout the Day', data.ticker.length);
    const tickerList = el('div', { className: 'ticker-list' });
    const tickRows = data.ticker;
    tickRows.forEach((t, i) => {
      const row = el('a', { className: 'ticker-row', href: t.url || '#' });
      row.style.animationDelay = Math.min(i * 0.03, 0.15) + 's';
      const timeCol = el('div', { className: 'ticker-time-col' });
      timeCol.appendChild(el('div', { className: 'ticker-time', text: t.time || '' }));
      timeCol.appendChild(el('div', { className: 'ticker-dot' }));
      if (i < tickRows.length - 1) timeCol.appendChild(el('div', { className: 'ticker-rail' }));
      row.appendChild(timeCol);
      const th = el('div', { className: 'ticker-headline' });
      if (t.region) th.appendChild(el('span', { className: 'ticker-region' + (t.region === 'ca' ? ' ca' : ''), text: t.region === 'ca' ? 'Canada' : t.region === 'us' ? 'U.S.' : 'World' }));
      th.appendChild(document.createTextNode(t.title || ''));
      row.appendChild(th);
      tickerList.appendChild(row);
    });
    const tickerBody = el('div');
    tickerBody.appendChild(tickerList);
    if (tickRows.length > 6) {
      const more = el('button', { className: 'info-btn gov-more' }); more.type = 'button';
      const set = () => { [...tickerList.children].forEach((c, i) => { c.hidden = i >= 6 && !NEWS_UI.tickAll; }); more.textContent = NEWS_UI.tickAll ? 'Show fewer' : 'Show ' + (tickRows.length - 6) + ' more'; };
      more.onclick = () => { NEWS_UI.tickAll = !NEWS_UI.tickAll; set(); }; set(); tickerBody.appendChild(more);
    }
    tickerWidget.appendChild(tickerBody);
    tickerBody.appendChild(el('div', { className: 'ticker-caption', text: 'Updates automatically every few minutes from official releases and ' + ((data.outlets || []).join(', ') || 'major news outlets') + '. Tap any headline to read the original source.' }));
    mainPanel.appendChild(tickerWidget);
  }
  const board = newsBoard([...mainPanel.children]);
  mainPanel.replaceChildren(board);
  if (storyList(data).length) mainPanel.prepend(storyEntryWidget()); // Story mode button at the top of News
}
// The three News lists: [news.json key, region, why label, section title, line under the tabs]
const NEWS_REGIONS = [
  ['articles_ca', 'ca', 'Why it matters: ', 'Canadian financial news', 'Canadian stories that can affect your investments, bills, taxes or borrowing.'],
  ['articles_us', 'us', 'For Canadian portfolios: ', 'U.S. news for Canadian investors', 'U.S. stories, and how each one could affect Canadian portfolio holders.'],
  ['articles_world', 'world', 'How it reaches Canada: ', 'World news that reaches Canada', 'Stories from other economies that can affect Canadians.'],
];
const whyLabel = a => (NEWS_REGIONS.find(r => r[1] === a.region) || NEWS_REGIONS[0])[2];
// A short list of stories with "Show more" (Canada, U.S., World, Controversial in Canada).
function newsSection(title, icon, sub, items, show, data) {
  const w = widgetShell('w-span-12', icon, 'var(--pink-soft)', 'var(--pink-deep)', title, items.length);
  if (sub) w.appendChild(el('p', { className: 'item-summary gov-sub', text: sub }));
  const list = el('div', { className: 'news-list' }), key = title + ':all', groups = [];
  if (!items.length) list.appendChild(el('p', { className: 'item-summary', text: 'No stories here right now. New ones show up as soon as they’re reported.' }));
  items.forEach(a => {
    const g = el('div'), card = el('a', { className: 'news-card has-thumb', href: a.url || '#' });
    card.appendChild(newsThumb(a, false));
    const body = el('div', { className: 'news-card-body' }), top = el('div', { className: 'news-card-top' });
    top.appendChild(el('span', { className: 'news-source', text: a.source || '' }));
    if (a.topic) top.appendChild(el('span', { className: a.question ? 'debate-topic' : 'news-coverage', text: a.topic }));
    if (a.coverage > 1 && !a.question) top.appendChild(el('span', { className: 'news-coverage', text: a.coverage + ' outlets' }));
    top.appendChild(el('span', { className: 'news-time', text: storyAgo(a) }));
    body.appendChild(top);
    body.appendChild(el('p', { className: 'news-title', text: a.title || '' }));
    if (a.question) { const q = el('p', { className: 'news-why' }); q.appendChild(el('b', { text: 'The debate: ' })); q.appendChild(document.createTextNode(a.question)); body.appendChild(q); }
    else if (a.why) { const q = el('p', { className: 'news-why' }); q.appendChild(el('b', { text: whyLabel(a) })); q.appendChild(document.createTextNode(a.why)); body.appendChild(q); }
    card.appendChild(body); g.appendChild(card);
    if (a.also && a.also.length) {
      const p = el('p', { className: 'news-also', text: 'Also covered by ' });
      a.also.forEach((o, i) => { if (i) p.appendChild(document.createTextNode(', ')); p.appendChild(el('a', { href: o.url, text: o.source })); });
      g.appendChild(p);
    }
    list.appendChild(g); groups.push(g);
  });
  w.appendChild(list);
  if (items.length > show) {
    const more = el('button', { className: 'info-btn gov-more' }); more.type = 'button';
    const set = () => { groups.forEach((g, i) => { g.hidden = i >= show && !NEWS_UI[key]; }); more.textContent = NEWS_UI[key] ? 'Show fewer' : 'Show ' + (items.length - show) + ' more'; };
    more.onclick = () => { NEWS_UI[key] = !NEWS_UI[key]; set(); }; set(); w.appendChild(more);
  }
  w.appendChild(el('p', { className: 'live-updated', text: freshness(data.updated_ts, 'Updated ' + (data.generated_at || '')) + ' · checks for new stories every few minutes' + (Array.isArray(data.outlets) && data.outlets.length ? ' · Sources: ' + data.outlets.join(', ') : '') }));
  return w;
}
// Dec 29: the News sections share one card with tabs, showing a few headlines at a time, instead of stacking down the page.
const NEWS_TABS = [['ca', 'Canada', ['Canadian financial news']], ['us', 'U.S.', ['U.S. news for Canadian investors']], ['world', 'World', ['World news that reaches Canada']],
  ['ottawa', 'Ottawa', ['Industry Moves from Ottawa', 'Canada’s Economic Policy', 'Official releases']], ['debates', 'Debates', ['Controversial in Canada']], ['timeline', 'Timeline', ['Throughout the Day']]];
function newsBoard(sections) {
  const titleOf = w => ((w.querySelector('.widget-head h2') || {}).textContent || '').trim();
  const tabs = NEWS_TABS.map(([key, label, names]) => ({ key, label, parts: sections.filter(w => names.includes(titleOf(w))) })).filter(t => t.parts.length);
  const w = widgetShell('w-span-12', 'newspaper', 'var(--mint-soft)', 'var(--mint-deep)', 'Today’s news'); w.classList.add('news-board');
  const body = el('div'); body.id = 'news-body';
  tabs.forEach(t => {
    t.panel = el('div', { className: 'nb-panel' });
    t.parts.forEach(sec => {
      const part = el('section', { className: 'nb-part' });
      if (t.parts.length > 1) part.appendChild(el('h3', { className: 'nb-head', text: titleOf(sec) }));
      [...sec.childNodes].forEach(n => { if (!(n.classList && n.classList.contains('widget-head'))) part.appendChild(n); });
      t.panel.appendChild(part);
    });
    body.appendChild(t.panel);
  });
  const show = key => { const t = tabs.find(x => x.key === key) || tabs[0]; strip.mark(t.key); tabs.forEach(x => { x.panel.hidden = x !== t; }); };
  const strip = tabStrip(tabs, 'News sections', body, k => { NEWS_UI.tab = k; show(k); });
  w.appendChild(strip.bar); w.appendChild(body); show(NEWS_UI.tab);
  return w;
}
// Collapse a card to its title bar with a Show/Hide button; open/closed is remembered (by key) across auto-refreshes.
function collapseCard(w, key) {
  const head = w.querySelector(':scope > .widget-head'); if (!head || w.dataset.coll) return w;
  const body = el('div', { className: 'news-coll-body' });
  [...w.childNodes].filter(n => n !== head).forEach(n => body.appendChild(n));
  w.appendChild(body); w.dataset.coll = '1';
  const b = el('button', { className: 'info-btn' }); b.type = 'button';
  const set = open => { body.hidden = !open; w.classList.toggle('is-collapsed', !open); b.textContent = open ? 'Hide' : 'Show'; b.setAttribute('aria-expanded', String(open)); };
  b.onclick = () => { NEWS_UI.open[key] = !NEWS_UI.open[key]; set(NEWS_UI.open[key]); };
  head.appendChild(b); set(!!NEWS_UI.open[key]);
  return w;
}

// ---------- News story mode (TikTok-style): one story per screen, tap or swipe for the next ----------
// Each story gets "What happened" (the outlet's own summary, trimmed) and "Why it matters" (TDS's plain-language
// line for the story's theme, a big company it names, or where it comes from). Built from news.json in the browser.
const STORY_WHY = {
  rates: 'Interest rates set what mortgages, loans and lines of credit cost, and they sway both stock and bond prices.',
  oil: 'Oil feeds into gas prices and inflation, and energy companies are one of the biggest parts of the TSX.',
  trade: 'Tariffs and trade deals change costs for companies that sell across borders, and most Canadian exports go to the U.S.',
  ai: 'Spending on AI is driving some of the market’s biggest companies, so news here can move whole index funds.',
  loonie: 'The loonie’s value changes what imports cost and what U.S. investments are worth in Canadian dollars.',
  housing: 'Housing is most Canadians’ biggest cost and a big part of bank lending, so it ripples through the economy.',
  gold: 'Gold is often bought when investors are nervous, so its moves can be a sign of worry in markets.',
  crypto: 'Crypto prices can swing fast on regulation news and big buyers, so moves are often large.',
  consumer: 'Spending and jobs are the biggest drivers of the economy, so this is a clue to where things are heading.',
  geo: 'Conflict and sanctions can disrupt supplies like oil and make markets jumpy for a while.',
  health: 'Drug approvals and pricing rules decide how much drugmakers can sell.',
};
const STORY_TAG = { rates: 'Rates', oil: 'Energy', trade: 'Trade', ai: 'AI & tech', loonie: 'Loonie', housing: 'Housing', gold: 'Gold', crypto: 'Crypto', consumer: 'Economy', geo: 'World', health: 'Health' };
function storyList(d) {
  d = d || (TAB_CONFIG.news && TAB_CONFIG.news.data) || {};
  const seen = new Set(), out = [];
  const push = (a, kind) => { const k = (a.url || a.title || '').split('?')[0]; if (!a.title || seen.has(k)) return; seen.add(k); out.push({ ...a, kind }); };
  NEWS_REGIONS.forEach(([key]) => freshOnly(d[key], a => a.ts).forEach(a => push(a, 'news')));
  freshOnly(d.official || [], a => a.ts, NEWS_DAYS.official).forEach(a => push(a, 'official'));
  freshOnly(d.ticker || [], a => a.ts, NEWS_DAYS.ticker).forEach(t => { const m = /^(.+?) — (.+)$/.exec(t.title || ''); push({ ...t, source: m ? m[1] : (t.source || ''), title: m ? m[2] : t.title }, 'ticker'); });
  return out;
}
const storyDec = s => { const t = document.createElement('textarea'); t.innerHTML = String(s || ''); return t.value; }; // &apos; → ’ etc.
const STORY_STOP = new Set('about after again also because been before being could does from have into just more most much news over said says some than that their them then there these they this those very what when where which while will with would your year years week today'.split(' '));
const storyWords = s => new Set((s.toLowerCase().match(/[a-z0-9']{4,}/g) || []).filter(w => !STORY_STOP.has(w)));
function storyExplain(a) {
  const title = storyDec(a.title), snip = storyDec(a.snippet);
  const text = title + ' ' + snip;
  const th = PF_THEMES.find(t => t.re.test(title)); // headline only: summaries mention too many side topics
  let what = snip.replace(/\s+/g, ' ').trim();
  // Skip teaser-style summaries that share no key word with the headline (they don't explain the story).
  if (what) { const tw = storyWords(title); if (![...storyWords(what)].some(w => tw.has(w))) what = ''; }
  if (what) {
    const s = what.match(/[^.!?]+[.!?]+["”’)]?/g) || [what]; what = s[0].trim();
    if (what.length < 90 && s[1]) what += ' ' + s[1].trim();
    if (what.length > 220) what = what.slice(0, 217).replace(/\s+\S*$/, '') + '…';
  }
  let co = null;
  for (const [sym, al] of Object.entries(PF_ALIASES)) { try { if (new RegExp('\\b(' + al.trim() + ')\\b').test(title)) { co = { sym, name: al.split('|')[0].trim() }; break; } } catch (e) { /* skip */ } }
  const why = a.why ? a.why : th ? STORY_WHY[th.key]
    : co ? co.name + ' (' + co.sym + ') is one of the most widely held stocks, so news like this can move its shares and the funds that own them.'
    : a.kind === 'official' ? 'This comes straight from a government agency or regulator, the original source other news reports quote.'
    : '';
  return { what, why, tag: a.topic && a.kind !== 'official' ? a.topic : th ? STORY_TAG[th.key] : co ? co.sym : a.kind === 'official' ? 'Official' : a.region === 'ca' ? 'Canada' : a.region === 'us' ? 'U.S.' : 'World' };
}
// Dec 30 (Jayden): reels show one very short line, cut at a natural break where there is one.
const REEL_MAX = 90;
function storyShort(t) {
  t = (t || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); if (t.length <= REEL_MAX) return t;
  let s = t, e; const ends = /[.!?]["”’)]?(?=\s+["“‘(]?[A-Z]|$)/g; // first full sentence, not stopping at "U.S." or "Inc."
  while ((e = ends.exec(t))) { const upTo = t.slice(0, e.index + e[0].length); if (!/(\b[A-Z]|\b(Inc|Corp|Co|Ltd|Mr|Mrs|Ms|Dr|St|No|vs|Gov|Sen|Jan|Feb|Mar|Apr|Aug|Sept?|Oct|Nov|Dec))\.$/.test(upTo)) { s = upTo; break; } } if (s.length <= REEL_MAX && s.length >= 30) return s;
  let cut = -1; const re = /(,|;|:| —| –| -) /g; let m;
  while ((m = re.exec(s)) && m.index <= REEL_MAX) if (m.index >= 45) cut = m.index;
  return (cut > 0 ? s.slice(0, cut) : s.slice(0, REEL_MAX - 1).replace(/\s+\S*$/, '').replace(/(\s+(a|an|the|of|to|in|on|at|for|and|or|as|by|with|from|that|its|his|her|their|is|are|was|were|has|have|had|will|after|before))+$/i, '').replace(/[,;:]$/, '')) + '…';
}
function storyAgo(a) {
  if (a.ts) { const m = Math.round((Date.now() - a.ts) / 60e3); if (m >= 0 && m < 60) return m <= 1 ? 'just now' : m + ' min ago'; const h = Math.round(m / 60); if (h < 24) return h + 'h ago'; if (h < 24 * 7) return Math.round(h / 24) + 'd ago'; }
  return a.time || '';
}
// Dec 30 (Jayden): one story circle each for Canada, the U.S. and the World, then Official releases.
const STORY_CATS = ['Canada', 'U.S.', 'World', 'Official'];
const storyCat = a => a.kind === 'official' ? 'Official' : a.region === 'ca' ? 'Canada' : a.region === 'us' ? 'U.S.' : 'World';
// Dec 30 (Jayden): eight topic circles after those (no pills or Topics tab). [news.json `sections` key, circle label]; sorting rules in scripts/news-topics.mjs.
const NEWS_TOPICS = [['stocks', 'Stocks'], ['economy', 'Economy'], ['rates', 'Rates'], ['bonds', 'Bonds'], ['companies', 'Companies'], ['commodities', 'Oil & gold'], ['world', 'Trade'], ['banks', 'Banks']];
function topicStories(label) {
  const d = (TAB_CONFIG.news && TAB_CONFIG.news.data) || {}, t = NEWS_TOPICS.find(x => x[1] === label);
  if (!t || !d.sections) return [];
  const byUrl = new Map();
  ['articles_ca', 'articles_us', 'articles_world', 'articles_more'].forEach(k => freshOnly(d[k], a => a.ts).forEach(a => byUrl.set(a.url, a)));
  return (d.sections[t[0]] || []).map(u => byUrl.get(u)).filter(Boolean);
}
function storyCats(list) { return STORY_CATS.map(c => [c, list.filter(a => storyCat(a) === c)]).concat(NEWS_TOPICS.map(t => [t[1], topicStories(t[1])])).filter(x => x[1].length); }
function openStories(cat) { // no category = every story
  // Instagram Reels-style viewer: full-screen photo per story, vertical snap scrolling, caption bottom-left,
  // Like / Read / Share on the right. Tap = next story (left edge = back), double-tap = like, swipe/scroll = move.
  const mine = cat === MY_REEL; // the personal reel: same viewer, symbols instead of photos
  const list = mine ? myReel() : NEWS_TOPICS.some(t => t[1] === cat) ? topicStories(cat) : storyList().filter(a => !cat || storyCat(a) === cat); if (!list.length) return;
  let liked = {}; try { liked = JSON.parse(localStorage.getItem('tds-liked') || '{}'); } catch (e) { /* storage blocked */ }
  const saveLiked = () => { try { localStorage.setItem('tds-liked', JSON.stringify(liked)); } catch (e) { /* storage blocked */ } };
  const svg = d => { const s = svgIcon(d); s.setAttribute('class', 'reel-ic'); return s; };
  const IC = { heart: 'M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z',
    read: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5', share: 'M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M12 3v12M7 8l5-5 5 5' };
  const ov = el('div', { className: 'reels-ov' }); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', cat ? cat + ' stories' : 'News reels');
  const frame = el('div', { className: 'reels-frame' }); ov.appendChild(frame);
  const prog = el('div', { className: 'reels-prog' }); const progFill = el('span'); prog.appendChild(progFill); frame.appendChild(prog);
  const top = el('div', { className: 'reels-top' });
  top.appendChild(el('span', { className: 'reels-brand', text: cat || 'Reels' }));
  const count = el('span', { className: 'reels-count' }); top.appendChild(count);
  const x = el('button', { className: 'reels-x', text: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Close'); top.appendChild(x);
  frame.appendChild(top);
  const scroller = el('div', { className: 'reels-scroll' }); frame.appendChild(scroller);
  const toast = el('div', { className: 'reels-toast' }); frame.appendChild(toast);
  const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(say._t); say._t = setTimeout(() => toast.classList.remove('on'), 1600); };

  list.forEach((a, j) => {
    if (a.mine) { scroller.appendChild(mySlide(a, j)); return; }
    const ex = storyExplain(a), title = storyDec(a.title);
    const r = el('section', { className: 'reel' }); r.dataset.tone = String(j % 4);
    const media = el('div', { className: 'reel-media' });
    const initials = el('div', { className: 'reel-noimg', text: SOURCE_BADGES[a.source] || (a.source || 'TDS').slice(0, 4).toUpperCase() });
    media.appendChild(initials);
    if (a.image) {
      const img = document.createElement('img'); img.alt = ''; img.referrerPolicy = 'no-referrer'; img.decoding = 'async';
      img.loading = j < 2 ? 'eager' : 'lazy';
      img.onload = () => r.classList.add('has-img'); img.onerror = () => img.remove();
      img.src = a.image; media.appendChild(img);
      if (a.fallback_image) media.classList.add('soft'); // stock photo of the source, not the story itself
    }
    r.appendChild(media);
    r.appendChild(el('div', { className: 'reel-shade' }));
    // Right-side action rail
    const rail = el('div', { className: 'reel-rail' });
    const likeB = el('button', { className: 'reel-act' + (liked[a.url] ? ' liked' : '') }); likeB.type = 'button'; likeB.setAttribute('aria-label', 'Like');
    likeB.appendChild(svg(IC.heart)); likeB.appendChild(el('span', { text: 'Like' }));
    const toggleLike = force => { const on = force != null ? force : !liked[a.url]; if (on) liked[a.url] = 1; else delete liked[a.url]; likeB.classList.toggle('liked', on); saveLiked(); };
    likeB.onclick = () => toggleLike();
    r._like = () => { toggleLike(true); const h = el('div', { className: 'reel-burst' }); h.appendChild(svg(IC.heart)); r.appendChild(h); setTimeout(() => h.remove(), 900); };
    rail.appendChild(likeB);
    if (a.url) {
      const rd = el('a', { className: 'reel-act', href: a.url }); rd.target = '_blank'; rd.rel = 'noopener'; rd.setAttribute('aria-label', 'Read the full story');
      rd.appendChild(svg(IC.read)); rd.appendChild(el('span', { text: 'Read' })); rail.appendChild(rd);
      const sh = el('button', { className: 'reel-act' }); sh.type = 'button'; sh.setAttribute('aria-label', 'Share');
      sh.appendChild(svg(IC.share)); sh.appendChild(el('span', { text: 'Share' }));
      sh.onclick = async () => {
        try { if (navigator.share) { await navigator.share({ title, url: a.url }); return; } } catch (e) { return; }
        try { await navigator.clipboard.writeText(a.url); say('Link copied'); } catch (e) { say('Couldn’t copy the link'); }
      };
      rail.appendChild(sh);
    }
    r.appendChild(rail);
    // Caption (bottom-left), like a Reels post
    const cap = el('div', { className: 'reel-cap' });
    const who = el('div', { className: 'reel-who' });
    who.appendChild(el('span', { className: 'reel-av', text: (SOURCE_BADGES[a.source] || (a.source || '?').slice(0, 2)).slice(0, 3).toUpperCase() }));
    who.appendChild(el('b', { text: a.source || 'News' }));
    const ago = storyAgo(a); if (ago) who.appendChild(el('span', { className: 'reel-ago', text: '· ' + ago }));
    who.appendChild(el('span', { className: 'reel-tag', text: cat || storyCat(a) }));
    cap.appendChild(who);
    cap.appendChild(el('h2', { className: 'reel-title', text: title }));
    // Dec 30 (Jayden): reels say how the story can reach Canadians, instead of what happened. "What happened" is the fallback.
    const line = ex.why ? storyShort(ex.why) : ex.what ? storyShort(storyDec(a.snippet)) : '';
    if (line.length > 20) { const p = el('p', { className: 'reel-line item-summary' }); p.appendChild(el('b', { text: ex.why ? whyLabel(a) : 'What happened: ' })); p.appendChild(document.createTextNode(line)); cap.appendChild(p); }
    r.appendChild(cap);
    scroller.appendChild(r);
    applyGlossary(cap);
  });
  // One slide of the personal reel. No Like or Share here, so nobody's holdings get passed on by accident.
  function mySlide(a, j) {
    const r = el('section', { className: 'reel reel-mine' }); r.dataset.kind = a.kind;
    const media = el('div', { className: 'reel-media' }), hero = el('div', { className: 'reel-hero' });
    hero.appendChild(mySymbol(a.kind, 'reel-sym'));
    if (a.big) hero.appendChild(el('div', { className: 'reel-big ' + (a.dir || ''), text: a.big }));
    media.appendChild(hero); r.appendChild(media); r.appendChild(el('div', { className: 'reel-shade' }));
    const rail = el('div', { className: 'reel-rail' });
    if (a.url) {
      const rd = el('a', { className: 'reel-act', href: a.url }); rd.setAttribute('aria-label', 'Read the full story');
      rd.appendChild(svg(IC.read)); rd.appendChild(el('span', { text: 'Read' })); rail.appendChild(rd);
    } else {
      const op = el('button', { className: 'reel-act' }); op.type = 'button'; op.setAttribute('aria-label', 'Open ' + TAB_CONFIG[a.kind].label);
      op.appendChild(svg(ICONS[TAB_CONFIG[a.kind].icon])); op.appendChild(el('span', { text: 'Open' }));
      op.onclick = () => { close(); switchTab(a.kind); }; rail.appendChild(op);
    }
    r.appendChild(rail);
    const cap = el('div', { className: 'reel-cap' }), who = el('div', { className: 'reel-who' });
    who.appendChild(mySymbol(a.kind, 'reel-av')); who.appendChild(el('b', { text: a.who }));
    if (a.when) who.appendChild(el('span', { className: 'reel-ago', text: '· ' + a.when }));
    cap.appendChild(who);
    cap.appendChild(el('h2', { className: 'reel-title', text: a.title }));
    if (a.line) { const p = el('p', { className: 'reel-line item-summary' }); if (a.label) p.appendChild(el('b', { text: a.label })); p.appendChild(document.createTextNode(a.line)); cap.appendChild(p); }
    r.appendChild(cap); applyGlossary(cap);
    return r;
  }
  // Last screen
  const end = el('section', { className: 'reel reel-end' }); end.dataset.tone = '2';
  const endBox = el('div', { className: 'reel-endbox' });
  endBox.appendChild(el('div', { className: 'reel-end-ic', text: '✓' }));
  endBox.appendChild(el('h2', { className: 'reel-title', text: 'You’re all caught up' }));
  endBox.appendChild(el('p', { className: 'reel-line', text: mine ? 'That’s your portfolio, the markets and crypto. Numbers refresh each time you open this. Information only, not investment advice.' : (cat ? 'That’s every ' + cat + ' story right now.' : 'That’s every story in today’s dispatch.') + ' New headlines arrive every few minutes.' }));
  const row = el('div', { className: 'reel-end-row' });
  const again = el('button', { className: 'reel-btn', text: 'Start over' }); again.type = 'button'; again.onclick = () => goTo(0, true);
  const back = el('button', { className: 'reel-btn ghost', text: 'Back to News' }); back.type = 'button'; back.onclick = () => close();
  row.appendChild(again); row.appendChild(back); endBox.appendChild(row); end.appendChild(endBox);
  scroller.appendChild(end);
  if (!list.length) return;
  const hint = el('div', { className: 'reels-hint', text: mine ? 'Swipe up or tap for the next one' : 'Swipe up or tap for the next story' }); frame.appendChild(hint);

  const total = list.length + 1;
  let cur = 0, want = null; // want = where a smooth scroll is heading, so quick taps add up
  const idx = () => Math.round(scroller.scrollTop / Math.max(1, scroller.clientHeight));
  const update = () => {
    cur = Math.max(0, Math.min(total - 1, idx()));
    if (want != null && Math.abs(scroller.scrollTop - want * scroller.clientHeight) < 4) want = null;
    count.textContent = cur < list.length ? (cur + 1) + ' / ' + list.length : 'Done';
    progFill.style.width = ((Math.min(cur + 1, list.length)) / list.length * 100) + '%';
    if (cur > 0) hint.classList.add('gone');
  };
  const at = () => want != null ? want : cur;
  const goTo = (n, smooth) => { n = Math.max(0, Math.min(total - 1, n)); want = n; scroller.scrollTo({ top: n * scroller.clientHeight, behavior: smooth === false ? 'auto' : 'smooth' }); };
  let raf = 0;
  scroller.addEventListener('scroll', () => { glClose(); cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  // Tap = next (left quarter = back); double-tap = like with a heart burst.
  let lastTap = 0, tapTimer = 0;
  scroller.addEventListener('click', e => {
    if (e.target.closest('a, button, .gl-term, .gl-pop')) return;
    const reel = e.target.closest('.reel'); if (!reel || reel.classList.contains('reel-end')) return;
    const now = Date.now();
    if (now - lastTap < 280) { clearTimeout(tapTimer); lastTap = 0; if (reel._like) reel._like(); return; }
    lastTap = now;
    const back = e.clientX - frame.getBoundingClientRect().left < frame.clientWidth * 0.25;
    tapTimer = setTimeout(() => goTo(at() + (back ? -1 : 1)), 280);
  });
  const onKey = e => {
    if (e.key === 'Escape') close();
    else if (['ArrowDown', 'ArrowRight', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); goTo(at() + 1); }
    else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); goTo(at() - 1); }
  };
  const prevOverflow = document.body.style.overflow;
  function close() { ov.remove(); document.body.style.overflow = prevOverflow; document.removeEventListener('keydown', onKey); glClose(); }
  x.onclick = close;
  document.addEventListener('keydown', onKey);
  document.body.style.overflow = 'hidden';
  document.body.appendChild(ov);
  update(); scroller.focus({ preventScroll: true });
}
// ---------- "For you" reel (Dec 30, Jayden): your own holdings first, then the markets, then crypto ----------
// Built in the browser from live prices and the holdings saved on this device. Nothing is sent anywhere.
const MY_REEL = 'For you';
function mySymbol(kind, cls) { // the person's initials badge, the Markets symbol or the Crypto symbol
  const n = el('span', { className: cls });
  if (kind === 'portfolio') { prFillAvatar(n, prLoad()); return n; }
  n.style.background = TAB_CONFIG[kind].color; n.appendChild(svgIcon(ICONS[TAB_CONFIG[kind].icon])); return n;
}
async function openMyReel() {
  if (openMyReel.busy) return; openMyReel.busy = true;
  try { // don't keep people waiting on a slow price source; the reel says what's missing
    await Promise.race([Promise.all([pfLoadQuotes(), pfLoadCoins(), PRICES ? null : loadPrices(), liveLoaded.government ? null : loadLive('government')]), new Promise(ok => setTimeout(ok, 6000))]);
  } finally { openMyReel.busy = false; }
  if (activeTab === 'news' && !document.querySelector('.reels-ov')) openStories(MY_REEL);
}
function myReel() {
  const out = [], pct = v => (Math.abs(v) < 0.005 ? '' : v > 0 ? '+' : '−') + Math.abs(v).toFixed(2) + '%', dir = v => Math.abs(v) < 0.005 ? '' : v > 0 ? 'up' : 'down';
  const moved = v => Math.abs(v) < 0.005 ? 'flat' : (v > 0 ? 'up ' : 'down ') + Math.abs(v).toFixed(2) + '%';
  const add = (kind, who, o) => out.push({ mine: true, kind, who, ...o });
  const stockWhen = marketsOpenNow() ? 'so far today' : 'latest session';

  // 1) Your portfolio
  const vals = pfLoad().map(h => ({ h, v: pfValue(h, pfFx()) })), me = (o) => add('portfolio', 'Your portfolio', o);
  if (!vals.length) me({ title: 'Your own moves go here', line: 'Add what you own on the Portfolio page and this reel opens with how it did. It stays on this device.' });
  else {
    const total = vals.reduce((s, x) => s + x.v.value, 0), day = vals.reduce((s, x) => s + x.v.day, 0), base = total - day, p = base > 0 ? day / base * 100 : 0;
    const invested = vals.filter(x => x.h.type !== 'cash'), noPrice = invested.filter(x => !x.v.live).length;
    const when = invested.length && invested.every(x => x.h.type === 'crypto') ? 'past 24 hours' : stockWhen;
    if (!invested.length) me({ title: 'You have ' + pfMoney(total) + ' in cash and GICs', line: 'Cash doesn’t move with the markets, so there’s no daily change to show.' });
    else if (noPrice === invested.length) me({ title: 'No live prices for your holdings right now', line: 'Close this and try again in a few minutes.' });
    else {
      const flat = Math.abs(day) < 0.005;
      me({ when, big: pct(p), dir: dir(p), title: flat ? 'Your portfolio is flat' : 'Your portfolio is ' + (day > 0 ? 'up ' : 'down ') + pfMoney(Math.abs(day)),
        line: 'It’s worth ' + pfMoney(total) + ' in Canadian dollars.' + (noPrice ? ' ' + noPrice + (noPrice === 1 ? ' holding has' : ' holdings have') + ' no current price, so today’s move may be incomplete.' : '') });
      const live = invested.filter(x => x.v.live && Math.abs(x.v.day) >= 0.005).sort((a, b) => b.v.day - a.v.day);
      const one = (x, up) => me({ when: x.h.type === 'crypto' ? 'past 24 hours' : stockWhen, big: typeof x.v.pct === 'number' ? pct(x.v.pct) : '', dir: up ? 'up' : 'down',
        title: pfLabel(x.h) + (up ? ' helped you most' : ' held you back most'), line: 'It ' + (up ? 'added ' : 'took off ') + pfMoney(Math.abs(x.v.day)) + '. It makes up ' + (total > 0 ? Math.max(1, Math.round(Math.abs(x.v.value) / total * 100)) : 0) + '% of what you own.' });
      if (live.length && live[0].v.day > 0) one(live[0], true);
      if (live.length && live[live.length - 1].v.day < 0) one(live[live.length - 1], false);
    }
    // News: a story that names a holding comes first, then one that could reach it indirectly
    const names = vals.map(x => [x, pfNameRe(x.h)]).filter(x => x[1]), used = new Set();
    const hit = pfStories().filter(st => st.ts && Date.now() - st.ts < NEWS_DAYS.headlines * 864e5).map(st => [st, names.find(n => n[1].test(st.title))]).find(x => x[1]);
    if (hit) { used.add(hit[0].url); me({ when: storyAgo(hit[0]), title: storyDec(hit[0].title), label: 'You own ' + pfLabel(hit[1][0].h) + '. ', line: 'This headline names it.', url: hit[0].url }); }
    const near = pfIndirect(vals, total).find(x => !used.has(x.st.url));
    if (near) me({ when: storyAgo(near.st), title: storyDec(near.st.title), label: 'How it could reach you: ', line: near.groups[0].why, url: near.st.url });
  }

  // 2) The markets, 3) crypto
  if (!PRICES) return out;
  const lead = (kind, who, when, move) => { const t = takeaway(kind); if (t && typeof move === 'number') add(kind, who, { when, big: pct(move), dir: dir(move), title: t.children[0].textContent.trim().replace(/\.$/, ''), line: t.childNodes[1].textContent.replace(/^the /, 'The ') }); };
  const ends = (list, key) => { const l = (list || []).filter(x => typeof x[key] === 'number').sort((a, b) => b[key] - a[key]); return l.length > 1 ? [l[0], l[l.length - 1]] : null; };
  const quote = s => (PRICES.markets || []).find(x => x.symbol === s && typeof x.change_pct === 'number');
  const tsx = quote('^GSPTSE'); lead('markets', 'Markets · TSX', stockWhen, tsx && tsx.change_pct);
  const big = ends(PRICES.stocks, 'change_pct');
  if (big) add('markets', 'Markets · Big names', { when: stockWhen, big: pct(big[0].change_pct), dir: dir(big[0].change_pct), title: big[0].name + ' leads the big names', line: big[1].name + ' is at the bottom, ' + moved(big[1].change_pct) + '.' });
  const oil = quote('CL=F'), gold = quote('GC=F'), usd = quote('CAD=X');
  if (oil && gold && usd) add('markets', 'Markets · Oil', { when: 'latest price', big: pct(oil.change_pct), dir: dir(oil.change_pct), title: 'Oil is ' + moved(oil.change_pct) + ' at ' + boardPrice(oil) + ' a barrel', line: 'Gold is ' + moved(gold.change_pct) + ', and one U.S. dollar costs C$' + usd.price.toFixed(2) + '.' });
  const g = PRICES.crypto_global, btc = (PRICES.crypto || []).find(x => /^bitcoin/i.test(x.name || '')), eth = (PRICES.crypto || []).find(x => /^ethereum/i.test(x.name || '')), cw = 'past 24 hours';
  lead('crypto', 'Crypto · Whole market', cw, g && g.market_cap_change_pct);
  const coinAt = c => boardPrice({ price: c.price, prefix: '$' });
  if (btc && typeof btc.change_pct === 'number') add('crypto', 'Crypto · Bitcoin', { when: cw, big: pct(btc.change_pct), dir: dir(btc.change_pct), title: 'Bitcoin is at ' + coinAt(btc), line: eth && typeof eth.change_pct === 'number' ? 'Ethereum is ' + moved(eth.change_pct) + ' at ' + coinAt(eth) + '.' : '' });
  const cm = ends(PRICES.crypto_movers, 'pct');
  if (cm && cm[0].pct > 0) add('crypto', 'Crypto · Biggest moves', { when: cw, big: pct(cm[0].pct), dir: 'up', title: splitTicker(cm[0].name)[0] + ' is the biggest gainer', line: (cm[1].pct < 0 ? splitTicker(cm[1].name)[0] + ' fell the most, ' + moved(cm[1].pct) + '. ' : '') + 'This covers the 100 largest coins.' });
  return out;
}
function storyEntryWidget() {
  // A slim strip: title, Watch all, and an Instagram-style row of category circles (tap one to play only that category).
  const list = storyList(), n = list.length;
  const w = el('div', { className: 'widget w-span-12 story-entry' });
  const pic = (a, cls) => {
    const box = el('div', { className: cls });
    box.appendChild(el('span', { className: 'sh-ini', text: (SOURCE_BADGES[a.source] || (a.source || 'TDS').slice(0, 3)).slice(0, 4).toUpperCase() }));
    if (a.image) { const img = document.createElement('img'); img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer'; img.onerror = () => img.remove(); img.src = a.image; box.appendChild(img); }
    return box;
  };
  const top = el('div', { className: 'sh-top' }), txt = el('div', { className: 'sh-text' });
  txt.appendChild(el('h2', { className: 'sh-title', text: 'Story mode' }));
  txt.appendChild(el('span', { className: 'sh-meta', text: n + ' stories' }));
  top.appendChild(txt);
  const play = el('button', { className: 'sh-play' }); play.type = 'button'; play.setAttribute('aria-label', 'Watch all: start story mode');
  play.appendChild(svgIcon('M8 5l11 7-11 7z')); play.appendChild(el('span', { text: 'Watch all' }));
  play.onclick = () => openStories();
  top.appendChild(play); w.appendChild(top);
  // One circle per category; tapping it plays only that category
  const bub = el('div', { className: 'sh-bubbles' }), shown = new Set(); // each circle gets its own photo where it can
  const mb = el('button', { className: 'sh-bub' }), mr = el('span', { className: 'sh-ring sh-ring-you' }); mb.type = 'button'; mb.title = 'For you: your portfolio, the markets and crypto';
  mr.appendChild(mySymbol('portfolio', 'sh-bub-pic sh-you')); mb.appendChild(mr);
  mb.appendChild(el('span', { className: 'sh-bub-l', text: MY_REEL })); mb.appendChild(el('span', { className: 'sh-bub-n', text: 'Your update' }));
  mb.onclick = openMyReel; bub.appendChild(mb);
  storyCats(list).forEach(([cat, items]) => {
    const count = items.length + (items.length === 1 ? ' story' : ' stories');
    const b = el('button', { className: 'sh-bub' }); b.type = 'button'; b.title = cat + ': ' + count;
    const ring = el('span', { className: 'sh-ring' }); const real = items.filter(a => a.image && !a.fallback_image), face = real.find(a => !shown.has(a.image)) || real[0] || items[0]; shown.add(face.image); ring.appendChild(pic(face, 'sh-bub-pic')); b.appendChild(ring);
    b.appendChild(el('span', { className: 'sh-bub-l', text: cat }));
    b.appendChild(el('span', { className: 'sh-bub-n', text: count }));
    b.onclick = () => openStories(cat);
    bub.appendChild(b);
  });
  w.appendChild(bub);
  return w;
}



// Empty starting points; the real data comes from the .json files (see loadLive).
const TODAYS_BRIEFING = { generated_at: '' };

// Crypto tab — researched by Claude via web search and baked in directly.
const TODAYS_CRYPTO = { generated_at: '' };

// News tab — latest Yahoo Finance headlines, researched by Claude and baked in directly.
const TODAYS_NEWS = { generated_at: '' };

// Module 3 — Canada Work: daily Canadian stats from canada.json (GitHub Action, a few times a day).
const TODAYS_CANADA = { generated_at: '', sections: [] };
// Trend badge: coloured arrow circle + bold change + soft label (Canada tab).
const TREND_ICONS = { up: 'M7 17L17 7M9 7h8v8', down: 'M7 7l10 10M17 9v8H9', flat: 'M5 12h14M14 7l5 5-5 5', event: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4' };
function trendBadge(d) {
  const kind = TREND_ICONS[d.dir] ? d.dir : 'flat';
  const wrap = el('div', { className: 'trend ' + kind });
  const ic = el('span', { className: 'trend-ic' });
  ic.appendChild(svgIcon(TREND_ICONS[kind]));
  wrap.appendChild(ic);
  wrap.appendChild(el('span', { className: 'trend-val', text: d.value || (d.text || '').replace(/^[▲▼●]\s*/, '') }));
  if (d.label) wrap.appendChild(el('span', { className: 'trend-lbl', text: d.label }));
  return wrap;
}
// Government payment dates (Dec 1, Jayden): official dates from canada.ca/en/services/benefits/calendar.html (Dec 2026 – Dec 2027).
// Update once a year when canada.ca posts the next year's dates.
const BENEFIT_DATES = [
  { name: 'Canada Child Benefit (CCB)', who: 'Families with kids under 18; the monthly amount depends on family income.', url: 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview.html',
    d: ['2026-12-11', '2027-01-20', '2027-02-19', '2027-03-19', '2027-04-20', '2027-05-20', '2027-06-18', '2027-07-20', '2027-08-20', '2027-09-20', '2027-10-20', '2027-11-19', '2027-12-13'] },
  { name: 'Canada Pension Plan (CPP)', who: 'People 60+ who worked and paid into CPP; also covers some disability and survivor pensions.', url: 'https://www.canada.ca/en/services/benefits/publicpensions/cpp.html',
    d: ['2026-12-22', '2027-01-27', '2027-02-24', '2027-03-25', '2027-04-28', '2027-05-27', '2027-06-28', '2027-07-28', '2027-08-27', '2027-09-27', '2027-10-27', '2027-11-26', '2027-12-22'] },
  { name: 'Old Age Security (OAS)', who: 'Seniors 65+ who lived in Canada at least 10 years after turning 18; work history doesn’t matter.', url: 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security.html',
    d: ['2026-12-22', '2027-01-27', '2027-02-24', '2027-03-25', '2027-04-28', '2027-05-27', '2027-06-28', '2027-07-28', '2027-08-27', '2027-09-27', '2027-10-27', '2027-11-26', '2027-12-22'] },
  { name: 'Canada Groceries and Essentials Benefit', who: 'Low- and modest-income people 19+ who file taxes (formerly the GST/HST credit); paid every 3 months.', url: 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/payment-dates.html',
    d: ['2027-01-05', '2027-04-05', '2027-07-05', '2027-10-05'] },
  { name: 'Canada Disability Benefit', who: 'Low-income adults 18–64 approved for the Disability Tax Credit who file taxes.', url: 'https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html',
    d: ['2026-12-17', '2027-01-21', '2027-02-18', '2027-03-18', '2027-04-15', '2027-05-20', '2027-06-17', '2027-07-15', '2027-08-19', '2027-09-16', '2027-10-21', '2027-11-18', '2027-12-16'] },
  { name: 'Advance Canada Workers Benefit', who: 'Low-income workers 19+; an early part of next year’s Canada Workers Benefit, based on last year’s return.', url: 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-workers-benefit.html',
    d: ['2027-01-12', '2027-07-12', '2027-10-12'] },
  { name: 'Veteran disability pension', who: 'Veterans and RCMP members with a disability linked to their service. 2027 dates not posted yet.', url: 'https://www.veterans.gc.ca/en',
    d: ['2026-12-23'] },
  { name: 'Ontario Trillium Benefit (ON)', who: 'Low- and moderate-income Ontario residents; covers energy, property tax and sales tax credits.', url: 'https://www.ontario.ca/page/ontario-trillium-benefit',
    d: ['2026-12-10', '2027-01-08', '2027-02-10', '2027-03-10', '2027-04-09', '2027-05-10', '2027-06-10', '2027-07-09', '2027-08-10', '2027-09-10', '2027-10-08', '2027-11-10', '2027-12-10'] },
  { name: 'Alberta Child and Family Benefit (AB)', who: 'Lower-income Alberta families with kids under 18; paid every 3 months.', url: 'https://www.alberta.ca/alberta-child-and-family-benefit',
    d: ['2027-02-26', '2027-05-27', '2027-08-27', '2027-11-26'] },
  { name: 'N.L. Disability Benefit (NL)', who: 'Lower-income adults with a disability living in Newfoundland and Labrador.', url: 'https://www.canada.ca/en/services/benefits/calendar.html',
    d: ['2026-12-24', '2027-01-25', '2027-02-25', '2027-03-25', '2027-04-23', '2027-05-25', '2027-06-25', '2027-07-23', '2027-08-25', '2027-09-24', '2027-10-25', '2027-11-25', '2027-12-24'] }
];
// Benefits tab (Dec 1, Jayden): its own pill. A short checklist sorts each payment into Likely / Maybe / Other.
// Simple rules only, labelled as estimates. Answers stay in this browser (localStorage tds-benefits).
const BEN_KEYS = ['ccb', 'cpp', 'oas', 'cgeb', 'cdb', 'acwb', 'vet', 'otb', 'acfb', 'nldb'];
BENEFIT_DATES.forEach((b, i) => { b.k = BEN_KEYS[i]; });
const BEN_Q = [
  ['age', 'Your age', [['u18', 'Under 18'], ['18', '18'], ['19', '19–59'], ['60', '60–64'], ['65', '65+']]],
  ['prov', 'Province or territory', ['ON', 'QC', 'BC', 'AB', 'MB', 'SK', 'NS', 'NB', 'NL', 'PE', 'YT', 'NT', 'NU'].map(x => [x, x])],
  ['inc', 'Household income before tax', [['0', 'Under $25k'], ['1', '$25k–50k'], ['2', '$50k–100k'], ['3', 'Over $100k']]],
  ['kids', 'Kids under 18 living with you', [['y', 'Yes'], ['n', 'No']]],
  ['work', 'You earn money from a job or self-employment', [['y', 'Yes'], ['n', 'No']]],
  ['cpp', 'You paid into CPP from past work', [['y', 'Yes'], ['n', 'No']], a => a.age === '60' || a.age === '65'],
  ['dtc', 'Approved for the Disability Tax Credit', [['y', 'Yes'], ['n', 'No']]],
  ['vet', 'Veteran or RCMP member with a service-related injury', [['y', 'Yes'], ['n', 'No']]],
  ['tax', 'Filed your taxes last year', [['y', 'Yes'], ['n', 'No']]]
];
function benLoad() { try { return JSON.parse(localStorage.getItem('tds-benefits')) || {}; } catch (e) { return {}; } }
function benSave(a) { try { localStorage.setItem('tds-benefits', JSON.stringify(a)); } catch (e) { /* private mode */ } }
// Returns [status, reason]: status 'yes' | 'maybe' | 'no' | null (needs more answers).
function benCheck(k, a) {
  const age = a.age, inc = a.inc == null ? null : +a.inc, adult = age && age !== 'u18', wa = age === '18' || age === '19' || age === '60'; // working age 18–64
  const byInc = (lo, mid, why) => inc == null ? [null] : inc <= lo ? ['yes', why] : inc <= mid ? ['maybe', why + ' Your income may lower or end it.'] : ['no', 'Your income is likely above the limit.'];
  switch (k) {
    case 'ccb': return a.kids == null ? [null] : a.kids === 'n' ? ['no', 'For families with kids under 18.'] : inc === 3 ? ['maybe', 'You have kids; at higher incomes the amount gets small.'] : ['yes', 'You have kids under 18; the amount depends on income.'];
    case 'cpp': return !age ? [null] : !(age === '60' || age === '65') ? ['no', 'CPP can start at 60 at the earliest.'] : a.cpp == null ? [null] : a.cpp === 'y' ? ['yes', 'You’re 60+ and paid into CPP. Apply; it doesn’t start on its own.'] : ['no', 'Only for people who paid into CPP from work.'];
    case 'oas': return !age ? [null] : age === '65' ? ['yes', 'You’re 65+. You also need 10+ years living in Canada after 18.'] : ['no', 'OAS starts at 65.'];
    case 'cgeb': if (age === 'u18' && a.kids !== 'y') return ['no', 'Starts at 19.']; if (age === '18') return ['maybe', 'Starts at 19. File your taxes so it starts on time.']; return a.kids === 'y' && inc === 2 ? ['maybe', 'Families with kids can still get some at this income.'] : byInc(0, 1, 'Paid every 3 months to lower-income people who file taxes.');
    case 'cdb': return a.dtc == null ? [null] : a.dtc === 'n' ? ['no', 'You need the Disability Tax Credit first.'] : age && !wa ? ['no', 'For adults 18–64.'] : byInc(0, 1, 'You have the Disability Tax Credit.');
    case 'acwb': return a.work == null ? [null] : a.work === 'n' ? ['no', 'Only for people earning work income.'] : (age === 'u18' || age === '18') ? ['no', 'For workers 19+ (or living with a spouse or child).'] : byInc(0, 1, 'For lower-income workers; part of the Canada Workers Benefit paid early.');
    case 'vet': return a.vet == null ? [null] : a.vet === 'y' ? ['yes', 'Apply through Veterans Affairs Canada.'] : ['no', 'Only for veterans and RCMP members.'];
    case 'otb': return !a.prov ? [null] : a.prov !== 'ON' ? ['no', 'Ontario residents only.'] : age === 'u18' ? ['no', 'For adults 18+.'] : byInc(1, 2, 'You live in Ontario; it covers energy, property tax and sales tax credits.');
    case 'acfb': return !a.prov ? [null] : a.prov !== 'AB' ? ['no', 'Alberta residents only.'] : a.kids == null ? [null] : a.kids === 'n' ? ['no', 'For Alberta families with kids.'] : byInc(0, 2, 'You’re an Alberta family with kids.');
    case 'nldb': return !a.prov ? [null] : a.prov !== 'NL' ? ['no', 'Newfoundland and Labrador only.'] : a.dtc == null ? [null] : a.dtc === 'n' ? ['no', 'For people with a disability.'] : ['maybe', 'You live in N.L. and have the Disability Tax Credit; income limits apply.'];
  }
  return [null];
}
function renderBenefits() {
  dateline.textContent = 'Benefits · payment dates through Dec 2027';
  mainPanel.innerHTML = '';
  const a = benLoad(), today = todayKey();
  const fmt = (k, yr) => new Date(k + 'T12:00:00').toLocaleDateString('en-CA', yr ? { month: 'short', day: 'numeric', year: 'numeric' } : { month: 'short', day: 'numeric' });
  const days = k => Math.round((new Date(k + 'T12:00:00') - new Date(today + 'T12:00:00')) / 864e5);
  // Checklist
  const qs = BEN_Q.filter(q => !q[3] || q[3](a));
  const done = qs.filter(q => a[q[0]] != null).length;
  const qw = widgetShell('w-span-12', 'check', 'var(--sky-soft)', 'var(--sky)', 'What you may qualify for', done + '/' + qs.length);
  const qlist = el('div', { className: 'ben-qs' });
  qs.forEach(([key, label, opts]) => {
    const row = el('div', { className: 'ben-q' });
    row.appendChild(el('div', { className: 'ben-q-lbl', text: label }));
    const chips = el('div', { className: 'ben-q-chips' });
    opts.forEach(([v, t]) => {
      const c = el('button', { className: 'chip' + (a[key] === v ? ' active' : ''), text: t }); c.type = 'button';
      c.onclick = () => { if (a[key] === v) delete a[key]; else a[key] = v; benSave(a); const y = window.scrollY; renderBenefits(); window.scrollTo(0, y); };
      chips.appendChild(c);
    });
    row.appendChild(chips); qlist.appendChild(row);
  });
  qw.appendChild(qlist);
  if (done) { const clr = el('button', { className: 'ben-clear', text: 'Clear my answers' }); clr.type = 'button'; clr.onclick = () => { benSave({}); renderBenefits(); }; qw.appendChild(clr); }
  mainPanel.appendChild(qw);
  // Results
  const rows = BENEFIT_DATES.map(b => { const [st, why] = benCheck(b.k, a); return { b, st, why, up: b.d.filter(k => k >= today) }; }).filter(r => r.up.length);
  if (a.tax === 'n') rows.forEach(r => { if ((r.st === 'yes' || r.st === 'maybe') && !['cpp', 'oas', 'vet'].includes(r.b.k)) { r.st = 'maybe'; r.why = 'File your taxes first; the CRA uses your return to pay this.'; } });
  const byDate = (x, y) => x.up[0] < y.up[0] ? -1 : x.up[0] > y.up[0] ? 1 : 0;
  const mine = rows.filter(r => r.st === 'yes' || r.st === 'maybe').sort((x, y) => (x.st !== y.st ? (x.st === 'yes' ? -1 : 1) : byDate(x, y)));
  const other = rows.filter(r => !(r.st === 'yes' || r.st === 'maybe')).sort(byDate);
  const rowEl = r => {
    const row = el('div', { className: 'pulse-chip pro-row ben-row' }); row.setAttribute('role', 'button'); row.tabIndex = 0;
    const top = el('div', { className: 'pulse-chip-top' });
    const nm = el('div', { className: 'idx', text: r.b.name });
    if (r.st === 'yes' || r.st === 'maybe') nm.appendChild(el('span', { className: 'ben-st ' + r.st, text: r.st === 'yes' ? 'Likely' : 'Maybe' }));
    top.appendChild(nm);
    const n = days(r.up[0]);
    top.appendChild(el('span', { className: 'delta-pill ' + (n <= 7 ? 'up' : 'flat'), text: fmt(r.up[0]) + ' · ' + (n === 0 ? 'today' : n === 1 ? 'tomorrow' : 'in ' + n + ' days') }));
    row.appendChild(top);
    row.appendChild(el('div', { className: 'note', text: r.why || r.b.who }));
    const more = el('div', { className: 'ben-more' });
    if (r.why) more.appendChild(el('div', { text: r.b.who }));
    more.appendChild(el('div', { className: 'ben-dates', text: 'All dates: ' + r.up.map(k => fmt(k, true)).join(' · ') }));
    more.appendChild(el('a', { href: r.b.url, text: 'Who qualifies and how to apply ›' }));
    row.appendChild(more);
    const tog = e => { if (e.target.closest('a')) return; row.classList.toggle('open'); };
    row.onclick = tog; row.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(e); } };
    return row;
  };
  const rw = widgetShell('w-span-12', 'parliament', 'var(--lavender-soft)', 'var(--lavender)', done ? 'Your payments' : 'All payment dates', done ? mine.length : rows.length);
  if (!done) {
    rw.appendChild(el('p', { className: 'ben-hint', text: 'Answer the questions above to see which of these fit you. Tap a row for all its dates.' }));
    const l = el('div', { className: 'pro-list' }); rows.sort(byDate).forEach(r => l.appendChild(rowEl(r))); rw.appendChild(l);
  } else {
    if (mine.length) { const l = el('div', { className: 'pro-list' }); mine.forEach(r => l.appendChild(rowEl(r))); rw.appendChild(l); }
    else rw.appendChild(el('p', { className: 'ben-hint', text: done < qs.length ? 'Nothing matches yet. Keep answering above.' : 'None of these payments look like a fit from your answers.' }));
    if (other.length) {
      const d = el('details', { className: 'ben-other' });
      d.appendChild(el('summary', { text: 'Other payments (' + other.length + ')' }));
      const l = el('div', { className: 'pro-list' }); other.forEach(r => l.appendChild(rowEl(r))); d.appendChild(l);
      rw.appendChild(d);
    }
  }
  const cap = el('p', { className: 'live-updated' });
  cap.appendChild(document.createTextNode('Money can take a few days to arrive; wait 5–10 business days before calling. Dates: '));
  cap.appendChild(el('a', { href: 'https://www.canada.ca/en/services/benefits/calendar.html', text: 'canada.ca' }));
  rw.appendChild(cap);
  // Dec 1 (Jayden): payment dates collapsed by default; open/closed is remembered while answering
  const body = el('div'); [...rw.children].filter(c => !c.classList.contains('widget-head')).forEach(c => body.appendChild(c)); rw.appendChild(body);
  makeCollapsible(rw, body);
  const tb = rw.querySelector('.widget-head .info-btn');
  if (NEWS_UI.open['ben-pay']) { body.hidden = false; tb.textContent = 'Hide'; tb.setAttribute('aria-expanded', 'true'); }
  tb.addEventListener('click', () => { NEWS_UI.open['ben-pay'] = !body.hidden; });
  mainPanel.appendChild(rw);
  setPageNotes(el('p', { text: 'Likely and Maybe are rough estimates from simple rules, not a decision from the government. Rules, income limits and amounts change; check each program on canada.ca or with the CRA. Your answers stay in this browser and are never sent anywhere.' }));
}
// Dec 30 (Jayden): fourth card in Today in Canada, from the same live price as the Markets tab.
function tsxCard() {
  const m = PRICES && (PRICES.markets || []).find(x => x.symbol === '^GSPTSE'); if (!m || typeof m.price !== 'number') return [];
  const n = m.change_pct, flat = Math.abs(n) < 0.005;
  return [{ name: 'Canadian stocks (S&P/TSX)', value: boardPrice(m), url: m.url,
    delta: typeof n === 'number' ? { value: flat ? 'No change' : Math.abs(n).toFixed(2) + '%', label: marketsOpenNow() ? 'so far today' : 'latest session', dir: flat ? 'flat' : n > 0 ? 'up' : 'down' } : null,
    note: 'Canada’s main stock index, led by banks, energy and mining.',
    as_of: 'Yahoo Finance · ' + (PRICES.generated_at || '').replace(/, \d{4}/, '') }];
}
function renderCanada(data, dateKey) {
  dateline.textContent = 'Canada for ' + fmtDateHuman(data.date_key || dateKey) + (data.generated_at ? ' · updated ' + data.generated_at : '');
  mainPanel.innerHTML = '';
  if (!Array.isArray(data.sections) || !data.sections.length) {
    const w = el('div', { className: 'widget w-span-12' });
    w.appendChild(el('div', { className: 'empty' }));
    w.querySelector('.empty').appendChild(el('p', { text: 'Canadian stats are loading. Check back in a moment.' }));
    mainPanel.appendChild(w);
    return;
  }
  const looks = { car: ['var(--pink-soft)', 'var(--pink-deep)'], bank: ['var(--mint-soft)', 'var(--mint-deep)'], cart: ['var(--lavender-soft)', 'var(--lavender)'], building: ['var(--sky-soft)', 'var(--sky)'] };
  const secs = data.sections.filter(sec => sec.key !== 'living' && !/cost of living/i.test(sec.title || '')); // Cost of Living & Jobs removed (Nov 28)
  const rank = sec => { const i = ['daily', 'rates'].indexOf(sec.key); return i < 0 ? 9 : i; };
  secs.sort((a, b) => rank(a) - rank(b)); // Today in Canada first, Borrowing & Saving second (Dec 30, Jayden)
  secs.forEach(sec => {
    const c = looks[sec.icon] || looks.bank;
    const widget = widgetShell('w-span-12', ICONS[sec.icon] ? sec.icon : 'maple', c[0], c[1], sec.title, (sec.items || []).length);
    const scroll = el('div', { className: 'pulse-scroll' + ((sec.key || '').startsWith('invest') ? ' ca-fit' : '') }); // investing rows fit the screen
    (sec.items || []).concat(sec.key === 'daily' ? tsxCard() : []).forEach((it, i) => {
      const chip = el('a', { className: 'pulse-chip', href: it.url || '#' });
      chip.style.animationDelay = Math.min(i * 0.03, 0.15) + 's';
      const top = el('div', { className: 'pulse-chip-top' });
      if (it.icon && ICONS[it.icon]) { const ib = el('span', { className: 'ca-sector-ic' }); ib.appendChild(svgIcon(ICONS[it.icon])); top.appendChild(ib); } // sector symbol
      top.appendChild(el('div', { className: 'idx', text: it.name || '' }));
      chip.appendChild(top);
      chip.appendChild(el('div', { className: 'price', text: it.value || '—' }));
      if (it.delta && (it.delta.value || it.delta.text)) chip.appendChild(trendBadge(it.delta));
      if (it.note) chip.appendChild(el('div', { className: 'note', text: it.note }));
      chip.appendChild(el('div', { className: 'note ca-asof', text: (it.as_of || '') + (it.stale ? ' · couldn’t refresh, showing last value' : '') }));
      scroll.appendChild(chip);
    });
    widget.appendChild(scroll);
    if (sec.caption) widget.appendChild(el('p', { className: 'live-updated', text: sec.caption + ' · tap a card for its source' }));
    mainPanel.appendChild(widget);
  });
  const note = el('p', { className: 'live-updated' });
  note.appendChild(document.createTextNode('Sources: '));
  (data.sources || []).forEach((src, i) => { if (i) note.appendChild(document.createTextNode(', ')); note.appendChild(el('a', { href: src.url, text: src.title })); });
  mainPanel.appendChild(note);
}

// Industry Moves from Ottawa + Canada's Economic Policy (inside News) — federal news from government.json (same GitHub Action as Canada).
const TODAYS_GOV = { generated_at: '', items: [] };
function TODAYS_GOV_LIVE() { return TAB_CONFIG.government.data || TODAYS_GOV; }
const GOV_SECTOR_ART = { Monetary: 'bank', Fiscal: 'coin', Defence: 'shield', Housing: 'home', Energy: 'bolt', Minerals: 'gem', 'AI & tech': 'chip', Autos: 'car', Media: 'film', Infrastructure: 'drill', Trade: 'coin', Budget: 'bank', General: 'parliament' };
// Shown inside the News tab (returns null when a group has no stories).
// Each story is either 'sector' (one industry) or 'policy' (Canadian monetary or fiscal policy).
function govGroup(a) {
  if (a.group) return a.group;
  const t = a.title || '';
  if (/federal reserve|\bthe fed\b|powell/i.test(t)) return 'sector';
  if (/bank of canada|macklem|interest rates?|rate (cut|hike|hold|decision)|monetary|inflation|price stability/i.test(t)) return 'policy';
  if (/budget|deficit|fiscal|\btax(es)?\b|\bGST\b|economic (update|statement)/i.test(t) && /Budget|General/.test(a.sector || 'General')) return 'policy';
  return 'sector';
}
function buildGovWidgets(data) {
  const all = freshOnly(data.items, a => Date.parse(a.date || '') || 0, NEWS_DAYS.policy).filter(a => govGroup(a) === 'policy' || Date.now() - (Date.parse(a.date || '') || Date.now()) < NEWS_DAYS.sector * 864e5);
  const out = [];
  const sector = all.filter(a => govGroup(a) === 'sector');
  const policy = all.filter(a => govGroup(a) === 'policy').map(a => /Monetary|Fiscal/.test(a.sector) ? a : { ...a, sector: /bank of canada|rate|inflation|monetary|price stability/i.test(a.title) ? 'Monetary' : 'Fiscal' });
  const w1 = buildGovWidget(sector, 'Industry Moves from Ottawa', 'parliament', 'Canadian federal decisions that affect a big part of one industry, like autos, housing, energy or media.', data, !policy.length);
  const w2 = buildGovWidget(policy, 'Canada’s Economic Policy', 'bank', 'Monetary policy (the Bank of Canada’s interest rates and inflation fight) and fiscal policy (Ottawa’s budget, taxes and spending).', data, true);
  if (w1) out.push(w1);
  if (w2) out.push(w2);
  return out;
}
function buildGovWidget(items, title, icon, sub, data, withSources) {
  if (!items.length) return null;
  const widget = widgetShell('w-span-12', icon, 'var(--sky-soft)', 'var(--sky)', title, items.length);
  widget.appendChild(el('p', { className: 'item-summary gov-sub', text: sub }));
  const list = el('div', { className: 'news-list' });
  items.forEach((a, i) => {
    const card = el('a', { className: 'news-card has-thumb', href: a.url || '#' });
    card.style.animationDelay = Math.min(i * 0.03, 0.15) + 's';
    const thumb = el('div', { className: 'news-thumb-sm official' });
    const badge = () => { // no photo: sector illustration + source badge
      thumb.innerHTML = ''; thumb.classList.add('gov-art');
      thumb.appendChild(svgIcon(ICONS[GOV_SECTOR_ART[a.sector]] || ICONS.parliament));
      thumb.appendChild(el('span', { text: a.badge || (a.source || '').slice(0, 4).toUpperCase() }));
    };
    if (a.image) {
      const img = document.createElement('img');
      img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer'; img.onerror = badge; img.src = a.image;
      thumb.appendChild(img);
    } else badge();
    card.appendChild(thumb);
    const body = el('div', { className: 'news-card-body' });
    const top = el('div', { className: 'news-card-top' });
    top.appendChild(el('span', { className: 'news-source', text: (a.source || '') + (a.analysis ? ' · Analysis' : '') }));
    top.appendChild(el('span', { className: 'news-time', text: [a.sector, a.time].filter(Boolean).join(' · ') }));
    body.appendChild(top);
    body.appendChild(el('p', { className: 'news-title', text: a.title || '' }));
    card.appendChild(body);
    list.appendChild(card);
  });
  widget.appendChild(list);
  if (items.length > 5) { // keep News tidy: top 5, the rest behind a button
    const extra = [].slice.call(list.children, 5); extra.forEach(c => { c.hidden = true; });
    const more = el('button', { className: 'info-btn gov-more', text: 'Show all ' + items.length });
    more.type = 'button';
    more.onclick = () => { const open = extra[0].hidden; extra.forEach(c => { c.hidden = !open; }); more.textContent = open ? 'Show fewer' : 'Show all ' + items.length; };
    widget.appendChild(more);
  }
  if (!withSources) return widget;
  if (data.caption || data.generated_at) widget.appendChild(el('p', { className: 'live-updated', text: [data.caption, data.generated_at ? 'Updated ' + data.generated_at : ''].filter(Boolean).join(' · ') + ' · tap a headline for the full story' }));
  if ((data.sources || []).length) {
    const note = el('p', { className: 'live-updated' });
    note.appendChild(document.createTextNode('Sources: '));
    data.sources.forEach((src, i) => { if (i) note.appendChild(document.createTextNode(', ')); note.appendChild(el('a', { href: src.url, text: src.title })); });
    widget.appendChild(note);
  }
  return widget;
}

// Simple dot + title + text rows (Why TDS, Week in review).
function plainRows(w, list) {
  list.forEach((r, i) => {
    const item = el('div', { className: 'item' });
    item.style.animationDelay = Math.min(i * 0.03, 0.15) + 's';
    const dot = el('div', { className: 'item-dot' }); dot.style.background = r[2] || 'var(--sky)';
    item.appendChild(dot);
    const body = el('div', { className: 'item-body' });
    body.appendChild(el('p', { className: 'item-title', text: r[0] }));
    body.appendChild(el('p', { className: 'item-summary', text: r[1] }));
    if (r[3]) { const a = el('a', { href: r[3], text: 'Visit the site ↗' }); a.className = 'why-link'; a.target = '_blank'; a.rel = 'noopener'; body.appendChild(a); }
    item.appendChild(body); w.appendChild(item);
  });
}


// Friday "Week in review" — shown from Friday's close until Monday's first update.
function buildWeekReview(data) {
  const wr = data.week_review;
  if (!wr || !Array.isArray(wr.points) || !wr.points.length) return null;
  const w = widgetShell('w-span-12', 'history', 'var(--lavender-soft)', 'var(--lavender)', wr.title || 'Week in review');
  w.dataset.top = 'w';
  if (wr.summary) w.appendChild(el('p', { className: 'item-summary why-p', text: wr.summary }));
  plainRows(w, wr.points.map(pt => [pt.title || '', pt.summary || '', 'var(--lavender)']));
  return w;
}

// Tap-to-define: underlines finance words in card text and shows a one-line meaning when tapped.
const GLOSSARY = {
  'TSX': 'The Toronto Stock Exchange, Canada’s main stock market. “The TSX” usually means its main index of big Canadian companies.',
  'S&P 500': 'An index of 500 of the largest U.S. companies. The most common way to say how “the U.S. market” did.',
  'Nasdaq': 'A U.S. stock market heavy with tech companies. Its index often moves more than the others.',
  'Dow': 'The Dow Jones: an index of 30 large, well-known U.S. companies. The oldest market scoreboard.',
  'index': 'A basket of stocks tracked together, like a scoreboard for part of the market.',
  'indexes': 'Baskets of stocks tracked together, like scoreboards for parts of the market.',
  'sector': 'A group of companies in the same line of business, like banks, energy or tech.',
  'market cap': 'What a company is worth on the stock market: share price × number of shares.',
  'earnings': 'A company’s profit report, usually every three months. Stocks often jump or drop on it.',
  'guidance': 'What a company says it expects to earn in the coming months.',
  'dividend': 'A slice of profit a company pays out to its shareholders, often every three months.',
  'bond': 'A loan you give to a government or company that pays you interest.',
  'bonds': 'Loans to governments or companies that pay interest.',
  'yield': 'The return you get on a bond or investment each year, as a percentage.',
  'yields': 'The yearly returns on bonds, as a percentage. When they rise, borrowing usually gets more expensive.',
  'interest rate': 'The cost of borrowing money. It affects mortgages, car loans and savings accounts.',
  'interest rates': 'The cost of borrowing money. They affect mortgages, car loans and savings accounts.',
  'rate cut': 'When a central bank lowers its key interest rate, making borrowing cheaper.',
  'rate hike': 'When a central bank raises its key interest rate, making borrowing more expensive.',
  'inflation': 'How fast prices are rising. 2% a year is what Canada and the U.S. aim for.',
  'CPI': 'Consumer Price Index: the main measure of how much everyday prices went up.',
  'PCE': 'A U.S. inflation measure the Federal Reserve watches most closely.',
  'GDP': 'Gross Domestic Product: the total value of everything a country produces. The economy’s size.',
  'recession': 'When the economy shrinks for a while and jobs usually get harder to find.',
  'Bank of Canada': 'Canada’s central bank. It sets the interest rate that shapes mortgage and loan rates.',
  'Federal Reserve': 'The U.S. central bank. Its rate decisions move markets around the world, including Canada.',
  'the Fed': 'Short for the Federal Reserve, the U.S. central bank.',
  'loonie': 'Nickname for the Canadian dollar. A weaker loonie makes U.S. goods and trips cost more.',
  'volatility': 'How much and how fast prices swing. High volatility means bigger ups and downs.',
  'VIX': 'Wall Street’s “fear gauge.” Higher means investors expect bigger swings.',
  'fear gauge': 'Nickname for the VIX, which measures how nervous investors are.',
  'rally': 'A strong run of rising prices.',
  'relief rally': 'A bounce after a big drop, when investors feel the worst may be over.',
  'sell-off': 'A quick drop as lots of investors sell at once.',
  'bull market': 'A long stretch of rising prices.',
  'bear market': 'A drop of 20% or more from a recent high.',
  'correction': 'A drop of 10% or more from a recent high. Fairly common.',
  'ETF': 'Exchange-traded fund: one investment that holds a basket of stocks or bonds.',
  'IPO': 'Initial public offering: when a company first sells shares on the stock market.',
  'tariff': 'A tax on imported goods. It can raise prices and hurt trade.',
  'tariffs': 'Taxes on imported goods. They can raise prices and hurt trade.',
  'jobless claims': 'The number of people newly applying for unemployment benefits in the U.S. each week.',
  'pre-market': 'Trading before the official 9:30 AM ET open. Fewer trades, so bigger swings.',
  'after hours': 'Trading after the 4 PM ET close, often when companies report earnings.',
  'Bitcoin': 'The first and largest cryptocurrency.',
  'Ethereum': 'The second-largest cryptocurrency, also used to run apps on its network.',
  'altcoins': 'Any cryptocurrency other than Bitcoin.',
  'altcoin': 'Any cryptocurrency other than Bitcoin.',
  'stablecoin': 'A crypto token designed to stay worth $1 (or another fixed amount).',
  'stablecoins': 'Crypto tokens designed to stay worth $1 (or another fixed amount).',
  'DeFi': 'Decentralized finance: crypto apps for lending, borrowing and trading without a bank.',
  'dominance': 'Bitcoin dominance: Bitcoin’s share of the whole crypto market’s value.',
  'market sentiment': 'The overall mood of investors, from fearful to greedy.',
  'sentiment': 'The overall mood of investors, from fearful to greedy.',
  'chipmakers': 'Companies that design or make computer chips, like Nvidia, AMD and Intel.',
  'semiconductor': 'Computer chips, and the industry that makes them.',
  'semiconductors': 'Computer chips, and the industry that makes them.',
  // From the Canadian Securities Course vocabulary (definitions in our own plain words)
  'basis points': 'A tiny unit for interest rates: 100 basis points = 1 percentage point, so a 25-basis-point cut is 0.25%.',
  'basis point': 'One hundredth of a percentage point (0.01%). Used for small moves in interest rates.',
  'overnight rate': 'The rate big banks charge each other for one-day loans. The Bank of Canada sets a target for it, and it ripples out to mortgages and savings rates.',
  'policy rate': 'The Bank of Canada’s key interest rate (its target for the overnight rate). It shapes what banks charge for loans and pay on savings.',
  'monetary policy': 'How a central bank, like the Bank of Canada, uses interest rates to keep inflation near its target.',
  'fiscal policy': 'How a government uses taxes and spending to steer the economy, like Ottawa’s yearly budget.',
  'budget deficit': 'When a government spends more than it takes in during a year, so it has to borrow the difference.',
  'federal deficit': 'When Ottawa spends more than it collects in a year and borrows the rest.',
  'national debt': 'All the money a country’s federal government owes, built up from past deficits.',
  'core inflation': 'Inflation with the jumpiest prices (like gas and some food) left out, to show the underlying trend.',
  'deflation': 'When prices across the economy actually fall. It sounds nice but usually signals a weak economy.',
  'disinflation': 'When prices are still rising, just more slowly than before.',
  'unemployment rate': 'The share of people in the labour force who want a job but don’t have one.',
  'participation rate': 'The share of working-age people who are either working or looking for work.',
  'real GDP': 'The size of the economy after taking inflation out, so it shows real growth.',
  'leading indicators': 'Numbers that tend to change before the economy turns, like building permits or new orders. A hint of what’s ahead.',
  'business cycle': 'The economy’s natural pattern of growing, peaking, slowing and recovering over the years.',
  'exchange rate': 'How much one currency is worth in another, like how many U.S. cents one Canadian dollar buys.',
  'bid-ask spread': 'The gap between the highest price a buyer will pay (bid) and the lowest a seller will take (ask). Smaller means easier, cheaper trading.',
  'liquidity': 'How quickly something can be bought or sold without moving its price. Cash is the most liquid.',
  'market order': 'An order to buy or sell right away at the best price available.',
  'limit order': 'An order that only goes through at your price or better.',
  'stop-loss': 'An order that sells automatically if the price drops to a level you set, to limit a loss.',
  'short selling': 'Selling borrowed shares, hoping to buy them back cheaper later. It profits when a price falls.',
  'short sellers': 'Investors betting a price will fall by selling borrowed shares and buying them back later.',
  'margin call': 'When a broker asks for more money because investments bought with borrowed money have fallen in value.',
  'common shares': 'Regular shares of a company: you own a piece, usually get a vote, and may get dividends.',
  'preferred shares': 'Shares that usually pay a fixed dividend and get paid before common shares, but rarely come with a vote.',
  'ex-dividend': 'From this date on, new buyers of a stock don’t get the next dividend. The price often drops by about the dividend amount.',
  'stock split': 'When a company turns each share into several cheaper ones. Your total value doesn’t change.',
  'dollar-cost averaging': 'Investing the same amount on a regular schedule, so you buy more when prices are low and less when they’re high.',
  'S&P/TSX Composite': 'The main index for the Toronto Stock Exchange, made up of around 200+ of Canada’s largest companies.',
  'S&P/TSX 60': 'An index of 60 of the biggest companies on the Toronto Stock Exchange.',
  'TSX Venture': 'Canada’s exchange for smaller, early-stage companies. Higher risk, bigger swings.',
  'yield curve': 'A comparison of interest rates on short-term vs long-term government bonds. When short rates are higher, it’s often seen as a recession warning.',
  'Treasury bills': 'Very short-term government loans (a year or less). Considered among the safest places to park money.',
  'GIC': 'Guaranteed Investment Certificate: you lend a bank money for a set time at a set rate and get it back with interest.',
  'GICs': 'Guaranteed Investment Certificates: savings that pay a set rate for a set time, with your money back at the end.',
  'credit rating': 'A grade from agencies like S&P or Moody’s on how likely a borrower is to pay its debts.',
  'prospectus': 'The legal document a company must publish before selling new shares or bonds to the public, with the facts and risks.',
  'bought deal': 'When banks buy a company’s entire new share issue up front, then resell it to investors.',
  'secondary offering': 'When a company that’s already listed sells more shares, or big holders sell theirs.',
  'takeover bid': 'An offer to buy enough of a company’s shares to take control of it.',
  'takeover': 'When one company buys control of another.',
  'insider trading': 'Trading on important information the public doesn’t have yet. Illegal.',
  'buyback': 'When a company buys back its own shares, leaving fewer shares and a bigger slice for each remaining owner.',
  'CIRO': 'The Canadian Investment Regulatory Organization: it oversees investment dealers and trading in Canada.',
  'CIPF': 'Canadian Investor Protection Fund: protects what you hold at a CIRO member firm (up to set limits) if the firm goes bankrupt. It doesn’t cover market losses.',
  'CDIC': 'Canada Deposit Insurance Corporation: insures eligible bank deposits and GICs up to $100,000 per category at each member bank.',
  'diversification': 'Spreading money across different investments so one bad performer can’t sink everything.',
  'asset allocation': 'How your money is split between types of investments, like stocks, bonds and cash.',
  'risk tolerance': 'How comfortable you are with your investments going up and down.',
  'futures': 'Contracts to buy or sell something (like oil or a stock index) at a set price on a future date.',
  'derivatives': 'Contracts whose value comes from something else, like a stock, oil or interest rates. Options and futures are examples.',
  'hedge fund': 'A private investment fund, usually for wealthy or professional investors, that can use riskier strategies.',
  'hedge': 'An investment made to protect against losses somewhere else, like insurance.',
  'book value': 'What a company would be worth on paper if it sold its assets and paid its debts.',
  'ESG': 'Environmental, social and governance: ways of judging a company on things like its climate impact, how it treats people and how it’s run.',
  'TFSA': 'Tax-Free Savings Account: investments grow and come out tax-free in Canada.',
  'RRSP': 'Registered Retirement Savings Plan: contributions lower your taxes now; you pay tax when you take money out.',
  // From the CFA Level I curriculum topics (definitions in our own plain words)
  'annualized': 'Stretched or shrunk to a one-year rate, so numbers from different time periods can be compared fairly.',
  'CAGR': 'Compound annual growth rate: the steady yearly growth that would turn the starting value into the ending value.',
  'standard deviation': 'A measure of how much returns usually bounce around their average. Bigger means a bumpier ride.',
  'correlation': 'How closely two things move together, from +1 (always together) to −1 (always opposite). It doesn’t prove one causes the other.',
  'risk-free rate': 'The return you can get with almost no risk, usually short-term government bonds. Riskier investments should pay more than this.',
  'real return': 'Your return after taking inflation out: what you actually gained in buying power.',
  'quantitative easing': 'When a central bank buys bonds in bulk to push long-term interest rates down and support the economy.',
  'quantitative tightening': 'When a central bank lets the bonds it bought roll off or sells them, pulling money back out of the system.',
  'stagflation': 'A rough mix of slow growth, high unemployment and high inflation at the same time.',
  'soft landing': 'When a central bank cools inflation without tipping the economy into a recession.',
  'hard landing': 'When efforts to cool the economy go too far and cause a recession.',
  'trade deficit': 'When a country buys more from other countries than it sells to them.',
  'trade surplus': 'When a country sells more to other countries than it buys from them.',
  'current account': 'A country’s record of trade, income and transfers with the rest of the world.',
  'protectionism': 'Government policies like tariffs and quotas that shield local businesses from foreign competition.',
  'geopolitical risk': 'The chance that wars, elections, sanctions or tensions between countries shake markets.',
  'safe haven': 'An investment people rush to when they’re nervous, like gold, government bonds or the U.S. dollar.',
  'safe-haven': 'Describes investments people rush to when they’re nervous, like gold, government bonds or the U.S. dollar.',
  'capital structure': 'The mix of debt and shareholders’ money a company uses to fund itself.',
  'leverage': 'Using borrowed money. It boosts gains when things go well and losses when they don’t.',
  'working capital': 'A company’s short-term cushion: what it has coming in soon minus what it owes soon.',
  'free cash flow': 'Cash a company has left after running the business and paying for equipment and buildings. Money it can use for dividends, buybacks or paying debt.',
  'capital spending': 'Money a company spends on long-lasting things like factories, equipment or data centres.',
  'capex': 'Capital expenditures: money spent on long-lasting things like factories, equipment or data centres.',
  'activist investor': 'A shareholder who buys a stake to push the company’s board for changes.',
  'proxy fight': 'A battle between a company’s leaders and some shareholders over votes for the board.',
  'revenue': 'All the money a company takes in from sales, before any costs. Not the same as profit.',
  'net income': 'Profit after every cost, interest payment and tax: the bottom line.',
  'earnings per share': 'A company’s profit divided by its number of shares. The headline number in earnings reports.',
  'EPS': 'Earnings per share: a company’s profit divided by its number of shares.',
  'analyst estimates': 'What Wall Street analysts expected a company to report. Stocks often move on whether results beat or miss them.',
  'profit margin': 'How many cents of profit a company keeps from each dollar of sales.',
  'gross margin': 'The share of sales left after paying for what was sold, before other costs.',
  'operating margin': 'The share of sales left after the costs of running the business, before interest and taxes.',
  'EBITDA': 'Earnings before interest, taxes, depreciation and amortization: a rough measure of profit from day-to-day operations.',
  'non-GAAP': '“Adjusted” numbers that leave out some costs. Useful, but they make results look better than official figures, so compare both.',
  'balance sheet': 'A snapshot of what a company owns, what it owes, and what’s left for shareholders.',
  'income statement': 'A company’s report of sales, costs and profit over a period.',
  'write-down': 'When a company admits something it owns is worth less than it thought and cuts its value on the books.',
  'impairment': 'A write-down: cutting the book value of an asset that’s lost value.',
  'goodwill': 'The extra a company paid when buying another company, above the value of its actual assets.',
  'P/E ratio': 'Price-to-earnings: the share price divided by yearly profit per share. How many dollars investors pay for each $1 of earnings.',
  'price-to-earnings': 'The share price divided by yearly profit per share. How much investors pay for each $1 of earnings.',
  'valuation': 'What a company or investment is worth, or how its price compares with measures like profit or sales.',
  'dividend yield': 'Yearly dividends as a percentage of the share price, like the interest rate on a stock.',
  'large-cap': 'A company with a big total stock market value, usually tens of billions of dollars or more.',
  'small-cap': 'A company with a smaller stock market value. Often faster-growing but bumpier.',
  'blue-chip': 'A large, well-established company with a long record, like a big bank or railway.',
  'growth stocks': 'Shares of companies expected to grow faster than average, often priced high for that future growth.',
  'value stocks': 'Shares that look cheap compared with the company’s profits or assets.',
  'market-cap weighted': 'An index where bigger companies count for more, so a few giants can move the whole index.',
  'short interest': 'How many of a company’s shares are being bet against through short selling.',
  'price target': 'Where an analyst thinks a stock’s price will be in about a year. An opinion, not a promise.',
  'credit spread': 'The extra yield a riskier borrower pays over a safe government bond. Wider spreads mean more worry.',
  'credit spreads': 'The extra yield riskier borrowers pay over safe government bonds. Wider spreads mean investors are more worried.',
  'investment grade': 'Bonds rated BBB- (Moody’s Baa3) or better: issuers seen as likely to pay their debts.',
  'investment-grade': 'Rated BBB- (Moody’s Baa3) or better: seen as likely to pay their debts.',
  'high-yield': 'Bonds rated below investment grade. They pay more because the borrower is riskier. Also called junk bonds.',
  'junk bonds': 'High-yield bonds from riskier borrowers, rated below investment grade.',
  'inverted yield curve': 'When short-term bonds pay more than long-term ones. A closely watched recession warning, but not a guarantee.',
  'coupon': 'The fixed interest payment a bond pays, usually twice a year.',
  'mortgage-backed securities': 'Bonds made by bundling many home mortgages together; investors get paid from homeowners’ payments.',
  'debt default': 'When a borrower fails to make a promised payment on its debt.',
  'Sharpe ratio': 'Return above the risk-free rate divided by volatility: how much reward you got for each unit of risk. Higher is better.',
  'beta': 'How much an investment tends to move when the whole market moves. 1 = same as the market, 2 = twice as much, 0.5 = half.',
  'CAPM': 'Capital Asset Pricing Model: says an investment should earn the risk-free rate plus extra for its market risk (beta).',
  'Markowitz': 'Harry Markowitz, who showed that mixing investments that don’t move together can cut risk without giving up return.',
  'portfolio theory': 'The idea, from Harry Markowitz, that you judge investments by how they work together, not one at a time.',
  'efficient frontier': 'The set of mixes giving the most expected return for each level of risk.',
  'tangency portfolio': 'The mix on the efficient frontier with the best Sharpe ratio, where the Capital Market Line touches it.',
  'Capital Market Line': 'A line from the risk-free rate through the best-Sharpe mix: every blend of cash and that mix lies on it.',
  'security market line': 'CAPM’s line of expected return for each level of beta. Investments above it beat their predicted return.',
  'systematic risk': 'Risk from the whole market, like interest rates or recessions. Diversifying can’t remove it.',
  'idiosyncratic risk': 'Risk specific to one company or investment. Spreading your money across many reduces it.',
  'market premium': 'The extra return investors expect from the stock market over a risk-free investment.',
  'risk-adjusted': 'Measured against how much risk was taken, not just the raw return.'
};
const GLOSS_TERMS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const GLOSS_RE = new RegExp('(?<![\\w-])(' + GLOSS_TERMS.map(t => t.replace(/[.*+?^${}()|[\]\\&]/g, '\\$&')).join('|') + ')(?![\\w-])', 'gi');
function glossKey(match) {
  if (GLOSSARY[match]) return match;
  const k = GLOSS_TERMS.find(t => t.toLowerCase() === match.toLowerCase());
  return k && k !== k.toUpperCase() ? k : null; // acronyms must match in capitals
}
function applyGlossary(root) {
  (root || mainPanel).querySelectorAll('.item-summary, .item-title, .tldr-list li, .why-p').forEach(node => {
    if (node.dataset.gl || node.closest('a')) return;
    node.dataset.gl = '1';
    const card = node.closest('.widget') || node;
    const used = card._glUsed || (card._glUsed = new Set());
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const texts = []; while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(tn => {
      const txt = tn.nodeValue; let last = 0, m, frag = null;
      GLOSS_RE.lastIndex = 0;
      while ((m = GLOSS_RE.exec(txt))) {
        const key = glossKey(m[0]);
        if (!key || used.has(GLOSSARY[key])) continue;
        used.add(GLOSSARY[key]);
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        const b = el('button', { className: 'gl-term', text: m[0] });
        b.type = 'button'; b.dataset.def = GLOSSARY[key]; b.dataset.term = key;
        frag.appendChild(b); last = m.index + m[0].length;
      }
      if (frag) { frag.appendChild(document.createTextNode(txt.slice(last))); tn.replaceWith(frag); }
    });
  });
}
// While a definition is open, the next tap anywhere only closes it (it never opens a link or card).
// iOS doesn't always send 'click' for taps on plain text, so closing happens on touch-down instead.
let glSwallowUntil = 0, glOpenY = 0;
function glClose() { const p = document.querySelector('.gl-pop'); if (p) p.remove(); document.querySelectorAll('.gl-term.on').forEach(x => x.classList.remove('on')); }
document.addEventListener('pointerdown', e => {
  const pop = document.querySelector('.gl-pop');
  if (!pop) return;
  const t = e.target.closest && e.target.closest('.gl-term');
  if (t && t !== pop._for) return; // tapping a different word switches to it
  glClose();
  glSwallowUntil = Date.now() + 800; // eat the click that follows this tap
}, true);
document.addEventListener('click', e => {
  if (Date.now() < glSwallowUntil) { glSwallowUntil = 0; e.stopPropagation(); e.preventDefault(); return; }
  const t = e.target.closest && e.target.closest('.gl-term');
  if (!t) return;
  e.stopPropagation(); e.preventDefault();
  glClose();
  const pop = el('div', { className: 'gl-pop' }); pop._for = t;
  pop.setAttribute('role', 'tooltip');
  pop.appendChild(el('strong', { text: t.dataset.term }));
  pop.appendChild(el('span', { text: t.dataset.def }));
  document.body.appendChild(pop);
  const r = t.getBoundingClientRect(), pw = pop.offsetWidth;
  const left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + r.width / 2 - pw / 2));
  pop.style.left = (left + window.scrollX) + 'px';
  pop.style.setProperty('--ax', Math.max(14, Math.min(pw - 14, r.left + r.width / 2 - left)) + 'px'); // arrow points at the word
  const up = r.bottom + pop.offsetHeight + 16 > window.innerHeight && r.top > pop.offsetHeight + 16; // no room below: pop above
  if (up) pop.classList.add('up');
  pop.style.top = (up ? r.top + window.scrollY - pop.offsetHeight - 10 : r.bottom + window.scrollY + 10) + 'px';
  document.querySelectorAll('.gl-term.on').forEach(x => x.classList.remove('on')); t.classList.add('on');
  glOpenY = window.scrollY;
}, true);
// Scrolling away closes it too.
window.addEventListener('scroll', () => { if (Math.abs(window.scrollY - glOpenY) > 40) glClose(); }, { passive: true });
document.addEventListener('keydown', e => { if (e.key === 'Escape') glClose(); });
new MutationObserver(() => applyGlossary()).observe(mainPanel, { childList: true, subtree: true });

// ---------- Portfolio Visualizer (Module 4) ----------
// Holdings are saved only in this browser (localStorage). Stocks/ETFs priced from quotes.json (~15 min),
// crypto live from CoinGecko in Canadian dollars, U.S. prices converted with today's USD/CAD.
const PF_KEY = 'tds-portfolio';
const PF_CATS = {
  ca: { label: 'Canadian stocks & ETFs', color: '#D52B1E' },
  us: { label: 'U.S. stocks & ETFs', color: '#2F63D6' },
  crypto: { label: 'Crypto', color: '#F2930F' },
  cash: { label: 'Cash & GICs', color: '#1E9E5A' },
  deriv: { label: 'Options & futures', color: '#7B4FB8' },
};
const PF = { quotes: null, quotesTs: 0, coins: null, coinsTs: 0, addType: 'stock', timer: null };
// Sample portfolio (Dec 28): made-up holdings with live prices, so visitors can see Portfolio and Analysis without adding anything. Never saved.
const PF_SAMPLE = [
  { id: 's1', type: 'stock', sym: 'XEQT', x: 'TSX', name: 'iShares Core Equity ETF', cur: 'CAD', qty: 120, acct: 'TFSA' },
  { id: 's2', type: 'stock', sym: 'RY', x: 'TSX', name: 'Royal Bank of Canada', cur: 'CAD', qty: 10, acct: 'TFSA' },
  { id: 's3', type: 'stock', sym: 'ENB', x: 'TSX', name: 'Enbridge Inc', cur: 'CAD', qty: 25, acct: 'RRSP' },
  { id: 's4', type: 'stock', sym: 'AAPL', x: 'US', name: 'Apple Inc.', cur: 'USD', qty: 4, acct: 'RRSP' },
  { id: 's5', type: 'stock', sym: 'ZAG', x: 'TSX', name: 'BMO Aggregate Bond Index ETF', cur: 'CAD', qty: 100, acct: 'RRSP' },
  { id: 's6', type: 'cash', name: 'GIC', amount: 2000, rate: 2.5, acct: 'FHSA' },
];
function pfDemoStart() { PF.demo = PF_SAMPLE.slice(); if (activeTab === 'portfolio') { mainPanel.innerHTML = ''; renderPortfolio(); window.scrollTo(0, 0); } else switchTab('portfolio'); }
function pfDemoEnd() { PF.demo = null; if (activeTab === 'portfolio') pfDraw(); else if (activeTab === 'analysis') renderAnalysis(); }
function pfDemoTry() { const b = el('button', { className: 'info-btn pf-demo-try', text: 'Try a sample portfolio' }); b.type = 'button'; b.onclick = pfDemoStart; return b; }
function pfDemoBar() {
  const d = el('div', { className: 'pf-demo-bar' }); d.appendChild(el('span', { text: 'Sample portfolio: made-up holdings at real prices. Not a suggestion of what to buy.' }));
  const b = el('button', { className: 'info-btn', text: 'Exit sample' }); b.type = 'button'; b.onclick = pfDemoEnd; d.appendChild(b); return d;
}
function pfLoad() { if (PF.demo) return PF.demo; try { const d = JSON.parse(localStorage.getItem(PF_KEY) || '{}'); return Array.isArray(d.holdings) ? d.holdings : []; } catch (e) { return []; } }
function pfSave(h) { if (PF.demo) { PF.demo = h.length ? h : null; return; } try { localStorage.setItem(PF_KEY, JSON.stringify({ holdings: h })); } catch (e) { /* storage blocked */ } syncSoon(); }
const pfMoney = (v, cur) => (cur === 'USD' ? 'US$' : '$') + (Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('en-CA') : v.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const pfSigned = v => (v >= 0 ? '+' : '−') + pfMoney(Math.abs(v));
const pfPct = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2) + '%';
function pfShort(v) { return v >= 1e6 ? '$' + (v / 1e6).toFixed(2) + 'M' : v >= 1e4 ? '$' + (v / 1e3).toFixed(1) + 'K' : pfMoney(v); }
function pfFx() {
  const m = PRICES && (PRICES.markets || []).find(x => x.symbol === 'CAD=X');
  return m && m.price ? m.price : null;
}
async function pfLoadQuotes(force) {
  if (!force && PF.quotes && Date.now() - PF.quotesTs < 5 * 60e3) return;
  for (const u of ['https://raw.githubusercontent.com/grignonjayden/The-Daily-Signal/main/quotes.json', 'quotes.json']) {
    try { const r = await fetch(u + '?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) continue; PF.quotes = await r.json(); PF.quotesTs = Date.now(); return; } catch (e) { /* next */ }
  }
}
async function pfLoadCoins(force) {
  if (!force && PF.coins && Date.now() - PF.coinsTs < 2 * 60e3) return;
  try {
    const r = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=cad&order=market_cap_desc&per_page=250&page=1&price_change_percentage=24h');
    if (r.ok) { PF.coins = await r.json(); PF.coinsTs = Date.now(); }
  } catch (e) { /* keep last */ }
}
// TSX names arrive in capitals ("ROYAL BANK OF CANADA"); show them as "Royal Bank Of Canada", keeping short codes like ETF/S&P.
function pfNice(n) {
  if (!n || n !== n.toUpperCase()) return n;
  return n.toLowerCase().replace(/\b([a-z])([a-z'&.]*)/g, (m, a, b) => /^(etf|s&p|tsx|us|usd|cad|bmo|td|ci|rbc|cibc|bce|reit|ai|tsx60|msci|esg|ii|iii)$/.test(m) ? m.toUpperCase() : m === 'sp' ? 'S&P' : /^(of|and|the|for|de|du|ex)$/.test(m) ? m : a.toUpperCase() + b);
}
function pfQuote(h) { return PF.quotes && (PF.quotes.quotes || []).find(q => q.s === h.sym && q.x === h.x); }
function pfCoin(h) { return PF.coins && PF.coins.find(c => c.id === h.cgId); }

// Value one holding in Canadian dollars: { value, day, gain, cost, price, cur, live }
function pfValue(h, fx) {
  if (h.type === 'cash') return { value: h.amount, day: 0, gain: null, cat: 'cash', live: true, yearly: h.amount * (h.rate || 0) / 100 };
  if (h.type === 'crypto') {
    const c = pfCoin(h); const price = c ? c.current_price : h.lastPrice;
    if (price == null) return { value: 0, day: 0, gain: null, cat: 'crypto', live: false };
    const value = price * h.qty, pct = c && typeof c.price_change_percentage_24h === 'number' ? c.price_change_percentage_24h : 0;
    return { value, day: value - value / (1 + pct / 100), pct, gain: h.cost ? (price - h.cost) * h.qty : null, cost: h.cost ? h.cost * h.qty : null, price, cur: 'CAD', cat: 'crypto', live: !!c };
  }
  if (h.type === 'future') { // value = profit or loss since you entered (futures have no purchase price, only margin)
    const q = pfQuote(h), cur = q ? q.c : (h.cur || 'USD'), rate = cur === 'USD' ? (fx || 1.4) : 1, k = h.k || (q && q.k) || 1;
    const price = q ? q.p : h.cost; if (price == null) return { value: 0, day: 0, gain: null, cat: 'deriv', live: false };
    const pnl = h.cost != null ? (price - h.cost) * k * h.qty * rate : 0;
    return { value: pnl, day: q && q.pc ? (q.p - q.pc) * k * h.qty * rate : 0, pct: q && q.pc ? (q.p - q.pc) / q.pc * 100 : 0, gain: h.cost != null ? pnl : null, cost: 0,
      price, cur, cat: 'deriv', live: !!q && !q.stale, notional: price * k * h.qty * rate };
  }
  if (h.type === 'option') { // premium × 100 shares × contracts; blank current premium = intrinsic value from the stock price
    const q = pfQuote(h), cur = q ? q.c : (h.cur || 'USD'), rate = cur === 'USD' ? (fx || 1.4) : 1;
    const intr = S => S == null ? null : Math.max(0, h.right === 'P' ? h.strike - S : S - h.strike);
    const now = intr(q ? q.p : null), price = h.manualPrice != null ? h.manualPrice : now;
    if (price == null) return { value: 0, day: 0, gain: null, cat: 'deriv', live: false };
    const m = 100 * h.qty * rate, was = h.manualPrice == null ? intr(q && q.pc) : null;
    return { value: price * m, day: was != null ? (now - was) * m : 0, gain: h.cost != null ? (price - h.cost) * m : null, cost: h.cost != null ? h.cost * m : null,
      price, cur, cat: 'deriv', live: !!q, est: h.manualPrice == null, under: q ? q.p : null };
  }
  const q = pfQuote(h); const cur = q ? q.c : (h.cur || 'CAD');
  const price = q ? q.p : h.manualPrice; const rate = cur === 'USD' ? (fx || 1.4) : 1;
  if (price == null) return { value: 0, day: 0, gain: null, cat: h.x === 'US' ? 'us' : 'ca', live: false };
  const value = price * h.qty * rate;
  const day = q && q.pc ? (q.p - q.pc) * h.qty * rate : 0;
  return { value, day, pct: q && q.pc ? (q.p - q.pc) / q.pc * 100 : 0, gain: h.cost ? (price - h.cost) * h.qty * rate : null, cost: h.cost ? h.cost * h.qty * rate : null,
    price, cur, cat: (cur === 'USD' || h.x === 'US') ? 'us' : 'ca', live: !!q && !q.stale };
}

function pfDonut(parts, total) {
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 120 120'); svg.setAttribute('class', 'pf-donut');
  const r = 46, C = 2 * Math.PI * r; let off = 0;
  const bg = document.createElementNS(ns, 'circle'); bg.setAttribute('cx', 60); bg.setAttribute('cy', 60); bg.setAttribute('r', r); bg.setAttribute('class', 'pf-donut-bg'); svg.appendChild(bg);
  parts.forEach(p => {
    const len = total > 0 ? p.value / total * C : 0; if (len <= 0) return;
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', 60); c.setAttribute('cy', 60); c.setAttribute('r', r); c.setAttribute('fill', 'none');
    c.setAttribute('stroke', p.color); c.setAttribute('stroke-width', 16);
    c.setAttribute('stroke-dasharray', Math.max(0, len - (parts.length > 1 ? 1.5 : 0)) + ' ' + C);
    c.setAttribute('stroke-dashoffset', -off); c.setAttribute('transform', 'rotate(-90 60 60)');
    svg.appendChild(c); off += len;
  });
  const t = document.createElementNS(ns, 'text'); t.setAttribute('x', 60); t.setAttribute('y', 58); t.setAttribute('class', 'pf-donut-val'); t.textContent = pfShort(total); svg.appendChild(t);
  const t2 = document.createElementNS(ns, 'text'); t2.setAttribute('x', 60); t2.setAttribute('y', 74); t2.setAttribute('class', 'pf-donut-lbl'); t2.textContent = 'total'; svg.appendChild(t2);
  return svg;
}

async function renderPortfolio() {
  dateline.textContent = 'Portfolio Visualizer · see what you own, in plain numbers';
  if (!quietRefresh && !mainPanel.querySelector('.pf-root')) {
    mainPanel.innerHTML = '';
    const w = el('div', { className: 'widget w-span-12 pf-root' }); w.appendChild(el('p', { className: 'item-summary', text: 'Loading prices…' })); mainPanel.appendChild(w);
  }
  await Promise.all([pfLoadQuotes(), pfLoadCoins(), pfLoadHistory(), liveLoaded.news ? null : loadLive('news'), liveLoaded.government ? null : loadLive('government'), liveLoaded.canada ? null : loadLive('canada')]);
  await Promise.all([pfLoadCoinHistory(pfLoad().filter(h => h.type === 'crypto').map(h => h.cgId)), pfLoadIntraday(), pfLoadCoinIntra(pfLoad().filter(h => h.type === 'crypto').map(h => h.cgId))]);
  if (activeTab !== 'portfolio') return;
  pfDraw();
  clearInterval(PF.timer);
  PF.timer = setInterval(async () => {
    if (activeTab !== 'portfolio') { clearInterval(PF.timer); return; }
    if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.pf-add')) return; // don't redraw while typing
    await Promise.all([pfLoadQuotes(), pfLoadCoins(), pfLoadIntraday()]); if (activeTab === 'portfolio') pfDraw();
  }, 60e3);
}

function pfDraw() {
  const holdings = pfLoad(), fx = pfFx();
  const missing = holdings.filter(h => h.type === 'crypto' && PF.hist && !PF.coinHist[h.cgId]).map(h => h.cgId);
  if (missing.length) pfLoadCoinHistory(missing).then(() => { if (activeTab === 'portfolio' && missing.some(id => PF.coinHist[id])) pfDraw(); });
  const keepType = PF.addType;
  mainPanel.innerHTML = '';
  const vals = holdings.map(h => ({ h, v: pfValue(h, fx) }));
  const total = vals.reduce((s, x) => s + x.v.value, 0);

  // 0) Add an investment (top of the page)
  const addCard = widgetShell('w-span-12 pf-add-slim', 'coin', 'var(--pink-soft)', 'var(--pink-deep)', 'Add an investment');
  const addRow = el('div', { className: 'pf-add-row' });
  addRow.appendChild(el('p', { className: 'pf-add-sub', text: 'Stocks, ETFs, bonds, IPOs, futures, options, crypto, cash or GICs.' }));
  const addBtn = el('button', { className: 'gen-btn pf-add-open', text: '+ Add' }); addBtn.type = 'button';
  addBtn.onclick = () => pfAddModal(keepType);
  addRow.appendChild(addBtn); addCard.appendChild(addRow);
  // Registered accounts (Dec 1, Jayden): small pills under + Add; each opens a pop-up with what's in that account
  const AC = [['TFSA', 'Tax-Free Savings Account', 'Growth and withdrawals are tax-free.'], ['RRSP', 'Registered Retirement Savings Plan', 'Lowers your taxes now; taxed when you take it out.'], ['RESP', 'Registered Education Savings Plan', 'Saving for a child’s school, with government grants.'], ['FHSA', 'First Home Savings Account', 'Tax-free savings toward your first home.']];
  const acRow = el('div', { className: 'pf-acct-pills pf-acct-bar' }); acRow.setAttribute('aria-label', 'Your accounts');
  AC.forEach(([a, full, about]) => {
    const inA = vals.filter(x => x.h.acct === a), av = inA.reduce((s2, x) => s2 + x.v.value, 0), ad = inA.reduce((s2, x) => s2 + x.v.day, 0);
    const pill = el('button', { className: 'chip' }); pill.type = 'button';
    pill.appendChild(el('b', { text: a })); if (inA.length) pill.appendChild(el('span', { text: ' ' + pfMoney(av) }));
    pill.onclick = () => {
      const overlay = el('div', { className: 'info-overlay' }), box = el('div', { className: 'info-box card-pop pf-add-pop pf-acct-pop' });
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', full);
      const x = el('button', { className: 'pf-pop-x', text: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Close'); box.appendChild(x);
      box.appendChild(el('h2', { text: a }));
      box.appendChild(el('p', { className: 'item-summary gov-sub', text: full + '. ' + about }));
      const tot = el('div', { className: 'pf-acct-tot' });
      tot.appendChild(el('div', { className: 'pf-val', text: pfMoney(av) }));
      if (inA.length) tot.appendChild(el('div', { className: 'pf-chg ' + (ad > 0 ? 'up' : ad < 0 ? 'down' : ''), text: (ad ? (ad > 0 ? '▲ ' : '▼ ') + pfSigned(ad) + ' today · ' : '') + (total ? (av / total * 100).toFixed(1) : 0) + '% of your portfolio' }));
      box.appendChild(tot);
      if (inA.length) inA.slice().sort((p1, p2) => p2.v.value - p1.v.value).forEach(({ h, v }) => {
        const ln = el('div', { className: 'pf-acct-line' });
        ln.appendChild(el('span', { text: pfLabel(h) })); ln.appendChild(el('span', { text: pfMoney(v.value) + ' · ' + (av ? (v.value / av * 100).toFixed(0) : 0) + '%' }));
        box.appendChild(ln);
      });
      else box.appendChild(el('p', { className: 'pf-acct-other', text: 'No holdings in your ' + a + ' yet.' }));
      const add = el('button', { className: 'gen-btn pf-acct-add', text: '+ Add to ' + a }); add.type = 'button';
      add.onclick = () => { shut(); PF.presetAcct = a; pfAddModal(); PF.presetAcct = null; };
      box.appendChild(add);
      overlay.appendChild(box); document.body.appendChild(overlay);
      const onKey = e => { if (e.key === 'Escape') shut(); };
      const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
      x.onclick = shut; overlay.addEventListener('click', e => { if (e.target === overlay) shut(); }); document.addEventListener('keydown', onKey);
    };
    acRow.appendChild(pill);
  });
  addCard.appendChild(acRow);
  addCard.appendChild(el('p', { className: 'pf-msg', text: PF.lastAdded ? '✓ Added ' + PF.lastAdded + '.' : '' })); PF.lastAdded = '';
  if (PF.demo) mainPanel.appendChild(pfDemoBar());
  mainPanel.appendChild(addCard);
  // 1) Summary
  const sum = widgetShell('w-span-12 pf-root', 'pie', 'var(--mint-soft)', 'var(--mint-deep)', 'Your portfolio', holdings.length || undefined);
  if (!holdings.length) {
    sum.appendChild(el('p', { className: 'item-summary why-p', text: 'Add what you own, like shares of a Canadian bank, an ETF in your TFSA, some Bitcoin or a GIC, and see it all in one place: what it’s worth today in Canadian dollars, how much it moved, and how it’s split up.' }));
    sum.appendChild(el('p', { className: 'pf-private', text: syncWhere() }));
    const sy = el('button', { className: 'info-btn', text: 'Sync my devices' }); sy.type = 'button'; sy.onclick = syncModal; sy.style.marginRight = '8px'; if (!syncState()) sum.appendChild(sy);
    sum.appendChild(pfDemoTry());
  } else {
    const day = vals.reduce((s, x) => s + x.v.day, 0), dayBase = total - day;
    const withCost = vals.filter(x => x.v.gain != null), gain = withCost.reduce((s, x) => s + x.v.gain, 0), cost = withCost.reduce((s, x) => s + x.v.cost, 0);
    sum.appendChild(pfSignal(vals, total));
    const stats = el('div', { className: 'pf-stats' });
    const stat = (label, v, pct) => { const s = el('div', { className: 'pf-stat ' + (v > 0 ? 'up' : v < 0 ? 'down' : '') }); s.appendChild(el('div', { className: 'pf-stat-lbl', text: label })); s.appendChild(el('div', { className: 'pf-stat-val', text: (v > 0 ? '▲ ' : v < 0 ? '▼ ' : '') + pfSigned(v) + (pct != null ? '  (' + pfPct(pct) + ')' : '') })); stats.appendChild(s); };
    stat('Today', day, dayBase > 0 ? day / dayBase * 100 : 0);
    if (withCost.length) stat('Since you bought' + (withCost.length < holdings.filter(h => h.type !== 'cash').length ? ' (where you entered a price)' : ''), gain, cost > 0 ? gain / cost * 100 : null);
    const yearly = vals.reduce((s, x) => s + (x.v.yearly || 0), 0);
    if (yearly > 0) { const s = el('div', { className: 'pf-stat' }); s.appendChild(el('div', { className: 'pf-stat-lbl', text: 'Cash & GIC interest per year' })); s.appendChild(el('div', { className: 'pf-stat-val', text: '≈ ' + pfMoney(yearly) })); stats.appendChild(s); }
    sum.appendChild(stats);
  }
  mainPanel.appendChild(sum);
  mainPanel.appendChild(pfDashCards(vals, total)); // "Why your portfolio moved" is now a card that opens a pop-up (Nov 30)

  if (holdings.length) {
    // 2) Mix (donut by type): now a "Your mix" button beside the chart that opens a pop-up (Nov 30)
    const mix = el('div', { className: 'pf-mix-pop' });
    mix.appendChild(el('h2', { text: 'Your mix' }));
    mix.appendChild(el('p', { className: 'item-summary gov-sub', text: 'Your asset allocation: how your money is split up. Diversification, spreading it across different types, can soften the ups and downs of any one of them.' }));
    const row = el('div', { className: 'pf-mix' });
    const parts = Object.keys(PF_CATS).map(k => ({ k, ...PF_CATS[k], value: vals.filter(x => x.v.cat === k).reduce((s, x) => s + x.v.value, 0) })).filter(p => p.value > 0);
    const dbtn = el('button', { className: 'pf-donut-btn' }); dbtn.type = 'button'; dbtn.setAttribute('aria-label', 'Open your portfolio rundown');
    dbtn.appendChild(pfDonut(parts, total)); dbtn.appendChild(el('span', { className: 'pf-donut-hint', text: 'Tap for your rundown' }));
    dbtn.onclick = () => pfRundown(vals, total, parts);
    row.appendChild(dbtn);
    const legend = el('div', { className: 'pf-legend' });
    parts.forEach(p => {
      const li = el('div', { className: 'pf-leg' }); const dot = el('span', { className: 'pf-dot' }); dot.style.background = p.color; li.appendChild(dot);
      li.appendChild(el('span', { className: 'pf-leg-name', text: p.label }));
      li.appendChild(el('span', { className: 'pf-leg-pct', text: (total ? p.value / total * 100 : 0).toFixed(0) + '%' }));
      li.appendChild(el('span', { className: 'pf-leg-val', text: pfMoney(p.value) }));
      legend.appendChild(li);
    });
    row.appendChild(legend); mix.appendChild(row);
    const parts0 = parts, row0 = sum.querySelector('.pf-total-row');
    if (row0) {
      const mb = el('button', { className: 'pf-mix-btn' }); mb.type = 'button'; mb.setAttribute('aria-label', 'Your mix: how your money is split up');
      const mini = el('span', { className: 'pf-mix-mini' });
      let acc = 0; const stops = parts0.map(p => { const a0 = acc; acc += total ? p.value / total * 100 : 0; return p.color + ' ' + a0.toFixed(1) + '% ' + acc.toFixed(1) + '%'; });
      mini.style.background = 'conic-gradient(' + (stops.join(', ') || 'var(--line) 0 100%') + ')';
      mb.appendChild(mini); mb.appendChild(el('span', { text: 'Your mix' }));
      mb.onclick = () => {
        const overlay = el('div', { className: 'info-overlay' }), box = el('div', { className: 'info-box card-pop pf-add-pop' });
        box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Your mix');
        const x = el('button', { className: 'pf-pop-x', text: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Close');
        box.appendChild(x); box.appendChild(mix); overlay.appendChild(box); document.body.appendChild(overlay);
        const onKey = e => { if (e.key === 'Escape') shut(); };
        const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
        x.onclick = shut; overlay.addEventListener('click', e => { if (e.target === overlay) shut(); }); document.addEventListener('keydown', onKey);
        dbtn.addEventListener('click', shut, { once: true }); // the rundown opens in its own pop-up
      };
      const vs = row0.querySelector('.pf-view');
      const grp = el('div', { className: 'pf-total-tools' }); row0.appendChild(grp); grp.appendChild(mb); if (vs) grp.appendChild(vs);
    }

    // 3) Holdings
    const list = widgetShell('w-span-12', 'watch', 'var(--sky-soft)', 'var(--sky)', 'What you own', holdings.length);
    vals.slice().sort((a, b) => b.v.value - a.v.value).forEach(({ h, v }) => {
      const r = el('div', { className: 'pf-row' });
      const top = el('div', { className: 'pf-row-top' });
      const nm = el('div', { className: 'pf-name' });
      const dot = el('span', { className: 'pf-dot' }); dot.style.background = PF_CATS[v.cat].color; nm.appendChild(dot);
      const nmText = el('div');
      nmText.appendChild(el('div', { className: 'pf-sym', text: h.type === 'cash' ? (h.name || 'Cash') : h.type === 'option' ? (h.sym || '').toUpperCase() + ' ' + h.strike + (h.right === 'P' ? 'P' : 'C') : (h.sym || '').toUpperCase() }));
      nmText.appendChild(el('div', { className: 'pf-sub', text: h.type === 'cash' ? (h.rate ? h.rate + '% interest' : 'Cash') : (h.name || '') }));
      nm.appendChild(nmText); top.appendChild(nm);
      const right = el('div', { className: 'pf-right' });
      right.appendChild(el('div', { className: 'pf-val', text: pfMoney(v.value) }));
      if (h.type !== 'cash') right.appendChild(el('div', { className: 'pf-chg ' + (v.day > 0 ? 'up' : v.day < 0 ? 'down' : ''), text: v.live || v.day ? (v.day > 0 ? '▲ ' : v.day < 0 ? '▼ ' : '') + pfSigned(v.day) + ' today' : (h.manualPrice != null ? 'your price' : 'price unavailable') }));
      top.appendChild(right);
      const del = el('button', { className: 'pf-del', text: '×' }); del.type = 'button'; del.setAttribute('aria-label', 'Remove ' + (h.sym || h.name));
      del.onclick = () => { pfSave(pfLoad().filter(x => x.id !== h.id)); actLog('portfolio', 'remove', 'Removed ' + pfLabel(h), pfActSub(h), v.value || undefined); pfDraw(); };
      top.appendChild(del);
      r.appendChild(top);
      const bar = el('div', { className: 'pf-bar' }); const fill = el('span'); fill.style.width = (total ? v.value / total * 100 : 0).toFixed(1) + '%'; fill.style.background = PF_CATS[v.cat].color; bar.appendChild(fill); r.appendChild(bar);
      const det = [];
      if (h.type === 'cash') det.push(h.rate ? '≈ ' + pfMoney(v.yearly) + ' interest a year' : '');
      else if (h.type === 'future') det.push(fmtQty(h.qty) + ' contract' + (h.qty === 1 ? '' : 's') + ' at ' + pfMoney(v.price || 0, v.cur) + (h.cost ? ' (entered ' + pfMoney(h.cost, v.cur) + ')' : '') + ' · controls ≈ ' + pfMoney(v.notional || 0) + ' · value shown = profit/loss');
      else if (h.type === 'option') det.push(fmtQty(h.qty) + ' contract' + (h.qty === 1 ? '' : 's') + ' × 100 × ' + pfMoney(v.price || 0, v.cur) + (v.est ? ' (estimate from stock at ' + pfMoney(v.under || 0, v.cur) + ')' : ''));
      else det.push(fmtQty(h.qty) + (h.type === 'crypto' ? ' coins' : ' shares') + ' × ' + pfMoney(v.price || 0, v.cur));
      det.push((total ? (v.value / total * 100).toFixed(1) : 0) + '% of your portfolio');
      if (h.acct) det.push(h.acct);
      if (v.gain != null) det.push((v.gain >= 0 ? 'up ' : 'down ') + pfMoney(Math.abs(v.gain)) + ' since you bought');
      r.appendChild(el('div', { className: 'pf-det', text: det.filter(Boolean).join(' · ') }));
      list.appendChild(r);
    });
    const q = PF.quotes;
    list.appendChild(el('p', { className: 'live-updated', text: 'Stock & ETF prices from Yahoo Finance' + (q ? ', updated ' + q.generated_at : '') + ' (about every 15 min, delayed) · crypto live from CoinGecko · U.S. prices converted at US$1 = C$' + (fx ? fx.toFixed(4) : '1.40 (estimate)') }));
    mainPanel.appendChild(list);
  }

  // (Add an investment now sits at the top)

  const foot = el('div', { className: 'pf-foot' });
  const notes = el('div');
  notes.appendChild(el('p', { text: 'For your own tracking only, not investment advice. ' + syncWhere() }));
  notes.appendChild(el('p', { className: 'item-summary pf-protect', text: 'Good to know: investments at a CIRO member firm are protected by CIPF (up to $1 million per account group) if the firm goes bankrupt, but not against market losses. Bank deposits and GICs are insured by CDIC up to $100,000 per category at each member bank.' }));
  setPageNotes(notes);
  if (holdings.length) {
    const clr = el('button', { className: 'info-btn', text: 'Clear my portfolio' }); clr.type = 'button';
    clr.onclick = () => { if (clr.dataset.sure) { actLog('portfolio', 'remove', 'Cleared portfolio', holdings.length + ' holding' + (holdings.length === 1 ? '' : 's') + ' removed'); pfSave([]); pfDraw(); } else { clr.dataset.sure = '1'; clr.textContent = 'Tap again to delete everything'; } };
    foot.appendChild(clr);
  }
  if (holdings.length || syncState()) { const sy = el('button', { className: 'info-btn sync-btn', text: syncLabel() }); sy.type = 'button'; sy.onclick = syncModal; sy.style.marginRight = '8px'; foot.prepend(sy); }
  mainPanel.appendChild(foot);
  // Layout (Nov 30): the four preview cards sit in a right-hand sidebar on wide screens; on phones they come right after "Why your portfolio moved".
  const dash = mainPanel.querySelector('.pf-dash');
  if (dash) {
    // Two compact cards on each side: Net worth + Activity on the left, Watchlist + Analysis on the right.
    const home = el('div', { className: 'w-span-12 pf-home' }), main = el('div', { className: 'pf-home-main' });
    const sideL = el('aside', { className: 'pf-home-side pf-side-l' }), sideR = el('aside', { className: 'pf-home-side pf-side-r' });
    sideL.setAttribute('aria-label', 'Why it moved, Net worth and Activity'); sideR.setAttribute('aria-label', 'Watchlist and Analysis');
    const kids = [...mainPanel.children], di = kids.indexOf(dash);
    kids.forEach((c, i) => { if (c === dash) return; if (i < di) c.classList.add('pf-early'); main.appendChild(c); });
    const byK = k => dash.querySelector('[data-k="' + k + '"]'), dl = el('div', { className: 'pf-dash' }), dr = el('div', { className: 'pf-dash' });
    ['why', 'networth', 'activity'].forEach(k => byK(k) && dl.appendChild(byK(k))); ['watchlist', 'analysis'].forEach(k => byK(k) && dr.appendChild(byK(k)));
    sideL.appendChild(dl); sideR.appendChild(dr);
    home.appendChild(sideL); home.appendChild(main); home.appendChild(sideR); mainPanel.appendChild(home);
    // iPhone (Nov 30): the cards become a row of small buttons at the top; each opens the same page or pop-up.
    const quick = el('nav', { className: 'pf-quick' }); quick.setAttribute('aria-label', 'Portfolio shortcuts');
    const QK = { why: ['lightbulb', 'Why it moved'], networth: ['wallet', 'Net worth'], activity: ['history', 'Activity'], watchlist: ['star', 'Watchlist'], analysis: ['shield', 'Analysis'] };
    ['why', 'networth', 'watchlist', 'analysis'].forEach(k => { // Activity dropped on iPhone (Nov 30): reach it from Net worth
      const c = home.querySelector('.pf-card[data-k="' + k + '"]'); if (!c) return;
      const b = el('button', { className: 'pf-quick-btn' }); b.type = 'button';
      b.appendChild(svgIcon(ICONS[QK[k][0]])); b.appendChild(el('span', { text: QK[k][1] }));
      const big = c.querySelector('.pf-card-big'); if (big && (k === 'why' || k === 'networth')) { const v = el('small', { text: big.textContent }); if (k === 'why' && /^−/.test(big.textContent)) v.className = 'neg'; b.appendChild(v); }
      b.onclick = () => c.click(); quick.appendChild(b);
    });
    main.prepend(quick); quick.classList.add('pf-early');
    // Wide screens (Nov 30, Jayden): side widgets shrink to small icon buttons (Watchlist stays a full card; Activity is reached from Net worth); each opens the same page or pop-up.
    [[sideL, ['why', 'networth', 'analysis']]].forEach(([side, keys]) => {
      const rail = el('nav', { className: 'pf-rail' }); rail.setAttribute('aria-label', side.getAttribute('aria-label'));
      keys.forEach(k => {
        const c = home.querySelector('.pf-card[data-k="' + k + '"]'); if (!c) return;
        const b = el('button', { className: 'pf-rail-btn' }); b.type = 'button'; b.setAttribute('aria-label', QK[k][1]);
        b.appendChild(svgIcon(ICONS[QK[k][0]])); b.appendChild(el('span', { className: 'pf-rail-tip', text: QK[k][1] }));
        b.onclick = () => c.click(); rail.appendChild(b);
      });
      side.prepend(rail);
    });
  }
}
// ---------- Watchlist, Activity, Net worth (Module 4, Nov 30) — saved only in this browser ----------
const WL_KEY = 'tds-watchlist', ACT_KEY = 'tds-activity', NW_KEY = 'tds-networth';
const lsGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };
function pfLabel(h) { return h.type === 'cash' ? (h.name || 'Cash') : h.type === 'option' ? (h.sym || '').toUpperCase() + ' ' + h.strike + (h.right === 'P' ? 'P' : 'C') : (h.sym || h.name || '').toUpperCase(); }

// Activity log: everything you add, remove or change on Portfolio, Watchlist and Net worth.
function actLoad() {
  let a = lsGet(ACT_KEY, null);
  if (PF.demo) return Array.isArray(a) ? a : [];
  if (!Array.isArray(a)) { // first visit: start the log with what's already in the portfolio
    a = pfLoad().filter(h => /^\d{12,}$/.test(h.id || '')).map(h => ({ t: +h.id, area: 'portfolio', kind: 'add', text: 'Added ' + pfLabel(h), sub: h.acct || '' })).sort((x, y) => y.t - x.t);
    lsSet(ACT_KEY, a);
  }
  return a;
}
function actLog(area, kind, text, sub, amount) {
  if (PF.demo) return; // nothing from the sample is recorded
  const a = actLoad(); a.unshift({ t: Date.now(), area, kind, text, sub: sub || '', amount: amount == null ? undefined : amount });
  lsSet(ACT_KEY, a.slice(0, 500));
}
function pfActSub(h) {
  const bits = [];
  if (h.type === 'cash') bits.push(pfMoney(h.amount || 0) + (h.rate ? ' at ' + h.rate + '%' : ''));
  else if (h.qty) bits.push(fmtQty(h.qty) + (h.type === 'crypto' ? ' coins' : h.type === 'option' || h.type === 'future' ? ' contracts' : ' shares') + (h.cost ? ' at ' + pfMoney(h.cost, h.cur) : ''));
  if (h.acct) bits.push(h.acct);
  return bits.join(' · ');
}

// ----- Watchlist -----
const wlLoad = () => lsGet(WL_KEY, []);
const wlSave = l => { lsSet(WL_KEY, l); syncSoon(); };
const WL_POPULAR = [['RY', 'TSX'], ['TD', 'TSX'], ['SHOP', 'TSX'], ['ENB', 'TSX'], ['XEQT', 'TSX'], ['VFV', 'TSX'], ['AAPL', 'US'], ['NVDA', 'US'], ['c:bitcoin'], ['c:ethereum']];
function wlInfo(it) { // live price for one watchlist item
  if (it.kind === 'c') { const c = PF.coins && PF.coins.find(x => x.id === it.cgId); return c ? { p: c.current_price, cur: 'CAD', pct: c.price_change_percentage_24h || 0, live: true } : null; }
  const q = PF.quotes && (PF.quotes.quotes || []).find(x => x.s === it.s && x.x === it.x);
  return q ? { p: q.p, cur: q.c, pct: q.pc ? (q.p - q.pc) / q.pc * 100 : 0, live: !q.stale } : null;
}
function wlHas(it) { return wlLoad().some(w => w.kind === it.kind && (it.kind === 'c' ? w.cgId === it.cgId : w.s === it.s && w.x === it.x)); }
function wlAdd(it) {
  if (wlHas(it)) return;
  it.id = Date.now() + ''; wlSave(wlLoad().concat(it));
  actLog('watchlist', 'add', 'Started watching ' + it.s, it.n || '');
}
function wlFromQuote(q) { return { kind: 'q', s: q.s, x: q.x, n: pfNice(q.n || '') }; }
function wlFromCoin(c) { return { kind: 'c', s: c.symbol.toUpperCase(), cgId: c.id, n: c.name }; }
function wlSpark(it, up) {
  const r = it.kind === 'q' && PF.hist && PF.hist.s[it.x + ':' + it.s] ? PF.hist.s[it.x + ':' + it.s].r : null;
  if (!r || r.length < 6) return null;
  const pts = [1]; r.slice(-13).forEach(x => pts.push(pts[pts.length - 1] * (1 + x)));
  const mn = Math.min(...pts), mx = Math.max(...pts), W = 70, H = 26;
  const svg = pfSvg(W, H); svg.setAttribute('class', 'wl-spark'); svg.setAttribute('aria-hidden', 'true');
  pfS(svg, 'polyline', { points: pts.map((v, i) => (i / (pts.length - 1) * W).toFixed(1) + ',' + (H - 2 - (mx > mn ? (v - mn) / (mx - mn) : 0.5) * (H - 4)).toFixed(1)).join(' '), fill: 'none', stroke: pts[pts.length - 1] >= 1 ? '#2F63D6' : '#D9722C', 'stroke-width': 1.6, 'stroke-linejoin': 'round' });
  return svg;
}
let WL_SORT = 'added';
async function renderWatchlist() {
  dateline.textContent = 'Watchlist · keep an eye on things you don’t own (yet)';
  if (!quietRefresh) {
    mainPanel.innerHTML = '';
    const w = el('div', { className: 'widget w-span-12' }); w.appendChild(el('p', { className: 'item-summary', text: 'Loading prices…' })); mainPanel.appendChild(w);
  }
  await Promise.all([pfLoadQuotes(), pfLoadCoins(), pfLoadHistory()]);
  if (activeTab !== 'watchlist') return;
  wlDraw();
  clearInterval(PF.wlTimer);
  PF.wlTimer = setInterval(async () => {
    if (activeTab !== 'watchlist') { clearInterval(PF.wlTimer); return; }
    if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.wl-search')) return;
    await Promise.all([pfLoadQuotes(), pfLoadCoins()]); if (activeTab === 'watchlist') wlDraw();
  }, 60e3);
}
function wlDraw() {
  mainPanel.innerHTML = '';
  const list = wlLoad(), owned = pfLoad();
  const card = widgetShell('w-span-12', 'star', 'var(--pink-soft)', 'var(--pink-deep)', 'Watchlist', list.length || undefined);
  // Search bar: type a name or symbol, tap to add
  const sb = el('div', { className: 'wl-search' }); sb.appendChild(svgIcon(ICONS.watch));
  const inp = el('input'); inp.type = 'search'; inp.placeholder = 'Search name or symbol'; inp.setAttribute('aria-label', 'Search name or symbol to watch'); inp.autocomplete = 'off';
  const sug = el('div', { className: 'pf-sug' }); sb.appendChild(inp); sb.appendChild(sug);
  inp.oninput = () => {
    const v = inp.value.trim(), V = v.toUpperCase(), lv = v.toLowerCase(); sug.innerHTML = '';
    if (!v) return;
    const qs = ((PF.quotes && PF.quotes.quotes) || []).filter(q => q.t !== 'i' && (q.s.startsWith(V) || (q.n || '').toLowerCase().includes(lv)))
      .sort((a, b) => (b.s === V) - (a.s === V) || (b.s.startsWith(V)) - (a.s.startsWith(V)) || (a.x === 'TSX' ? -1 : 0) - (b.x === 'TSX' ? -1 : 0)).slice(0, 7).map(q => [wlFromQuote(q), q.x === 'FUT' ? 'Futures' : q.x === 'TSX' ? 'TSX' : 'U.S.', pfMoney(q.p, q.c)]);
    const cs = (PF.coins || []).filter(c => c.symbol.toUpperCase().startsWith(V) || c.name.toLowerCase().includes(lv)).slice(0, 3).map(c => [wlFromCoin(c), 'Crypto', pfMoney(c.current_price)]);
    const rows = qs.concat(cs);
    if (!rows.length) { sug.appendChild(el('div', { className: 'pf-sug-item', text: 'Nothing found for “' + v + '”' })); return; }
    rows.forEach(([it, where, price]) => {
      const b = el('button', { className: 'pf-sug-item' }); b.type = 'button';
      const l = el('span'); l.appendChild(el('b', { text: it.s + ' ' })); l.appendChild(el('span', { text: (it.n || '') + ' · ' + where })); b.appendChild(l);
      b.appendChild(el('span', { className: 'pf-sug-price', text: wlHas(it) ? '✓ Watching' : price }));
      b.onclick = () => { wlAdd(it); wlDraw(); };
      sug.appendChild(b);
    });
  };
  card.appendChild(sb);
  if (!list.length) {
    card.appendChild(el('p', { className: 'pg-empty', text: 'Nothing on your watchlist yet. Search above, or tap a popular pick to start:' }));
    const chips = el('div', { className: 'pg-chips' });
    WL_POPULAR.forEach(([s, x]) => {
      let it = null;
      if (s.startsWith('c:')) { const c = (PF.coins || []).find(c => c.id === s.slice(2)); if (c) it = wlFromCoin(c); }
      else { const q = ((PF.quotes && PF.quotes.quotes) || []).find(q => q.s === s && q.x === x); if (q) it = wlFromQuote(q); }
      if (!it) return;
      const c = el('button', { className: 'chip', text: '+ ' + it.s }); c.type = 'button'; c.title = it.n;
      c.onclick = () => { wlAdd(it); wlDraw(); }; chips.appendChild(c);
    });
    card.appendChild(chips);
  } else {
    const sorts = el('div', { className: 'pg-chips' });
    [['added', 'Order added'], ['up', 'Biggest gains'], ['down', 'Biggest drops']].forEach(([k, t]) => {
      const c = el('button', { className: 'chip' + (WL_SORT === k ? ' active' : ''), text: t }); c.type = 'button'; c.onclick = () => { WL_SORT = k; wlDraw(); }; sorts.appendChild(c);
    });
    card.appendChild(sorts);
    const rows = list.map(it => ({ it, i: wlInfo(it) }));
    if (WL_SORT !== 'added') rows.sort((a, b) => ((b.i ? b.i.pct : -999) - (a.i ? a.i.pct : -999)) * (WL_SORT === 'up' ? 1 : -1));
    const tbl = el('div', { className: 'pg-table' });
    rows.forEach(({ it, i }) => {
      const r = el('div', { className: 'pg-row' });
      const m = el('div', { className: 'pg-main' });
      const t = el('div', { className: 'pg-t', text: it.s });
      const own = owned.some(h => it.kind === 'c' ? h.cgId === it.cgId : (h.sym || '').toUpperCase() === it.s && h.x === it.x);
      if (own) t.appendChild(el('span', { className: 'pg-tag', text: 'You own this' }));
      m.appendChild(t); m.appendChild(el('div', { className: 'pg-s', text: (it.n || '') + (it.kind === 'c' ? ' · Crypto' : it.x === 'TSX' ? ' · TSX' : it.x === 'US' ? ' · U.S.' : '') }));
      r.appendChild(m);
      const sp = wlSpark(it); if (sp) r.appendChild(sp);
      const rt = el('div', { className: 'pg-r' });
      rt.appendChild(el('div', { className: 'pg-v', text: i ? pfMoney(i.p, i.cur) : '—' }));
      if (i) rt.appendChild(el('span', { className: 'delta-pill ' + (i.pct > 0.005 ? 'up' : i.pct < -0.005 ? 'down' : 'flat'), text: pfPct(i.pct) + ' today' }));
      r.appendChild(rt);
      const del = el('button', { className: 'pf-del', text: '×' }); del.type = 'button'; del.setAttribute('aria-label', 'Stop watching ' + it.s);
      del.onclick = () => { wlSave(wlLoad().filter(w => w.id !== it.id)); actLog('watchlist', 'remove', 'Stopped watching ' + it.s, it.n || ''); wlDraw(); };
      r.appendChild(del);
      tbl.appendChild(r);
    });
    card.appendChild(tbl);
    const q = PF.quotes;
    card.appendChild(el('p', { className: 'pg-note', text: 'Lines show the past 3 months where history is available · stocks & ETFs from Yahoo Finance' + (q ? ', updated ' + q.generated_at : '') + ' (delayed) · crypto live from CoinGecko in C$' }));
  }
  mainPanel.appendChild(card);
  const foot = el('div', { className: 'pf-foot' });
  foot.appendChild(el('p', { text: syncWhere() + ' Watching something is not a recommendation to buy it.' }));
  setPageNotes(foot);
}

// ----- Activity -----
let ACT_FILTER = 'all';
function renderActivity() {
  dateline.textContent = 'Activity · everything you’ve added, removed or changed';
  mainPanel.innerHTML = '';
  const all = actLoad();
  const card = widgetShell('w-span-12', 'history', 'var(--sky-soft)', 'var(--sky)', 'Activity', all.length || undefined);
  const chips = el('div', { className: 'pg-chips' });
  [['all', 'All'], ['portfolio', 'Portfolio'], ['watchlist', 'Watchlist'], ['networth', 'Net worth']].forEach(([k, t]) => {
    const c = el('button', { className: 'chip' + (ACT_FILTER === k ? ' active' : ''), text: t }); c.type = 'button'; c.onclick = () => { ACT_FILTER = k; renderActivity(); }; chips.appendChild(c);
  });
  card.appendChild(chips);
  const items = all.filter(a => ACT_FILTER === 'all' || a.area === ACT_FILTER);
  if (!items.length) {
    card.appendChild(el('p', { className: 'pg-empty', text: all.length ? 'Nothing here for this filter yet.' : 'Nothing yet. When you add or remove investments, watchlist picks or net worth items, they show up here with the date and time.' }));
    const go = el('button', { className: 'info-btn', text: 'Go to Portfolio' }); go.type = 'button'; go.onclick = () => switchTab('portfolio'); card.appendChild(go);
  } else {
    const dayName = t => { const d = new Date(t), n = new Date(); const k = x => x.toDateString(); const y = new Date(n); y.setDate(n.getDate() - 1);
      return k(d) === k(n) ? 'Today' : k(d) === k(y) ? 'Yesterday' : d.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric', year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric' }); };
    const areaName = { portfolio: 'Portfolio', watchlist: 'Watchlist', networth: 'Net worth' };
    let last = '', tbl = null;
    items.forEach(a => {
      const dn = dayName(a.t);
      if (dn !== last) { card.appendChild(el('div', { className: 'pg-h', text: dn })); tbl = el('div', { className: 'pg-table' }); card.appendChild(tbl); last = dn; }
      const r = el('div', { className: 'pg-row' });
      const ic = el('div', { className: 'act-ic ' + (a.kind === 'add' ? 'add' : a.kind === 'remove' ? 'remove' : '') });
      ic.appendChild(svgIcon(ICONS[a.area === 'watchlist' ? 'star' : a.area === 'networth' ? 'wallet' : 'pie']));
      r.appendChild(ic);
      const m = el('div', { className: 'pg-main' });
      m.appendChild(el('div', { className: 'pg-t', text: a.text }));
      m.appendChild(el('div', { className: 'pg-s', text: [new Date(a.t).toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' }), areaName[a.area], a.sub].filter(Boolean).join(' · ') }));
      r.appendChild(m);
      if (a.amount != null) { const rt = el('div', { className: 'pg-r' }); rt.appendChild(el('div', { className: 'pg-v', text: pfMoney(a.amount) })); r.appendChild(rt); }
      tbl.appendChild(r);
    });
  }
  mainPanel.appendChild(card);
  const foot = el('div', { className: 'pf-foot' });
  foot.appendChild(el('p', { text: 'Your activity is saved only in this browser on this device. It tracks what you enter on TDS, not real trades.' }));
  if (all.length) {
    const clr = el('button', { className: 'info-btn', text: 'Clear activity' }); clr.type = 'button';
    clr.onclick = () => { if (clr.dataset.sure) { lsSet(ACT_KEY, []); renderActivity(); } else { clr.dataset.sure = '1'; clr.textContent = 'Tap again to clear all activity'; } };
    mainPanel.appendChild(el('div', { className: 'pf-foot' })).appendChild(clr);
  }
  setPageNotes(foot);
}

// ----- Net worth: TDS portfolio + things you add yourself (assets minus debts) -----
const NW_TYPES = {
  asset: [['chequing', 'Chequing'], ['savings', 'Savings'], ['home', 'Home'], ['vehicle', 'Vehicle'], ['otherA', 'Other asset']],
  debt: [['card', 'Credit card'], ['loc', 'Line of credit'], ['carloan', 'Car loan'], ['student', 'Student loan'], ['mortgage', 'Mortgage'], ['otherD', 'Other debt']]
};
const NW_COLORS = { asset: ['#1C2E52', '#2F63D6', '#5A86E0', '#8FB0EC', '#0F8B8D', '#4B2E6B'], debt: ['#D9722C', '#A6591F', '#F2A766', '#C0392B', '#E8B38A', '#8E909A'] };
const nwLoad = () => { const d = lsGet(NW_KEY, {}); return { items: Array.isArray(d.items) ? d.items : [], snaps: d.snaps && typeof d.snaps === 'object' ? d.snaps : {} }; };
const nwSave = d => { lsSet(NW_KEY, d); syncSoon(); };
const nwTypeName = (side, k) => ((NW_TYPES[side].find(t => t[0] === k) || [])[1]) || (side === 'asset' ? 'Asset' : 'Debt');
async function renderNetWorth() {
  dateline.textContent = 'Net worth · what you own minus what you owe';
  if (!quietRefresh) {
    mainPanel.innerHTML = '';
    const w = el('div', { className: 'widget w-span-12' }); w.appendChild(el('p', { className: 'item-summary', text: 'Loading prices…' })); mainPanel.appendChild(w);
  }
  if (pfLoad().length) await Promise.all([pfLoadQuotes(), pfLoadCoins()]);
  if (activeTab === 'networth') nwDraw();
}
function nwDraw() {
  mainPanel.innerHTML = '';
  const d = nwLoad(), fx = pfFx(), holdings = pfLoad();
  const pfTotal = holdings.reduce((s, h) => s + pfValue(h, fx).value, 0);
  const assets = d.items.filter(i => i.side === 'asset'), debts = d.items.filter(i => i.side === 'debt');
  const aTot = assets.reduce((s, i) => s + i.amount, 0) + Math.max(0, pfTotal), dTot = debts.reduce((s, i) => s + i.amount, 0);
  const net = aTot - dTot, today = todayKey();
  if (holdings.length || d.items.length) { d.snaps[today] = Math.round(net * 100) / 100; const ks = Object.keys(d.snaps).sort(); ks.slice(0, Math.max(0, ks.length - 400)).forEach(k => delete d.snaps[k]); lsSet(NW_KEY, d); }

  const card = widgetShell('w-span-12', 'wallet', 'var(--mint-soft)', 'var(--mint-deep)', 'Net worth');
  const top = el('div', { className: 'pg-top' });
  const left = el('div');
  left.appendChild(el('div', { className: 'pg-big', text: (net < 0 ? '−' : '') + pfMoney(Math.abs(net)) }));
  const keys = Object.keys(d.snaps).sort(), past = keys.filter(k => k < today);
  const ref = past.length ? past.filter(k => k >= new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10))[0] || past[past.length - 1] : null;
  if (ref) { const ch = net - d.snaps[ref]; left.appendChild(el('div', { className: 'pg-sub ' + (ch > 0 ? 'up' : ch < 0 ? 'down' : ''), text: (ch > 0 ? '▲ ' : ch < 0 ? '▼ ' : '') + pfSigned(ch) + ' since ' + new Date(ref + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }) })); }
  else left.appendChild(el('div', { className: 'pg-sub', text: 'Assets ' + pfMoney(aTot) + ' · Debts ' + pfMoney(dTot) }));
  top.appendChild(left);
  const btns = el('div', { className: 'pg-btns' });
  const ba = el('button', { className: 'gen-btn', text: '+ Add asset' }); ba.type = 'button'; ba.onclick = () => nwModal('asset');
  const bd = el('button', { className: 'gen-btn pg-btn-alt', text: '+ Add debt' }); bd.type = 'button'; bd.onclick = () => nwModal('debt');
  btns.appendChild(ba); btns.appendChild(bd); top.appendChild(btns);
  card.appendChild(top);

  // Two bars: assets and debts on the same scale, one segment per item
  const scale = Math.max(aTot, dTot) || 1;
  const bars = el('div', { className: 'nw-bars' });
  const pfRow = pfTotal > 0 ? [{ name: 'TDS portfolio', amount: pfTotal }] : [];
  [['Assets', pfRow.concat(assets), 'asset', aTot], ['Debts', debts, 'debt', dTot]].forEach(([lbl, arr, side, tot]) => {
    const row = el('div', { className: 'nw-bar-row' }); row.appendChild(el('span', { text: lbl }));
    const bar = el('div', { className: 'nw-bar' + (tot ? '' : ' none') });
    bar.style.width = tot ? Math.max(2, tot / scale * 100) + '%' : '100%';
    if (!tot) bar.appendChild(el('span'));
    arr.forEach((it, i) => { const s = el('span'); s.style.flex = String(it.amount); s.style.background = NW_COLORS[side][i % 6]; s.title = it.name + ' · ' + pfMoney(it.amount); bar.appendChild(s); });
    row.appendChild(bar); bars.appendChild(row);
  });
  card.appendChild(bars);

  // Over time (one point per day you open this page)
  if (keys.length >= 2) {
    const W = 600, H = 90, vs = keys.map(k => d.snaps[k]), mn = Math.min(...vs), mx = Math.max(...vs);
    const svg = pfSvg(W, H); svg.setAttribute('class', 'nw-chart'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-label', 'Net worth over time');
    pfS(svg, 'polyline', { points: vs.map((v, i) => (i / (vs.length - 1) * W).toFixed(1) + ',' + (H - 6 - (mx > mn ? (v - mn) / (mx - mn) : 0.5) * (H - 12)).toFixed(1)).join(' '), fill: 'none', stroke: '#2F63D6', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round' });
    card.appendChild(svg);
    card.appendChild(el('p', { className: 'pg-note', text: 'Saved once a day when you open this page · since ' + new Date(keys[0] + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' }) }));
  }

  const table = (title, side, rows, extra) => {
    card.appendChild(el('div', { className: 'pg-h', text: title + ' · ' + pfMoney(side === 'asset' ? aTot : dTot) }));
    const tbl = el('div', { className: 'pg-table' });
    if (extra) tbl.appendChild(extra);
    rows.forEach((it, i) => {
      const r = el('div', { className: 'pg-row tap' }); r.tabIndex = 0; r.setAttribute('role', 'button'); r.setAttribute('aria-label', 'Edit ' + it.name);
      const dot = el('span', { className: 'pf-dot' }); dot.style.background = NW_COLORS[side][(i + (side === 'asset' && pfTotal > 0 ? 1 : 0)) % 6]; r.appendChild(dot);
      const m = el('div', { className: 'pg-main' }); m.appendChild(el('div', { className: 'pg-t', text: it.name })); m.appendChild(el('div', { className: 'pg-s', text: nwTypeName(side, it.type) + ' · tap to edit' })); r.appendChild(m);
      const rt = el('div', { className: 'pg-r' }); rt.appendChild(el('div', { className: 'pg-v', text: (side === 'debt' ? '−' : '') + pfMoney(it.amount) })); r.appendChild(rt);
      r.onclick = () => nwModal(side, it); r.onkeydown = e => { if (e.key === 'Enter') nwModal(side, it); };
      tbl.appendChild(r);
    });
    if (!rows.length && !extra) tbl.appendChild(el('p', { className: 'pg-empty', text: side === 'asset' ? 'Add chequing, savings, a car or a home.' : 'No debts added. Add a credit card balance, student loan or car loan if you have one.' }));
    card.appendChild(tbl);
  };
  let pfLine = null;
  if (holdings.length) {
    pfLine = el('div', { className: 'pg-row tap' }); pfLine.tabIndex = 0; pfLine.setAttribute('role', 'button');
    const dot = el('span', { className: 'pf-dot' }); dot.style.background = NW_COLORS.asset[0]; pfLine.appendChild(dot);
    const m = el('div', { className: 'pg-main' }); const t = el('div', { className: 'pg-t', text: 'TDS portfolio' }); t.appendChild(el('span', { className: 'pg-tag', text: 'Live' })); m.appendChild(t);
    m.appendChild(el('div', { className: 'pg-s', text: holdings.length + ' holding' + (holdings.length === 1 ? '' : 's') + ' · updates with prices · tap to open' })); pfLine.appendChild(m);
    const rt = el('div', { className: 'pg-r' }); rt.appendChild(el('div', { className: 'pg-v', text: pfMoney(pfTotal) })); pfLine.appendChild(rt);
    pfLine.onclick = () => switchTab('portfolio'); pfLine.onkeydown = e => { if (e.key === 'Enter') switchTab('portfolio'); };
  }
  table('Assets', 'asset', assets, pfLine);
  table('Debts', 'debt', debts);
  const recent = actLoad().slice(0, 5);
  if (recent.length) {
    const hd = el('div', { className: 'pg-h', text: 'Recent activity' }); card.appendChild(hd);
    const tbl = el('div', { className: 'pg-table' });
    recent.forEach(a => { const r = el('div', { className: 'pg-row' }); const m = el('div', { className: 'pg-main' }); m.appendChild(el('div', { className: 'pg-t', text: a.text }));
      m.appendChild(el('div', { className: 'pg-s', text: new Date(a.t).toLocaleString('en-CA', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + (a.sub ? ' · ' + a.sub : '') })); r.appendChild(m);
      if (a.amount != null) { const rt = el('div', { className: 'pg-r' }); rt.appendChild(el('div', { className: 'pg-v', text: pfMoney(a.amount) })); r.appendChild(rt); } tbl.appendChild(r); });
    card.appendChild(tbl);
    const all = el('button', { className: 'info-btn', text: 'See all activity' }); all.type = 'button'; all.style.marginTop = '12px'; all.onclick = () => switchTab('activity'); card.appendChild(all);
  }
  if (!holdings.length) { const go = el('button', { className: 'info-btn', text: 'Add investments on Portfolio' }); go.type = 'button'; go.style.marginTop = '14px'; go.onclick = () => switchTab('portfolio'); card.appendChild(go); }
  mainPanel.appendChild(card);
  const foot = el('div', { className: 'pf-foot' });
  foot.appendChild(el('p', { text: 'Net worth = everything you own minus everything you owe. Amounts other than your TDS portfolio are what you type in; update them now and then. ' + syncWhere() }));
  setPageNotes(foot);
}
function nwModal(side, item, pre) { // pre: starting values from the Calculator { type, name, amount, done }
  const old = document.querySelector('.nw-overlay'); if (old) old.remove();
  const overlay = el('div', { className: 'info-overlay nw-overlay' });
  const box = el('div', { className: 'info-box card-pop pf-add-pop pf-add nw-pop' });
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  const x = el('button', { className: 'pf-pop-x', text: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Close'); box.appendChild(x);
  box.appendChild(el('h2', { text: (item ? 'Edit ' : 'Add ') + (side === 'asset' ? 'an asset' : 'a debt') }));
  let type = item ? item.type : pre ? pre.type : NW_TYPES[side][0][0];
  const pills = el('div', { className: 'pg-chips pf-pills' });
  const drawPills = () => { pills.innerHTML = ''; NW_TYPES[side].forEach(([k, t]) => { const c = el('button', { className: 'chip' + (type === k ? ' active' : ''), text: t }); c.type = 'button'; c.onclick = () => { const auto = !name.value || name.value === nwTypeName(side, type); type = k; if (auto) name.value = t; drawPills(); }; pills.appendChild(c); }); };
  const form = el('div', { className: 'pf-form' });
  const f1 = el('label', { className: 'pf-field', text: 'Name' }); const name = el('input'); name.value = item ? item.name : nwTypeName(side, type); name.maxLength = 40; f1.appendChild(name);
  const f2 = el('label', { className: 'pf-field', text: side === 'asset' ? 'What it’s worth (C$)' : 'What you owe (C$)' }); const amt = el('input'); amt.type = 'number'; amt.inputMode = 'decimal'; amt.min = '0'; amt.step = '0.01'; amt.placeholder = '0.00'; if (item || pre) amt.value = (item || pre).amount; f2.appendChild(amt);
  form.appendChild(f1); form.appendChild(f2);
  drawPills(); box.appendChild(pills); box.appendChild(form);
  const msg = el('p', { className: 'pf-msg' }); box.appendChild(msg);
  const bt = el('div', { className: 'nw-pop-btns' });
  const save = el('button', { className: 'gen-btn', text: item ? 'Save' : 'Add' }); save.type = 'button';
  bt.appendChild(save);
  if (item) { const del = el('button', { className: 'gen-btn pg-btn-alt', text: 'Delete' }); del.type = 'button'; bt.appendChild(del);
    del.onclick = () => { const d = nwLoad(); d.items = d.items.filter(i => i.id !== item.id); nwSave(d); actLog('networth', 'remove', 'Removed ' + item.name, nwTypeName(side, item.type), item.amount); shut(); nwDraw(); }; }
  box.appendChild(bt);
  save.onclick = () => {
    const a = parseFloat(amt.value); if (!(a >= 0) || amt.value === '') { msg.textContent = 'Enter an amount.'; amt.focus(); return; }
    const nm = name.value.trim() || nwTypeName(side, type), d = nwLoad();
    if (item) { const it = d.items.find(i => i.id === item.id); if (it) { const was = it.amount; Object.assign(it, { name: nm, type, amount: a }); actLog('networth', 'edit', 'Updated ' + nm, was !== a ? pfMoney(was) + ' → ' + pfMoney(a) : nwTypeName(side, type), a); } }
    else { d.items.push({ id: Date.now() + '', side, type, name: nm, amount: a }); actLog('networth', 'add', 'Added ' + nm, (side === 'debt' ? 'Debt · ' : 'Asset · ') + nwTypeName(side, type), a); }
    nwSave(d); shut(); if (pre) pre.done(nm); else nwDraw();
  };
  overlay.appendChild(box); document.body.appendChild(overlay);
  const onKey = e => { if (e.key === 'Escape') shut(); else if (e.key === 'Enter' && e.target.tagName === 'INPUT') save.click(); };
  const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  x.onclick = shut; overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
  document.addEventListener('keydown', onKey);
  if (matchMedia('(hover: hover)').matches) (item ? amt : amt).focus();
}

// ---------- Sync my devices (Jan 2, Jayden): the same holdings, watchlist and net worth items on phone and computer ----------
// Off until turned on. The lists are encrypted with the sync code, then kept in an unlisted gist in the person's own GitHub account.
// Each device remembers the last version it agreed on (base), so adds, edits and removals from both sides are merged, not overwritten.
const SYNC_KEY = 'tds-sync', SYNC_FILE = 'tds-sync.json', SYNC_LISTS = ['holdings', 'watch', 'worth'];
const SYNC = { busy: false, again: false, timer: null, err: '' };
const syncState = () => lsGet(SYNC_KEY, null);
const syncWhere = () => syncState() ? 'Synced across your devices: encrypted, then kept in your own GitHub account.' : 'Saved only in this browser on this device.';
function syncLabel() { const st = syncState(); return !st ? 'Sync my devices' : SYNC.err ? 'Sync needs attention' : '✓ Devices synced'; }
function syncLocal() { // null = nothing stored here (e.g. the browser cleared it), which is not the same as "removed everything"
  const p = lsGet(PF_KEY, null), w = lsGet(WL_KEY, null), n = lsGet(NW_KEY, null);
  return { holdings: p && Array.isArray(p.holdings) ? p.holdings : null, watch: Array.isArray(w) ? w : null, worth: n && Array.isArray(n.items) ? n.items : null };
}
function syncWrite(l) { lsSet(PF_KEY, { holdings: l.holdings }); lsSet(WL_KEY, l.watch); const n = nwLoad(); n.items = l.worth; lsSet(NW_KEY, n); }
const syncSame = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function syncMerge(base, loc, rem) {
  const map = l => new Map(l.map(i => [i.id, i])), B = map(base), L = map(loc), R = map(rem), out = [];
  rem.forEach(r => { const l = L.get(r.id), b = B.get(r.id); if (l) out.push(b && syncSame(l, b) ? r : l); else if (!b) out.push(r); });
  loc.forEach(l => { if (R.has(l.id)) return; const b = B.get(l.id); if (!b || !syncSame(l, b)) out.push(l); });
  return out;
}
async function syncCipher(token) { return crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', new TextEncoder().encode('tds-sync:' + token)), 'AES-GCM', false, ['encrypt', 'decrypt']); }
async function syncLock(token, data) {
  const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await syncCipher(token), new TextEncoder().encode(JSON.stringify(data))));
  const b64 = u => { let t = ''; u.forEach(x => { t += String.fromCharCode(x); }); return btoa(t); };
  return JSON.stringify({ v: 1, iv: b64(iv), data: b64(c) });
}
async function syncOpen(token, text) {
  const un = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  try { const j = JSON.parse(text); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(j.iv) }, await syncCipher(token), un(j.data)))); } catch (e) { throw new Error('key'); }
}
async function syncApi(token, path, method, body) {
  let r; try { r = await fetch('https://api.github.com' + path, { method: method || 'GET', cache: 'no-store', headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' }, body: body ? JSON.stringify(body) : undefined }); } catch (e) { throw new Error('net'); }
  if (r.status === 401) throw new Error('auth');
  if (r.status === 404 && !method) return null;
  if (!r.ok) throw new Error(method && (r.status === 403 || r.status === 404) ? 'scope' : 'net');
  return r.json();
}
async function syncRead(token, gist) {
  const g = await syncApi(token, '/gists/' + gist), f = g && g.files && g.files[SYNC_FILE];
  return !f ? null : syncOpen(token, f.content);
}
async function syncPush(token, gist, data) {
  const files = { [SYNC_FILE]: { content: await syncLock(token, data) } };
  const g = gist ? await syncApi(token, '/gists/' + gist, 'PATCH', { files }) : await syncApi(token, '/gists', 'POST', { description: 'The Daily Signal: my devices (encrypted)', public: false, files });
  return g.id;
}
const SYNC_MSG = { auth: 'GitHub didn’t accept your sync code. It may have expired.', scope: 'This code can’t save. Make a new one with “gist” ticked.', key: 'Your other device used a different code. Paste that same code here.', net: 'Couldn’t reach GitHub. It will try again on its own.' };
function syncSoon() { if (!syncState()) return; clearTimeout(SYNC.timer); SYNC.timer = setTimeout(syncRun, 700); }
async function syncRun() {
  const st = syncState(); if (!st) return;
  if (SYNC.busy) { SYNC.again = true; return; }
  SYNC.busy = true; const was = SYNC.err; let changed = false;
  const mine = () => { const s = syncState(); return s && s.token === st.token; }; // turned off or changed while waiting
  try {
    const rem = await syncRead(st.token, st.gist);
    if (!mine()) return;
    if (rem && rem.rev < st.rev) { SYNC.timer = setTimeout(syncRun, 5000); return; } // GitHub handed back an older copy: never let it undo newer changes
    // Every save carries a tag. If ours is missing, another device saved over it at the same moment: compare from before our save, so our change goes back in.
    const lost = rem && st.tag && !(rem.seen || []).includes(st.tag), base = lost ? st.prev : st.base;
    const loc = syncLocal(), out = {};
    SYNC_LISTS.forEach(k => { out[k] = !rem ? loc[k] || st.base[k] : loc[k] ? syncMerge(base[k], loc[k], rem[k]) : rem[k]; });
    if (SYNC_LISTS.some(k => !syncSame(out[k], loc[k] || []))) { syncWrite(out); changed = true; }
    const next = await syncSave(st.token, st.gist, rem, out, st.rev);
    if (mine()) lsSet(SYNC_KEY, next);
    if (next.tag) { clearTimeout(SYNC.timer); SYNC.timer = setTimeout(syncRun, 4000); } // look again to make sure it stuck
    SYNC.err = '';
  } catch (e) { SYNC.err = SYNC_MSG[e.message] || SYNC_MSG.net; } finally {
    SYNC.busy = false;
    if (SYNC.again) { SYNC.again = false; syncSoon(); }
    if (changed) refreshOpenTab();
    if (changed || was !== SYNC.err) document.querySelectorAll('.sync-btn').forEach(b => { b.textContent = syncLabel(); });
  }
}
async function syncSave(token, gist, rem, out, rev) { // saves only when something differs; returns what this device should remember
  rev = rem ? rem.rev : rev; let tag;
  if (!rem || SYNC_LISTS.some(k => !syncSame(out[k], rem[k]))) {
    tag = Math.random().toString(36).slice(2, 10);
    gist = await syncPush(token, rem ? gist : null, { rev: ++rev, seen: ((rem && rem.seen) || []).concat(tag).slice(-200), ...out });
  }
  const prev = {}; SYNC_LISTS.forEach(k => { prev[k] = rem ? rem[k] : []; });
  return { token, gist, rev, base: out, at: Date.now(), ...(tag ? { tag, prev } : {}) };
}
// First time on a device. ask(here, there) is called only when both sides already hold different things; it answers 'there', 'here' or 'both'.
async function syncLink(token, ask) {
  const all = await syncApi(token, '/gists?per_page=100'), hit = (all || []).filter(g => g.files && g.files[SYNC_FILE]).sort((a, b) => a.created_at < b.created_at ? -1 : 1)[0];
  const rem = hit ? await syncRead(token, hit.id) : null, l0 = syncLocal(), loc = {}; SYNC_LISTS.forEach(k => { loc[k] = l0[k] || []; });
  let out = loc;
  if (rem) {
    const clash = SYNC_LISTS.some(k => loc[k].length && rem[k].length && !syncSame(loc[k], rem[k]));
    const pick = clash ? await ask(loc.holdings.length, rem.holdings.length) : 'both'; out = {};
    SYNC_LISTS.forEach(k => { const a = pick === 'here' ? loc[k] : rem[k], b = pick === 'here' ? rem[k] : loc[k]; out[k] = pick === 'both' ? syncMerge([], loc[k], rem[k]) : a.length ? a : b; });
  }
  const next = await syncSave(token, hit && hit.id, rem, out, 0);
  syncWrite(out); lsSet(SYNC_KEY, next); SYNC.err = '';
}
function syncModal() {
  const overlay = el('div', { className: 'info-overlay' }), box = el('div', { className: 'info-box card-pop pf-add-pop pf-add nw-pop' });
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Sync my devices');
  const x = el('button', { className: 'pf-pop-x', text: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Close'); box.appendChild(x);
  box.appendChild(el('h2', { text: 'Sync my devices' }));
  const body = el('div'), msg = el('p', { className: 'pf-msg' }); msg.setAttribute('aria-live', 'polite'); box.appendChild(body); box.appendChild(msg);
  const p = t => body.appendChild(el('p', { className: 'item-summary', text: t }));
  const btn = (t, alt, fn, to) => { const b = el('button', { className: 'gen-btn' + (alt ? ' pg-btn-alt' : ''), text: t }); b.type = 'button'; b.onclick = fn; to.appendChild(b); return b; };
  const redraw = () => { if (['portfolio', 'watchlist', 'networth', 'analysis'].includes(activeTab)) TAB_CONFIG[activeTab].render(); };
  const draw = () => {
    body.innerHTML = ''; const st = syncState(), row = el('div', { className: 'pg-btns' }); row.style.marginTop = '14px';
    if (st) {
      p(SYNC.err || 'On. Last checked ' + new Date(st.at).toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' }) + '.');
      p('To add another device, open TDS there, go to Sync my devices and paste this same code. Treat the code like a password.');
      btn('Sync now', false, async () => { msg.textContent = 'Checking…'; await syncRun(); msg.textContent = ''; draw(); }, row);
      btn('Copy my code', true, async () => { try { await navigator.clipboard.writeText(st.token); msg.textContent = 'Copied.'; } catch (e) { msg.textContent = 'Your browser blocked copying.'; } }, row);
      btn('Turn off here', true, () => { try { localStorage.removeItem(SYNC_KEY); } catch (e) { /* ignore */ } SYNC.err = ''; msg.textContent = 'Off. Everything stays on this device.'; draw(); redraw(); }, row);
      body.appendChild(row); return;
    }
    p('Keeps your holdings, watchlist and net worth the same on your phone and computer. They’re encrypted, then kept in your own GitHub account.');
    const s1 = p('1. '); const a = el('a', { text: 'Make a sync code on GitHub' }); a.href = 'https://github.com/settings/tokens/new?scopes=gist&description=The%20Daily%20Signal%20sync'; a.target = '_blank'; a.rel = 'noopener'; s1.appendChild(a); s1.appendChild(document.createTextNode('. Leave only “gist” ticked, pick how long it lasts, then press Generate token.'));
    p('2. Paste the same code here on each device.');
    const f = el('label', { className: 'pf-field', text: 'Sync code' }), inp = el('input'); inp.type = 'password'; inp.autocomplete = 'off'; inp.spellcheck = false; f.appendChild(inp); body.appendChild(f);
    const go = btn('Turn on sync', false, async () => {
      const t = inp.value.trim(); if (!/^\w{20,}$/.test(t)) { msg.textContent = 'Paste the whole code. It starts with ghp_ or github_pat_.'; return; }
      go.disabled = true; msg.textContent = 'Connecting…';
      try {
        await syncLink(t, (here, there) => new Promise(ok => {
          const n = k => k + ' holding' + (k === 1 ? '' : 's'); msg.textContent = ''; body.innerHTML = '';
          p('This device and your synced copy are different. Which one is right?');
          const c = el('div', { className: 'pg-btns' }); c.style.marginTop = '14px';
          btn('Synced copy (' + n(there) + ')', false, () => ok('there'), c); btn('This device (' + n(here) + ')', true, () => ok('here'), c); btn('Combine both', true, () => ok('both'), c);
          body.appendChild(c); p('The one you don’t pick is replaced. Combining can list the same investment twice.');
        }));
        msg.textContent = '✓ Sync is on.'; draw(); redraw();
      } catch (e) { draw(); msg.textContent = e.message === 'net' ? 'Couldn’t reach GitHub. Check your connection and try again.' : SYNC_MSG[e.message] || 'Something went wrong. Try again.'; }
    }, row);
    body.appendChild(row);
  };
  draw();
  const onKey = e => { if (e.key === 'Escape') shut(); };
  const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  x.onclick = shut; overlay.addEventListener('click', e => { if (e.target === overlay) shut(); }); document.addEventListener('keydown', onKey);
  overlay.appendChild(box); document.body.appendChild(overlay);
}
// Check when TDS opens, when you come back to it, when you leave with unsaved changes, and every 30 s while it's on screen.
setTimeout(syncRun, 1500);
setInterval(() => { if (!document.hidden) syncRun(); }, 30e3);
document.addEventListener('visibilitychange', syncRun);
addEventListener('online', syncRun);

// ---------- Portfolio home: preview cards that open the other pages (Nov 30) ----------
function pfDashCards(vals, total) {
  const wrap = el('div', { className: 'w-span-12 pf-dash' });
  const card = (key, icon, title, build, open) => {
    const c = el('button', { className: 'pf-card' }); c.type = 'button'; c.setAttribute('aria-label', 'Open ' + title); c.dataset.k = key;
    const h = el('div', { className: 'pf-card-h' }); h.appendChild(svgIcon(ICONS[icon])); h.appendChild(el('span', { text: title })); h.appendChild(el('span', { className: 'go', text: 'See all ›' }));
    c.appendChild(h); build(c); c.onclick = open || (() => switchTab(key)); wrap.appendChild(c);
  };
  // Why your portfolio moved: today's total + top movers; tap for the full breakdown
  if (vals.length) card('why', 'lightbulb', 'Why it moved', c => {
    const day = vals.reduce((s, x) => s + x.v.day, 0), base = total - day, pct = base > 0 ? day / base * 100 : 0;
    const top = el('div', { className: 'pf-card-why' });
    top.appendChild(el('span', { className: 'pf-card-big', text: pfSigned(day) }));
    top.appendChild(el('span', { className: 'delta-pill ' + (pct > 0.005 ? 'up' : pct < -0.005 ? 'down' : 'flat'), text: pfPct(pct) }));
    c.appendChild(top);
    const movers = vals.filter(x => Math.abs(x.v.day) >= 0.005).sort((a, b) => Math.abs(b.v.day) - Math.abs(a.v.day)).slice(0, 3);
    if (!movers.length) { c.appendChild(el('div', { className: 'pf-card-sub', text: 'A quiet day for what you own.' })); return; }
    const rows = el('div', { className: 'pf-card-rows' });
    movers.forEach(({ h, v }) => { const r = el('div', { className: 'pf-card-row' }); r.appendChild(el('span', { text: pfLabel(h) })); const t = el('span', { text: pfSigned(v.day) }); t.className = v.day < 0 ? 'neg' : ''; r.appendChild(t); rows.appendChild(r); });
    c.appendChild(rows);
  }, () => {
    const overlay = el('div', { className: 'info-overlay' }), box = el('div', { className: 'info-box card-pop pf-add-pop pf-why-pop' });
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Why your portfolio moved');
    const x = el('button', { className: 'pf-pop-x', text: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Close');
    box.appendChild(x); box.appendChild(pfWhyWidget(vals, total)); overlay.appendChild(box); document.body.appendChild(overlay);
    const onKey = e => { if (e.key === 'Escape') shut(); };
    const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
    x.onclick = shut; overlay.addEventListener('click', e => { if (e.target === overlay) shut(); }); document.addEventListener('keydown', onKey);
  });
  // Net worth
  card('networth', 'wallet', 'Net worth', c => {
    const d = nwLoad(), a = d.items.filter(i => i.side === 'asset').reduce((s, i) => s + i.amount, 0) + Math.max(0, total), o = d.items.filter(i => i.side === 'debt').reduce((s, i) => s + i.amount, 0);
    c.appendChild(el('div', { className: 'pf-card-big', text: (a - o < 0 ? '−' : '') + pfMoney(Math.abs(a - o)) }));
    if (!d.items.length) { c.appendChild(el('div', { className: 'pf-card-sub', text: 'Add savings, a car or any debts to see your whole picture.' })); return; }
    const sc = Math.max(a, o) || 1, bars = el('div', { className: 'nw-bars' });
    [['Assets', a, NW_COLORS.asset[1]], ['Debts', o, NW_COLORS.debt[0]]].forEach(([l, v, col]) => { const r = el('div', { className: 'nw-bar-row' }); r.appendChild(el('span', { text: l })); const b = el('div', { className: 'nw-bar' + (v ? '' : ' none') }); const sp = el('span'); sp.style.flex = '1'; if (v) sp.style.background = col; b.style.width = v ? Math.max(2, v / sc * 100) + '%' : '100%'; b.appendChild(sp); r.appendChild(b); bars.appendChild(r); });
    c.appendChild(bars);
  });
  // Watchlist: biggest movers
  card('watchlist', 'star', 'Watchlist', c => {
    const list = wlLoad().map(it => ({ it, i: wlInfo(it) })).filter(x => x.i).sort((x, y) => Math.abs(y.i.pct) - Math.abs(x.i.pct)).slice(0, 3);
    if (!list.length) { c.appendChild(el('div', { className: 'pf-card-sub', text: 'Keep an eye on stocks, ETFs or crypto you don’t own yet.' })); return; }
    const rows = el('div', { className: 'pf-card-rows' });
    list.forEach(({ it, i }) => { const r = el('div', { className: 'pf-card-row' }); const l = el('span', { text: it.s }); l.appendChild(el('small', { text: pfMoney(i.p, i.cur) })); r.appendChild(l); r.appendChild(el('span', { className: 'delta-pill ' + (i.pct > 0.005 ? 'up' : i.pct < -0.005 ? 'down' : 'flat'), text: pfPct(i.pct) })); rows.appendChild(r); });
    c.appendChild(rows);
  });
  // Activity: latest three
  card('activity', 'history', 'Activity', c => {
    const a = actLoad().slice(0, 3);
    if (!a.length) { c.appendChild(el('div', { className: 'pf-card-sub', text: 'What you add, remove or change shows up here.' })); return; }
    const ago = t => { const m = Math.round((Date.now() - t) / 60e3); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' d ago'; };
    const rows = el('div', { className: 'pf-card-rows' });
    a.forEach(x => { const r = el('div', { className: 'pf-card-row' }); r.appendChild(el('span', { text: x.text })); const t = el('small', { text: ago(x.t) }); r.appendChild(t); rows.appendChild(r); });
    c.appendChild(rows);
  });
  // Analysis: bumpiness + stories that could reach you
  card('analysis', 'shield', 'Analysis', c => {
    if (!vals.length) { c.appendChild(el('div', { className: 'pf-card-sub', text: 'Risk & reward and the news that could reach what you own, once you add investments.' })); return; }
    const rows = el('div', { className: 'pf-card-rows' });
    let R = null; try { R = pfRisk(vals, total); } catch (e) { /* no history */ }
    if (R && !R.empty && R.past) { const r = el('div', { className: 'pf-card-row' }); r.appendChild(el('span', { text: 'Ups & downs (1Y)' })); r.appendChild(el('span', { text: '±' + (R.past.vol * 100).toFixed(0) + '%' })); r.title = 'How much your mix moved up and down over the past year (volatility)'; rows.appendChild(r); }
    let n = 0; try { n = pfIndirect(vals, total).length; } catch (e) { /* no news yet */ }
    const r2 = el('div', { className: 'pf-card-row' }); r2.appendChild(el('span', { text: 'Stories for you' })); r2.appendChild(el('span', { text: String(n) + ' today' })); rows.appendChild(r2);
    c.appendChild(rows);
  });
  return wrap;
}
// ---------- Analysis page: Insights (risk & reward) + My News on one page (Nov 30) ----------
async function renderAnalysis() {
  dateline.textContent = 'Analysis · risk, reward and the news that could reach what you own';
  mainPanel.innerHTML = '';
  const w = el('div', { className: 'widget w-span-12' }); w.appendChild(el('p', { className: 'item-summary', text: 'Loading prices…' })); mainPanel.appendChild(w);
  await Promise.all([pfLoadQuotes(), pfLoadCoins(), pfLoadHistory(), liveLoaded.news ? null : loadLive('news'), liveLoaded.government ? null : loadLive('government'), liveLoaded.canada ? null : loadLive('canada')]);
  await pfLoadCoinHistory(pfLoad().filter(h => h.type === 'crypto').map(h => h.cgId));
  if (activeTab !== 'analysis') return;
  const holdings = pfLoad(), fx = pfFx();
  mainPanel.innerHTML = '';
  if (!holdings.length) {
    const e = widgetShell('w-span-12', 'shield', 'var(--lavender-soft)', 'var(--lavender)', 'Analysis');
    e.appendChild(el('p', { className: 'item-summary why-p', text: 'Add what you own on Portfolio, and this page shows how risky your mix is and which of today’s stories could reach your holdings, even when they don’t name them.' }));
    const go = el('button', { className: 'info-btn', text: 'Go to Portfolio' }); go.type = 'button'; go.onclick = () => switchTab('portfolio');
    e.appendChild(go); e.appendChild(document.createTextNode(' ')); const tr = pfDemoTry(); tr.onclick = () => { PF.demo = PF_SAMPLE.slice(); renderAnalysis(); }; e.appendChild(tr); mainPanel.appendChild(e); return;
  }
  const vals = holdings.map(h => ({ h, v: pfValue(h, fx) }));
  const total = vals.reduce((s, x) => s + x.v.value, 0);
  if (PF.demo) mainPanel.appendChild(pfDemoBar());
  const risk = pfRiskWidget(vals, total); risk.id = 'pf-a-risk'; mainPanel.appendChild(risk);
  const news = pfIndirectWidget(vals, total, true); news.id = 'pf-a-news'; mainPanel.appendChild(news);
  const foot = el('div', { className: 'pf-foot' });
  foot.appendChild(el('p', { text: 'Built from the holdings on your Portfolio page and today’s TDS headlines. Suggestions come from past data, not personal investment advice.' }));
  setPageNotes(foot);
}
// ---------- Insights tab: risk & reward + news that could reach your portfolio (same holdings, own tab) ----------
async function renderInsights() {
  dateline.textContent = 'Insights · risk and reward for what you own';
  mainPanel.innerHTML = '';
  const w = el('div', { className: 'widget w-span-12' }); w.appendChild(el('p', { className: 'item-summary', text: 'Loading prices…' })); mainPanel.appendChild(w);
  await Promise.all([pfLoadQuotes(), pfLoadCoins(), pfLoadHistory(), liveLoaded.news ? null : loadLive('news'), liveLoaded.government ? null : loadLive('government'), liveLoaded.canada ? null : loadLive('canada')]);
  await pfLoadCoinHistory(pfLoad().filter(h => h.type === 'crypto').map(h => h.cgId));
  if (activeTab === 'insights') pfDrawInsights();
}
function pfDrawInsights() {
  const holdings = pfLoad(), fx = pfFx();
  mainPanel.innerHTML = '';
  if (!holdings.length) {
    const e = widgetShell('w-span-12', 'shield', 'var(--lavender-soft)', 'var(--lavender)', 'Insights');
    e.appendChild(el('p', { className: 'item-summary why-p', text: 'Add what you own on the Portfolio tab, and this page shows how risky your mix is and what the past year suggests.' }));
    const go = el('button', { className: 'info-btn', text: 'Go to Portfolio' }); go.type = 'button'; go.onclick = () => switchTab('portfolio');
    e.appendChild(go); mainPanel.appendChild(e); return;
  }
  const vals = holdings.map(h => ({ h, v: pfValue(h, fx) }));
  const total = vals.reduce((s, x) => s + x.v.value, 0);
  mainPanel.appendChild(pfRiskWidget(vals, total));
  const foot = el('div', { className: 'pf-foot' });
  foot.appendChild(el('p', { text: 'Built from the holdings on your Portfolio tab. Suggestions come from past data, not personal investment advice.' }));
  setPageNotes(foot);
}
// ---------- My News tab: news that could reach your portfolio (its own tab since Nov 28) ----------
async function renderMyNews() {
  dateline.textContent = 'My News · stories that could reach what you own';
  mainPanel.innerHTML = '';
  const w = el('div', { className: 'widget w-span-12' }); w.appendChild(el('p', { className: 'item-summary', text: 'Loading…' })); mainPanel.appendChild(w);
  await Promise.all([pfLoadQuotes(), pfLoadCoins(), liveLoaded.news ? null : loadLive('news'), liveLoaded.government ? null : loadLive('government')]);
  if (activeTab !== 'mynews') return;
  const holdings = pfLoad(), fx = pfFx();
  mainPanel.innerHTML = '';
  if (!holdings.length) {
    const e = widgetShell('w-span-12', 'newspaper', 'var(--sky-soft)', 'var(--sky)', 'My News');
    e.appendChild(el('p', { className: 'item-summary why-p', text: 'Add what you own on the Portfolio tab, and this page shows which of today’s stories could reach your holdings, even when they don’t name them.' }));
    const go = el('button', { className: 'info-btn', text: 'Go to Portfolio' }); go.type = 'button'; go.onclick = () => switchTab('portfolio');
    e.appendChild(go); mainPanel.appendChild(e); return;
  }
  const vals = holdings.map(h => ({ h, v: pfValue(h, fx) }));
  const total = vals.reduce((s, x) => s + x.v.value, 0);
  mainPanel.appendChild(pfIndirectWidget(vals, total, true));
  const foot = el('div', { className: 'pf-foot' });
  foot.appendChild(el('p', { text: 'Built from the holdings on your Portfolio tab and today’s TDS headlines. Not investment advice.' }));
  setPageNotes(foot);
}
// Page-end notes live inside the collapsed "Disclaimer & notes" footer (Nov 29).
function setPageNotes(...nodes) { const s = document.getElementById('pageNotes'); if (!s) return; s.innerHTML = ''; nodes.forEach(n => n && s.appendChild(n)); }
function fmtQty(n) { return n.toLocaleString('en-CA', { maximumFractionDigits: 8 }); }

// ---------- Portfolio: "Signal bars" progress view ----------
// One bar per week, like a signal-strength meter: what today's holdings were worth each week (weekly prices
// from history.json / CoinGecko, walked back from today's value). Navy = up week, orange = down week.
// 1D / 1W come from intraday.json (15-minute prices, Nov 30); 1M–1Y from weekly history.json.
PF.intra = null; PF.intraTs = 0; PF.coinIntra = {};
async function pfLoadIntraday(force) {
  if (!force && PF.intra && Date.now() - PF.intraTs < 5 * 60e3) return;
  for (const u of ['https://raw.githubusercontent.com/grignonjayden/The-Daily-Signal/main/intraday.json', 'intraday.json']) {
    try { const r = await fetch(u + '?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) continue; const j = await r.json(); if (j && j.d1 && j.s) { PF.intra = j; PF.intraTs = Date.now(); } return; } catch (e) { /* next */ }
  }
}
async function pfLoadCoinIntra(ids) { // CoinGecko gives hourly prices for a 7-day request
  await Promise.all(ids.filter(id => id && !PF.coinIntra[id]).map(async id => {
    try { const r = await fetch('https://api.coingecko.com/api/v3/coins/' + encodeURIComponent(id) + '/market_chart?vs_currency=cad&days=7'); if (r.ok) PF.coinIntra[id] = (await r.json()).prices || []; } catch (e) { /* none */ }
  }));
}
function pfIntraSeries(vals, mode) {
  const I = PF.intra; if (!I) return null;
  const grid = mode === 'd' ? I.d1 : I.w1; if (!grid || grid.length < 2) return null;
  const out = new Array(grid.length).fill(0); let covered = 0, tot = 0;
  vals.forEach(({ h, v }) => {
    let rat = null;
    if (h.type === 'stock') { const s = I.s[h.x + ':' + (h.sym || '').toUpperCase()]; rat = s && s[mode]; }
    else if (h.type === 'crypto') {
      const px = PF.coinIntra[h.cgId];
      if (px && px.length) { const last = px[px.length - 1][1]; rat = grid.map(t => { let p = null; for (const [ts, x] of px) { if (ts <= t + 30 * 60e3) p = x; else break; } return p == null ? null : p / last * 1e4; }); }
    }
    tot += Math.abs(v.value); if (rat || h.type === 'cash') covered += Math.abs(v.value);
    grid.forEach((_, i) => { out[i] += rat && rat[i] != null ? v.value * rat[i] / 1e4 : v.value; });
  });
  const tm = t => new Date(t).toLocaleTimeString('en-CA', { timeZone: 'America/Toronto', hour: 'numeric', minute: '2-digit' });
  const labels = grid.map((t, i) => mode === 'd' ? (i === 0 ? 'previous close' : tm(t)) : new Date(t).toLocaleDateString('en-CA', { timeZone: 'America/Toronto', weekday: 'short' }) + ' ' + tm(t));
  return { vals: out, labels, coverage: tot ? covered / tot : 1 };
}
const PF_RANGES = [['1D', 'd', 'today'], ['1W', 'w', 'past week'], ['1M', 4, 'past month'], ['3M', 13, 'past 3 months'], ['6M', 26, 'past 6 months'], ['1Y', 52, 'past year']];
function pfSeries(vals) {
  if (!PF.hist || !PF.hist.weeks) return null;
  const n = PF.hist.weeks.length, out = new Array(n).fill(0); let covered = 0, tot = 0;
  vals.forEach(({ h, v }) => {
    const hs = h.type === 'cash' ? null : pfHistFor(h), r = hs && hs.r;
    tot += v.value; if (r || h.type === 'cash') covered += v.value;
    let p = v.value; out[n - 1] += p;
    for (let i = n - 2; i >= 0; i--) {
      const g = h.type === 'cash' ? Math.pow(1 + (h.rate || 0) / 100, 1 / 52) - 1 : (r && r[i] != null ? r[i] : 0);
      p = p / (1 + g); out[i] += p;
    }
  });
  return { dates: PF.hist.weeks, vals: out, coverage: tot ? covered / tot : 1 };
}
function pfSignal(vals, total) {
  const box = el('div', { className: 'pf-signal' });
  const big = el('div', { className: 'pf-total' });
  const valEl = el('div', { className: 'pf-total-val', text: pfMoney(total) });
  const chgEl = el('div', { className: 'pf-sig-chg', text: 'Total value in Canadian dollars' });
  big.appendChild(valEl); big.appendChild(chgEl);
  const topRow = el('div', { className: 'pf-total-row' }); topRow.appendChild(big); box.appendChild(topRow);
  const S = pfSeries(vals);
  if ((!S && !PF.intra) || total <= 0) return box;
  // Bar / line switch, remembered on this device
  let view = 'bars'; try { view = localStorage.getItem('tds-pf-chart') === 'line' ? 'line' : 'bars'; } catch (e) { /* default */ }
  const vsw = el('div', { className: 'pf-view' }); vsw.setAttribute('role', 'group'); vsw.setAttribute('aria-label', 'Chart style');
  [['bars', 'Bar chart', 'M5 20V12M10 20V6M15 20V10M20 20V4'], ['line', 'Line chart', 'M3 17l5-6 4 3 4-7 5 5']].forEach(([k, lbl, d]) => {
    const b = el('button'); b.type = 'button'; b.dataset.v = k; b.setAttribute('aria-label', lbl); b.title = lbl; b.appendChild(svgIcon(d));
    b.setAttribute('aria-pressed', String(view === k)); b.classList.toggle('active', view === k);
    b.onclick = () => { if (view === k) return; view = k; try { localStorage.setItem('tds-pf-chart', k); } catch (e) { /* ok */ }
      [...vsw.children].forEach(c => { c.classList.toggle('active', c.dataset.v === k); c.setAttribute('aria-pressed', String(c.dataset.v === k)); }); draw(true); };
    vsw.appendChild(b);
  });
  topRow.appendChild(vsw);
  const fmtD = d => new Date(d + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' });
  const bars = el('div', { className: 'pf-sig-bars' }), axis = el('div', { className: 'pf-sig-axis' }), range = el('div', { className: 'pf-sig-range' });
  box.appendChild(bars); box.appendChild(axis); box.appendChild(range);
  let pts = [], rg = null, intra = false, rgText = '';
  const avail = r => typeof r[1] === 'string' ? !!(PF.intra && pfIntraSeries(vals, r[1])) : !!S;
  const head = i => {
    const a = pts[0].v, b = pts[i].v, d = b - a, now = i === pts.length - 1;
    valEl.textContent = pfMoney(b);
    chgEl.className = 'pf-sig-chg ' + (d > 0 ? 'up' : d < 0 ? 'down' : '');
    chgEl.textContent = (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + pfSigned(d) + ' (' + pfPct(a > 0 ? d / a * 100 : 0) + ') ' + (now ? rgText : (intra ? 'at ' : 'by week of ') + pts[i].label);
    if (view === 'line') { lineAt(i, now); return; }
    [...bars.children].forEach((s, j) => { s.classList.toggle('after', j > i); s.classList.toggle('on', j === i && !now); });
  };
  let lineAt = () => {};
  const draw = animate => {
    rg = PF_RANGES.find(r => r[0] === PF.range && avail(r)) || PF_RANGES.filter(avail).pop();
    intra = typeof rg[1] === 'string'; rgText = rg[2];
    if (intra) {
      const X = pfIntraSeries(vals, rg[1]), n = X.vals.length;
      pts = X.vals.map((v, j) => ({ v, label: j === n - 1 ? 'Now' : X.labels[j], prev: j > 0 ? X.vals[j - 1] : null }));
      if (rg[1] === 'd' && PF.intra.session !== todayKey()) rgText = 'on ' + new Date(PF.intra.session + 'T12:00:00').toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' }) + ' (last trading day)';
      noteEl.textContent = (rg[1] === 'd' ? 'Each bar is 15 minutes of the last trading day, starting from the previous close' : 'Each bar is one hour of the past 5 trading days')
        + ': blue = up, orange = down. Drag across to see any time. Based on what you own today (delayed prices; U.S. holdings at today’s exchange rate).' + (X.coverage < 0.999 ? ' Holdings without 15-minute prices are held flat.' : '');
    } else {
      const n = S.vals.length, start = Math.max(0, n - 1 - rg[1]);
      pts = S.vals.slice(start).map((v, j) => ({ v, label: start + j === n - 1 ? 'Now' : fmtD(S.dates[start + j]), prev: start + j > 0 ? S.vals[start + j - 1] : null }));
      noteEl.textContent = weekNote;
    }
    const lo = Math.min(...pts.map(p => p.v)), hi = Math.max(...pts.map(p => p.v));
    bars.innerHTML = ''; bars.classList.toggle('grow', !!animate);
    bars.classList.toggle('as-line', view === 'line');
    bars.classList.remove('up', 'down');
    bars.setAttribute('role', 'img'); bars.setAttribute('aria-label', (intra ? 'Value ' : 'Weekly value over the ') + rgText + ', from ' + pfMoney(pts[0].v) + ' to ' + pfMoney(total));
    pts.forEach((p, j) => {
      const s = el('span'); const d = p.prev == null ? 0 : p.v - p.prev;
      s.className = (d > 0 ? 'up' : d < 0 ? 'down' : '') + (j === pts.length - 1 ? ' now' : '');
      s.style.height = (hi - lo > 1e-6 ? 18 + 82 * (p.v - lo) / (hi - lo) : 60) + '%';
      s.style.animationDelay = (j * Math.min(14, 500 / pts.length)).toFixed(0) + 'ms';
      bars.appendChild(s);
    });
    if (view === 'line') drawLine(lo, hi);
    axis.innerHTML = ''; axis.appendChild(el('span', { text: pts[0].label })); axis.appendChild(el('span', { text: 'Now' }));
    [...range.children].forEach(c => c.classList.toggle('active', c.dataset.r === rg[0]));
    if (view === 'line') noteEl.textContent = noteEl.textContent.replace('Each bar is', 'Each point is').replace(/: blue = up( week)?, orange = down( week)?\./, '. The line is blue when you’re up over the period, orange when you’re down.');
    head(pts.length - 1);
  };
  PF_RANGES.filter(avail).forEach(r => {
    const c = el('button', { className: 'chip', text: r[0] }); c.type = 'button'; c.dataset.r = r[0];
    c.onclick = () => { if (PF.range !== r[0]) { PF.range = r[0]; draw(true); } };
    range.appendChild(c);
  });
  // Drag or hover across the bars to read any week, like scrubbing a chart.
  const at = e => { const b = bars.getBoundingClientRect(), f = (e.clientX - b.left) / b.width; return Math.max(0, Math.min(pts.length - 1, view === 'line' ? Math.round(f * (pts.length - 1)) : Math.floor(f * pts.length))); };
  bars.addEventListener('pointermove', e => head(at(e)));
  bars.addEventListener('pointerdown', e => head(at(e)));
  const reset = () => head(pts.length - 1);
  bars.addEventListener('pointerleave', reset); bars.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') reset(); }); bars.addEventListener('pointercancel', reset);
  const weekNote = 'Each bar is one week: blue = up week, orange = down week. Drag across to see any week. Based on what you own today, as if you’d held it all year (weekly prices; U.S. holdings at today’s exchange rate).'
    + (S && S.coverage < 0.999 ? ' Holdings without price history are held flat.' : '');
  const noteEl = el('p', { className: 'pf-sig-note' });
  // Line view: same points, drawn as a shaded line; a dot + guide follows your finger.
  const drawLine = (lo, hi) => {
    bars.innerHTML = '';
    const n = pts.length, W = 1000, H = 100, y = v => (hi - lo > 1e-6 ? 4 + (1 - (v - lo) / (hi - lo)) * 88 : 50), x = j => n > 1 ? j / (n - 1) * W : W / 2;
    bars.classList.add(pts[n - 1].v >= pts[0].v ? 'up' : 'down');
    const svg = pfSvg(W, H); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('class', '');
    const gid = 'pfg' + Math.random().toString(36).slice(2, 7);
    const defs = pfS(svg, 'defs', {}), lg = pfS(defs, 'linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 });
    pfS(lg, 'stop', { offset: '0%', 'stop-color': 'currentColor', 'stop-opacity': 0.28 }); pfS(lg, 'stop', { offset: '100%', 'stop-color': 'currentColor', 'stop-opacity': 0 });
    const line = pts.map((p, j) => (j ? 'L' : 'M') + x(j).toFixed(1) + ' ' + y(p.v).toFixed(2)).join(' ');
    pfS(svg, 'path', { d: line + ' L' + W + ' ' + H + ' L0 ' + H + ' Z', fill: 'url(#' + gid + ')' });
    pfS(svg, 'line', { x1: 0, x2: W, y1: y(pts[0].v), y2: y(pts[0].v), stroke: 'currentColor', 'stroke-opacity': 0.35, 'stroke-dasharray': '3 4', 'vector-effect': 'non-scaling-stroke' });
    pfS(svg, 'path', { d: line, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke', class: 'pf-line-path' });
    bars.appendChild(svg);
    const guide = el('div', { className: 'pf-line-guide' }), dot = el('div', { className: 'pf-line-dot' });
    bars.appendChild(guide); bars.appendChild(dot);
    lineAt = (i, now) => {
      const px = x(i) / W * 100, r = svg.getBoundingClientRect(), bb = bars.getBoundingClientRect();
      dot.style.left = px + '%'; dot.style.top = (r.top - bb.top + y(pts[i].v) / H * r.height) + 'px';
      guide.style.left = px + '%'; guide.hidden = !!now;
    };
  };
  draw(!PF.sigShown); PF.sigShown = true;
  box.appendChild(noteEl);
  return box;
}

// ---------- Portfolio: "Why it moved" + "Indirect news" ----------
// Built entirely in the browser from TDS's own data (headlines, government stories, index moves, Markets themes),
// so a visitor's holdings never leave their device. Wording follows the writing guide: "came alongside", not "because".
const PF_INDEX_ETF = {
  'S&P 500': 'VFV ZSP XUS XSP HXS VSP SPY VOO IVV', 'S&P/TSX': 'XIU XIC VCN ZCN HXT TTP', 'Nasdaq': 'QQQ ZQQ XQQ QQC HXQ QQQM',
};
const PF_GLOBAL_ETF = 'VEQT XEQT VGRO XGRO VBAL XBAL VCNS XAW VXC XEF XEC ZEA ZEM VIU VXUS VEA VWO VTI'.split(' ');
const PF_BOND_ETF = 'ZAG XBB VAB BND AGG TLT'.split(' ');
const PF_CASH_ETF = 'CASH PSA ZMMK HSAV'.split(' ');
const PF_EXPOSURE = { // what a holding is sensitive to (used for indirect news)
  banks: 'RY TD BMO BNS CM NA EQB JPM BAC WFC GS MS C SCHW ZEB ZWB XLF',
  financials: 'MFC SLF GWO POW IFC FFH BN BAM BLK SPGI V MA PYPL SQ',
  oil: 'CNQ SU CVE IMO TOU ARX XOM CVX XLE XEG', pipelines: 'ENB TRP PPL',
  utilities: 'FTS EMA H BEP-UN BIP-UN', telecom: 'BCE T RCI-B VZ', reits: 'REI-UN CAR-UN',
  rail: 'CNR CP TFII', airlines: 'AC', gold: 'AEM ABX FNV WPM K XGD ZGLD CGL GLD', silver: 'SLV',
  mining: 'TECK-B FM LUN CCO NTR', retail: 'ATD DOL L MRU WN QSR CTC-A CCL-B WMT COST HD TGT LOW NKE MCD SBUX LULU KO PEP PG DIS',
  autos: 'MG TSLA F GM RIVN', health: 'LLY UNH JNJ MRK ABBV PFE MRNA XLV',
  tech: 'SHOP CSU OTEX GIB-A DSG KXS AAPL MSFT GOOGL META AMZN ORCL CRM ADBE IBM NFLX UBER PLTR SNOW ABNB TEC XLK VGT',
  chips: 'NVDA AVGO AMD INTC QCOM TXN MU ARM SMCI TSM ASML CLS SMH SOXX', cryptostock: 'COIN',
};
const PF_ALIASES = {
  RY: 'Royal Bank|RBC', TD: 'TD Bank|Toronto-Dominion|TD Securities', BMO: 'BMO|Bank of Montreal', BNS: 'Scotiabank|Bank of Nova Scotia', CM: 'CIBC',
  NA: 'National Bank', ENB: 'Enbridge', TRP: 'TC Energy', CNQ: 'Canadian Natural', SU: 'Suncor', CVE: 'Cenovus', SHOP: 'Shopify', CNR: 'CN Rail|Canadian National',
  CP: 'CPKC|Canadian Pacific', BCE: 'BCE|Bell Canada', T: 'Telus', 'RCI-B': 'Rogers', ATD: 'Couche-Tard', AC: 'Air Canada', MG: 'Magna', MFC: 'Manulife', SLF: 'Sun Life',
  ABX: 'Barrick', AEM: 'Agnico', CSU: 'Constellation Software', BN: 'Brookfield', BAM: 'Brookfield', NTR: 'Nutrien', CCO: 'Cameco', TECK: 'Teck', 'TECK-B': 'Teck', L: 'Loblaw',
  DOL: 'Dollarama', QSR: 'Restaurant Brands|Tim Hortons', CLS: 'Celestica', OTEX: 'OpenText', WCN: 'Waste Connections', TRI: 'Thomson Reuters', CAE: 'CAE', FTS: 'Fortis',
  AAPL: 'Apple', MSFT: 'Microsoft', NVDA: 'Nvidia', AMZN: 'Amazon', GOOGL: 'Alphabet|Google', META: 'Meta|Facebook|Instagram', TSLA: 'Tesla', AVGO: 'Broadcom', AMD: 'AMD',
  'BRK-B': 'Berkshire', JPM: 'JPMorgan', V: 'Visa', MA: 'Mastercard', LLY: 'Eli Lilly', UNH: 'UnitedHealth', XOM: 'Exxon', WMT: 'Walmart', COST: 'Costco', ORCL: 'Oracle',
  NFLX: 'Netflix', CRM: 'Salesforce', ADBE: 'Adobe', INTC: 'Intel', QCOM: 'Qualcomm', DIS: 'Disney', NKE: 'Nike', MCD: "McDonald's", SBUX: 'Starbucks', BA: 'Boeing',
  UBER: 'Uber', PLTR: 'Palantir', COIN: 'Coinbase', PYPL: 'PayPal', MU: 'Micron', ARM: 'Arm Holdings', SMCI: 'Super Micro', TSM: 'TSMC|Taiwan Semiconductor', ASML: 'ASML',
  F: 'Ford', GM: 'General Motors|GM ', RIVN: 'Rivian', PFE: 'Pfizer', MRNA: 'Moderna', LULU: 'Lululemon', ABNB: 'Airbnb', GS: 'Goldman', MS: 'Morgan Stanley', BAC: 'Bank of America', WFC: 'Wells Fargo',
};
// News themes → which exposures they touch, and a plain-language "how it could connect" line for each.
const PF_THEMES = [
  { key: 'rates', re: /bank of canada|federal reserve|\bthe fed\b|interest rate|rate (cut|hike|hold|decision)|policy rate|overnight rate|inflation|\bCPI\b|\bPCE\b|bond yield|treasury yield|macklem|powell/i,
    hits: { banks: 'Interest-rate changes affect how much banks earn between what they charge on loans and pay on deposits.',
      reits: 'Real estate trusts borrow a lot and are bought for steady income, so they often move opposite to interest rates.',
      utilities: 'Utilities are bought for steady dividends and carry a lot of debt, so they often move opposite to interest rates.',
      telecom: 'Telecoms carry big debts and are bought for dividends, so rate expectations can sway them.',
      bonds: 'Bond prices move opposite to interest rates: expectations of cuts tend to lift bond funds, hikes tend to weigh on them.',
      cash: 'Rate changes feed through to what savings accounts, cash ETFs and new GICs pay.',
      tech: 'Higher rates tend to weigh on fast-growing companies, since more of their value is in profits expected years from now.',
      chips: 'Higher rates tend to weigh on fast-growing companies, since more of their value is in profits expected years from now.',
      crypto: 'Crypto has often traded like a “risk-on” asset, rising when borrowing looks cheaper and falling when rates look set to stay high.',
      index: 'Interest-rate expectations are one of the biggest swing factors for the whole stock market.' } },
  { key: 'oil', re: /\boil\b|crude|\bOPEC|\bWTI\b|brent|\bLNG\b|natural gas|pipeline|gasoline|gas prices/i,
    hits: { oil: 'Oil and gas prices drive energy producers’ profits.', pipelines: 'Pipelines are paid mostly by volume, but energy-sector moods and policy news still sway them.',
      airlines: 'Fuel is one of an airline’s biggest costs, so oil prices can hit profits.', tsx: 'Energy is one of the biggest parts of the TSX, so oil swings move Canadian index funds.',
      loonie: 'Higher oil prices have often lifted the loonie, which changes what your U.S. holdings are worth in Canadian dollars.' } },
  { key: 'trade', re: /tariff|trade war|\bCUSMA\b|USMCA|\bexports?\b|\bduties\b|trade deal|steel|aluminum/i,
    hits: { autos: 'Car makers and parts suppliers ship across the border many times, so tariffs can raise their costs.',
      rail: 'Railways carry a lot of cross-border freight, so trade volumes affect their business.',
      mining: 'Metal and fertilizer producers sell much of their output abroad, so trade barriers matter.',
      tsx: 'Many big TSX companies sell heavily into the U.S., so tariff news can move Canadian index funds.',
      loonie: 'Trade tensions have tended to weaken the loonie, which raises the Canadian-dollar value of U.S. holdings.',
      retail: 'Tariffs can raise what stores pay for goods, squeezing margins or pushing up prices.' } },
  { key: 'ai', re: /\bAI\b|artificial intelligence|\bchips?\b|semiconductor|data cent(er|re)|nvidia|chipmaker/i,
    hits: { chips: 'Chipmakers sell the hardware behind AI, so AI spending news can move them sharply.',
      tech: 'Big tech companies are spending heavily on AI, and investors react to signs it is or isn’t paying off.',
      sp500: 'A handful of AI-linked giants make up a big slice of the S&P 500, so their news moves S&P 500 funds.',
      nasdaq: 'The Nasdaq is packed with tech and AI companies, so their news moves Nasdaq funds the most.',
      global: 'Global ETFs hold a lot of U.S. tech, so big AI news can nudge them too.',
      utilities: 'AI data centres use huge amounts of electricity, which can boost demand for power companies.' } },
  { key: 'loonie', re: /canadian dollar|\bloonie\b|USD\/CAD|exchange rate|currency/i,
    hits: { loonie: 'Your U.S. holdings are priced in U.S. dollars: a weaker loonie raises their value in Canadian dollars, a stronger one lowers it.' } },
  { key: 'housing', re: /housing|mortgage|home (sales|prices)|real estate|homebuy|\bcondos?\b|\brent(s|al|als|ers?)?\b/i,
    hits: { banks: 'Mortgages are a big part of Canadian banks’ lending, so housing news can affect them.', reits: 'Real estate trusts own buildings, so property market news matters directly.' } },
  { key: 'gold', re: /\bgold\b|safe[- ]haven|precious metal|silver/i,
    hits: { gold: 'Gold miners’ profits rise and fall with the gold price, usually by more.', silver: 'Silver often moves with gold when investors seek safety.' } },
  { key: 'crypto', re: /crypto|bitcoin|ethereum|stablecoin|\bSEC\b.*(crypto|token)|digital asset|blockchain/i,
    hits: { crypto: 'News about regulation, big buyers or crypto ETFs can shift sentiment across the whole crypto market.', cryptostock: 'Coinbase earns more when crypto trading picks up.' } },
  { key: 'consumer', re: /retail sales|consumer spending|consumer confidence|holiday (shopping|sales)|black friday|jobs report|unemployment|layoffs/i,
    hits: { retail: 'Stores and restaurants depend on how much people are spending.', banks: 'A weaker job market can mean more people struggling to repay loans.', index: 'Spending and jobs data are big clues about where the economy is heading.' } },
  { key: 'geo', re: /\bwar\b|sanction|conflict|geopolit|missile|invasion|strait of hormuz|middle east/i,
    hits: { oil: 'Conflict in oil-producing regions can push oil prices up.', gold: 'Gold is often bought as a safe haven when tensions rise.', index: 'Geopolitical shocks can make the whole market jumpy for a while.' } },
  { key: 'health', re: /\bFDA\b|drug pric|health canada|pharma|vaccine|obesity|GLP-1/i,
    hits: { health: 'Drug approvals and pricing rules directly affect drugmakers’ sales.' } },
];
const pfSymIn = (list, s) => (' ' + list + ' ').includes(' ' + s + ' ');
function pfExposures(h, v) {
  const out = new Set();
  if (h.type === 'cash') { out.add('cash'); return out; }
  if (h.type === 'crypto') { out.add('crypto'); return out; }
  if (h.type === 'future') {
    const f = (h.sym || '').replace('=F', ''), F = { oil: 'CL BZ NG RB HO', gold: 'GC MGC', silver: 'SI', mining: 'HG PL PA', index: 'ES MES NQ MNQ YM RTY', bonds: 'ZB ZN ZF ZT', loonie: '6C', crypto: 'BTC MBT ETH' };
    Object.keys(F).forEach(k => { if (pfSymIn(F[k], f)) out.add(k); }); if (/^(ES|MES)$/.test(f)) out.add('sp500'); if (/^(NQ|MNQ)$/.test(f)) out.add('nasdaq');
    if ((h.cur || 'USD') === 'USD') out.add('loonie'); return out;
  }
  const s = h.sym;
  Object.keys(PF_EXPOSURE).forEach(k => { if (pfSymIn(PF_EXPOSURE[k], s)) out.add(k); });
  if (pfSymIn(PF_INDEX_ETF['S&P 500'], s)) { out.add('sp500'); out.add('index'); }
  if (pfSymIn(PF_INDEX_ETF['S&P/TSX'], s)) { out.add('tsx'); out.add('index'); }
  if (pfSymIn(PF_INDEX_ETF['Nasdaq'], s)) { out.add('nasdaq'); out.add('index'); }
  if (PF_GLOBAL_ETF.includes(s)) { out.add('global'); out.add('index'); }
  if (PF_BOND_ETF.includes(s)) out.add('bonds');
  if (PF_CASH_ETF.includes(s)) out.add('cash');
  if (v && v.cur === 'USD') out.add('loonie');
  return out;
}
function pfNameRe(h) {
  if (h.type === 'cash') return null;
  if (h.type === 'crypto') return new RegExp('\\b(' + [h.name, h.sym.length >= 3 ? h.sym : null, h.cgId === 'ethereum' ? 'Ether' : null].filter(Boolean).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'i');
  const a = PF_ALIASES[h.sym];
  return a ? new RegExp('\\b(' + a.replace(/[.*+?^${}()[\]\\]/g, '\\$&') + ')', a === 'AMD' || a === 'BMO' || a === 'CIBC' || a === 'BCE' || a === 'CAE' || a === 'ASML' ? '' : 'i') : null;
}
function pfStories() {
  const n = (TAB_CONFIG.news && TAB_CONFIG.news.data) || {}, g = (TAB_CONFIG.government && TAB_CONFIG.government.data) || {};
  const out = [];
  [].concat(n.articles || [], n.articles_ca || [], n.articles_us || [], n.articles_world || []).forEach(a => out.push({ title: a.title, url: a.url, source: a.source, time: a.time, ts: a.ts || 0, image: a.image }));
  (n.ticker || []).forEach(a => { const m = (a.title || '').match(/^(.+?) — (.+)$/); out.push({ title: m ? m[2] : a.title, source: m ? m[1] : '', url: a.url, time: a.time, ts: a.ts || 0 }); });
  (n.official || []).forEach(a => out.push({ title: a.title, url: a.url, source: a.source, time: a.time, ts: a.ts || 0 }));
  (g.items || []).forEach(a => out.push({ title: a.title, url: a.url, source: a.source, time: a.time, ts: Date.parse(a.date || '') || 0 }));
  const seen = new Set();
  return out.filter(s => s.title && !seen.has(s.title) && seen.add(s.title)).sort((a, b) => b.ts - a.ts);
}
// Today's index move, taken from the same price snapshot as your holdings (an ETF that tracks it), else the Markets data.
const PF_INDEX_PROXY = { 'S&P 500': 'US:SPY', 'S&P/TSX': 'TSX:XIC', 'Nasdaq': 'US:QQQ' };
function pfIndexMove(name) {
  const k = PF_INDEX_PROXY[name], q = k && PF.quotes && (PF.quotes.quotes || []).find(x => x.x + ':' + x.s === k);
  if (q && q.pc) return (q.p - q.pc) / q.pc * 100;
  const m = PRICES && (PRICES.markets || []).find(x => x.name === name); return m && typeof m.change_pct === 'number' ? m.change_pct : null;
}

function pfWhyMoved(vals, total) {
  const day = vals.reduce((s, x) => s + x.v.day, 0), base = total - day, pct = base > 0 ? day / base * 100 : 0;
  const lines = [], info = { day, pct, top: [], split: null, ctx: '', news: null }; lines.info = info;
  const movers = vals.filter(x => Math.abs(x.v.day) >= 0.005).sort((a, b) => Math.abs(b.v.day) - Math.abs(a.v.day));
  if (!movers.length) {
    lines.push('Your portfolio is about flat today.' + (vals.some(x => x.h.type === 'stock') ? ' Stock prices update during market hours (9:30 AM–4 PM ET on weekdays); crypto trades around the clock.' : ''));
    return lines;
  }
  const label = x => (x.h.sym || x.h.name);
  const top = movers.slice(0, 2);
  info.top = top.map(x => ({ label: label(x), amt: x.v.day }));
  const parts = top.map(x => label(x) + ' (' + (x.v.day >= 0 ? '+' : '−') + pfMoney(Math.abs(x.v.day)) + ')');
  lines.push('Your portfolio is ' + (day >= 0 ? 'up ' : 'down ') + pfMoney(Math.abs(day)) + ' (' + pfPct(pct) + ') today. ' +
    (top.length > 1 && Math.sign(top[0].v.day) !== Math.sign(top[1].v.day) ? 'The biggest moves were ' + parts.join(' and ') + ', pulling in opposite directions.' : 'Most of the move came from ' + parts.join(' and ') + '.'));
  // Context for the biggest mover: its index, or how it compares with the market
  const x = top[0], s = x.h.sym, ex = pfExposures(x.h, x.v);
  let ctx = '';
  for (const idx of Object.keys(PF_INDEX_ETF)) if (pfSymIn(PF_INDEX_ETF[idx], s)) { const m = pfIndexMove(idx); if (m != null) ctx = s + ' tracks the ' + idx + ', which is ' + (m >= 0 ? 'up ' : 'down ') + Math.abs(m).toFixed(1) + '% today.'; }
  if (!ctx && ex.has('global')) { const a = pfIndexMove('S&P 500'), b = pfIndexMove('S&P/TSX'); if (a != null && b != null) ctx = s + ' holds a global mix of stocks; today the S&P 500 is ' + pfPct(a) + ' and the TSX ' + pfPct(b) + '.'; }
  if (!ctx && x.h.type === 'stock' && x.v.pct) {
    const idx = x.v.cur === 'USD' ? 'S&P 500' : 'S&P/TSX', m = pfIndexMove(idx), hs = pfHistFor(x.h), name = idx === 'S&P/TSX' ? 'TSX' : idx;
    if (m != null && hs && typeof hs.b === 'number') { // split today's move: beta × market move = systematic, the rest = idiosyncratic
      const sysPart = hs.b * m, idio = x.v.pct - sysPart;
      info.split = { s, pct: x.v.pct, sys: sysPart, idio, beta: hs.b, idx: name, m };
      ctx = 'Of ' + s + '’s ' + pfPct(x.v.pct) + ' today, about ' + pfPct(sysPart).replace('%', ' pts') + ' is what its beta of ' + hs.b.toFixed(2) + ' predicts from the ' + name + ' (' + pfPct(m) + '), the market-wide part (systematic risk), and ' + pfPct(idio).replace('%', ' pts') + ' is specific to ' + s + ' (idiosyncratic risk)' + (Math.abs(idio) >= 1 ? ', where company news matters most.' : '.');
    } else if (m != null) { const diff = x.v.pct - m; ctx = s + ' is ' + pfPct(x.v.pct) + ' today, ' + (Math.abs(diff) < 1 ? 'roughly in line with' : diff > 0 ? 'ahead of' : 'behind') + ' the ' + name + ' (' + pfPct(m) + ').'; }
  }
  if (!ctx && x.h.type === 'crypto' && x.v.pct != null) {
    const g = PRICES && PRICES.crypto_global; ctx = (x.h.name || s) + ' is ' + pfPct(x.v.pct) + ' over 24 hours' + (g && typeof g.market_cap_change_pct === 'number' ? ', while the whole crypto market is ' + pfPct(g.market_cap_change_pct) + '.' : '.');
  }
  if (ctx) { lines.push(ctx); if (!info.split) info.ctx = ctx; }
  // A headline that mentions one of the top movers (or the index it tracks)
  const stories = pfStories(), themes = (currentWriteup((TAB_CONFIG.markets && TAB_CONFIG.markets.data) || {}).data.themes || []).map(t => ({ title: t.title, source: 'TDS Markets', url: '' }));
  for (const m of top) {
    const re = pfNameRe(m.h); if (!re) continue;
    const hit = stories.find(st => re.test(st.title)) || themes.find(t => re.test(t.title));
    if (hit) { info.news = hit; lines.push('In the news alongside it: “' + hit.title + '”' + (hit.source ? ' (' + hit.source + ')' : '') + '.'); break; }
  }
  if (lines.length < 3) {
    const idxEx = top.find(m => pfExposures(m.h, m.v).has('index'));
    const t = idxEx && themes[0];
    if (t) lines.push('Latest market story from TDS: “' + t.title + '.”');
  }
  const out = lines.slice(0, 3); out.info = lines.info; return out;
}

function pfIndirect(vals, total) {
  const stories = pfStories().slice(0, 80), res = [];
  stories.forEach(st => {
    const direct = vals.some(x => { const re = pfNameRe(x.h); return re && re.test(st.title); });
    if (direct) return;
    if (/scholarship|recipients|award|museum|internship|careers|bank ?note design/i.test(st.title)) return; // not market news
    for (const th of PF_THEMES) {
      if (!th.re.test(st.title)) continue;
      // group your holdings by the reason this story could reach them (biggest group first, max 2 reasons)
      const groups = {};
      vals.forEach(x => {
        const ex = pfExposures(x.h, x.v);
        for (const k of Object.keys(th.hits)) if (ex.has(k)) { (groups[k] = groups[k] || []).push(x); break; }
      });
      const gl = Object.keys(groups).map(k => ({ k, why: th.hits[k], items: groups[k], w: groups[k].reduce((s, x) => s + x.v.value, 0) / (total || 1) }))
        .sort((a, b) => b.w - a.w).slice(0, 2);
      if (gl.length) {
        const w = gl.reduce((s, g) => s + g.w, 0);
        res.push({ st, groups: gl, w, score: w * 2 + (Date.now() - st.ts < 864e5 ? 1 : 0), theme: th.key });
        break;
      }
    }
  });
  const used = new Set(), pick = [];
  res.sort((a, b) => b.score - a.score).forEach(r => { if (pick.length < 4 && !used.has(r.theme)) { used.add(r.theme); pick.push(r); } });
  return pick;
}

// Tap the donut: a pop-out rundown of the whole portfolio in plain words.
function pfRundown(vals, total, parts) {
  const overlay = el('div', { className: 'info-overlay' });
  const box = el('div', { className: 'info-box card-pop pf-rundown' });
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.appendChild(el('h3', { text: 'Your portfolio rundown' }));
  const day = vals.reduce((s, x) => s + x.v.day, 0), base = total - day;
  const head = el('div', { className: 'pf-rd-head' });
  const big = el('div'); big.appendChild(el('div', { className: 'pf-total-val', text: pfMoney(total) }));
  big.appendChild(el('div', { className: 'pf-stat-val ' + (day > 0 ? 'pf-up' : day < 0 ? 'pf-down' : ''), text: (day > 0 ? '▲ ' : day < 0 ? '▼ ' : '') + pfSigned(day) + ' today (' + pfPct(base > 0 ? day / base * 100 : 0) + ')' }));
  head.appendChild(big);
  const d = pfDonut(parts, total); d.classList.add('pf-donut-big'); head.appendChild(d);
  box.appendChild(head);
  const leg = el('div', { className: 'pf-legend' });
  parts.forEach(p => { const li = el('div', { className: 'pf-leg' }); const dot = el('span', { className: 'pf-dot' }); dot.style.background = p.color; li.appendChild(dot); li.appendChild(el('span', { className: 'pf-leg-name', text: p.label })); li.appendChild(el('span', { className: 'pf-leg-pct', text: Math.round(p.value / total * 100) + '%' })); li.appendChild(el('span', { className: 'pf-leg-val', text: pfMoney(p.value) })); leg.appendChild(li); });
  box.appendChild(leg);

  const pts = [];
  const sorted = vals.slice().sort((a, b) => b.v.value - a.v.value), top = sorted[0], topShare = top ? top.v.value / total : 0;
  const name = x => x.h.type === 'cash' ? (x.h.name || 'Cash') : (x.h.sym || x.h.name);
  pts.push(['sectors|var(--lavender-soft)|var(--lavender)', 'What you own', vals.length + ' holding' + (vals.length === 1 ? '' : 's') + ' across ' + parts.length + ' type' + (parts.length === 1 ? '' : 's') + '. Biggest: ' + name(top) + ' at ' + Math.round(topShare * 100) + '%.' + (topShare > 0.4 ? ' That’s a lot in one place, so its ups and downs drive yours.' : topShare > 0.25 ? ' A sizeable chunk, but not everything rides on it.' : ' Nicely spread out.')]);
  const movers = vals.filter(x => Math.abs(x.v.day) >= 0.005).sort((a, b) => b.v.day - a.v.day);
  if (movers.length) pts.push(['pulse|var(--mint-soft)|var(--mint-deep)', 'Today', 'Best: ' + name(movers[0]) + ' (' + pfSigned(movers[0].v.day) + ')' + (movers.length > 1 && movers[movers.length - 1].v.day < 0 ? '. Worst: ' + name(movers[movers.length - 1]) + ' (' + pfSigned(movers[movers.length - 1].v.day) + ').' : '.')]);
  const withCost = vals.filter(x => x.v.gain != null);
  if (withCost.length) { const g = withCost.reduce((s, x) => s + x.v.gain, 0), c = withCost.reduce((s, x) => s + x.v.cost, 0); pts.push(['history|var(--sky-soft)|var(--sky)', 'Since you bought', (g >= 0 ? 'Up ' : 'Down ') + pfMoney(Math.abs(g)) + ' (' + pfPct(c ? g / c * 100 : 0) + ') on the holdings where you entered a price.']); }
  const usd = vals.filter(x => x.v.cur === 'USD').reduce((s, x) => s + x.v.value, 0) / total;
  if (usd > 0.005) pts.push(['coin|var(--pink-soft)|var(--pink-deep)', 'U.S. dollars', Math.round(usd * 100) + '% of your money is in U.S.-dollar investments, so a weaker loonie raises their value in Canadian dollars and a stronger one lowers it.']);
  const cash = vals.filter(x => x.h.type === 'cash').reduce((s, x) => s + x.v.value, 0), yearly = vals.reduce((s, x) => s + (x.v.yearly || 0), 0);
  pts.push(['shield|var(--mint-soft)|var(--mint-deep)', 'Safety cushion', cash > 0 ? Math.round(cash / total * 100) + '% in cash and GICs' + (yearly > 0 ? ', earning about ' + pfMoney(yearly) + ' a year.' : '.') + ' This part barely moves when markets swing.' : 'No cash or GICs, so all of your money moves with markets.']);
  const crypto = vals.filter(x => x.h.type === 'crypto').reduce((s, x) => s + x.v.value, 0) / total;
  if (crypto > 0.005) pts.push(['bitcoin|var(--pink-soft)|var(--pink-deep)', 'Crypto', Math.round(crypto * 100) + '% in crypto, the bumpiest part of most portfolios.' + (crypto > 0.25 ? ' That’s a big share for something that can halve in a bad year.' : '')]);
  try {
    const R = pfRisk(vals, total);
    if (R && !R.empty) pts.push(['signal|var(--lavender-soft)|var(--lavender)', 'Bumpiness', 'Over the past year your mix swung about ' + (R.past.vol * 100).toFixed(0) + '% a year, moving about ' + R.beta.toFixed(1) + '× as much as the market. ' + Math.round(Math.max(0, Math.min(1, R.systematic)) * 100) + '% of your ups and downs came from the whole market, the rest from your specific picks.']);
  } catch (e) { /* history not loaded yet */ }
  const list = el('div', { className: 'pf-rd-list' });
  pts.forEach(([ic, t, txt]) => { const r = el('div', { className: 'pf-rd-row' }); const [k, bg, fg] = ic.split('|'); r.appendChild(widgetIcon(ICONS[k] ? k : 'pulse', bg, fg)); const b = el('div'); b.appendChild(el('div', { className: 'pf-key-t', text: t })); b.appendChild(el('p', { text: txt })); r.appendChild(b); list.appendChild(r); });
  box.appendChild(list);
  box.appendChild(el('p', { className: 'pf-rd-note', text: 'A snapshot for your own understanding, not advice.' }));
  const close = el('button', { className: 'info-btn info-close', text: 'Got it' }); close.type = 'button';
  const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') shut(); };
  close.addEventListener('click', shut); overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
  document.addEventListener('keydown', onKey);
  box.appendChild(close); overlay.appendChild(box); document.body.appendChild(overlay); close.focus({ preventScroll: true });
}

function pfWhyWidget(vals, total) {
  const w = widgetShell('w-span-12', 'lightbulb', 'var(--pink-soft)', 'var(--pink-deep)', 'Why your portfolio moved');
  const lines = pfWhyMoved(vals, total), info = lines.info;
  if (!info || !info.top.length) { const ul = el('div', { className: 'pf-why' }); lines.forEach(t => ul.appendChild(el('p', { className: 'item-summary', text: t }))); w.appendChild(ul); return w; }
  const sgn = v => v >= 0 ? 'up' : 'down', money = v => (v >= 0 ? '+' : '−') + pfMoney(Math.abs(v)), pts = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2) + ' pts';
  const box = el('div', { className: 'pfw' });
  const head = el('div', { className: 'pfw-head' });
  head.appendChild(el('div', { className: 'pfw-k', text: 'Today' }));
  const amt = el('div', { className: 'pfw-amt' });
  amt.appendChild(el('span', { className: 'pfw-big ' + sgn(info.day), text: money(info.day) }));
  amt.appendChild(pctPill(info.pct));
  head.appendChild(amt); box.appendChild(head);
  const grid = el('div', { className: 'pfw-grid' });
  const table = (title, rows) => { const t = el('div', { className: 'pfw-table' }); t.appendChild(el('div', { className: 'pfw-th', text: title }));
    rows.forEach(([k, sub, v, cls]) => { const r = el('div', { className: 'pfw-row' }); const l = el('div', { className: 'pfw-l' }); l.appendChild(el('span', { text: k })); if (sub) l.appendChild(el('span', { className: 'pfw-sub', text: sub })); r.appendChild(l); r.appendChild(el('span', { className: 'pfw-v ' + cls, text: v })); t.appendChild(r); });
    grid.appendChild(t); };
  table('Biggest contributors', info.top.map(t => [t.label, '', money(t.amt), sgn(t.amt)]));
  const sp = info.split;
  if (sp) table(sp.s + ' ' + pfPct(sp.pct) + ' today, broken down', [
    ['Market-wide', 'beta ' + sp.beta.toFixed(2) + ' × ' + sp.idx + ' ' + pfPct(sp.m), pts(sp.sys), sgn(sp.sys)],
    ['Company-specific', 'news and events for ' + sp.s, pts(sp.idio), sgn(sp.idio)]]);
  box.appendChild(grid);
  if (info.ctx) box.appendChild(el('p', { className: 'pfw-note', text: info.ctx }));
  if (info.news) { const n = el(info.news.url ? 'a' : 'div', { className: 'pfw-news' }); if (info.news.url) { n.href = info.news.url; n.target = '_blank'; n.rel = 'noopener'; }
    n.appendChild(el('span', { className: 'pfw-k', text: 'Related headline' })); n.appendChild(el('span', { className: 'pfw-nt', text: info.news.title }));
    if (info.news.source) n.appendChild(el('span', { className: 'pfw-src', text: info.news.source })); box.appendChild(n); }
  w.appendChild(box);
  w.appendChild(el('p', { className: 'live-updated', text: 'Today’s prices and TDS headlines. A headline next to a move isn’t always its cause.' }));
  return w;
}
// Theme look for the "News that could reach your portfolio" cards: label, colour, icon.
const PF_IND_LOOK = {
  rates: ['Interest rates', '#2F63D6', 'bank'], oil: ['Energy', '#D9722C', 'bolt'], trade: ['Trade & tariffs', '#7B4FB8', 'coin'],
  ai: ['AI & tech', '#0F8B8D', 'chip'], loonie: ['Loonie', '#D52B1E', 'coin'], housing: ['Housing', '#1E9E5A', 'home'],
  gold: ['Gold', '#C99A1A', 'gem'], crypto: ['Crypto', '#F2930F', 'bitcoin'], consumer: ['Spending & jobs', '#8E909A', 'cart'],
  geo: ['World events', '#A6591F', 'shield'], health: ['Health', '#E5484D', 'pulse'],
};
function pfIndirectWidget(vals, total, open) { // open = full tab view (not collapsed)
  const done = w => open ? w : collapseCard(w, 'pf-indirect');
  const picks = pfIndirect(vals, total);
  const w = widgetShell('w-span-12 pf-ind-w', 'newspaper', 'var(--sky-soft)', 'var(--sky)', 'News that could reach your portfolio', picks.length || undefined);
  if (!picks.length) {
    w.appendChild(el('p', { className: 'item-summary', text: 'No stories in today’s headlines connect to your holdings yet. This updates as news comes in.' }));
    return done(w);
  }
  // Summary: how much of your portfolio today's news reaches, then one ruled row per story
  const reach = new Map(); picks.forEach(p => p.groups.forEach(g => g.items.forEach(x => { const k = x.h.id || x.h.sym || x.h.name; if (!reach.has(k)) reach.set(k, x); })));
  const reachW = Math.min(1, [...reach.values()].reduce((s, x) => s + x.v.value, 0) / (total || 1));
  const P = v => Math.max(1, Math.round(v * 100)) + '%';
  const look = p => PF_IND_LOOK[p.theme] || [p.theme, '#8E909A', 'newspaper'];
  const kind = p => /^(rates|geo|consumer)$/.test(p.theme) ? 'Market-wide' : p.theme === 'loonie' ? 'Currency' : 'Sector';
  const sum = el('div', { className: 'pfn-sum' });
  const big = el('div', { className: 'pfn-big' });
  big.appendChild(el('span', { className: 'pfn-pct', text: Math.round(reachW * 100) + '%' }));
  big.appendChild(el('span', { className: 'pfn-pl', text: 'of your portfolio is exposed to ' + picks.length + (picks.length === 1 ? ' story' : ' stories') + ' today' }));
  sum.appendChild(big);
  const bar = el('div', { className: 'pfn-bar' }), leg = el('div', { className: 'pfn-leg' });
  picks.forEach(p => { const L = look(p), wt = Math.min(1, p.w); const seg = el('span'); seg.style.flex = String(Math.max(0.04, wt)); seg.style.background = L[1]; bar.appendChild(seg);
    const li = el('span', { className: 'pfn-li' }); const d = el('i'); d.style.background = L[1]; li.appendChild(d); li.appendChild(document.createTextNode(L[0] + ' ' + P(wt))); leg.appendChild(li); });
  sum.appendChild(bar); sum.appendChild(leg); w.appendChild(sum);
  const table = el('div', { className: 'pfn-table' });
  const hdr = el('div', { className: 'pfn-row pfn-hdr' }); ['Theme', 'Story', 'Your holdings', 'Exposure'].forEach(t => hdr.appendChild(el('span', { text: t }))); table.appendChild(hdr);
  picks.forEach(p => {
    const L = look(p), row = el('div', { className: 'pfn-row' });
    const th = el('div', { className: 'pfn-theme' }); const d = el('i'); d.style.background = L[1]; th.appendChild(d);
    const tt = el('div'); tt.appendChild(el('div', { className: 'pfn-tn', text: L[0] })); tt.appendChild(el('div', { className: 'pfn-tk', text: kind(p) })); th.appendChild(tt); row.appendChild(th);
    const story = el('div', { className: 'pfn-story' });
    const a = el('a', { className: 'pfn-head', href: p.st.url || '#', text: storyDec(p.st.title) }); a.target = '_blank'; a.rel = 'noopener'; story.appendChild(a);
    story.appendChild(el('div', { className: 'pfn-src', text: [p.st.source, p.st.time].filter(Boolean).join(' · ') }));
    const whys = [...new Set(p.groups.map(g => g.why))];
    story.appendChild(el('p', { className: 'item-summary pfn-why', text: whys.join(' ') }));
    row.appendChild(story);
    const hold = el('div', { className: 'pfn-holds' }), seen = new Set();
    p.groups.forEach(g => g.items.forEach(x => { const k = x.h.id || x.h.sym || x.h.name; if (seen.has(k) || seen.size >= 5) return; seen.add(k);
      const h = el('span', { className: 'pfn-h' }); h.appendChild(el('b', { text: x.h.type === 'cash' ? (x.h.name || 'Cash') : (x.h.sym || x.h.name) })); h.appendChild(el('span', { text: P(x.v.value / (total || 1)) })); hold.appendChild(h); }));
    row.appendChild(hold);
    row.appendChild(el('div', { className: 'pfn-exp', text: P(Math.min(1, p.w)) }));
    table.appendChild(row);
  });
  w.appendChild(table);
  w.appendChild(el('p', { className: 'live-updated', text: 'Stories that don’t name your holdings but can still move them. Market-wide = systematic risk. General patterns, not predictions or advice.' }));
  return done(w);
}

// ---------- Portfolio: risk & portfolio theory (CAPM, Sharpe, systematic vs idiosyncratic, Markowitz) ----------
// All maths runs in the browser on history.json (1 year of weekly returns). Learning tool, not a recommendation.
const PF_MRP = 0.05; // assumed market risk premium (how much more than the risk-free rate the market is expected to earn)
const PF_COLORS = ['#1C2E52', '#D9722C', '#2F63D6', '#1E9E5A', '#7B4FB8', '#F2930F', '#D52B1E', '#0F8B8D', '#8E909A', '#A6591F'];
PF.hist = null; PF.histTs = 0; PF.coinHist = {};
async function pfLoadHistory() {
  if (PF.hist && Date.now() - PF.histTs < 60 * 60e3) return;
  for (const u of ['https://raw.githubusercontent.com/grignonjayden/The-Daily-Signal/main/history.json', 'history.json']) {
    try { const r = await fetch(u + '?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) continue; PF.hist = await r.json(); PF.histTs = Date.now(); return; } catch (e) { /* next */ }
  }
}
async function pfLoadCoinHistory(ids) {
  if (!PF.hist) return;
  await Promise.all(ids.filter(id => !PF.coinHist[id]).map(async id => {
    try {
      const r = await fetch('https://api.coingecko.com/api/v3/coins/' + encodeURIComponent(id) + '/market_chart?vs_currency=cad&days=365&interval=daily');
      if (!r.ok) return;
      const px = (await r.json()).prices || [];
      const ref = PF.hist.weeks.map(d => Date.parse(d));
      const at = ref.map(t => { let best = null, bd = 4 * 864e5; for (const [ts, v] of px) { const d = Math.abs(ts - t); if (d <= bd) { bd = d; best = v; } } return best; });
      const ret = []; for (let i = 1; i < at.length; i++) ret.push(at[i] != null && at[i - 1] != null ? at[i] / at[i - 1] - 1 : null);
      PF.coinHist[id] = ret;
    } catch (e) { /* no history */ }
  }));
}
function pfRf() { // risk-free rate: Bank of Canada policy rate from the Canada tab data
  const c = TAB_CONFIG.canada && TAB_CONFIG.canada.data;
  for (const sec of (c && c.sections) || []) for (const it of sec.items || []) if (/bank of canada rate/i.test(it.name || '')) { const v = parseFloat(String(it.value).replace(/[^0-9.]/g, '')); if (v > 0 && v < 20) return v / 100; }
  return 0.025;
}
const pfMean = a => a.reduce((s, x) => s + x, 0) / (a.length || 1);
function pfBetaVol(r, m) {
  const p = r.map((x, i) => [x, m[i]]).filter(([x, y]) => x != null && y != null); if (p.length < 20) return null;
  const mx = pfMean(p.map(q => q[0])), my = pfMean(p.map(q => q[1])); let c = 0, vm = 0, vx = 0;
  p.forEach(([x, y]) => { c += (x - mx) * (y - my); vm += (y - my) ** 2; vx += (x - mx) ** 2; });
  return { beta: c / vm, vol: Math.sqrt(vx / (p.length - 1) * 52) };
}
function pfHistFor(h) {
  if (!PF.hist) return null;
  if (h.type === 'crypto') { const r = PF.coinHist[h.cgId]; if (!r) return null; const bv = pfBetaVol(r, PF.hist.market.blend); return bv ? { r, bm: bv.beta, b: bv.beta, v: bv.vol } : null; }
  if (h.type === 'stock') return PF.hist.s[h.x + ':' + h.sym] || null;
  return null;
}
const PF_CAP = 0.5; // model mix: no single holding above 50%
function pfProjectSimplex(v, cap) { // projection onto {0 <= w <= cap, sum w = 1} (bisection on the shift)
  cap = cap || 1; let lo = Math.min(...v) - cap - 1, hi = Math.max(...v) + 1;
  for (let k = 0; k < 80; k++) { const mid = (lo + hi) / 2, s = v.reduce((a, x) => a + Math.min(cap, Math.max(0, x - mid)), 0); if (s > 1) lo = mid; else hi = mid; }
  return v.map(x => Math.min(cap, Math.max(0, x - (lo + hi) / 2)));
}
function pfMaxSharpe(mu, S, rf) { // long-only tangency portfolio by projected gradient ascent
  const n = mu.length, cap = n >= 3 ? PF_CAP : 1; let w = Array(n).fill(1 / n);
  const sharpe = w => { let m = 0, v = 0; for (let i = 0; i < n; i++) { m += w[i] * mu[i]; for (let j = 0; j < n; j++) v += w[i] * w[j] * S[i][j]; } return { s: (m - rf) / Math.sqrt(Math.max(v, 1e-12)), m, v }; };
  let best = w, bs = sharpe(w).s, step = 0.05;
  for (let it = 0; it < 4000; it++) {
    const { m, v } = sharpe(w), sd = Math.sqrt(Math.max(v, 1e-12));
    const Sw = S.map(row => row.reduce((s, x, j) => s + x * w[j], 0));
    const g = mu.map((x, i) => (x - rf) / sd - (m - rf) * Sw[i] / (sd * sd * sd));
    const nw = pfProjectSimplex(w.map((x, i) => x + step * g[i]), cap), ns = sharpe(nw).s;
    if (ns >= bs - 1e-12) { w = nw; if (ns > bs) { best = nw; bs = ns; } } else step *= 0.7;
    if (step < 1e-6) break;
  }
  return best.map(x => x < 0.005 ? 0 : x);
}

function pfRisk(vals, total) {
  if (!PF.hist || !total) return null;
  const rf = pfRf(), mkt = PF.hist.market.blend, W = mkt.length;
  const assets = [], excluded = []; let cashW = 0;
  vals.forEach(x => {
    const w = x.v.value / total;
    if (x.h.type === 'cash' || (x.h.type === 'stock' && PF_CASH_ETF.includes(x.h.sym))) { cashW += w; return; }
    const hs = pfHistFor(x.h);
    if (!hs) { excluded.push({ x, w }); return; }
    assets.push({ x, w, r: hs.r.map(v => v == null ? 0 : v), b: hs.b, bm: hs.bm, vol: hs.v, mu: rf + hs.bm * PF_MRP });
  });
  if (!assets.length) return { rf, assets, excluded, cashW, empty: true };
  // Past year, holding today's mix the whole time
  const port = []; for (let t = 0; t < W; t++) port.push(assets.reduce((s, a) => s + a.w * a.r[t], 0) + cashW * rf / 52 + excluded.reduce((s, e) => s + e.w * 0, 0));
  const pm = pfMean(port), pv = Math.sqrt(port.reduce((s, x) => s + (x - pm) ** 2, 0) / (W - 1) * 52), pret = pm * 52;
  const mk = mkt.map(v => v == null ? 0 : v), mm = pfMean(mk);
  let c = 0, vm = 0, vp = 0; for (let t = 0; t < W; t++) { c += (port[t] - pm) * (mk[t] - mm); vm += (mk[t] - mm) ** 2; vp += (port[t] - pm) ** 2; }
  const r2 = vm > 0 && vp > 0 ? (c * c) / (vm * vp) : 0;
  const beta = assets.reduce((s, a) => s + a.w * a.bm, 0);
  // Covariance (yearly) for Markowitz
  const n = assets.length, means = assets.map(a => pfMean(a.r));
  const S = assets.map((a, i) => assets.map((b, j) => { let s = 0; for (let t = 0; t < W; t++) s += (a.r[t] - means[i]) * (b.r[t] - means[j]); return s / (W - 1) * 52; }));
  const mu = assets.map(a => a.mu);
  const riskyShare = assets.reduce((s, a) => s + a.w, 0);
  const curRisky = assets.map(a => a.w / riskyShare);
  const exp = w => { let m = 0, v = 0; for (let i = 0; i < n; i++) { m += w[i] * mu[i]; for (let j = 0; j < n; j++) v += w[i] * w[j] * S[i][j]; } return { m, sd: Math.sqrt(Math.max(v, 0)) }; };
  // Whole-portfolio expected Sharpe (risky part scaled by its share; cash earns the risk-free rate)
  const total_ = w => { const e = exp(w); const m = riskyShare * e.m + (1 - riskyShare) * rf, sd = riskyShare * e.sd; return { m, sd, s: sd > 0 ? (m - rf) / sd : 0 }; };
  const muHist = means.map(m => m * 52); // what each holding actually averaged over the past year
  const model = n >= 2 ? pfMaxSharpe(muHist, S, rf) : null; // suggested mix = best past-year reward per unit of risk
  return {
    rf, assets, excluded, cashW, riskyShare,
    past: { ret: pret, vol: pv, sharpe: pv > 0 ? (pret - rf) / pv : 0 },
    beta, capm: rf + beta * PF_MRP * riskyShare / (riskyShare || 1), systematic: r2,
    cur: total_(curRisky), model: model && { w: model, ...total_(model) },
  };
}

function pfRiskWidget(vals, total) {
  const R = pfRisk(vals, total);
  const w = widgetShell('w-span-12', 'shield', 'var(--lavender-soft)', 'var(--lavender)', 'Risk & reward, made simple');
  w.appendChild(el('p', { className: 'item-summary gov-sub', text: 'How bumpy your portfolio is, whether you’re being paid for that bumpiness, and what the past year suggests about your mix.' }));
  if (!R) { w.appendChild(el('p', { className: 'item-summary', text: 'Price history is still loading. Check back in a few minutes.' })); return w; }
  if (R.empty) { w.appendChild(el('p', { className: 'item-summary', text: 'Add stocks, ETFs or crypto to see this. Cash and GICs barely move, so there’s no risk to measure yet.' })); return w; }
  const pct = v => (v * 100).toFixed(1) + '%', P = v => Math.round(v * 100) + '%';
  const curW = R.assets.map(a => a.w / R.riskyShare);
  // Past-year results of a mix (risky part re-weighted, cash and other holdings unchanged)
  const past = wts => { const W = R.assets[0].r.length, r = []; for (let t = 0; t < W; t++) r.push(R.riskyShare * R.assets.reduce((s, a, i) => s + wts[i] * a.r[t], 0) + R.cashW * R.rf / 52);
    const m = pfMean(r), sd = Math.sqrt(r.reduce((s, x) => s + (x - m) ** 2, 0) / (W - 1) * 52), ret = r.reduce((p, x) => p * (1 + x), 1) - 1; return { ret, mean: m * 52, sd, sharpe: sd > 0 ? (m * 52 - R.rf) / sd : 0 }; };
  const youP = past(curW);

  // 1) Four plain tiles
  const tiles = el('div', { className: 'pf-stats pf-risk-tiles' });
  const tile = (label, value, note) => { const t = el('div', { className: 'pf-stat' }); t.appendChild(el('div', { className: 'pf-stat-lbl', text: label })); t.appendChild(el('div', { className: 'pf-stat-val', text: value })); t.appendChild(el('p', { className: 'item-summary pf-tile-note', text: note })); tiles.appendChild(t); };
  const sh = youP.sharpe;
  tile('Reward for the risk', sh.toFixed(2), 'Your Sharpe ratio. Over the past year you earned about ' + Math.max(0, sh).toFixed(1) + '% more than a GIC for every 1% of bumpiness. ' + (sh >= 1 ? 'That’s strong.' : sh >= 0.5 ? 'That’s decent.' : sh >= 0 ? 'That’s a small reward for the risk.' : 'A GIC would have done better.'));
  tile('How bumpy it is', pct(youP.sd), 'Your volatility. In a typical year your portfolio can swing about this much up or down from its average.');
  tile('Moves with the market', R.beta.toFixed(2) + '×', 'Your beta. When the market moves 1%, your stocks and crypto have tended to move about ' + R.beta.toFixed(1) + '%.' );
  tile('What theory expects', pct(R.cur.m), 'CAPM’s yearly estimate for your mix: a GIC-like ' + pct(R.rf) + ' plus extra for the market risk you take. An estimate, not a promise.');
  w.appendChild(tiles);

  // 2) Market-wide vs your-picks risk (one simple bar)
  const sys = Math.max(0, Math.min(1, R.systematic));
  // Risk breakdown + past-year mix sit behind one Show/Hide row (collapsed by default, Nov 28)
  const more = el('div', { className: 'pf-more' }), moreHead = el('div', { className: 'pf-more-head' }), moreBody = el('div');
  moreHead.appendChild(el('span', { className: 'pf-sys-head', text: 'Risk breakdown' }));
  const moreBtn = el('button', { className: 'info-btn' }); moreBtn.type = 'button'; moreHead.appendChild(moreBtn);
  const setMore = open => { moreBody.hidden = !open; moreBtn.textContent = open ? 'Hide' : 'Show'; moreBtn.setAttribute('aria-expanded', String(open)); };
  moreBtn.onclick = () => { NEWS_UI.open['pf-risk-more'] = !NEWS_UI.open['pf-risk-more']; setMore(NEWS_UI.open['pf-risk-more']); };
  setMore(!!NEWS_UI.open['pf-risk-more']);
  more.appendChild(moreHead); more.appendChild(moreBody); w.appendChild(more);
  const box = el('div', { className: 'pf-sys' });
  box.appendChild(el('p', { className: 'item-summary', text: 'Systematic risk can’t be diversified away; idiosyncratic risk shrinks as you own more, different things. ' + (sys >= 0.75 ? 'You’re already well spread out.' : sys >= 0.45 ? 'Company news matters a fair bit for you.' : 'A few companies drive most of your swings.') }));
  moreBody.appendChild(box);

  // 3) What history suggests (Markowitz on the past year), plain list + simple diagram
  if (R.model) {
    const modP = past(R.model.w);
    const sec = el('div', { className: 'pf-model' });
    sec.appendChild(pfSimpleDiagram(R, youP, modP));
    sec.appendChild(el('p', { className: 'pf-caveat', text: 'A suggestion from historical data, not personal advice. The past year won’t repeat exactly, and it doesn’t know your goals, timeline or taxes.' }));
    moreBody.appendChild(sec);
  }

  // 4) The math, hidden until asked for
  const math = el('div', { className: 'pf-math' }); math.hidden = true;
  math.appendChild(el('p', { className: 'pf-formula', text: 'Sharpe = (Rp − Rf) ÷ σp = (' + pct(youP.ret) + ' − ' + pct(R.rf) + ') ÷ ' + pct(youP.sd) + ' ≈ ' + youP.sharpe.toFixed(2) }));
  math.appendChild(el('p', { className: 'pf-formula', text: 'CAPM: E(R) = Rf + β × (Rm − Rf) = ' + pct(R.rf) + ' + ' + R.beta.toFixed(2) + ' × ' + pct(PF_MRP) + (R.riskyShare < 0.999 ? ', on the ' + P(R.riskyShare) + ' that’s invested' : '') }));
  math.appendChild(pfQHead('By holding', ['Beta: how much it tends to move when the market moves 1%. CAPM expected: the yearly return theory expects for that risk. Volatility: how much it typically swings in a year.',
    'How it’s calculated: risk-free rate = Bank of Canada policy rate (' + pct(R.rf) + '); market premium assumed at ' + pct(PF_MRP) + '; beta measured against a 50/50 mix of the TSX and S&P 500 over ' + (PF.hist.weeks.length - 1) + ' weeks; suggested mix = best past-year Sharpe ratio, max 50% in any one holding.' + (R.excluded.length ? ' Not included (no price history): ' + R.excluded.map(e => e.x.h.sym || e.x.h.name).join(', ') + '.' : '')]));
  const tbl = el('div', { className: 'pf-rt' });
  const hdr = el('div', { className: 'pf-rt-row pf-rt-head' }); ['Holding', 'Beta', 'CAPM expected', 'Volatility'].forEach(t => hdr.appendChild(el('span', { text: t }))); tbl.appendChild(hdr);
  R.assets.slice().sort((p, q) => q.w - p.w).forEach(x => { const r = el('div', { className: 'pf-rt-row' }); [x.x.h.sym || x.x.h.name, x.bm.toFixed(2), pct(x.mu), pct(x.vol)].forEach(t => r.appendChild(el('span', { text: t }))); tbl.appendChild(r); });
  math.appendChild(tbl);
  try { if (R.model) math.appendChild(pfFrontierChart(R)); } catch (e) { /* optional */ }
  const sml = pfSmlChart(R); if (sml) math.appendChild(sml);
  const tog = el('button', { className: 'info-btn pf-math-btn', text: 'Show the math' }); tog.type = 'button';
  tog.onclick = () => { math.hidden = !math.hidden; tog.textContent = math.hidden ? 'Show the math' : 'Hide the math'; };
  w.appendChild(tog); w.appendChild(math);
  return w;
}

// One easy diagram: safe money → the trade-off line → you → the suggested mix, each numbered and explained.
function pfSimpleDiagram(R, youP, modP) {
  const W = 560, H = 250, P = { l: 30, r: 20, t: 20, b: 34 };
  const xmax = Math.max(youP.sd, modP.sd) * 1.55 || 0.2, ys = [R.rf, youP.mean, modP.mean], ymax = Math.max(...ys) * 1.3, ymin = Math.min(0, ...ys);
  const X = v => P.l + v / xmax * (W - P.l - P.r), Y = v => H - P.b - (v - ymin) / (ymax - ymin) * (H - P.t - P.b);
  const svg = pfSvg(W, H); svg.classList.add('pf-simple');
  pfS(svg, 'line', { x1: P.l, y1: H - P.b, x2: W - P.r, y2: H - P.b, class: 'ax', 'marker-end': '' });
  pfS(svg, 'line', { x1: P.l, y1: H - P.b, x2: P.l, y2: P.t, class: 'ax' });
  pfS(svg, 'text', { x: W - P.r, y: H - 10, class: 'al', 'text-anchor': 'end' }, 'More bumpiness (risk) →');
  pfS(svg, 'text', { x: P.l + 6, y: P.t + 4, class: 'al' }, '↑ More return (past year)');
  // ② the trade-off line from safe money through the suggested mix
  const slope = (modP.mean - R.rf) / Math.max(modP.sd, 1e-6), xe = xmax;
  pfS(svg, 'line', { x1: X(0), y1: Y(R.rf), x2: X(xe), y2: Y(Math.min(ymax, R.rf + slope * xe)), class: 'cml' });
  const nums = {};
  const num = (x, y, n, cls) => {
    const g = pfS(svg, 'g', { class: 'num-btn', 'data-n': n, role: 'button', tabindex: 0, 'aria-label': 'Explain point ' + n });
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 11); c.setAttribute('class', 'num ' + cls); g.appendChild(c);
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.setAttribute('x', x); t.setAttribute('y', y + 4); t.setAttribute('class', 'numt'); t.setAttribute('text-anchor', 'middle'); t.textContent = String(n); g.appendChild(t);
    nums[n] = g;
  };
  num(X(0), Y(R.rf), 1, 'n1');
  const mid = Math.min(xe * 0.82, (ymax * 0.92 - R.rf) / Math.max(slope, 1e-6));
  num(X(mid), Y(R.rf + slope * mid) - 18, 2, 'n2');
  num(X(youP.sd), Y(youP.mean), 3, 'n3');
  num(X(modP.sd), Y(modP.mean), 4, 'n4');
  const wrap = el('div', { className: 'pf-chart-wrap pf-simple-wrap' });
  wrap.appendChild(el('div', { className: 'pf-sys-head', text: 'The picture' }));
  wrap.appendChild(svg);
  const pct = v => (v * 100).toFixed(1) + '%';
  const items = [
    ['n1', 'Safe money', 'What cash or a GIC earns with almost no risk: about ' + pct(R.rf) + ' a year right now (the risk-free rate).', R.cashW > 0.005 ? 'About ' + Math.round(R.cashW * 100) + '% of your money sits here.' : 'You don’t hold much cash or GICs, so all of your money is taking some risk.'],
    ['n2', 'The trade-off line', 'It starts at safe money and runs through the best mix. Mixes on this line got the most reward for their bumpiness; the steeper it is, the better the pay for taking risk.', 'The closer you are to this line, the better you’re being paid for your risk.'],
    ['n3', 'You', 'Your current mix over the past year: about ' + pct(youP.sd) + ' bumpiness and ' + pct(youP.mean) + ' average yearly return.', modP.sharpe - youP.sharpe > 0.05 ? 'You’re below the line, so the same holdings in a different split would have paid you more for the risk.' : 'You’re close to the line already. Nice balance.'],
    ['n4', 'The suggested mix', 'The same investments you own, re-weighted so they would have given the most return for their bumpiness over the past year: about ' + pct(modP.sd) + ' bumpiness and ' + pct(modP.mean) + ' a year.', 'See “More of / Less of” above for the changes that get you there.'],
  ];
  // Tap a number (on the picture or in the row below) to open its explanation; tap again to close.
  const hint = el('p', { className: 'pf-tap-hint', text: 'Tap a number to see what it means for you' });
  const chips = el('div', { className: 'pf-key-chips' });
  const panel = el('div', { className: 'pf-key-panel' }); panel.hidden = true;
  let open = 0;
  const show = n => {
    open = open === n ? 0 : n;
    Object.keys(nums).forEach(k => nums[k].classList.toggle('on', +k === open));
    chips.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i + 1 === open));
    svg.classList.add('tapped'); hint.classList.add('done');
    panel.innerHTML = ''; panel.hidden = !open; if (!open) return;
    const [cls, t, what, you] = items[open - 1];
    const r = el('div', { className: 'pf-key-row' });
    r.appendChild(el('span', { className: 'pf-key-n ' + cls, text: String(open) }));
    const body = el('div'); body.appendChild(el('div', { className: 'pf-key-t', text: t }));
    body.appendChild(el('p', { className: 'item-summary', text: what })); body.appendChild(el('p', { className: 'item-summary pf-key-you', text: 'For you: ' + you }));
    r.appendChild(body); panel.appendChild(r);
  };
  Object.keys(nums).forEach(k => { const g = nums[k]; g.addEventListener('click', () => show(+k)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(+k); } }); });
  items.forEach(([cls, t], i) => { const b = el('button', { className: 'pf-key-chip ' + cls }); b.type = 'button'; b.setAttribute('aria-label', t); b.appendChild(el('span', { className: 'pf-key-n ' + cls, text: String(i + 1) })); b.appendChild(el('span', { className: 'pf-key-chip-t', text: t })); b.onclick = () => show(i + 1); chips.appendChild(b); });
  wrap.appendChild(hint); wrap.appendChild(chips); wrap.appendChild(panel);
  return wrap;
}

function pfQHead(title, text) {
  const frag = el('div', { className: 'pf-q-wrap' }), head = el('div', { className: 'pf-q-head' });
  head.appendChild(el('div', { className: 'pf-sys-head', text: title }));
  const b = el('button', { className: 'pf-q', text: '?' }); b.type = 'button'; b.setAttribute('aria-label', 'What is this?'); b.setAttribute('aria-expanded', 'false');
  const note = el('div', { className: 'pf-q-note' }); note.hidden = true;
  (Array.isArray(text) ? text : [text]).forEach(t => note.appendChild(el('p', { className: 'item-summary', text: t })));
  b.onclick = () => { note.hidden = !note.hidden; b.classList.toggle('on', !note.hidden); b.setAttribute('aria-expanded', String(!note.hidden)); };
  head.appendChild(b); frag.appendChild(head); frag.appendChild(note);
  return frag;
}
// ---------- Portfolio charts: efficient frontier (Markowitz) and security market line (CAPM) — simple SVGs ----------
function pfSvg(w, h) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('class', 'pf-chart'); return s; }
function pfS(svg, tag, attrs, text) { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (text != null) n.textContent = text; svg.appendChild(n); return n; }
function pfAxes(svg, W, H, P, xmax, ymin, ymax, xl, yl, xfmt, yfmt) {
  const X = v => P.l + v / xmax * (W - P.l - P.r), Y = v => H - P.b - (v - ymin) / (ymax - ymin) * (H - P.t - P.b);
  pfS(svg, 'line', { x1: P.l, y1: H - P.b, x2: W - P.r, y2: H - P.b, class: 'ax' }); pfS(svg, 'line', { x1: P.l, y1: P.t, x2: P.l, y2: H - P.b, class: 'ax' });
  for (let i = 0; i <= 4; i++) {
    const xv = xmax * i / 4, yv = ymin + (ymax - ymin) * i / 4;
    pfS(svg, 'text', { x: X(xv), y: H - P.b + 14, class: 'tk', 'text-anchor': 'middle' }, xfmt(xv));
    pfS(svg, 'text', { x: P.l - 6, y: Y(yv) + 3, class: 'tk', 'text-anchor': 'end' }, yfmt(yv));
    if (i) pfS(svg, 'line', { x1: P.l, y1: Y(yv), x2: W - P.r, y2: Y(yv), class: 'grid' });
  }
  pfS(svg, 'text', { x: (P.l + W - P.r) / 2, y: H - 4, class: 'al', 'text-anchor': 'middle' }, xl);
  pfS(svg, 'text', { x: 12, y: (P.t + H - P.b) / 2, class: 'al', 'text-anchor': 'middle', transform: 'rotate(-90 12 ' + ((P.t + H - P.b) / 2) + ')' }, yl);
  return { X, Y };
}
function pfFrontierChart(R) {
  const assets = R.assets, n = assets.length, mu = assets.map(a => pfMean(a.r) * 52);
  const W = assets[0].r.length, means = assets.map(a => pfMean(a.r));
  const S = assets.map((a, i) => assets.map((b, j) => { let s = 0; for (let t = 0; t < W; t++) s += (a.r[t] - means[i]) * (b.r[t] - means[j]); return s / (W - 1) * 52; }));
  const pt = w => { let m = 0, v = 0; for (let i = 0; i < n; i++) { m += w[i] * mu[i]; for (let j = 0; j < n; j++) v += w[i] * w[j] * S[i][j]; } return [Math.sqrt(Math.max(v, 0)), m]; };
  // cloud of random mixes of what you own (Dirichlet-like sampling)
  const cloud = []; for (let k = 0; k < 900; k++) { const e = assets.map(() => (-Math.log(Math.random())) ** (k % 3 === 0 ? 3 : 1)); const s = e.reduce((a, b) => a + b, 0); cloud.push(pt(e.map(x => x / s))); }
  assets.forEach((a, i) => cloud.push(pt(assets.map((_, j) => j === i ? 1 : 0))));
  // frontier = left edge of the cloud (least risk for each return level), from the lowest-risk mix upward
  const xs = cloud.map(c => c[0]), xmaxData = Math.max(...xs) * 1.08;
  const yl = Math.min(...cloud.map(c => c[1])), yh = Math.max(...cloud.map(c => c[1])), bins = 30, edge = [];
  for (let b = 0; b < bins; b++) { const lo = yl + (yh - yl) * b / bins, hi = yl + (yh - yl) * (b + 1) / bins; const inb = cloud.filter(c => c[1] >= lo && c[1] <= hi); if (inb.length) edge.push(inb.reduce((p, q) => q[0] < p[0] ? q : p)); }
  const mv = edge.reduce((p, q) => q[0] < p[0] ? q : p, edge[0]);
  const front = edge.filter(p => p[1] >= mv[1]).sort((a, b) => a[1] - b[1]);
  const curW = assets.map(a => a.w / R.riskyShare), you = pt(curW), tan = pt(R.model.w);
  front.push(tan); front.sort((a, b) => a[1] - b[1]);
  const ys = cloud.map(c => c[1]).concat([R.rf]), ymin = Math.min(...ys) * 0.9, ymax = Math.max(...ys) * 1.12;
  const svg = pfSvg(560, 300), P = { l: 52, r: 16, t: 14, b: 36 };
  const { X, Y } = pfAxes(svg, 560, 300, P, xmaxData, Math.min(ymin, R.rf * 0.9), ymax, 'Risk (yearly swings)', 'Return (past year)', v => Math.round(v * 100) + '%', v => Math.round(v * 100) + '%');
  // Capital Market Line from the risk-free rate through the tangency (model) mix
  const slope = (tan[1] - R.rf) / Math.max(tan[0], 1e-6), xEnd = Math.min(xmaxData, slope > 0 ? (ymax - R.rf) / slope : xmaxData);
  pfS(svg, 'line', { x1: X(0), y1: Y(R.rf), x2: X(xEnd), y2: Y(R.rf + slope * xEnd), class: 'cml' });
  pfS(svg, 'circle', { cx: X(0), cy: Y(R.rf), r: 5, class: 'rf' });
  pfS(svg, 'circle', { cx: X(tan[0]), cy: Y(tan[1]), r: 7, class: 'tan' });
  pfS(svg, 'circle', { cx: X(you[0]), cy: Y(you[1]), r: 7, class: 'you' });
  const wrap = el('div', { className: 'pf-chart-wrap' });
  wrap.appendChild(pfQHead('Your mix vs. the best mix', ['Higher is more return, further right is more risk, so up and to the left is better.',
    'The green dot is the mix of what you already own with the best past-year Sharpe ratio (tangency portfolio), sitting on the edge of every possible mix (efficient frontier). The blue line (Capital Market Line) runs from a risk-free GIC-like rate through it. If your orange dot is below the line, the same risk could have earned more. Based on the past year only.']));
  wrap.appendChild(svg);
  const leg = el('div', { className: 'pf-chart-leg' });
  [['you', 'Your mix · ' + (you[1] * 100).toFixed(1) + '% return, ' + Math.round(you[0] * 100) + '% risk'], ['tan', 'Best mix · ' + (tan[1] * 100).toFixed(1) + '% return, ' + Math.round(tan[0] * 100) + '% risk'], ['rf', 'Risk-free · ' + (R.rf * 100).toFixed(1) + '%']].forEach(([c, t]) => { const i = el('span', { className: 'pf-lg' }); i.appendChild(el('i', { className: c })); i.appendChild(document.createTextNode(t)); leg.appendChild(i); });
  wrap.appendChild(leg);
  return wrap;
}
function pfSmlChart(R) {
  const pts = R.assets.map(a => { const h = pfHistFor(a.x.h); return { name: a.x.h.sym || a.x.h.name, b: a.bm, y: a.x.h.type === 'crypto' ? (h && h.r ? h.r.reduce((p, x) => p * (1 + (x || 0)), 1) - 1 : null) : (h ? h.y : null) }; }).filter(p => p.y != null);
  if (!pts.length) return null;
  const bmax = Math.min(3, Math.max(2, ...pts.map(p => p.b)) * 1.1), clampY = v => Math.max(-0.6, Math.min(1, v));
  const ys = pts.map(p => clampY(p.y)).concat([R.rf, R.rf + PF_MRP * bmax]);
  const ymin = Math.min(0, ...ys) - 0.05, ymax = Math.max(...ys) + 0.08;
  const svg = pfSvg(560, 300), P = { l: 52, r: 16, t: 14, b: 36 };
  const { X, Y } = pfAxes(svg, 560, 300, P, bmax, ymin, ymax, 'Market risk (beta)', 'Return', v => v.toFixed(1), v => Math.round(v * 100) + '%');
  pfS(svg, 'line', { x1: X(0), y1: Y(R.rf), x2: X(bmax), y2: Y(R.rf + PF_MRP * bmax), class: 'sml' });
  pfS(svg, 'line', { x1: X(1), y1: Y(ymin), x2: X(1), y2: Y(R.rf + PF_MRP), class: 'beta1' });
  pfS(svg, 'text', { x: X(bmax) - 4, y: Y(R.rf + PF_MRP * bmax) - 8, class: 'lbl', 'text-anchor': 'end' }, 'Expected');
  const placed = [];
  pts.slice().sort((a, b) => b.y - a.y).forEach(p => {
    const above = p.y >= R.rf + PF_MRP * p.b, cx = X(Math.max(-0.1, Math.min(p.b, bmax))), cy = Y(clampY(p.y));
    pfS(svg, 'circle', { cx, cy, r: 5, class: above ? 'above' : 'below' });
    let ly = cy + 4; while (placed.some(q => Math.abs(q.x - cx) < 60 && Math.abs(q.y - ly) < 12)) ly += 12; // keep labels apart
    placed.push({ x: cx, y: ly });
    pfS(svg, 'text', { x: cx + 8, y: ly, class: 'lbl' }, p.name + (p.y !== clampY(p.y) ? ' (' + (p.y > 0 ? '+' : '') + Math.round(p.y * 100) + '%)' : ''));
  });
  const wrap = el('div', { className: 'pf-chart-wrap' });
  wrap.appendChild(pfQHead('Did each holding earn enough for its risk?', ['The blue line (security market line) is what CAPM expects an investment to earn for its beta: the risk-free rate plus beta × the market premium. The dashed line marks beta 1, moving in step with the market.',
    'Each dot is what one of your holdings actually returned over the past year. Above the line = did better than expected for its risk; below = did worse. One year is a short window, so treat it as a snapshot.']));
  wrap.appendChild(svg);
  const leg = el('div', { className: 'pf-chart-leg' });
  [['above', 'Beat expectations'], ['below', 'Fell short'], ['sml', 'Expected for the risk (CAPM)']].forEach(([c, t]) => { const i = el('span', { className: 'pf-lg' }); i.appendChild(el('i', { className: c })); i.appendChild(document.createTextNode(t)); leg.appendChild(i); });
  wrap.appendChild(leg);
  return wrap;
}

const PF_ACCTS = ['TFSA', 'RRSP', 'FHSA', 'RESP', 'RRIF', 'LIRA', 'Non-registered', 'Other'];
function pfAcctSelect() { // Dec 1 (Jayden): small pills instead of a dropdown; tap again to clear. Keeps a .value like the old <select>.
  const g = el('div', { className: 'pf-acct-pills' }); g.setAttribute('role', 'radiogroup'); g.setAttribute('aria-label', 'Account');
  let val = '';
  const pills = PF_ACCTS.map(a => {
    const b = el('span', { className: 'chip', text: a }); b.setAttribute('role', 'radio'); b.tabIndex = 0;
    const pick = e => { e.preventDefault(); set(val === a ? '' : a); };
    b.addEventListener('click', pick); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') pick(e); });
    g.appendChild(b); return b;
  });
  const set = v => { val = v; pills.forEach(b => { const on = b.textContent === v; b.classList.toggle('active', on); b.setAttribute('aria-checked', on ? 'true' : 'false'); }); };
  Object.defineProperty(g, 'value', { get: () => val, set });
  set(PF.presetAcct || ''); // "+ Add to TFSA" etc. from the Accounts section
  return g;
}
// The add form opens in a pop-up from the "+ Add" button on the Portfolio tab.
function pfAddModal(type) {
  const old = document.querySelector('.pf-add-overlay'); if (old) old.remove();
  const overlay = el('div', { className: 'info-overlay pf-add-overlay' });
  const box = el('div', { className: 'info-box card-pop pf-add-pop' });
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Add an investment');
  const x = el('button', { className: 'pf-pop-x', text: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Close');
  box.appendChild(x); box.appendChild(pfAddWidget(type));
  overlay.appendChild(box); document.body.appendChild(overlay);
  const onKey = e => { if (e.key === 'Escape') shut(); };
  const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  x.onclick = shut; overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
  document.addEventListener('keydown', onKey);
  const first = box.querySelector('.pf-form input'); if (first && matchMedia('(hover: hover)').matches) first.focus();
}
function pfAdded(h) {
  PF.demo = null; // adding something real leaves the sample
  pfSave(pfLoad().concat(h));
  try { actLog('portfolio', 'add', 'Added ' + pfLabel(h), pfActSub(h), pfValue(h, pfFx()).value || undefined); } catch (e) { /* log is optional */ }
  const o = document.querySelector('.pf-add-overlay'); if (o) o.remove();
  PF.lastAdded = h.sym || h.name || 'it'; pfDraw();
}
// Search pills: each one filters the list (quotes.json) and changes the form to fit that kind of investment.
const PF_ADD_TYPES = [['stock', 'Stocks'], ['etf', 'ETFs'], ['bond', 'Bonds'], ['ipo', 'IPOs'], ['index', 'Indexes'], ['future', 'Futures'], ['option', 'Options'], ['crypto', 'Crypto'], ['cash', 'Cash / GIC']];
const PF_INDEX_FUNDS = { '^GSPC': 'VFV ZSP XUS VOO SPY IVV', '^IXIC': 'QQC ZQQ XQQ QQQ QQQM', '^NDX': 'QQC ZQQ XQQ QQQ QQQM', '^DJI': 'DIA', '^RUT': 'IWM VTWO',
  '^GSPTSE': 'XIC VCN ZCN XIU', '^VIX': 'VXX UVXY', '^FTSE': 'EWU', '^GDAXI': 'EWG', '^FCHI': 'EZU', '^STOXX50E': 'EZU VGK', '^N225': 'EWJ ZJPN', '^HSI': 'FXI KWEB',
  '000001.SS': 'MCHI FXI', '^AXJO': 'EWA', '^KS11': 'EWY', '^NSEI': 'INDA', '^BVSP': 'EWZ', '^MXX': '', '^TNX': 'IEF', '^IRX': 'BIL SGOV', '^TYX': 'TLT', 'DX-Y.NYB': '' };
function pfQType(q, type) {
  const t = q.t || (q.x === 'TSX' || q.x === 'US' ? 's' : '');
  if (type === 'stock') return t === 's';
  if (type === 'etf') return t === 'e' && !q.b;
  if (type === 'bond') return !!q.b;
  if (type === 'ipo') return !!q.ipo;
  if (type === 'index') return t === 'i';
  if (type === 'future') return t === 'f';
  if (type === 'option') return t === 's' || t === 'e';
  return false;
}
function pfAddWidget(type) {
  PF.addType = type || PF.addType || 'stock';
  const T = PF.addType;
  const w = widgetShell('w-span-12 pf-add', 'coin', 'var(--pink-soft)', 'var(--pink-deep)', 'Add an investment');
  const seg = el('div', { className: 'pf-seg pf-pills' });
  const BASIC = ['stock', 'etf', 'crypto', 'cash'], allTypes = PF.moreTypes || !BASIC.includes(T); // Dec 28: four everyday types first, the rest behind "More types"
  PF_ADD_TYPES.filter(([k]) => allTypes || BASIC.includes(k)).forEach(([k, label]) => {
    const b = el('button', { className: 'chip' + (k === T ? ' active' : ''), text: label }); b.type = 'button';
    b.onclick = () => { const nw = pfAddWidget(k); w.replaceWith(nw); const s = nw.querySelector('.pf-search input'); if (s && matchMedia('(hover: hover)').matches) s.focus(); };
    seg.appendChild(b);
  });
  if (!allTypes) { const m = el('button', { className: 'chip', text: 'More types…' }); m.type = 'button'; m.onclick = () => { PF.moreTypes = true; w.replaceWith(pfAddWidget(T)); }; seg.appendChild(m); }
  w.appendChild(seg);
  const form = el('div', { className: 'pf-form' });
  const field = (label, input, hint) => { const f = el('label', { className: 'pf-field' }); f.appendChild(el('span', { text: label })); f.appendChild(input); if (hint) f.appendChild(el('small', { text: hint })); form.appendChild(f); return input; };
  const inp = (type, ph, extra) => { const i = document.createElement('input'); i.type = type; i.placeholder = ph || ''; if (type === 'number') { i.inputMode = 'decimal'; i.step = 'any'; i.min = '0'; } Object.assign(i, extra || {}); return i; };
  const msg = el('p', { className: 'pf-msg' });
  let picked = null;

  if (T === 'cash') {
    const name = field('Name', inp('text', 'e.g. TFSA GIC, savings account'));
    const amt = field('Amount (C$)', inp('number', 'e.g. 5000'));
    const rate = field('Interest rate (% a year, optional)', inp('number', 'e.g. 3.5'));
    const acct = field('Account (optional)', pfAcctSelect());
    const add = el('button', { className: 'gen-btn pf-go', text: 'Add to my portfolio' }); add.type = 'button';
    add.onclick = () => {
      const a = parseFloat(amt.value); if (!(a > 0)) { msg.textContent = 'Enter an amount.'; return; }
      pfAdded({ id: Date.now() + '', type: 'cash', name: name.value.trim() || 'Cash', amount: a, rate: parseFloat(rate.value) || 0, acct: acct.value || undefined });
    };
    w.appendChild(form); w.appendChild(add); w.appendChild(msg); return w;
  }

  // Region filter for stocks, ETFs and bonds
  if (['stock', 'etf', 'bond'].includes(T)) {
    PF.region = PF.region || 'all';
    const rg = el('div', { className: 'pf-region' });
    [['all', 'All'], ['TSX', 'Canada'], ['US', 'U.S.']].forEach(([k, l]) => {
      const b = el('button', { className: 'pf-rg' + (PF.region === k ? ' active' : ''), text: l }); b.type = 'button';
      b.onclick = () => { PF.region = k; [...rg.children].forEach(c => c.classList.toggle('active', c === b)); showSug(true); };
      rg.appendChild(b);
    });
    w.appendChild(rg);
  }

  const INTRO = { stock: 'Over 3,000 Canadian and U.S. companies. Search by symbol or name, or browse the biggest below.',
    etf: 'Funds that hold a basket of investments, like VFV, XEQT or QQQ.', bond: 'Bond funds: steadier income, usually smaller swings than stocks.',
    ipo: 'Companies that listed on U.S. exchanges this year or last, newest first.', index: 'An index tracks a group of stocks. You can’t buy one directly, so pick it to see funds that follow it.',
    future: 'Futures contracts on stock indexes, oil, gold, grains, currencies and more. Your profit or loss is tracked from the price you entered at.',
    option: 'Track an option you hold: pick the stock or ETF it’s on, then add the details.', crypto: 'The top 250 coins, priced live in Canadian dollars.' };
  w.appendChild(el('p', { className: 'pf-add-intro', text: INTRO[T] || '' }));

  const LBL = { stock: 'Stock', etf: 'ETF', bond: 'Bond fund', ipo: 'Recent IPO', index: 'Index', future: 'Futures contract', option: 'Stock or ETF the option is on', crypto: 'Coin' };
  const PH = { stock: 'Search, e.g. RY, Shopify, Apple', etf: 'Search, e.g. VFV, XEQT, QQQ', bond: 'Search, e.g. ZAG, BND, TLT', ipo: 'Search recent IPOs', index: 'Search, e.g. S&P 500, TSX, Nikkei',
    future: 'Search, e.g. oil, gold, S&P 500, corn', option: 'Search, e.g. AAPL, SPY, TD', crypto: 'Search, e.g. Bitcoin or ETH' };
  const search = inp('text', PH[T], { autocomplete: 'off', spellcheck: false });
  const wrap = el('div', { className: 'pf-search' }); wrap.appendChild(search);
  const sug = el('div', { className: 'pf-sug' }); wrap.appendChild(sug);
  const f1 = el('label', { className: 'pf-field pf-field-wide' }); f1.appendChild(el('span', { text: LBL[T] })); f1.appendChild(wrap); form.appendChild(f1);

  // Index: show the funds that follow it
  const funds = el('div', { className: 'pf-funds' }); funds.hidden = true;
  if (T === 'index') form.appendChild(funds);

  // Option details
  let right, strike, exp;
  if (T === 'option') {
    right = document.createElement('select');
    [['C', 'Call (bet it goes up)'], ['P', 'Put (bet it goes down)']].forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; right.appendChild(o); });
    field('Type', right);
    strike = field('Strike price', inp('number', 'e.g. 200'));
    exp = field('Expiry date', inp('date', ''));
  }
  const QL = { future: 'Number of contracts', option: 'Number of contracts', crypto: 'How many coins' };
  const qty = field(QL[T] || 'Number of shares', inp('number', T === 'crypto' ? 'e.g. 0.05' : T === 'future' || T === 'option' ? 'e.g. 1' : 'e.g. 10'),
    T === 'option' ? 'One contract usually covers 100 shares.' : '');
  const CL = { future: 'Price you entered at', option: 'Premium you paid per share', crypto: 'Price you paid per coin (C$)' };
  const cost = field(CL[T] || 'Price you paid per share', inp('number', T === 'future' ? 'required' : 'optional'),
    T === 'future' ? 'Needed to work out your profit or loss.' : T === 'option' ? 'Optional, e.g. 2.50 if you paid $250 for one contract.' : 'Optional. Lets you see how much you’re up or down. Use its own currency.');
  let optNow = null;
  if (T === 'option') optNow = field('Current premium per share (optional)', inp('number', 'leave blank to estimate'), 'Blank = we estimate from the stock price (intrinsic value only, so it may read low).');
  const manual = el('div', { className: 'pf-manual' }); manual.hidden = true;
  const mPrice = inp('number', 'Current price'); const mCur = document.createElement('select');
  ['CAD', 'USD'].forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c === 'CAD' ? 'C$' : 'US$'; mCur.appendChild(o); });
  manual.appendChild(el('small', { text: 'Not in our list, so enter its current price yourself (it won’t update on its own):' }));
  const mr = el('div', { className: 'pf-manual-row' }); mr.appendChild(mPrice); mr.appendChild(mCur); manual.appendChild(mr);
  form.appendChild(manual);
  const acct = field('Account (optional)', pfAcctSelect(), 'Shown next to the holding. Tap again to clear.');
  const prev = el('p', { className: 'pf-preview' });
  const build = () => {
    const q = parseFloat(qty.value); if (!picked || !(q > 0) || picked.type === 'index') return null;
    const h = { ...picked, qty: q, cost: parseFloat(cost.value) || null };
    if (picked.manual) { h.manualPrice = parseFloat(mPrice.value) || null; h.cur = mCur.value; h.x = mCur.value === 'USD' ? 'US' : 'TSX'; }
    if (T === 'option') { h.type = 'option'; h.right = right.value; h.strike = parseFloat(strike.value) || 0; h.exp = exp.value || ''; const n = parseFloat(optNow.value); if (n >= 0 && optNow.value !== '') h.manualPrice = n; }
    return h;
  };
  const preview = () => {
    prev.textContent = ''; const h = build(); if (!h) return;
    if (T === 'option' && !(h.strike > 0)) return;
    const v = pfValue(h, pfFx());
    if (T === 'future') { prev.textContent = 'Controls about ' + pfMoney(v.notional || 0) + ' of ' + h.name + (h.cost ? ' · ' + (v.value >= 0 ? 'up ' : 'down ') + pfMoney(Math.abs(v.value)) + ' so far' : ''); return; }
    if (!(v.value > 0) && T !== 'option') return;
    prev.textContent = 'Worth about ' + pfMoney(v.value) + ' today' + (v.est ? ' (estimate)' : '') + (v.gain != null ? ' · ' + (v.gain >= 0 ? 'up ' : 'down ') + pfMoney(Math.abs(v.gain)) + ' since you bought' : '');
  };
  [qty, cost, mPrice, strike, optNow].filter(Boolean).forEach(i => i.addEventListener('input', preview));
  [mCur, right].filter(Boolean).forEach(i => i.addEventListener('change', preview));

  const regionOk = q => !['stock', 'etf', 'bond'].includes(T) || !PF.region || PF.region === 'all' || q.x === PF.region;
  const browseSort = (a, b) => {
    if (T === 'ipo') return (b.ipo || 0) - (a.ipo || 0) || (b.m || 0) - (a.m || 0);
    if (a.r != null || b.r != null) { if (a.r != null && b.r != null && a.x === b.x) return a.r - b.r; }
    return (b.m || 0) - (a.m || 0) || (a.r ?? 999) - (b.r ?? 999);
  };
  const tag = q => q.x === 'TSX' ? 'TSX' : q.x === 'US' ? 'U.S.' : q.x === 'FUT' ? (q.k ? '×' + q.k.toLocaleString('en-CA') + ' per point' : 'Futures') : 'Index';
  const toOpt = q => ({ key: q.x + q.s, title: q.x === 'IDX' || q.x === 'FUT' ? q.n : q.s, sub: (q.x === 'IDX' || q.x === 'FUT' ? q.s : pfNice(q.n)) + ' · ' + tag(q) + (q.ipo ? ' · IPO ' + q.ipo : ''),
    right: q.x === 'IDX' ? q.p.toLocaleString('en-CA', { maximumFractionDigits: 2 }) : pfMoney(q.p, q.c),
    pick: T === 'index' ? { type: 'index', sym: q.s, name: q.n } : T === 'future' ? { type: 'future', sym: q.s, x: 'FUT', name: q.n, k: q.k, cur: q.c } : { type: 'stock', sym: q.s, x: q.x, name: pfNice(q.n), cur: q.c } });
  const options = () => {
    const t = search.value.trim().toLowerCase();
    if (T === 'crypto') return (PF.coins || []).filter(c => !t || c.symbol.toLowerCase().startsWith(t) || (' ' + c.name.toLowerCase()).includes(' ' + t)).slice(0, t ? 12 : 30)
      .map(c => ({ key: c.id, title: c.symbol.toUpperCase(), sub: c.name, right: pfMoney(c.current_price), pick: { type: 'crypto', cgId: c.id, sym: c.symbol.toUpperCase(), name: c.name, lastPrice: c.current_price } }));
    const qs = ((PF.quotes && PF.quotes.quotes) || []).filter(q => pfQType(q, T) && regionOk(q) && typeof q.p === 'number');
    if (!t) {
      let list = qs.slice().sort(browseSort);
      if (['stock', 'etf', 'bond'].includes(T) && (PF.region || 'all') === 'all') { // mix Canada and U.S. when browsing
        const ca = list.filter(q => q.x === 'TSX'), us = list.filter(q => q.x === 'US'); list = [];
        for (let i = 0; i < Math.max(ca.length, us.length); i++) { if (ca[i]) list.push(ca[i]); if (us[i]) list.push(us[i]); }
      }
      return list.slice(0, 40).map(toOpt);
    }
    const score = q => { const s = q.s.toLowerCase(), n = (q.n || '').toLowerCase(); return s === t ? 0 : s.startsWith(t) ? 1 : n.startsWith(t) ? 2 : (' ' + n).includes(' ' + t) ? 3 : n.includes(t) ? 4 : 9; };
    const usSyms = new Set(qs.filter(q => q.x === 'US').map(q => q.s)), dual = q => q.x === 'TSX' && usSyms.has(q.s) && q.r != null ? 1 : 0;
    return qs.map(q => [score(q), q]).filter(([s]) => s < 9)
      // a company listed in both countries: its Toronto shares come first (Dec 28)
      .sort((a, b) => a[0] - b[0] || (dual(b[1]) - dual(a[1])) || (b[1].m || 0) - (a[1].m || 0) || (a[1].r ?? 999) - (b[1].r ?? 999) || (a[1].x === 'TSX' ? -1 : 1)).slice(0, 25).map(([, q]) => toOpt(q));
  };
  const showSug = keepOpen => {
    if (keepOpen !== true && document.activeElement !== search) return;
    sug.innerHTML = ''; const opts = options(); const t = search.value.trim();
    if (!t && opts.length) sug.appendChild(el('div', { className: 'pf-sug-head', text: T === 'ipo' ? 'Newest listings' : T === 'stock' ? 'Biggest companies' : T === 'crypto' ? 'Biggest coins' : 'Popular' }));
    opts.forEach(o => {
      const b = el('button', { className: 'pf-sug-item' }); b.type = 'button';
      const l = el('span'); l.appendChild(el('b', { text: o.title })); l.appendChild(el('span', { text: ' ' + o.sub })); b.appendChild(l);
      b.appendChild(el('span', { className: 'pf-sug-price', text: o.right }));
      b.onmousedown = e => e.preventDefault();
      b.onclick = () => choose(o);
      sug.appendChild(b);
    });
    if (t && !opts.length) sug.appendChild(el('div', { className: 'pf-sug-head', text: 'No matches in ' + (PF_ADD_TYPES.find(x => x[0] === T) || [, ''])[1] + '. Try another pill.' }));
    if (['stock', 'etf', 'bond', 'ipo'].includes(T) && t && !opts.some(o => o.title.toLowerCase() === t.toLowerCase())) {
      const b = el('button', { className: 'pf-sug-item pf-sug-other' }); b.type = 'button';
      b.textContent = 'Not listed? Add “' + t.toUpperCase() + '” with your own price';
      b.onmousedown = e => e.preventDefault();
      b.onclick = () => { picked = { type: 'stock', sym: t.toUpperCase(), x: 'OTHER', name: t.toUpperCase(), manual: true }; sug.innerHTML = ''; manual.hidden = false; mPrice.focus(); };
      sug.appendChild(b);
    }
  };
  const choose = o => {
    picked = o.pick; search.value = o.title + ' · ' + (T === 'index' || T === 'future' ? o.pick.sym : (o.pick.name || '')); sug.innerHTML = ''; manual.hidden = true;
    if (T === 'index') {
      funds.innerHTML = ''; funds.hidden = false;
      const list = (PF_INDEX_FUNDS[o.pick.sym] || '').split(' ').filter(Boolean)
        .map(s => ((PF.quotes && PF.quotes.quotes) || []).find(q => q.s === s && (q.t === 'e' || !q.t))).filter(Boolean);
      funds.appendChild(el('small', { text: list.length ? 'You can’t buy an index itself. Funds that follow ' + o.pick.name + ':' : 'No fund in our list follows this index closely.' }));
      const row = el('div', { className: 'pf-fund-row' });
      list.forEach(q => {
        const b = el('button', { className: 'chip', text: q.s + ' · ' + pfMoney(q.p, q.c) }); b.type = 'button'; b.title = pfNice(q.n);
        b.onclick = () => { picked = { type: 'stock', sym: q.s, x: q.x, name: pfNice(q.n), cur: q.c }; [...row.children].forEach(c => c.classList.toggle('active', c === b)); search.value = q.s + ' · ' + pfNice(q.n); qty.focus(); preview(); };
        row.appendChild(b);
      });
      funds.appendChild(row); return;
    }
    (T === 'option' ? strike : qty).focus(); preview();
  };
  search.addEventListener('input', () => { picked = null; manual.hidden = true; funds.hidden = true; showSug(true); });
  search.addEventListener('focus', () => showSug(true));
  search.addEventListener('click', () => { if (!sug.children.length) showSug(true); });
  search.addEventListener('blur', () => setTimeout(() => { sug.innerHTML = ''; }, 150));

  const add = el('button', { className: 'gen-btn pf-go', text: 'Add to my portfolio' }); add.type = 'button';
  add.onclick = () => {
    if (!picked) { msg.textContent = 'Pick one from the list as you type.'; search.focus(); return; }
    if (picked.type === 'index') { msg.textContent = 'Pick one of the funds that follow this index.'; return; }
    const q = parseFloat(qty.value); if (!(q > 0)) { msg.textContent = 'Enter how many you own.'; qty.focus(); return; }
    if (picked.manual && !(parseFloat(mPrice.value) > 0)) { msg.textContent = 'Enter its current price.'; mPrice.focus(); return; }
    if (T === 'future' && !(parseFloat(cost.value) > 0)) { msg.textContent = 'Enter the price you entered at.'; cost.focus(); return; }
    if (T === 'option' && !(parseFloat(strike.value) > 0)) { msg.textContent = 'Enter the strike price.'; strike.focus(); return; }
    const h = build(); h.id = Date.now() + ''; delete h.manual;
    if (T === 'option') h.name = (h.right === 'P' ? 'Put' : 'Call') + ' · $' + h.strike + ' strike' + (h.exp ? ' · expires ' + new Date(h.exp + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' }) : '') + ' · on ' + picked.name;
    if (acct.value) h.acct = acct.value;
    pfAdded(h);
  };
  if (T !== 'crypto' && !(PF.quotes && PF.quotes.quotes && PF.quotes.quotes.length)) msg.textContent = 'The list is still loading. You can still add a stock with your own price.';
  if (T === 'crypto' && !(PF.coins && PF.coins.length)) msg.textContent = 'Couldn’t reach CoinGecko just now. Try again in a minute.';
  w.appendChild(form); w.appendChild(prev); w.appendChild(add); w.appendChild(msg);
  return w;
}

// Why TDS tab — a plain-language explainer of the project (static, no data file).
function renderWhy() {
  dateline.textContent = 'Why TDS · what this is, who it’s for and how it works';
  mainPanel.innerHTML = '';
  const card = (span, icon, bg, fg, title) => { const w = widgetShell(span, icon, bg, fg, title); mainPanel.appendChild(w); return w; };
  const para = (w, t) => w.appendChild(el('p', { className: 'item-summary why-p', text: t }));
  const rows = plainRows;

  const intro = card('w-span-12', 'signal', 'var(--sky-soft)', 'var(--sky)', 'What is The Daily Signal?');
  para(intro, 'The Daily Signal is a free daily briefing on markets, crypto and the news, written for Canadians who don’t work in finance. Financial news is loud, full of jargon and easy to tune out. TDS cuts it down to what moved, why it matters and where to read more, in plain language and on one simple page.');

  const build = card('w-span-12', 'lightbulb', 'var(--pink-soft)', 'var(--pink-deep)', 'Behind the build');
  para(build, 'TDS was designed and built by Jayden Grignon, one module at a time: first the daily briefing, then live updates, then the Canadian focus, then the Portfolio Visualizer. Prices and headlines come from public data feeds that update automatically, and the written analysis is researched with Claude, an AI assistant, then published to the site. The whole project is open on GitHub.');
  const link = el('a', { href: 'https://github.com/grignonjayden/The-Daily-Signal', text: 'See the project on GitHub ↗' });
  link.className = 'why-link';
  build.appendChild(link);

  const who = card('w-span-6', 'people', 'var(--lavender-soft)', 'var(--lavender)', 'Who it’s for');
  rows(who, [
    ['Curious beginners', 'You want to know what’s going on with the economy without learning a new vocabulary first.', 'var(--lavender)'],
    ['Busy people', 'Two minutes in the morning or after work gets you the main points of the day.', 'var(--lavender)'],
    ['Canadians', 'TSX, the loonie, gas prices, the Bank of Canada and Ottawa’s decisions all get their own space.', '#D52B1E']
  ]);

  const fresh = card('w-span-6', 'pulse', 'var(--mint-soft)', 'var(--mint-deep)', 'How it stays fresh');
  rows(fresh, [
    ['Prices', 'Stock and crypto prices refresh every few minutes on their own.', 'var(--mint)'],
    ['Headlines', 'The News tab checks for new stories every few minutes and drops old ones.', 'var(--mint)'],
    ['The big picture', 'Themes and explanations are written for each trading day. If a write-up gets too old, TDS hides it and shows live numbers only.', 'var(--mint)'],
    ['Canada stats', 'Gas prices, rates and other Canadian numbers update daily from official sources.', 'var(--mint)']
  ]);

  const tabs = card('w-span-12', 'frontpage', 'var(--peach-soft)', 'var(--lavender)', 'What each tab does');
  rows(tabs, [
    ['Markets', 'How stocks did today, which sectors led, the biggest movers and the themes behind them.', '#1E9E5A'],
    ['Crypto', 'Bitcoin, Ethereum and the rest of the top 100, with live prices and the day’s biggest swings.', '#F2930F'],
    ['News', 'Only stories that can affect your investments or money decisions, from established newsrooms: Canadian financial news, U.S. news and what it could mean for Canadian portfolios, and world news that reaches Canada. Also Industry Moves from Ottawa (federal decisions that shake up one industry), Canada’s Economic Policy (interest rates, budgets and taxes) and official releases, each linked to the original story. Controversial in Canada covers the money and policy stories people are arguing about.', '#2F63D6'],
    ['Canada', 'Everyday Canadian numbers, like gas, interest rates and groceries, with their sources.', '#D52B1E'],
    ['Benefits', 'Answer a few questions to see which government benefits you may qualify for, plus the payment dates.', '#0F8B8D'],
    ['Portfolio', 'See what you own in plain numbers: what it’s worth, why it moved, how risky it is and which news could reach it. You can try it with a sample portfolio.', '#7B4FB8']
  ]);

  const rules = card('w-span-6', 'shield', 'var(--sky-soft)', 'var(--sky)', 'Ground rules');
  rows(rules, [
    ['Real sources only', 'Every number and story links back to where it came from, so you can check it yourself.', 'var(--sky)'],
    ['Plain language', 'If a term needs explaining, the “What does this mean?” buttons explain it.', 'var(--sky)'],
    ['Facts kept apart from opinions', 'Updates follow a writing guide built on the Canadian Securities Course and the CFA Level I curriculum: facts come with sources, views are labelled as views, and moves are given with their time period, never hyped.', 'var(--sky)'],
    ['Not investment advice', 'TDS explains what happened. It never tells you what to buy or sell.', 'var(--sky)']
  ]);

  const learn = card('w-span-12', 'maple', 'var(--pink-soft)', 'var(--pink-deep)', 'Go to the source: three sites every Canadian should know');
  para(learn, 'Most of the numbers on TDS start on three free government websites. News stories usually quote these sites, but learning to use them yourself means you can check a headline, look up numbers for your own province, and find out what a decision means for you without waiting for someone to explain it.');
  rows(learn, [
    ['Statistics Canada · statcan.gc.ca', 'Canada’s official numbers on prices, jobs, wages, housing and population. Look up inflation or unemployment for your own province or city, compare your rent or grocery costs to the national picture, and see the real figure behind a headline. The Daily (its morning release page) shows what came out today in plain summaries.', '#D52B1E', 'https://www.statcan.gc.ca/en/start'],
    ['Government of Canada · canada.ca', 'Where Ottawa announces budgets, programs and decisions first, before anyone summarizes them. It is also where you find benefits and credits you may qualify for, like the GST/HST credit, the Canada Child Benefit or programs for first-time home buyers, and where you manage your taxes with the CRA.', '#D52B1E', 'https://www.canada.ca/en.html'],
    ['Bank of Canada · bankofcanada.ca', 'The Bank sets the interest rate that moves mortgages, car loans, lines of credit and savings rates, eight times a year. Its site explains each decision in plain language and has handy free tools, like an inflation calculator (what $100 from years ago is worth today) and daily exchange rates for the loonie.', '#D52B1E', 'https://www.bankofcanada.ca/']
  ]);

}

// ---------- Profile (Dec 9, 2026, Jayden: desktop profile button with initials) ----------
// Personal details live only in this browser (localStorage 'tds-profile'); nothing is sent anywhere.
const PR_KEY = 'tds-profile';
const PR_COLORS = ['#1C2E52', '#D9722C', '#4B2E6B', '#0F8B8D', '#5A5D68'];
// Dec 14 (Jayden): profile trimmed to name, email, avatar and investing profile; older saved address/DOB/phone/work fields are dropped on load.
const PR_DROPPED = ['dob', 'phone', 'street', 'unit', 'city', 'province', 'postal', 'country', 'employment', 'occupation', 'employer'];
function prLoad() { try { const p = JSON.parse(localStorage.getItem(PR_KEY)) || {}; if (PR_DROPPED.some(k => k in p)) { PR_DROPPED.forEach(k => delete p[k]); prSave(p); } return p; } catch (e) { return {}; } }
function prSave(p) { try { localStorage.setItem(PR_KEY, JSON.stringify(p)); return true; } catch (e) { return false; } }
function prInitials(p) {
  const f = (p.first || p.preferred || '').trim(), l = (p.last || '').trim();
  return ((f[0] || '') + (l[0] || '')).toUpperCase();
}
const PR_PERSON = 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z';
function prFillAvatar(node, p) {
  node.innerHTML = ''; node.style.background = p.color || PR_COLORS[0];
  const ini = prInitials(p);
  if (ini) node.textContent = ini; else node.appendChild(svgIcon(PR_PERSON));
}
function prRenderButton() {
  const b = document.getElementById('profileTop'); if (!b) return;
  const p = prLoad(); prFillAvatar(b, p);
  const nm = [p.first, p.last].filter(Boolean).join(' ');
  b.title = nm ? 'Your profile · ' + nm : 'Your profile';
  b.classList.toggle('active', activeTab === 'profile');
  b.onclick = () => switchTab(activeTab === 'profile' ? 'markets' : 'profile');
}
const PR_SECTIONS = [
  ['Personal details', [
    ['first', 'First name'], ['last', 'Last name'], ['preferred', 'Preferred name', { hint: 'optional' }],
    ['pronouns', 'Pronouns', { hint: 'optional' }], ['email', 'Email', { type: 'email', auto: 'email', hint: 'optional' }],
  ]],
  ['Investing profile', [
    ['experience', 'Investing experience', { options: ['', 'New to investing', 'Some experience', 'Experienced'] }],
    ['risk', 'Comfort with risk', { options: ['', 'Low: protect what I have', 'Medium: some ups and downs', 'High: big swings are OK'] }],
    ['goal', 'Main goal', { options: ['', 'Retirement', 'Buy a home', 'Emergency fund', 'Education', 'Grow my wealth', 'Steady income'] }],
    ['horizon', 'Time horizon', { options: ['', 'Under 3 years', '3–10 years', '10+ years'] }],
    ['accounts', 'Accounts you have', { pills: ['TFSA', 'RRSP', 'FHSA', 'RESP', 'RRIF', 'LIRA', 'Non-registered'] }],
  ]],
];
function renderProfile() {
  dateline.textContent = 'Your profile · saved on this device only';
  mainPanel.innerHTML = '';
  const p = prLoad();
  const card = widgetShell('w-span-12', 'people', 'var(--mint-soft)', 'var(--mint-deep)', 'Your profile');
  card.classList.add('pf-add');
  const head = el('div', { className: 'pr-head' });
  const av = el('div', { className: 'pr-av' }); prFillAvatar(av, p); head.appendChild(av);
  const hl = el('div');
  const nameEl = el('p', { className: 'pr-name', text: [p.preferred || p.first, p.last].filter(Boolean).join(' ') || 'Add your details' });
  hl.appendChild(nameEl);
  hl.appendChild(el('p', { className: 'pr-sub', text: p.email || 'Your initials show on the profile button at the top.' }));
  head.appendChild(hl); card.appendChild(head);

  // Avatar colour
  const colSec = el('div', { className: 'pr-sec' }); colSec.appendChild(el('h3', { text: 'Avatar colour' }));
  const cols = el('div', { className: 'pr-colors' });
  PR_COLORS.forEach(c => { const b = el('button', { className: 'pr-col' + ((p.color || PR_COLORS[0]) === c ? ' on' : '') }); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', 'Colour ' + c);
    b.onclick = () => { p.color = c; [...cols.children].forEach(x => x.classList.toggle('on', x === b)); prFillAvatar(av, collect()); }; cols.appendChild(b); });
  colSec.appendChild(cols); card.appendChild(colSec);

  const inputs = {}, pillSel = new Set(p.accounts || []);
  PR_SECTIONS.forEach(([title, fields]) => {
    const sec = el('div', { className: 'pr-sec' }); sec.appendChild(el('h3', { text: title }));
    const form = el('div', { className: 'pf-form' });
    fields.forEach(([k, label, o = {}]) => {
      const f = el('label', { className: 'pf-field' + (o.wide || o.pills ? ' pf-field-wide' : '') });
      const lab = el('span', { text: label }); if (o.hint) lab.appendChild(el('small', { text: ' · ' + o.hint })); f.appendChild(lab);
      if (o.pills) {
        const wrap = el('div', { className: 'pf-acct-pills' });
        o.pills.forEach(t => { const c = el('span', { className: 'chip' + (pillSel.has(t) ? ' active' : ''), text: t }); c.setAttribute('role', 'button'); c.tabIndex = 0;
          const tog = () => { pillSel.has(t) ? pillSel.delete(t) : pillSel.add(t); c.classList.toggle('active', pillSel.has(t)); };
          c.onclick = tog; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } }; wrap.appendChild(c); });
        f.appendChild(wrap);
      } else if (o.options) {
        const sel = el('select'); o.options.forEach(v => { const op = el('option', { text: v || 'Choose…' }); op.value = v; sel.appendChild(op); });
        sel.value = p[k] || ''; inputs[k] = sel; f.appendChild(sel);
      } else {
        const inp = el('input'); inp.type = o.type || 'text'; if (o.auto) inp.autocomplete = o.auto; if (o.ph) inp.placeholder = o.ph;
        inp.value = p[k] != null ? p[k] : (o.def || ''); inputs[k] = inp; f.appendChild(inp);
        if (k === 'first' || k === 'last' || k === 'preferred') inp.oninput = () => prFillAvatar(av, collect());
      }
      form.appendChild(f);
    });
    sec.appendChild(form); card.appendChild(sec);
  });

  function collect() {
    const out = { color: p.color || PR_COLORS[0] };
    Object.keys(inputs).forEach(k => { out[k] = inputs[k].value.trim(); });
    out.accounts = [...pillSel];
    return out;
  }
  const msg = el('p', { className: 'pf-msg' });
  const actions = el('div', { className: 'pr-actions' });
  const save = el('button', { className: 'gen-btn', text: 'Save changes' }); save.type = 'button';
  save.onclick = () => {
    const d = collect(), bad = [];
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) bad.push('email');
    Object.values(inputs).forEach(i => i.parentNode.classList.remove('pr-bad'));
    if (bad.length) { bad.forEach(k => inputs[k].parentNode.classList.add('pr-bad')); msg.textContent = 'Please check: ' + bad.map(k => ({ postal: 'postal code (like A1A 1A1)', email: 'email', phone: 'phone number (10 digits)' })[k]).join(', ') + '.'; return; }
    if (d.phone) { const dg = d.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); if (dg.length === 10) d.phone = '(' + dg.slice(0, 3) + ') ' + dg.slice(3, 6) + '-' + dg.slice(6); }
    d.updated = Date.now();
    if (!prSave(d)) { msg.textContent = 'Couldn’t save. Your browser may be blocking storage for this site.'; return; }
    Object.assign(p, d); prRenderButton();
    nameEl.textContent = [d.preferred || d.first, d.last].filter(Boolean).join(' ') || 'Add your details';
    hl.lastChild.textContent = d.email || 'Your initials show on the profile button at the top.';
    msg.textContent = 'Saved on this device · ' + new Date().toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' });
  };
  let armed = false;
  const clr = el('button', { className: 'info-btn', text: 'Clear my profile' }); clr.type = 'button';
  clr.onclick = () => {
    if (!armed) { armed = true; clr.textContent = 'Tap again to clear'; setTimeout(() => { armed = false; clr.textContent = 'Clear my profile'; }, 4000); return; }
    try { localStorage.removeItem(PR_KEY); } catch (e) { /* ignore */ }
    prRenderButton(); renderProfile();
  };
  actions.appendChild(save); actions.appendChild(clr); card.appendChild(actions); card.appendChild(msg);
  if (p.updated) msg.textContent = 'Last saved ' + new Date(p.updated).toLocaleString('en-CA', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  mainPanel.appendChild(card);
  setPageNotes(el('p', { text: 'Your profile is saved only in this browser on this device. It is never sent to TDS or anyone else, and clearing your browser data erases it. TDS will never ask for your SIN or bank, card or account numbers.' }));
}

// ---------- Refresh without redrawing (Dec 28) ----------
// On a refresh the tab is built off-screen, then compared card by card. Cards that didn't change are left alone,
// so nothing flashes, scroll and focus stay put, and photos don't reload.
const AGE_TEXT = '.live-updated, .news-time'; // "3 min ago" text: updated in place, never a reason to swap a card
function cardSig(node) {
  if (node.nodeType !== 1) return node.textContent;
  const c = node.cloneNode(true); c.querySelectorAll(AGE_TEXT).forEach(n => { n.textContent = ''; });
  return c.outerHTML;
}
function stampCards() { [...mainPanel.children].forEach(n => { n._sig = cardSig(n); }); }
const cardKey = n => { const h = n.querySelector('h2'); return h ? 'h:' + h.textContent : 'c:' + n.className; };
const FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex="0"]';
function swapCard(old, next) {
  const at = old.contains(document.activeElement) ? [old, ...old.querySelectorAll(FOCUSABLE)].indexOf(document.activeElement) : -1;
  if (old.classList.contains('price-board') && next.classList.contains('price-board')) flashChanges(old, next);
  old.replaceWith(next);
  if (at >= 0) { const f = [next, ...next.querySelectorAll(FOCUSABLE)][at]; if (f) f.focus({ preventScroll: true }); }
}
// Briefly highlights rows whose price moved since the last refresh.
function flashChanges(old, next) {
  const read = r => r.querySelector('.pb-price, .pb-pct').textContent, was = {};
  old.querySelectorAll('.pb-row').forEach(r => { was[r.querySelector('.pb-name').textContent] = read(r); });
  next.querySelectorAll('.pb-row').forEach(r => { const w = was[r.querySelector('.pb-name').textContent]; if (w && w !== read(r)) r.classList.add('changed'); });
}
function refreshTab(key) {
  const live = mainPanel, cfg = TAB_CONFIG[key], next = document.createElement('div');
  mainPanel = next;
  try { cfg.draw(cfg.data, todayKey()); stampCards(); } finally { mainPanel = live; }
  live.classList.add('no-enter');
  const pool = [...live.children]; let cursor = live.firstElementChild;
  [...next.children].forEach(n => {
    const i = pool.findIndex(o => cardKey(o) === cardKey(n)), old = i >= 0 ? pool.splice(i, 1)[0] : null;
    let node = n;
    if (old && old._sig === n._sig) {
      node = old;
      const a = old.querySelectorAll(AGE_TEXT), b = n.querySelectorAll(AGE_TEXT);
      if (a.length === b.length) a.forEach((x, k) => { if (x.textContent !== b[k].textContent) x.replaceChildren(...b[k].childNodes); });
    } else if (old) { if (cursor === old) cursor = n; swapCard(old, n); }
    if (node === cursor) cursor = node.nextElementSibling; else live.insertBefore(node, cursor);
  });
  pool.forEach(o => o.remove());
}
// Full draw (first view or a tab switch).
const drawn = draw => ({ draw, render: (d, k) => { draw(d, k); stampCards(); } });
// Redraws the open tab with fresh numbers. Pages that hold typing or don't show live prices are left alone.
let quietRefresh = false;
function refreshOpenTab() {
  if (!(generatedToday || tabSwitched)) return;
  if (TAB_CONFIG[activeTab].draw) return refreshTab(activeTab);
  if (!['portfolio', 'watchlist', 'networth'].includes(activeTab)) return;
  const f = document.activeElement;
  if (f && mainPanel.contains(f) && /^(INPUT|SELECT|TEXTAREA)$/.test(f.tagName)) return;
  mainPanel.classList.add('no-enter');
  quietRefresh = true; try { TAB_CONFIG[activeTab].render(); } finally { quietRefresh = false; }
}
// ---------- Calculator (Dec 31, Jayden): savings, loan and mortgage maths. Its own tab and phone-bar button since Jan 2. Nothing typed here is saved unless you add it to your portfolio. ----------
const CALC = { mode: 'save', save: { start: 1000, add: 200, rate: 4, years: 10, grow: 0 }, loan: { amount: 20000, rate: 7, years: 5, extra: 0 }, mort: { amount: 400000, rate: 5, years: 25, extra: 0 } };
const CALC_INFLATION = 0.02; // the Bank of Canada's inflation target
// Savings: money goes in at the end of each month; the yearly rate is what you'd actually earn over a year.
function calcSave({ start, add, rate, years, grow }) {
  const i = Math.pow(1 + rate / 100, 1 / 12) - 1; let bal = start, put = start;
  for (let m = 0; m < Math.round(years * 12); m++) { const a = add * Math.pow(1 + grow / 100, Math.floor(m / 12)); bal = bal * (1 + i) + a; put += a; }
  return { end: bal, put, earned: bal - put, today: bal / Math.pow(1 + CALC_INFLATION, years) };
}
// Loans compound monthly; Canadian fixed-rate mortgages compound twice a year.
function calcLoan({ amount, rate, years, extra }, mortgage) {
  const r = rate / 100, i = mortgage ? Math.pow(1 + r / 2, 1 / 6) - 1 : r / 12, n = Math.round(years * 12);
  const pay = i ? amount * i / (1 - Math.pow(1 + i, -n)) : amount / n;
  const run = p => { let b = amount, cost = 0, m = 0; while (b > 0.005 && m < n) { const c = b * i; cost += c; b = b + c - p; m++; } return { cost, months: m }; };
  const base = run(pay), fast = extra > 0 ? run(pay + extra) : null;
  return { i, n, pay, interest: base.cost, fast, saved: fast ? base.cost - fast.cost : 0, sooner: fast ? n - fast.months : 0 };
}
// Savings → Portfolio: adds what you have today (the starting amount), never the projected total.
function calcAddCash(v, done) {
  const overlay = el('div', { className: 'info-overlay' }), box = el('div', { className: 'info-box card-pop pf-add-pop pf-add nw-pop' });
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Add to my portfolio');
  const x = el('button', { className: 'pf-pop-x', text: '×' }); x.type = 'button'; x.setAttribute('aria-label', 'Close'); box.appendChild(x);
  box.appendChild(el('h2', { text: 'Add to my portfolio' }));
  box.appendChild(el('p', { className: 'item-summary', text: 'This adds the money you have now, not the future total.' }));
  const form = el('div', { className: 'pf-form' }), field = (t, n) => { const f = el('label', { className: 'pf-field', text: t }); f.appendChild(n); form.appendChild(f); return n; };
  const name = field('Name', el('input')); name.value = 'Savings'; name.maxLength = 40;
  const amt = field('Amount now (C$)', el('input')); amt.type = 'number'; amt.inputMode = 'decimal'; amt.min = '0'; amt.step = 'any'; amt.value = v.start;
  const rate = field('Yearly interest (%)', el('input')); rate.type = 'number'; rate.inputMode = 'decimal'; rate.min = '0'; rate.step = 'any'; rate.value = v.rate;
  const acct = field('Account (optional)', el('select')); ['', 'TFSA', 'RRSP', 'FHSA', 'RESP', 'RRIF', 'LIRA', 'Non-registered', 'Other'].forEach(a => { const o = el('option', { text: a || 'None' }); o.value = a; acct.appendChild(o); });
  box.appendChild(form); const msg = el('p', { className: 'pf-msg' }); box.appendChild(msg);
  const save = el('button', { className: 'gen-btn', text: 'Add' }); save.type = 'button'; box.appendChild(save);
  const onKey = e => { if (e.key === 'Escape') shut(); else if (e.key === 'Enter' && e.target.tagName === 'INPUT') save.click(); };
  const shut = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
  save.onclick = () => {
    const a = parseFloat(amt.value); if (!(a > 0)) { msg.textContent = 'Enter an amount above 0.'; amt.focus(); return; }
    const h = { id: Date.now() + '', type: 'cash', name: name.value.trim() || 'Savings', amount: a, rate: Math.max(0, parseFloat(rate.value) || 0), acct: acct.value || undefined };
    pfSave(pfLoad().concat(h)); actLog('portfolio', 'add', 'Added ' + pfLabel(h), pfActSub(h), a); shut(); done(h.name);
  };
  x.onclick = shut; overlay.addEventListener('click', e => { if (e.target === overlay) shut(); }); document.addEventListener('keydown', onKey);
  overlay.appendChild(box); document.body.appendChild(overlay);
}
function renderCalculator() {
  dateline.textContent = 'Calculator · what saving or borrowing adds up to';
  mainPanel.innerHTML = '';
  const card = widgetShell('w-span-12', 'coin', 'var(--mint-soft)', 'var(--mint-deep)', 'Calculator');
  const chips = el('div', { className: 'pg-chips' }), form = el('div', { className: 'pf-add pf-form' }), out = el('div', { className: 'calc-out' });
  out.setAttribute('aria-live', 'polite'); form.style.margin = '14px 0 22px'; form.style.gridTemplateColumns = 'repeat(auto-fit, minmax(140px, 1fr))';
  const FIELDS = {
    save: [['start', 'Starting amount (C$)', 1e9], ['add', 'Added each month (C$)', 1e7], ['rate', 'Yearly return (%)', 30], ['years', 'Years', 60], ['grow', 'Yearly raise to monthly (%)', 30]],
    loan: [['amount', 'Amount borrowed (C$)', 1e9], ['rate', 'Yearly rate (%)', 60], ['years', 'Years to pay it off', 40], ['extra', 'Extra each month (C$)', 1e7]]
  };
  FIELDS.mort = FIELDS.loan;
  const yrs = m => { const y = Math.floor(m / 12), r = m % 12; return [y ? y + (y === 1 ? ' year' : ' years') : '', r ? r + (r === 1 ? ' month' : ' months') : ''].filter(Boolean).join(' ') || '0 months'; };
  let mathOpen = false;
  const draw = () => {
    out.innerHTML = '';
    const mode = CALC.mode, v = CALC[mode];
    const bad = FIELDS[mode].find(([k, , max]) => !isFinite(v[k]) || v[k] < 0 || v[k] > max || (k === 'years' && v[k] < 1));
    if (bad) { out.appendChild(el('p', { className: 'pg-empty', text: bad[1].replace(/ \(.*\)/, '') + ' should be ' + (bad[0] === 'years' ? 'from 1 to ' : 'between 0 and ') + bad[2].toLocaleString('en-CA') + '.' })); return; }
    const big = (t, s) => { out.appendChild(el('div', { className: 'pg-big', text: t })); out.appendChild(el('div', { className: 'pg-sub', text: s })); };
    const bars = parts => { const b = el('div', { className: 'nw-bar' }); b.style.margin = '18px 0 6px'; b.setAttribute('aria-hidden', 'true'); parts.filter(p => p[1] > 0).forEach(p => { const s = el('span'); s.style.flex = String(p[1]); s.style.background = p[2]; b.appendChild(s); }); if (b.firstChild) out.appendChild(b); };
    const rows = list => { const t = el('div', { className: 'pg-table' }); list.forEach(([a, b, col]) => { const r = el('div', { className: 'pg-row' }); if (col) { const d = el('span', { className: 'pf-dot' }); d.style.background = col; r.appendChild(d); } const m = el('div', { className: 'pg-main' }); m.appendChild(el('div', { className: 'pg-t', text: a })); r.appendChild(m); const x = el('div', { className: 'pg-r' }); x.appendChild(el('div', { className: 'pg-v', text: b })); r.appendChild(x); t.appendChild(r); }); out.appendChild(t); };
    const BLUE = '#2F63D6', ORANGE = '#D9722C'; let math;
    if (mode === 'save') {
      const r = calcSave(v);
      big(pfMoney(r.end), 'after ' + yrs(Math.round(v.years * 12)));
      bars([['', r.put, BLUE], ['', r.earned, ORANGE]]);
      rows([['You put in', pfMoney(r.put), BLUE], ['Growth', pfMoney(r.earned), ORANGE], ['Worth in today’s money', 'about ' + pfMoney(r.today)]]);
      math = ['Each month: balance × (1 + yearly return)^(1/12) + what you add', 'Money goes in at the end of each month. Today’s money = final amount ÷ 1.02^years, using the Bank of Canada’s 2% inflation target. Taxes and fees aren’t included, and real returns move around from year to year.'];
    } else {
      const mt = mode === 'mort', r = calcLoan(v, mt);
      big(pfMoney(r.pay), 'a month for ' + yrs(r.n));
      bars([['', v.amount, BLUE], ['', r.interest, ORANGE]]);
      const list = [['You borrow', pfMoney(v.amount), BLUE], ['Interest', pfMoney(r.interest), ORANGE], ['Total paid back', pfMoney(v.amount + r.interest)]];
      if (r.fast) list.push(['Paid off sooner with the extra', yrs(r.sooner)], ['Interest saved', pfMoney(r.saved)]);
      rows(list);
      math = ['Payment = amount × i ÷ (1 − (1 + i)^−n)', 'i = the monthly rate (' + (r.i * 100).toFixed(4) + '%), n = the number of payments (' + r.n + '). ' + (mt ? 'Fixed-rate mortgages in Canada compound twice a year, so i = (1 + rate ÷ 2)^(1/6) − 1. This keeps one rate the whole way; yours can change when you renew.' : 'This assumes a fixed rate that compounds monthly.') + ' Fees and insurance aren’t included.'];
    }
    const more = el('div', { className: 'pf-more' }), btn = el('button', { className: 'info-btn' }), body = el('div');
    btn.type = 'button'; body.appendChild(el('p', { className: 'pf-formula', text: math[0] })); body.appendChild(el('p', { className: 'item-summary', text: math[1] }));
    const sync = () => { body.hidden = !mathOpen; btn.textContent = mathOpen ? 'Hide the math' : 'Show the math'; btn.setAttribute('aria-expanded', String(mathOpen)); };
    btn.onclick = () => { mathOpen = !mathOpen; sync(); }; sync(); more.appendChild(btn); more.appendChild(body);
    const add = el('button', { className: 'gen-btn', text: mode === 'save' ? 'Add to my portfolio' : 'Add to my net worth' }), said = el('p', { className: 'pf-msg' }); add.type = 'button'; add.style.marginTop = '18px';
    const done = (nm, page, t) => { said.textContent = '✓ Added ' + nm + '. '; const go = el('button', { className: 'info-btn', text: t }); go.type = 'button'; go.onclick = () => switchTab(page); said.appendChild(go); };
    add.onclick = () => mode === 'save' ? calcAddCash(v, nm => done(nm, 'portfolio', 'See portfolio'))
      : nwModal('debt', null, { type: mode === 'mort' ? 'mortgage' : 'otherD', amount: v.amount, done: nm => done(nm, 'networth', 'See net worth') });
    out.appendChild(add); out.appendChild(said); out.appendChild(more);
  };
  const setup = () => {
    chips.innerHTML = ''; form.innerHTML = '';
    [['save', 'Savings'], ['loan', 'Loan'], ['mort', 'Mortgage']].forEach(([k, t]) => { const c = el('button', { className: 'chip' + (CALC.mode === k ? ' active' : ''), text: t }); c.type = 'button'; c.setAttribute('aria-pressed', String(CALC.mode === k)); c.onclick = () => { CALC.mode = k; setup(); }; chips.appendChild(c); });
    FIELDS[CALC.mode].forEach(([k, t, max]) => {
      const f = el('label', { className: 'pf-field', text: t }), n = el('input'); n.type = 'number'; n.inputMode = 'decimal'; n.min = k === 'years' ? '1' : '0'; n.max = String(max); n.step = 'any'; n.value = CALC[CALC.mode][k];
      n.oninput = () => { CALC[CALC.mode][k] = n.value === '' ? (n.validity.badInput ? NaN : 0) : +n.value; draw(); }; f.appendChild(n); form.appendChild(f);
    });
    draw();
  };
  setup();
  card.appendChild(chips); card.appendChild(form); card.appendChild(out); mainPanel.appendChild(card);
  const foot = el('div', { className: 'pf-foot' }); foot.appendChild(el('p', { text: 'The Calculator shows estimates from the numbers you type, to help you learn. The starting numbers are examples, not current rates or advice. Nothing you type there is saved unless you add it to your portfolio.' })); setPageNotes(foot);
}

const TAB_CONFIG = {
  markets: { label: 'Markets', icon: 'pulse', color: '#1E9E5A', data: TODAYS_BRIEFING, ...drawn(renderBriefing) },
  crypto: { label: 'Crypto', icon: 'bitcoin', color: '#F2930F', data: TODAYS_CRYPTO, ...drawn(renderCrypto) },
  news: { label: 'News', icon: 'frontpage', color: '#2F63D6', data: TODAYS_NEWS, ...drawn(renderNews) },
  canada: { label: 'Canada', icon: 'maple', color: '#D52B1E', data: TODAYS_CANADA, ...drawn(renderCanada) },
  government: { label: 'Industry Moves from Ottawa', icon: 'parliament', color: '#7B4FB8', data: TODAYS_GOV, render: (d, k) => TAB_CONFIG.news.render(TAB_CONFIG.news.data, k), hidden: true }, // shown inside News
  benefits: { label: 'Benefits', icon: 'parliament', color: '#0F8B8D', data: {}, render: renderBenefits, isStatic: true }, // Dec 1 (Jayden): own pill
  portfolio: { label: 'Portfolio', icon: 'pie', color: '#7B4FB8', data: {}, render: renderPortfolio, isStatic: true },
  watchlist: { label: 'Watchlist', icon: 'star', color: '#D9722C', data: {}, render: renderWatchlist, isStatic: true },
  activity: { label: 'Activity', icon: 'history', color: '#5A5D68', data: {}, render: renderActivity, isStatic: true },
  networth: { label: 'Net worth', icon: 'wallet', color: '#1C2E52', data: {}, render: renderNetWorth, isStatic: true },
  calculator: { label: 'Calculator', icon: 'coin', color: '#0F8B8D', data: {}, render: renderCalculator, isStatic: true }, // its own tab (Jan 2)
  analysis: { label: 'Analysis', icon: 'shield', color: '#7B4FB8', data: {}, render: renderAnalysis, isStatic: true },
  insights: { hidden: true, label: 'Insights', icon: 'shield', color: '#7B4FB8', data: {}, render: renderInsights, isStatic: true },
  mynews: { hidden: true, label: 'My News', icon: 'newspaper', color: '#2F63D6', data: {}, render: renderMyNews, isStatic: true },
  why: { label: 'Why TDS', icon: 'lightbulb', color: '#0F8B8D', data: {}, render: renderWhy, isStatic: true, inHeader: true }, // button beside the title, not in the tab row
  profile: { label: 'Profile', icon: 'people', color: '#1C2E52', data: {}, render: renderProfile, isStatic: true, inHeader: true } // initials button beside Why TDS (Dec 9)
};
let activeTab = 'markets';
let generatedToday = false;

function renderTabBar() {
  const bar = document.getElementById('tabBar');
  bar.innerHTML = '';
  const wt = document.getElementById('whyTop');
  if (wt) {
    wt.classList.toggle('active', activeTab === 'why');
    if (!wt.firstChild || wt.firstChild.nodeType === 3) { const ic = svgIcon(ICONS.lightbulb); ic.style.color = TAB_CONFIG.why.color; wt.prepend(ic); }
    wt.onclick = () => switchTab(activeTab === 'why' ? 'markets' : 'why');
  }
  prRenderButton();
  Object.keys(TAB_CONFIG).forEach(key => {
    const cfg = TAB_CONFIG[key];
    if (cfg.hidden || cfg.inHeader || (PF_PAGES.includes(key) && key !== 'portfolio')) return;
    const on = key === activeTab || (key === 'portfolio' && PF_PAGES.includes(activeTab));
    const btn = el('button', { className: 'tab-btn' + (on ? ' active' : '') });
    btn.dataset.tab = key;
    const ic = svgIcon(ICONS[cfg.icon]);
    if (cfg.color) ic.style.color = cfg.color; // coloured tab icon
    btn.appendChild(ic);
    btn.appendChild(document.createTextNode(cfg.label));
    btn.onclick = () => switchTab(key);
    bar.appendChild(btn);
  });
  renderPfNav();
}
// Portfolio section (Nov 30, v3): Portfolio is a dashboard home; Watchlist, Money (Net worth + Activity) and Analysis
// (Insights + My News) open as full pages with a "‹ Portfolio" bar on top.
const PF_PAGES = ['portfolio', 'watchlist', 'networth', 'activity', 'analysis'];
function renderPfNav() {
  const nav = document.getElementById('pfNav'), on = PF_PAGES.includes(activeTab) && activeTab !== 'portfolio';
  document.querySelector('.wrap').classList.toggle('pf-mode', on);
  nav.innerHTML = '';
  if (!on) return;
  const back = el('button', { className: 'pf-back' }); back.type = 'button';
  back.appendChild(el('b', { text: '‹' })); back.appendChild(document.createTextNode('Portfolio'));
  back.onclick = () => switchTab('portfolio'); nav.appendChild(back);
  const seg = (pairs) => { const g = el('div', { className: 'pf-seg2' }); pairs.forEach(([k, t]) => { const b = el('button', { className: k === activeTab ? 'active' : '', text: t }); b.type = 'button'; if (k === activeTab) b.setAttribute('aria-current', 'page'); b.onclick = () => switchTab(k); g.appendChild(b); }); nav.appendChild(g); };
  if (activeTab === 'watchlist') seg([['portfolio', 'Holdings'], ['watchlist', 'Watchlist']]);
  if (['networth', 'activity'].includes(activeTab)) seg([['networth', 'Net worth'], ['activity', 'Activity']]);
  if (activeTab === 'analysis') { const g = el('div', { className: 'pf-seg2' }); [['pf-a-risk', 'Risk & reward'], ['pf-a-news', 'My News']].forEach(([id, t]) => { const b = el('button', { text: t }); b.type = 'button'; b.onclick = () => { const n = document.getElementById(id); if (n) n.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; g.appendChild(b); }); nav.appendChild(g); }
}

async function switchTab(key, fromHistory) {
  if (key === 'insights' || key === 'mynews') key = 'analysis'; // merged into Analysis (Nov 30)
  if (!TAB_CONFIG[key] || TAB_CONFIG[key].hidden) key = 'markets';
  if (key === activeTab) return;
  if (key !== 'analysis' && key !== 'portfolio') PF.demo = null; // the sample never reaches Net worth, Watchlist or Activity
  activeTab = key;
  if (!fromHistory) { try { history.pushState({ tab: key }, '', key === 'markets' ? location.pathname + location.search : '#' + key); } catch (e) { /* file:// or blocked */ } }
  window.scrollTo(0, 0);
  tabSwitched = true;
  renderTabBar();
  const show = () => showTab(key);
  mainPanel.classList.remove('no-enter');
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return show();
  mainPanel.classList.add('no-enter'); // the page fade replaces the per-card entrance
  const vt = document.startViewTransition(() => { show(); });
  vt.ready.catch(() => {}); vt.finished.catch(() => {}); // a quick second tap skips the first fade
}
async function showTab(key) {
  mainPanel.innerHTML = ''; setPageNotes();
  if (liveLoaded[key] || TAB_CONFIG[key].isStatic) { TAB_CONFIG[key].render(TAB_CONFIG[key].data, todayKey()); return; }
  dateline.textContent = 'No update yet for this tab today';
  const empty = el('div', { className: 'widget w-span-12' });
  empty.appendChild(el('div', { className: 'empty' }));
  empty.querySelector('.empty').appendChild(el('p', { text: 'Today\'s update for this tab hasn\'t loaded yet. It will show up here on its own.' }));
  mainPanel.appendChild(empty);
}

async function generateBriefing() {
  const key = todayKey();
  // Draw as soon as the open tab's own data is here, then load the rest behind it.
  const prices = loadPrices();
  await Promise.all([prices, activeTab in liveLoaded ? loadLive(activeTab) : null]);
  generatedToday = true;
  TAB_CONFIG[activeTab].render(TAB_CONFIG[activeTab].data, key);
  await Promise.all([loadCryptoDirect(), ...Object.keys(liveLoaded).filter(t => !liveLoaded[t]).map(loadLive)]);
}


// Night mode switch (knob slides between day and night; choice is remembered on this device).
const themeSwitch = document.getElementById('themeSwitch');
function setTheme(t, save) {
  document.documentElement.dataset.theme = t;
  themeSwitch.setAttribute('aria-checked', t === 'dark' ? 'true' : 'false');
  document.getElementById('themeLabel').textContent = t === 'dark' ? 'Dark mode' : 'Light mode';
  if (save) { try { localStorage.setItem('ds-theme', t); } catch (e) { /* storage unavailable */ } }
}
setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light', false);
themeSwitch.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));

// Live data: news.json refreshes every ~2 min (GitHub Action);
// markets.json and crypto.json are rewritten by Claude each morning (scheduled task).
const liveLoaded = { markets: false, crypto: false, news: false, canada: false, government: false };
let tabSwitched = false;
async function loadLive(tab) {
  const file = tab + '.json';
  const urls = ['https://raw.githubusercontent.com/grignonjayden/The-Daily-Signal/main/' + file, file];
  for (const u of urls) {
    try {
      const res = await fetch(u + '?t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) continue;
      const data = await res.json();
      if (data && data.generated_at) {
        TAB_CONFIG[tab].data = data;
        liveLoaded[tab] = true;
        if (activeTab === tab || (tab === 'government' && activeTab === 'news')) refreshOpenTab();
        return;
      }
    } catch (e) { /* try the next source */ }
  }
}
async function loadPrices() {
  for (const u of ['https://raw.githubusercontent.com/grignonjayden/The-Daily-Signal/main/prices.json', 'prices.json']) {
    try {
      const res = await fetch(u + '?t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) continue;
      const fresh = await res.json(); if (!fresh || !Array.isArray(fresh.markets)) continue;
      if (PRICES && PRICES.crypto_ts > fresh.updated_ts) ['crypto', 'crypto_movers', 'crypto_global', 'crypto_ts'].forEach(k => { fresh[k] = PRICES[k]; }); // keep newer browser-loaded crypto
      PRICES = fresh;
      if (!['news', 'canada'].includes(activeTab)) refreshOpenTab();
      return;
    } catch (e) { /* try the next source */ }
  }
}
// Crypto never closes, so the browser pulls it straight from CoinGecko (free, no key) on top of prices.json.
async function loadCryptoDirect() {
  if (!PRICES) return;
  try {
    const base = 'https://api.coingecko.com/api/v3';
    const [coinsRes, globRes] = await Promise.all([
      fetch(base + '/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=24h'),
      fetch(base + '/global'),
    ]);
    if (!coinsRes.ok) return;
    const coins = await coinsRes.json();
    const skip = ['usdt', 'usdc', 'steth', 'wsteth', 'wbtc', 'weth', 'usds', 'usde'];
    PRICES.crypto = coins.slice(0, 10).filter(c => !skip.includes(c.symbol)).slice(0, 8).map(c => ({
      name: c.name + ' (' + c.symbol.toUpperCase() + ')', price: c.current_price, prefix: '$',
      change_pct: c.price_change_percentage_24h != null ? +c.price_change_percentage_24h.toFixed(2) : null,
      spark: ((c.sparkline_in_7d && c.sparkline_in_7d.price) || []).filter((_, i, a) => i % 6 === 0 || i === a.length - 1),
      url: 'https://www.coingecko.com/en/coins/' + c.id,
    }));
    const ranked = coins.filter(c => c.price_change_percentage_24h != null && !/usd/i.test(c.symbol)).sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
    PRICES.crypto_movers = ranked.slice(0, 4).concat(ranked.slice(-4).reverse()).map(c => ({
      name: c.name + ' (' + c.symbol.toUpperCase() + ')', pct: +c.price_change_percentage_24h.toFixed(2), price: c.current_price, url: 'https://www.coingecko.com/en/coins/' + c.id,
    }));
    if (globRes.ok) {
      const g = (await globRes.json()).data;
      PRICES.crypto_global = { market_cap_usd: g.total_market_cap.usd, market_cap_change_pct: +g.market_cap_change_percentage_24h_usd.toFixed(2), btc_dominance: +g.market_cap_percentage.btc.toFixed(1), eth_dominance: +g.market_cap_percentage.eth.toFixed(1), url: 'https://www.coingecko.com/en/global-charts' };
    }
    PRICES.crypto_ts = Date.now();
    if (activeTab === 'crypto') refreshOpenTab();
  } catch (e) { /* keep prices.json numbers */ }
}
function loadAllLive() { return Promise.all(Object.keys(liveLoaded).map(loadLive).concat(loadPrices().then(loadCryptoDirect))); }
let lastLoad = Date.now();
const refreshAll = () => { lastLoad = Date.now(); return loadAllLive(); };
setInterval(() => { if (!document.hidden) refreshAll(); }, 2 * 60 * 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastLoad > 2 * 60 * 1000) refreshAll(); });
// Re-draw the Key Times every minute so 'Now' / 'Next' stay current.
setInterval(function () { if (['markets', 'crypto', 'government'].includes(activeTab) && document.querySelector('.key-times') && (generatedToday || tabSwitched)) { const w = document.querySelector('.key-times'); w.replaceWith(buildKeyTimes(activeTab)); } }, 60 * 1000);

(async function init() {
  const start = location.hash.slice(1);
  if (TAB_CONFIG[start] && !TAB_CONFIG[start].hidden) activeTab = start;
  if (start === 'sample') { PF.demo = PF_SAMPLE.slice(); activeTab = 'portfolio'; } // …/#sample opens the sample portfolio
  document.getElementById('byLink').onclick = () => { if (activeTab !== 'why') switchTab('why'); };
  if (start === 'insights' || start === 'mynews') activeTab = 'analysis'; // links like …/#watchlist open that page
  window.addEventListener('popstate', () => switchTab(location.hash.slice(1) || 'markets', true));
  renderTabBar();
  generateBriefing(); // show the briefing automatically (loads behind the loading screen)
})();

// Scroll arrows: every sideways-scrolling row (.pulse-scroll) gets ‹ › buttons when it has more to see.
(function () {
  function upd(sc, l, r) {
    var over = sc.scrollWidth > sc.clientWidth + 4;
    l.hidden = !over || sc.scrollLeft < 4;
    r.hidden = !over || sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 4;
  }
  function add(sc) {
    if (sc.dataset.arrows || !sc.parentNode) return; sc.dataset.arrows = '1';
    var w = document.createElement('div'); w.className = 'scroll-wrap';
    sc.parentNode.insertBefore(w, sc); w.appendChild(sc);
    var l = document.createElement('button'), r = document.createElement('button');
    l.className = 'scroll-arrow left'; r.className = 'scroll-arrow right';
    l.innerHTML = '&#8249;'; r.innerHTML = '&#8250;';
    l.setAttribute('aria-label', 'Scroll left'); r.setAttribute('aria-label', 'Scroll right');
    l.type = r.type = 'button';
    // Move exactly one card and line its left edge up with the row's left edge.
    var phone = window.matchMedia('(max-width: 700px)');
    function step(dir) {
      if (phone.matches) return stepCentered(dir);
      var base = sc.getBoundingClientRect().left, cur = sc.scrollLeft, target = null;
      var pos = [].map.call(sc.children, function (c) { return c.getBoundingClientRect().left - base + cur; });
      if (dir > 0) { for (var i = 0; i < pos.length; i++) if (pos[i] > cur + 4) { target = pos[i]; break; } }
      else { for (var j = pos.length - 1; j >= 0; j--) if (pos[j] < cur - 4) { target = pos[j]; break; } }
      if (target === null) target = dir > 0 ? sc.scrollWidth : 0;
      sc.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
    }
    // Phones: move one card and park it in the middle, between the two arrows.
    function stepCentered(dir) {
      var cards = [].slice.call(sc.children); if (!cards.length) return;
      var base = sc.getBoundingClientRect().left, cur = sc.scrollLeft, mid = cur + sc.clientWidth / 2;
      var info = cards.map(function (c) { var r = c.getBoundingClientRect(); return { left: r.left - base + cur, w: r.width }; });
      var at = 0, best = Infinity;
      info.forEach(function (c, i) { var d = Math.abs(c.left + c.w / 2 - mid); if (d < best) { best = d; at = i; } });
      var next = Math.max(0, Math.min(info.length - 1, at + dir));
      var last = info[info.length - 1], gap = parseFloat(getComputedStyle(sc).columnGap) || 0;
      sc.style.setProperty('--end-pad', Math.max(0, (sc.clientWidth - last.w) / 2 - gap) + 'px'); // room for the last card to sit centred
      var c = info[next], max = sc.scrollWidth - sc.clientWidth;
      sc.scrollTo({ left: Math.max(0, Math.min(max, c.left + c.w / 2 - sc.clientWidth / 2)), behavior: 'smooth' });
    }
    l.onclick = function () { step(-1); };
    r.onclick = function () { step(1); };
    w.appendChild(l); w.appendChild(r);
    var u = function () { upd(sc, l, r); };
    sc.addEventListener('scroll', u, { passive: true });
    window.addEventListener('resize', u);
    if (window.ResizeObserver) new ResizeObserver(u).observe(sc);
    u(); setTimeout(u, 300);
  }
  function scan() { document.querySelectorAll('.pulse-scroll').forEach(add); }
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
})();
// iPhone (Nov 30): tap a shortened note to read all of it.
document.addEventListener('click', e => {
  if (!matchMedia('(max-width: 700px)').matches || e.target.closest('a')) return;
  const t = e.target.closest('.pfn-why, .pf-sig-note, p.dateline, p.live-updated'); if (t) t.classList.toggle('txt-open');
});

(function () {
  const dock = document.getElementById('dock'), bubble = document.getElementById('dockBubble'), row = dock.querySelector('.dock-row');
  const btns = [...dock.querySelectorAll('.dock-btn')], sheet = document.getElementById('dockSheet'), scrim = document.getElementById('dockScrim');
  const TARGET = { home: 'markets', calculator: 'calculator', profile: 'portfolio', news: 'news' };
  const dockFor = t => t === 'calculator' ? 'calculator' : t === 'news' ? 'news' : ['portfolio', 'watchlist', 'networth', 'activity', 'analysis'].includes(t) ? 'profile' : 'home';
  let current = 'home';
  const idx = k => btns.findIndex(b => b.dataset.dock === k);
  function place(i, stretchFrom) {
    const w = row.clientWidth / 5;
    if (stretchFrom != null && stretchFrom !== i) { // liquid stretch: widen toward the new spot, then settle
      const a = Math.min(i, stretchFrom), span = Math.abs(i - stretchFrom) + 1;
      bubble.style.width = (w * Math.min(span, 1.6)) + 'px';
      setTimeout(() => { bubble.style.width = w + 'px'; }, 170);
    } else bubble.style.width = w + 'px';
    bubble.style.transform = 'translateX(' + (i * w) + 'px)';
  }
  function mark(k, animate) {
    const from = idx(current); current = k;
    btns.forEach(b => { const on = b.dataset.dock === k; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
    place(idx(k), animate ? from : null);
  }
  function sync() { document.getElementById('tabBar').classList.toggle('dock-away', dockFor(activeTab) !== 'home'); if (!sheet.classList.contains('open')) mark(dockFor(activeTab), true); }
  const _rtb = renderTabBar; renderTabBar = function () { _rtb.apply(this, arguments); sync(); };
  function themeSeg() { const d = document.documentElement.dataset.theme === 'dark'; document.querySelectorAll('#dsTheme button').forEach(b => b.classList.toggle('on', (b.dataset.t === 'dark') === d)); }
  let openedAt = 0;
  function openSheet() { openedAt = Date.now(); themeSeg(); mark('settings', true); sheet.classList.add('open'); scrim.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); sheet.inert = false; }
  function closeSheet() { sheet.classList.remove('open'); scrim.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); sheet.inert = true; mark(dockFor(activeTab), true); }
  function go(k) {
    if (k === 'settings') return sheet.classList.contains('open') ? closeSheet() : openSheet();
    if (sheet.classList.contains('open')) closeSheet();
    if (TARGET[k] === activeTab) { window.scrollTo({ top: 0, behavior: 'smooth' }); mark(k, true); return; }
    mark(k, true); switchTab(TARGET[k]);
  }
  // Drag a finger along the bar: the bubble follows and swells, lift to choose (like iOS)
  let drag = null;
  const iAt = x => { const r = row.getBoundingClientRect(); return Math.max(0, Math.min(4, Math.floor((x - r.left) / (r.width / 5)))); };
  row.addEventListener('pointerdown', e => { drag = { x0: e.clientX, moved: false }; dock.classList.add('drag'); row.setPointerCapture(e.pointerId); });
  row.addEventListener('pointermove', e => {
    if (!drag) return; if (Math.abs(e.clientX - drag.x0) > 6) drag.moved = true; if (!drag.moved) return;
    const r = row.getBoundingClientRect(), w = r.width / 5, x = Math.max(0, Math.min(r.width - w, e.clientX - r.left - w / 2));
    bubble.style.transform = 'translateX(' + x + 'px)';
    btns.forEach((b, i) => b.classList.toggle('on', i === iAt(e.clientX)));
  });
  const end = e => { if (!drag) return; dock.classList.remove('drag'); const k = btns[iAt(e.clientX)].dataset.dock; drag = null; go(k); };
  row.addEventListener('pointerup', end);
  row.addEventListener('pointercancel', () => { if (!drag) return; drag = null; dock.classList.remove('drag'); mark(current, true); });
  btns.forEach(b => b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(b.dataset.dock); } }));
  scrim.onclick = () => { if (Date.now() - openedAt > 400) closeSheet(); }; // the tap that opened it can land here too
  document.getElementById('dsDone').onclick = closeSheet;
  document.querySelectorAll('#dsTheme button').forEach(b => b.onclick = () => { setTheme(b.dataset.t, true); themeSeg(); });
  document.getElementById('dsProfile').onclick = () => { closeSheet(); switchTab('profile'); };
  document.getElementById('dsSync').onclick = () => { closeSheet(); syncModal(); };
  document.getElementById('dsWhy').onclick = () => { closeSheet(); switchTab('why'); };
  document.getElementById('dsNotes').onclick = () => { closeSheet(); const f = document.getElementById('pageFoot'); f.open = true; setTimeout(() => f.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120); };
  addEventListener('resize', () => place(idx(current)));
  sync(); // pages opened from a link hide the top row too (Dec 28)
  mark(dockFor(activeTab), false);
})();
