// Signal or Noise (Dec 30, 2026): was today's move unusual, or just an ordinary day? Writes signal.json.
// The rule, the same for every measure: compare the size of the latest daily move with the 250 readings before it.
// If it is bigger than CUTOFF of them, it's a signal. A change in the Bank of Canada's rate is always a signal.
// Every past day is judged only on what was known before it, so the calendar never uses hindsight.
// Sources: Yahoo Finance (TSX, S&P 500), Bank of Canada Valet (loonie, 5-year bond yield, policy rate). No dependencies.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

const CUTOFF = 0.98, LOOKBACK = 250, CAL_DAYS = 365, TZ = 'America/Toronto';
const UA = { 'User-Agent': 'Mozilla/5.0 (TheDailySignal personal dashboard)', Accept: 'application/json' };
const isoIn = (d, tz) => d.toLocaleDateString('en-CA', { timeZone: tz });
const today = isoIn(new Date(), TZ);
const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);

async function json(url) {
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(25000) });
  if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + url);
  return res.json();
}
async function yahoo(symbol) { // daily closes, oldest first; the last one is live while the market is open
  let err;
  for (const host of ['query1', 'query2']) {
    try {
      const r = (await json(`https://${host}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=5y&interval=1d`)).chart.result[0];
      const c = r.indicators.quote[0].close, byDay = new Map();
      r.timestamp.forEach((t, i) => { if (c[i] > 0) byDay.set(isoIn(new Date(t * 1000), r.meta.exchangeTimezoneName || 'America/New_York'), c[i]); });
      return [...byDay].map(([d, v]) => ({ d, v })).sort((a, b) => a.d < b.d ? -1 : 1);
    } catch (e) { err = e; }
  }
  throw err;
}
async function valet(series) {
  const j = await json(`https://www.bankofcanada.ca/valet/observations/${series}/json?start_date=${daysAgo(1100)}`);
  return (j.observations || []).map(o => ({ d: o.d, v: o[series] ? parseFloat(o[series].v) : NaN })).filter(o => o.v > 0).sort((a, b) => a.d < b.d ? -1 : 1);
}

const pct = (a, b) => (a / b - 1) * 100, pts = (a, b) => a - b;
const MEASURES = [
  { key: 'tsx', name: 'Canadian stocks', what: 'S&P/TSX', move: pct, unit: '%', load: () => yahoo('^GSPTSE'), source: 'Yahoo Finance', url: 'https://finance.yahoo.com/quote/%5EGSPTSE' },
  { key: 'sp500', name: 'U.S. stocks', what: 'S&P 500', move: pct, unit: '%', load: () => yahoo('^GSPC'), source: 'Yahoo Finance', url: 'https://finance.yahoo.com/quote/%5EGSPC' },
  // Shown as what one Canadian dollar buys, so "up" means a stronger loonie.
  { key: 'loonie', name: 'The loonie', what: 'Canadian dollar', move: pct, unit: '%', load: async () => (await valet('FXUSDCAD')).map(o => ({ d: o.d, v: 1 / o.v })), source: 'Bank of Canada', url: 'https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/' },
  { key: 'bond', name: 'Fixed mortgage pressure', what: '5-year bond yield', move: pts, unit: 'pts', load: () => valet('BD.CDN.5YR.DQ.YLD'), source: 'Bank of Canada', url: 'https://www.bankofcanada.ca/rates/interest-rates/bond-yields/benchmark-bond-yields/' },
];

function judge(obs, move) { // -> [{ d, v, m: move, rank: share of the 250 moves before it that were smaller, limit }]
  const mv = obs.slice(1).map((o, i) => ({ d: o.d, v: o.v, m: move(o.v, obs[i].v) }));
  return mv.map((x, i) => {
    if (i < LOOKBACK) return null;
    const past = mv.slice(i - LOOKBACK, i).map(p => Math.abs(p.m)).sort((a, b) => a - b), size = Math.abs(x.m);
    // rounding stops tiny decimal errors from deciding a tie
    const smaller = past.filter(p => +p.toFixed(6) < +size.toFixed(6)).length / LOOKBACK;
    return { ...x, rank: smaller, limit: past[Math.ceil(CUTOFF * LOOKBACK) - 1] };
  }).filter(Boolean);
}

