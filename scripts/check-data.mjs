// Refuses broken data files, so a bad fetch can never replace good numbers on the site.
// Usage: node scripts/check-data.mjs news.json prices.json    (exit code 1 = at least one file is bad; bad names go to stdout)
import { readFileSync } from 'node:fs';

const list = (v, min = 1) => Array.isArray(v) && v.length >= min;
const RULES = {
  'news.json': d => {
    if (!list(d.articles, 3)) return 'fewer than 3 articles';
    for (const k of ['articles', 'articles_ca', 'articles_us', 'articles_world', 'articles_more', 'debates', 'official', 'ticker'])
      for (const a of d[k] || []) if (!a.title || !/^https?:\/\//.test(a.url || '') || !(a.ts > 0)) return `${k}: a story is missing its title, link or time`;
  },
  'prices.json': d => {
    if (!list(d.markets, 5)) return 'fewer than 5 market prices';
    if (!list(d.crypto, 3)) return 'fewer than 3 coins';
    const bad = [...d.markets, ...(d.stocks || []), ...d.crypto].find(x => !(x.price > 0));
    if (bad) return `no valid price for ${bad.name}`;
  },
  'quotes.json': d => (list(d.quotes, 100) ? '' : 'fewer than 100 quotes'),
  'history.json': d => (Object.keys(d.s || {}).length >= 20 ? '' : 'fewer than 20 histories'),
  'intraday.json': d => (Object.keys(d.s || {}).length >= 20 ? '' : 'fewer than 20 series'),
  'canada.json': d => (list(d.sections) ? '' : 'no sections'),
  'government.json': d => (list(d.items) ? '' : 'no items'),
  'signal.json': d => (!list(d.items, 4) ? 'fewer than 4 measures' : !list(d.calendar, 200) ? 'calendar shorter than 200 days' : d.items.some(i => typeof i.move !== 'number' || !(i.limit > 0)) ? 'a measure has no move or limit' : ''),
  'markets.json': d => (list(d.themes) ? '' : 'no themes'),
  'crypto.json': d => (list(d.themes) ? '' : 'no themes'),
};
let failed = false;
for (const f of process.argv.slice(2)) {
  let why;
  try { const d = JSON.parse(readFileSync(f, 'utf8')); why = d.generated_at ? (RULES[f] ? RULES[f](d) : '') : 'no generated_at'; } catch (e) { why = e.message; }
  if (why) { failed = true; console.log(f); console.error(`BAD ${f}: ${why}`); }
}
process.exit(failed ? 1 : 0);
