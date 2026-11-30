// Portfolio 1D / 1W bars: 15-minute prices for the past 5 trading days for every stock/ETF that has history (h:1 in quotes.json).
// Writes intraday.json with two shared time grids (taken from the S&P 500) and, per symbol, each grid point's price as a
// ratio of its latest price ×10000. The browser multiplies today's value by these ratios, so the last bar always equals "now".
// 1D = previous close + every 15 minutes of the latest session; 1W = every hour of the past 5 sessions. No dependencies.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

const UA = { 'User-Agent': 'Mozilla/5.0 (TheDailySignal personal dashboard)', 'Accept': 'application/json' };
const TZ = 'America/Toronto';
const dayET = ms => new Date(ms).toLocaleDateString('en-CA', { timeZone: TZ });

async function bars(symbol) { // [[ms, close], ...] for range=5d interval=15m
  for (const host of ['query1', 'query2']) {
    try {
      const res = await fetch(`https://${host}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=5d&interval=15m`, { headers: UA, signal: AbortSignal.timeout(12000) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const r = (await res.json()).chart.result[0];
      const ts = r.timestamp || [], c = r.indicators.quote[0].close || [];
      return ts.map((t, i) => [t * 1000, c[i]]).filter(([, v]) => typeof v === 'number' && v > 0);
    } catch (e) { if (host === 'query2') console.warn(`${symbol}: skipped (${e.message})`); }
  }
  return null;
}
// Price at or just before t, so a quiet stock keeps its last trade; before its first bar, use its first price.
function at(series, t) { let v = null; for (const [ts, p] of series) { if (ts <= t + 60e3) v = p; else break; } return v == null && series.length ? series[0][1] : v; }

const quotes = (existsSync('quotes.json') ? JSON.parse(readFileSync('quotes.json', 'utf8')).quotes || [] : []).filter(q => q.h && (q.x === 'TSX' || q.x === 'US'));
if (!quotes.length) { console.error('No quotes.json yet; skipping intraday.'); process.exit(0); }

const spx = await bars('^GSPC');
if (!spx || spx.length < 20) { console.error('S&P 500 intraday unavailable; keeping intraday.json unchanged.'); process.exit(0); }
const lastDay = dayET(spx[spx.length - 1][0]);
const session = spx.filter(([t]) => dayET(t) === lastDay).map(([t]) => t);
const before = spx.filter(([t]) => dayET(t) < lastDay);
const d1 = (before.length ? [before[before.length - 1][0]] : []).concat(session); // previous close, then today
const w1 = spx.filter((_, i) => i % 4 === 0).map(([t]) => t);
if (w1[w1.length - 1] !== spx[spx.length - 1][0]) w1.push(spx[spx.length - 1][0]);

const out = {};
for (let i = 0; i < quotes.length; i += 10) {
  await Promise.all(quotes.slice(i, i + 10).map(async q => {
    const ser = await bars(q.x === 'TSX' ? q.s + '.TO' : q.s); if (!ser || ser.length < 5) return;
    const last = ser[ser.length - 1][1];
    const ratio = grid => grid.map(t => { const p = at(ser, t); return p == null ? null : Math.round(p / last * 10000); });
    const d = ratio(d1);
    // 1D starts from this stock's own previous close (the TSX can trade on U.S. holidays and vice versa).
    const own = ser.filter(([t]) => t < session[0]); if (before.length && own.length) d[0] = Math.round(own[own.length - 1][1] / last * 10000);
    out[q.x + ':' + q.s] = { d, w: ratio(w1) };
  }));
}
if (Object.keys(out).length < 20) { console.error('Too few intraday series; keeping intraday.json unchanged.'); process.exit(0); }

writeFileSync('intraday.json', JSON.stringify({
  generated_at: new Date().toLocaleString('en-US', { timeZone: TZ, month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET',
  session: lastDay, d1, w1, s: out,
  source: { title: 'Yahoo Finance (15-minute prices, past 5 trading days, delayed)', url: 'https://finance.yahoo.com/' },
}) + '\n');
console.log(`Wrote intraday.json: ${Object.keys(out).length} symbols, ${d1.length} 1D points, ${w1.length} 1W points.`);