const items = [], days = new Map(), start = daysAgo(CAL_DAYS), tables = {};
const note = (d, k, m) => { if (d >= start && days.has(d)) days.get(d).push([k, m]); };
const judged = [];
for (const q of MEASURES) judged.push([q, judge(await q.load(), q.move)]); // any failure stops here and keeps the old file
for (const [q, j] of judged) {
  if (!j.length) throw new Error(q.key + ': not enough history');
  if (q.key === 'tsx' || q.key === 'sp500') j.forEach(x => { if (x.d >= start && !days.has(x.d)) days.set(x.d, []); });
}
for (const [q, j] of judged) {
  const last = j[j.length - 1];
  items.push({ key: q.key, name: q.name, what: q.what, unit: q.unit, value: +last.v.toFixed(4), move: +last.m.toFixed(3), limit: +last.limit.toFixed(3),
    rank: +last.rank.toFixed(3), signal: last.rank >= CUTOFF, date: last.d, source: q.source, url: q.url });
  j.forEach(x => { if (x.rank >= CUTOFF) note(x.d, q.key, +x.m.toFixed(3)); });
  tables[q.key] = j.filter(x => x.d >= start);
}
// Bank of Canada rate changes. Valet dates them the day they take effect, which is the day after the announcement.
const rate = await valet('V39079');
let rateToday = null;
rate.forEach((o, i) => {
  if (!i || Math.abs(o.v - rate[i - 1].v) < 0.001) return;
  const said = [...days.keys()].filter(d => d < o.d).sort().pop();
  const m = +(o.v - rate[i - 1].v).toFixed(2);
  if (said) { note(said, 'rate', m); if (said === items[0].date) rateToday = m; }
});

const calendar = [...days].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([d, why]) => ({ d, s: why.length ? 1 : 0, ...(why.length ? { why } : {}) }));
const canada = existsSync('canada.json') ? JSON.parse(readFileSync('canada.json', 'utf8')) : null;
const card = re => canada && canada.sections.flatMap(s => s.items || []).find(i => re.test(i.name));
const gas = card(/^Gas/), boc = card(/^Bank of Canada rate/);

const now = new Date();
writeFileSync('signal.json', JSON.stringify({
  generated_at: now.toLocaleString('en-US', { timeZone: TZ, month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET',
  updated_ts: now.getTime(), date: items[0].date > items[1].date ? items[0].date : items[1].date,
  cutoff: CUTOFF, lookback: LOOKBACK, items, rate_change: rateToday,
  gas: gas ? { value: gas.value, delta: gas.delta, note: gas.note, as_of: gas.as_of, url: gas.url } : null,
  next: boc && boc.delta && boc.delta.dir === 'event' ? { label: 'Bank of Canada rate decision', day: boc.delta.value } : null,
  calendar,
}) + '\n');

// Printed for checking: how often each cutoff would have called a signal over the calendar year.
for (const c of [0.95, 0.97, 0.98, 0.99]) {
  const hit = new Set(); const each = Object.entries(tables).map(([k, t]) => { const h = t.filter(x => x.rank >= c); h.forEach(x => hit.add(x.d)); return k + ' ' + h.length; });
  console.log(`cutoff ${c}: ${hit.size} signal days of ${days.size} (${(hit.size / days.size * 100).toFixed(1)}%) — ${each.join(', ')}`);
}
console.log(items); console.log('signal days:', calendar.filter(c => c.s).map(c => c.d + ' ' + JSON.stringify(c.why)).join('\n'));
