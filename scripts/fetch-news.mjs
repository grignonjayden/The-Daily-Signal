// Pulls the latest headlines from official and Wall Street news feeds and writes news.json.
// Runs on a schedule in GitHub Actions (.github/workflows/update-news.yml). No dependencies.
import { writeFileSync, existsSync, readFileSync } from 'node:fs';
import { marketTopic, sectionsFor, officialMatters, debateFor } from './news-topics.mjs';

const FEEDS = [
  // Central banks, regulators and governments
  { source: 'Federal Reserve', official: true, url: 'https://www.federalreserve.gov/feeds/press_all.xml' },
  { source: 'Bank of Canada', official: true, url: 'https://www.bankofcanada.ca/content_type/press-releases/feed/' },
  { source: 'Finance Canada', official: true, url: 'https://api.io.canada.ca/io-server/gc/news/en/v2?dept=departmentfinance&sort=publishedDate&orderBy=desc&pick=20&format=atom' },
  { source: 'Statistics Canada', official: true, url: 'https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom' },
  { source: 'European Central Bank', official: true, home: 'world', url: 'https://www.ecb.europa.eu/rss/press.html' },
  { source: 'Bank of England', official: true, home: 'world', url: 'https://www.bankofengland.co.uk/rss/news' },
  { source: 'U.S. BEA', official: true, home: 'us', url: 'https://apps.bea.gov/rss/rss.xml' },
  { source: 'U.S. SEC', official: true, url: 'https://www.sec.gov/news/pressreleases.rss' },
  // Dec 30, 2026 (Jayden: only reliable, trusted sources): established newsrooms with their own reporters and corrections policies.
  // Investing.com (auto-written market stubs, stock-pick posts) and Fox Business were removed; world and economy desks were added.
  // Each outlet is capped at PER_SOURCE stories per list, so no single outlet dominates.
  { source: 'WSJ Markets', urls: ['https://feeds.content.dowjones.io/public/rss/RSSMarketsMain', 'https://feeds.content.dowjones.io/public/rss/RSSWorldNews', 'https://feeds.content.dowjones.io/public/rss/WSJcomUSBusiness'] },
  { source: 'CNBC', urls: ['https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100003114', 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=20910258', 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100727362'] },
  { source: 'MarketWatch', url: 'https://feeds.content.dowjones.io/public/rss/mw_topstories' },
  { source: 'Bloomberg', urls: ['https://feeds.bloomberg.com/markets/news.rss', 'https://feeds.bloomberg.com/economics/news.rss'] },
  { source: 'New York Times', home: 'us', urls: ['https://rss.nytimes.com/services/xml/rss/nyt/Economy.xml', 'https://rss.nytimes.com/services/xml/rss/nyt/Business.xml'] },
  { source: 'Financial Times', home: 'world', url: 'https://www.ft.com/rss/home/international' },
  { source: 'The Guardian', home: 'world', url: 'https://www.theguardian.com/uk/business/rss' },
  { source: 'DW', home: 'world', url: 'https://rss.dw.com/rdf/rss-en-bus' },
  { source: 'Globe and Mail', url: 'https://www.theglobeandmail.com/arc/outboundfeeds/rss/category/business/' },
  { source: 'Financial Post', url: 'https://financialpost.com/category/news/feed', alt: 'https://financialpost.com/feed/atom' },
  { source: 'CBC Business', url: 'https://www.cbc.ca/webfeed/rss/rss-business', home: 'ca' },
  // Canadian national news (Dec 9, 2026). Most Canadian newsrooms run The Canadian Press wire (which also carries AP in Canada);
  // CP has no public feed, so its stories arrive through CP24, CityNews, CTV and BNN. Same outlets Apple News Canada carries.
  { source: 'CBC News', home: 'ca', alt: 'https://rss.cbc.ca/lineup/topstories.xml', urls: ['https://www.cbc.ca/webfeed/rss/rss-topstories', 'https://www.cbc.ca/webfeed/rss/rss-canada', 'https://www.cbc.ca/webfeed/rss/rss-politics'] },
  { source: 'CTV News', home: 'ca', urls: ['https://www.ctvnews.ca/arc/outboundfeeds/rss/category/canada/?outputType=xml', 'https://www.ctvnews.ca/arc/outboundfeeds/rss/category/politics/?outputType=xml', 'https://www.ctvnews.ca/arc/outboundfeeds/rss/category/business/?outputType=xml'] },
  { source: 'Global News', home: 'ca', urls: ['https://globalnews.ca/canada/feed/', 'https://globalnews.ca/politics/feed/', 'https://globalnews.ca/money/feed/'] },
  { source: 'Globe and Mail', home: 'ca', urls: ['https://www.theglobeandmail.com/arc/outboundfeeds/rss/category/canada/', 'https://www.theglobeandmail.com/arc/outboundfeeds/rss/category/politics/'] },
  { source: 'National Post', home: 'ca', url: 'https://nationalpost.com/category/news/canada/feed', alt: 'https://nationalpost.com/feed' },
  { source: 'Toronto Star', home: 'ca', url: 'https://www.thestar.com/search/?f=rss&t=article&c=business*&l=50&s=start_time&sd=desc' }, // one address only: it answers 429 when asked too often,
  { source: 'CP24', home: 'ca', url: 'https://www.cp24.com/arc/outboundfeeds/rss/?outputType=xml' },
  { source: 'CityNews', home: 'ca', url: 'https://toronto.citynews.ca/feed/' },
  { source: 'BNN Bloomberg', home: 'ca', url: 'https://www.bnnbloomberg.ca/arc/outboundfeeds/rss/?outputType=xml' },
  // U.S. and world news from non-profit / public broadcasters
  { source: 'NPR', home: 'us', urls: ['https://feeds.npr.org/1006/rss.xml', 'https://feeds.npr.org/1017/rss.xml'] }, // business, economy
  { source: 'BBC', home: 'world', urls: ['https://feeds.bbci.co.uk/news/business/rss.xml', 'https://feeds.bbci.co.uk/news/world/rss.xml'] },
  // Ranking signal only (never shown or linked): Google News Canada's top stories, used like Apple News' editor picks —
  // a story that many outlets in that list are running counts as widely covered.
  { source: 'Google News Canada', signal: true, urls: ['https://news.google.com/rss?hl=en-CA&gl=CA&ceid=CA:en', 'https://news.google.com/rss/headlines/section/topic/NATION?hl=en-CA&gl=CA&ceid=CA:en', 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-CA&gl=CA&ceid=CA:en', 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-US&gl=US&ceid=US:en', 'https://news.google.com/rss/headlines/section/topic/WORLD?hl=en-CA&gl=CA&ceid=CA:en'] },
];
const US_OUTLETS = new Set(['WSJ Markets', 'CNBC', 'MarketWatch', 'Bloomberg']);
FEEDS.forEach(f => { if (!f.home) f.home = f.official ? (/Canada/.test(f.source) ? 'ca' : 'us') : US_OUTLETS.has(f.source) ? 'us' : 'ca'; });
// Opinion columns and editorials are left out so the list sticks to reported news.
const OPINION = /\/(opinion|opinions|commentary|editorials?|columnists?|perspectives?|op-?ed)\//i;
const OPINION_TITLE = /^(opinion|commentary|editorial|analysis|column)\s*[:|\-]|\|\s*opinion\b/i;

const MAX_ARTICLES = 14; // stories in each News list (Canada, U.S., World)
const PER_SOURCE = 3;    // cap per outlet so one source can't take over a list
const PER_TOPIC = 4, MAX_CONFLICT = 2; // caps per topic, so one theme (or a war) can't fill a list
const MAX_OFFICIAL = 8;  // "Official releases" card
const OFFICIAL_PER_SOURCE = 2;
const MAX_TICKER = 12;   // rows in "Throughout the Day"
// Dec 28, 2026 (Jayden: "a lot of the news stories are out of date"): tighter age limits.
const MAX_AGE_DAYS = 3;       // oldest story looked at (only the Controversial section reaches back this far, and only when it's thin)
const HEADLINE_MAX_H = 30;    // Canada, U.S. and World lists (stretched to 72 h only when a weekend or holiday leaves a list thin)
const TICKER_MAX_H = 12;      // Throughout the Day
const DEBATE_MAX_H = 48;      // Controversial in Canada
const OFFICIAL_MAX_DAYS = 5;  // official releases come out less often
const MAX_DEBATE = 8, DEBATE_PER_SOURCE = 2;
const TZ = 'America/Toronto';

const decode = s => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;|&#8217;/g, "'")
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();

const tag = (block, names) => {
  for (const n of names) {
    const m = block.match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`, 'i'));
    if (m) return m[1];
  }
  return '';
};

// Pulls a thumbnail from media:content / media:thumbnail / image enclosure / first <img> in the item.
function findImage(b) {
  const pats = [
    /<media:thumbnail[^>]*url="([^"]+)"/i,
    /<media:content[^>]*url="([^"]+\.(?:jpe?g|png|webp)[^"]*)"/i,
    /<media:content[^>]*medium="image"[^>]*url="([^"]+)"/i,
    /<media:content[^>]*url="([^"]+)"[^>]*medium="image"/i,
    /<enclosure[^>]*url="([^"]+)"[^>]*type="image/i,
    /<enclosure[^>]*type="image[^"]*"[^>]*url="([^"]+)"/i,
    /<img[^>]*src=["']([^"']+)["']/i,
    /&lt;img[^&]*src=(?:&quot;|")([^"&]+)/i,
  ];
  for (const re of pats) {
    const m = b.match(re);
    if (m && /^https:\/\//.test(m[1])) return m[1].replace(/&amp;/g, '&');
  }
  return '';
}

function parse(xml, source) {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>|<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  return blocks.map(b => {
    let url = decode(tag(b, ['link']));
    if (!url) { const m = b.match(/<link[^>]*href="([^"]+)"/i); url = m ? m[1].replace(/&amp;/g, '&') : ''; }
    const date = new Date(decode(tag(b, ['pubDate', 'published', 'updated', 'dc:date'])));
    let snippet = decode(tag(b, ['description', 'summary', 'content']));
    if (snippet.length > 220) snippet = snippet.slice(0, 217).replace(/\s+\S*$/, '') + '…';
    return { source, title: decode(tag(b, ['title'])), url, snippet, date, image: findImage(b), _raw: decode(tag(b, ['pubDate', 'published', 'updated', 'dc:date'])) };
  }).filter(i => i.title && /^https?:\/\//.test(i.url) && !isNaN(i.date));
}

// ---------- Feed loading (Dec 28) ----------
// .feed-state.json lives only on the machine running the update loop (it's in .gitignore). For each feed it remembers:
//   - the last good stories, used while the feed is briefly down, so an outlet doesn't blink in and out of the lists
//   - how many times in a row it failed. After 3, it is only retried every 30 minutes, so dead feeds can't slow every update.
const STATE = '.feed-state.json', KEEP_MS = 6 * 36e5, REST_MS = 30 * 6e4, REST_AFTER = 3;
let state = {};
try { state = JSON.parse(readFileSync(STATE, 'utf8')) || {}; } catch (e) { /* first run on this machine */ }
const feedStatus = []; // feeds that failed are listed in news.json (feeds_failed), so they are easy to spot
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchFeed(url) {
  for (let attempt = 1; ; attempt++) {
    let retry = false;
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'TheDailySignal/1.0 (personal news digest; github.com/grignonjayden/the-daily-signal)', 'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml' },
        signal: AbortSignal.timeout(12000),
      });
      if (res.ok) return await res.text();
      retry = res.status >= 500; // a server hiccup. 404 = gone, 429 = asked to slow down: don't hammer either
      throw new Error('HTTP ' + res.status);
    } catch (e) {
      if (e.name !== 'TimeoutError' && e.message === 'fetch failed') retry = true;
      if (!retry || attempt >= 2) throw e;
      await sleep(1500);
    }
  }
}
const ARC_UTC = new Set(['CP24', 'CTV News', 'BNN Bloomberg']);
async function readFeed(feed, url) {
  const items = parse(await fetchFeed(url), feed.source).map(i => ({ ...i, official: !!feed.official, home: feed.home, signal: !!feed.signal }));
  // Some Arc-built feeds (CP24, CTV, BNN) print UTC clock times with a "-0400" label, which puts stories hours in the future.
  // Those three are always read as UTC (Dec 30: before, only future-dated ones were fixed, so older stories looked 4 hours newer than they were).
  // For any other feed, anything dated more than 10 minutes ahead is read as UTC instead.
  items.forEach(i => {
    if (i.date - Date.now() <= 6e5 && !(ARC_UTC.has(feed.source) && /-04:?00\s*$/.test(i._raw || ''))) return;
    const asUtc = new Date((i._raw || '').replace(/\s*[+-]\d{2}:?\d{2}\s*$/, ' +0000'));
    i.date = !isNaN(asUtc) && asUtc - Date.now() <= 6e5 ? asUtc : new Date();
  });
  if (feed.signal) items.forEach(i => { const m = i.title.match(/^(.*)\s+-\s+([^-]{2,60})$/); if (m) { i.title = m[1]; i.source = m[2].trim(); } });
  if (!items.length) throw new Error('no items');
  return items;
}
async function loadOne(feed, url) {
  const st = state[url] || (state[url] = { fails: 0 }), now = Date.now();
  const saved = () => (now - (st.okAt || 0) < KEEP_MS ? (st.items || []).map(i => ({ ...i, date: new Date(i.date) })) : []);
  if (st.fails >= REST_AFTER && now - st.triedAt < REST_MS) { // resting: skip the wait, keep reporting it
    feedStatus.push({ source: feed.source, url, ok: false, error: st.error });
    return saved();
  }
  st.triedAt = now;
  try {
    const items = await readFeed(feed, url);
    console.log(`${feed.source}: ${items.length} items (${url})`);
    state[url] = { fails: 0, okAt: now, triedAt: now, items: items.slice(0, 40) };
    feedStatus.push({ source: feed.source, url, ok: true, items: items.length });
    return items;
  } catch (e) {
    st.fails++; st.error = e.message;
    if (/HTTP 429/.test(e.message)) st.fails = Math.max(st.fails, REST_AFTER); // "too many requests": rest right away, keep showing its saved stories
    const kept = saved();
    console.warn(`${feed.source}: failed ${st.fails}x in a row, ${url} (${e.message}); using ${kept.length} saved stories`);
    feedStatus.push({ source: feed.source, url, ok: false, error: e.message });
    return kept;
  }
}
async function load(feed) {
  const items = (await Promise.all((feed.urls || [feed.url]).map(u => loadOne(feed, u)))).flat();
  return items.length || !feed.alt ? items : loadOne(feed, feed.alt); // backup address when the main one gives nothing
}

const fmt = (d, opts) => d.toLocaleString('en-US', { timeZone: TZ, ...opts });

const cutoff = Date.now() - MAX_AGE_DAYS * 864e5, officialCutoff = Date.now() - OFFICIAL_MAX_DAYS * 864e5;
const results = await Promise.all(FEEDS.map(load));
try { writeFileSync(STATE, JSON.stringify(state)); } catch (e) { console.warn('could not save feed state: ' + e.message); }
const all = results.flat().filter(i => i.date.getTime() >= (i.official ? officialCutoff : cutoff)).sort((a, b) => b.date - a.date);

if (!all.length || !feedStatus.some(f => f.ok)) { console.error('No feeds returned anything; leaving news.json unchanged.'); process.exit(1); }

const seen = new Set();
const unique = all.filter(i => !seen.has(i.url) && seen.add(i.url));

const capBy = (items, per, max) => { const n = {}; return items.filter(i => (n[i.source] = (n[i.source] || 0) + 1) <= per).slice(0, max); };
// One headline per story in the ranked lists (Dec 9): when 8 outlets cover the same Fed decision, show the best-ranked
// one and let the others fall into Throughout the Day. Two titles are the same story if they share enough key words.
const stem = w => w.replace(/ies$/, 'y').replace(/(es|s)$/, '');
const sameStory = (a, b) => { const A = new Set([...a._w].map(stem)), B = new Set([...b._w].map(stem)); let n = 0; for (const w of A) if (B.has(w)) n++; return n >= 3 || (n >= 2 && n * 2 >= Math.min(A.size, B.size)); };
const pickStories = (items, per, max) => { const n = {}, out = []; for (const i of items) { if (out.length >= max) break; if ((n[i.source] || 0) >= per || out.some(o => sameStory(o, i))) continue; n[i.source] = (n[i.source] || 0) + 1; out.push(i); } return out; };

// ---------- Rank by importance, not just by time ----------
// A story ranks higher when several different outlets are covering it, when it is recent, and when it
// mentions a stock or asset making a big move today (from prices.json). This keeps big news (e.g. a 25%
// move in a mega-cap) at the top no matter which outlet published first.
const STOP = new Set('about after again against amid as at be been before being but by can could did does down for from had has have how into is it its just more most new news not now of off on once only or our out over says said say so some stock stocks than that the their them then there these they this those to under up was were what when where which while who why will with would year years your week today market markets shares share price prices report reports first live updates'.split(' '));
const words = t => new Set((t.toLowerCase().match(/[a-z][a-z0-9'&.-]{2,}/g) || []).map(w => w.replace(/['.]+$/, '')).filter(w => w.length > 2 && !STOP.has(w)));
let hot = [];
try {
  const p = JSON.parse(readFileSync('prices.json', 'utf8'));
  hot = [].concat(p.stocks || [], (p.stock_movers || []).map(m => ({ ...m, change_pct: m.pct })), p.crypto || [])
    .filter(x => typeof x.change_pct === 'number' && Math.abs(x.change_pct) >= 5)
    .map(x => (x.name || '').replace(/\s*\(.*\)/, '').toLowerCase().split(/[ ,]/)[0]).filter(n => n.length > 2);
} catch (e) { /* no prices yet */ }

// ---------- Canada vs U.S. (Dec 9, 2026) ----------
// Each story is tagged by what it is about (title + summary), not by who published it:
//   ca    = Canadian story (people, places, institutions or companies in Canada)
//   us    = U.S. story;  world = elsewhere
// Every kept story also gets a topic and a `why` line for Canadians (marketTopic in news-topics.mjs).
// If no keyword matches either way, the outlet's home country is used.
const CA_RE = /\b(canada|canadian|canadians|ottawa|carney|poilievre|parliament hill|house of commons|bank of canada|macklem|tsx|loonie|cra|cpp|tfsa|rrsp|fhsa|osfi|cmhc|statcan|statistics canada|first nations|afn|m[ée]tis|inuit|premiers?|ontario|quebec|qu[ée]bec|alberta|british columbia|b\.c\.|saskatchewan|manitoba|nova scotia|new brunswick|newfoundland|labrador|p\.e\.i\.|prince edward island|yukon|nunavut|northwest territories|toronto|montreal|montr[ée]al|vancouver|calgary|edmonton|winnipeg|halifax|regina|saskatoon|hamilton|mississauga|brampton|scarborough|gta|doug ford|danielle smith|legault|eby|rbc|royal bank|td bank|scotiabank|bmo|cibc|national bank|desjardins|shopify|sherritt|cohere|porter|maple leaf foods|dollarama|cameco|agnico|enbridge|suncor|cenovus|cnrl|canadian natural|tc energy|cn rail|cpkc|air canada|westjet|bce|bell canada|rogers|telus|loblaw|metro inc|canadian tire|couche-tard|brookfield|manulife|sun life|nutrien|barrick|teck|magna|bombardier|cae|hydro-qu[ée]bec|hydro one|canada post|via rail|rcmp|cbsa|cusma|canada strong)(?!\w)/i;
const US_RE = /\b(u\.s\.|u\.s|usa|america|american|americans|united states|washington|white house|trump|vance|congress|senate|senator|capitol|pentagon|federal reserve|fed|powell|warsh|wall street|s&p 500|dow|nasdaq|treasur(y|ies)|sec|irs|fbi|doj|supreme court|scotus|republicans?|democrats?|gop|new york|california|texas|florida|chicago|los angeles|nvidia|apple|microsoft|amazon|alphabet|google|meta|tesla|spacex|jpmorgan|goldman|berkshire|walmart|boeing|openai)(?!\w)/i;
const WORLD_RE = /\b(china|chinese|beijing|europe|european|eu|u\.k\.|britain|british|london|ukraine|russia|moscow|israel|gaza|iran|india|japan|mexico|opec|nato|g7|g20|united nations|venezuela|germany|france|brazil|africa|australia)(?!\w)/i;
const WORLD_MARKET_RE = /\b(nikkei|ftse|hang seng|asian?|world shares|global|opec\+?|oil|crude|brent|gold|silver|copper|aluminum|yen|yuan|euro|taiwan|south korea\w*|sk hynix|samsung|tsmc|saudi\w*|cuba\w*|mideast|middle east|ecb|bank of (england|japan)|hong kong|imf|oecd)(?!\w)/i;
// The headline decides: Canada if it names anything Canadian, otherwise whichever of the U.S. or the world it names first
// ("Asian stocks mixed ahead of Fed minutes" is World). The summary, then the outlet's home country, only break ties.
function tagRegion(i) {
  const at = (re, t) => { const m = re.exec(t); return m ? m.index : Infinity; };
  const spot = t => { const us = Math.min(at(US_RE, t), at(/\b(US(?!\$)|Fed)\b/, t)), w = Math.min(at(WORLD_RE, t), at(WORLD_MARKET_RE, t)); return us === Infinity && w === Infinity ? '' : us <= w ? 'us' : 'world'; };
  const all = i.title + ' ' + (i.snippet || '');
  i.region = CA_RE.test(i.title) ? 'ca' : spot(i.title) || (CA_RE.test(all) ? 'ca' : '') || spot(all) || i.home || 'world';
  if (i.region === 'ca' && spot(all) === 'us') i.canus = true;
}
function rank(items) {
  items.forEach(tagRegion);
  const now = Date.now();
  items.forEach(i => { i._w = words(i.title); });
  items.forEach(i => {
    const okey = x => x.toLowerCase().replace(/\b(news|business|markets|canada)\b|\.(com|ca)\b/g, '').replace(/^the\s+/, '').trim();
    const outlets = new Set([okey(i.source)]);
    for (const j of items) {
      if (j.source === i.source) continue;
      let shared = 0; for (const w of i._w) if (j._w.has(w)) shared++;
      if (shared >= 3 || (shared >= 2 && shared * 2 >= Math.min(i._w.size, j._w.size))) outlets.add(okey(j.source));
    }
    i.coverage = outlets.size;
    const ageH = (now - i.date) / 36e5;
    const t = i.title.toLowerCase();
    const hotHit = hot.some(h => t.includes(h));
    i._topic = marketTopic(i); // null = can't affect a portfolio or a money decision, so it is dropped below
    i._score = (i._topic ? i._topic.weight : 0) + Math.min(i.coverage - 1, 6) * (i._topic && i._topic.key === 'conflict' ? 0.5 : 1.5) + (hotHit ? 3 : 0) + (i.region === 'ca' ? 3 : 0) - ageH / 3;
  });
  return items.sort((a, b) => b._score - a._score);
}
const seenTitle = new Set();
const news = rank(unique.filter(i => !i.official && !OPINION.test(i.url) && !OPINION_TITLE.test(i.title))).filter(i => !i.signal && i._topic && (i._topic.key !== 'conflict' || i.coverage >= 3))
  // The same Canadian Press wire story often runs word-for-word on CP24, CTV, CityNews and BNN: keep the best-ranked copy.
  .filter((i, _, __, k = i.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()) => !seenTitle.has(k) && seenTitle.add(k));
const ageHrs = i => (Date.now() - i.date) / 36e5;
// Uses the widest window only when the normal one is thin (weekends, holidays).
const within = (list, h, wide, min) => { const a = list.filter(i => ageHrs(i) <= h); return a.length >= min ? a : list.filter(i => ageHrs(i) <= wide); };
// The best stories for one list: one headline per story, with caps per outlet and per topic.
const pickList = (list, max) => { const n = {}; return pickStories(list, PER_SOURCE, 60).filter(i => (n[i._topic.key] = (n[i._topic.key] || 0) + 1) <= (i._topic.key === 'conflict' ? MAX_CONFLICT : PER_TOPIC)).slice(0, max); };
// News tab lists (Dec 30): Canada, U.S. and World, each ranked by how much the topic matters, how many outlets cover it and how new it is.
const inRegion = r => pickList(within(news.filter(i => i.region === r), HEADLINE_MAX_H, 72, 8), MAX_ARTICLES);
const articlesCa = inRegion('ca'), articlesUs = inRegion('us'), articlesWorld = inRegion('world');
const articles = pickList([...articlesCa, ...articlesUs, ...articlesWorld].sort((a, b) => b._score - a._score), MAX_ARTICLES); // mixed top list (Portfolio's My News)
// The same stories sorted into eight topics (Dec 30), from every region. Topics with few fresh stories reach back up to 72 h.
const SECTION_KEYS = ['stocks', 'economy', 'rates', 'bonds', 'companies', 'commodities', 'world', 'banks'], MAX_SECTION = 10;
const bySection = Object.fromEntries(SECTION_KEYS.map(k => [k, pickStories(within(news.filter(i => sectionsFor(i.title, i._topic.key).includes(k)), HEADLINE_MAX_H, 72, 5), PER_SOURCE, MAX_SECTION)]));
const inLists = new Set([...articlesCa, ...articlesUs, ...articlesWorld]);
const articlesMore = [...new Set(Object.values(bySection).flat())].filter(i => !inLists.has(i)); // topic stories that aren't in the three lists above
// Controversial in Canada: stories people are arguing about, with links to how other outlets covered them.
const debateScore = i => (i._debate.strong ? 4 : 0) + (i.coverage - 1) * 2 - ageHrs(i) / 6;
news.forEach(i => { i._debate = debateFor(i); });
const debates = pickStories(within(news.filter(i => i._debate && i._topic.key !== 'conflict'), DEBATE_MAX_H, 72, 4).sort((a, b) => debateScore(b) - debateScore(a)), DEBATE_PER_SOURCE, MAX_DEBATE);
debates.forEach(i => {
  const seenSrc = new Set([i.source]);
  i.also = news.filter(o => o !== i && o.region === 'ca' && sameStory(o, i) && !seenSrc.has(o.source) && seenSrc.add(o.source)).slice(0, 3).map(o => ({ source: o.source, url: o.url }));
});
const used = new Set([...articles, ...articlesCa, ...articlesUs, ...articlesWorld, ...debates].map(a => a.url));
const ticker = news.filter(i => !used.has(i.url) && ageHrs(i) <= TICKER_MAX_H).sort((a, b) => b.date - a.date).slice(0, MAX_TICKER);
const official = capBy(unique.filter(i => i.official && officialMatters(i)), OFFICIAL_PER_SOURCE, MAX_OFFICIAL);

// ---------- Better photos ----------
// 1) reuse images already found on earlier runs, 2) read the article page's share image (og:image / twitter:image),
// 3) StatCan: use the chart from that day's release, 4) last resort: a real photo of the source from Wikipedia.
const PAGE_UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36', 'Accept': 'text/html' };
const BAD_IMG = /\.svg(\?|$)|logo|favicon|sprite|placeholder|default[-_]?(og|share|image)|blank\.(gif|png)|1x1|pixel/i;
const prevImages = {};
try {
  if (existsSync('news.json')) {
    const prev = JSON.parse(readFileSync('news.json', 'utf8'));
    [].concat(prev.articles || [], prev.articles_ca || [], prev.articles_us || [], prev.articles_world || [], prev.articles_more || [], prev.debates || [], prev.official || [], prev.ticker || []).forEach(a => { if (a.url && a.image && !a.fallback_image) prevImages[a.url] = a.image; });
  }
} catch (e) { /* first run */ }

const abs = (u, base) => { try { return new URL(u.replace(/&amp;/g, '&'), base).href; } catch (e) { return ''; } };
function metaImage(html, base) {
  const pats = [
    /<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]*content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]*property=["']og:image(?::secure_url)?["']/i,
    /<meta[^>]+name=["']twitter:image(?::src)?["'][^>]*content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]*name=["']twitter:image(?::src)?["']/i,
  ];
  for (const re of pats) { const m = html.match(re); if (m) { const u = abs(m[1], base); if (/^https:/.test(u) && !BAD_IMG.test(u)) return u; } }
  return '';
}
function statcanChart(html, base) {
  const m = html.match(/<img[^>]+src=["']([^"']*(?:cg-?[a-z]?\d+|chart|graph)[^"']*\.(?:png|jpe?g))["']/i);
  return m ? abs(m[1], base) : '';
}
async function pageImage(item) {
  try {
    const res = await fetch(item.url, { headers: PAGE_UA, redirect: 'follow', signal: AbortSignal.timeout(9000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const html = (await res.text()).slice(0, 400000);
    if (item.source === 'Statistics Canada') { const c = statcanChart(html, res.url); if (c) return c; }
    return metaImage(html, res.url);
  } catch (e) { console.log(`  no page image for ${item.source}: ${e.message}`); return ''; }
}

// Wikipedia lead photos of each source (fetched by title; logos/.svg are skipped).
const SOURCE_PHOTO_PAGES = {
  'Federal Reserve': ['Eccles Building', 'Federal Reserve'],
  'Bank of Canada': ['Bank of Canada Building', 'Bank of Canada'],
  'Finance Canada': ['Parliament Hill', 'Centre Block'],
  'Statistics Canada': ['Statistics Canada', 'Tunney\'s Pasture', 'Ottawa'],
  'U.S. SEC': ['Station Place (Washington, D.C.)', 'United States Capitol', 'Washington, D.C.'],
  'WSJ Markets': ['Wall Street', 'New York Stock Exchange'],
  'MarketWatch': ['New York Stock Exchange', 'Wall Street'],
  'CNBC': ['New York Stock Exchange', 'Wall Street'],
  'Globe and Mail': ['Toronto Stock Exchange', 'Bay Street', 'Financial District, Toronto'],
  'Bloomberg': ['New York Stock Exchange', 'Wall Street'],
  'New York Times': ['Wall Street', 'New York Stock Exchange'],
  'Financial Times': ['City of London', 'London Stock Exchange'],
  'The Guardian': ['City of London', 'London Stock Exchange'],
  'DW': ['Frankfurt Stock Exchange', 'Frankfurt'],
  'European Central Bank': ['Seat of the European Central Bank', 'European Central Bank'],
  'Bank of England': ['Bank of England'],
  'U.S. BEA': ['United States Capitol'],
  'Financial Post': ['Bay Street', 'Toronto Stock Exchange'],
  'CBC Business': ['Bay Street', 'Financial District, Toronto'],
};
const sourcePhoto = {};
async function wikiPhoto(source) {
  if (source in sourcePhoto) return sourcePhoto[source];
  for (const t of SOURCE_PHOTO_PAGES[source] || []) {
    try {
      const res = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(t.replace(/ /g, '_')), {
        headers: { 'User-Agent': 'TheDailySignal/1.0 (personal news digest; github.com/grignonjayden/the-daily-signal)' }, signal: AbortSignal.timeout(9000) });
      if (!res.ok) continue;
      const j = await res.json();
      const u = (j.thumbnail && j.thumbnail.source) || '';
      if (u && !BAD_IMG.test(u) && !/\.svg/i.test((j.originalimage && j.originalimage.source) || '')) {
        console.log(`  source photo for ${source}: ${t} -> ${u}`);
        return (sourcePhoto[source] = u);
      }
    } catch (e) { /* try next title */ }
  }
  return (sourcePhoto[source] = '');
}

async function fillImages(items) {
  const queue = items.filter(i => !i.image);
  queue.forEach(i => { if (prevImages[i.url]) i.image = prevImages[i.url]; });
  const todo = queue.filter(i => !i.image);
  for (let k = 0; k < todo.length; k += 6) {
    await Promise.all(todo.slice(k, k + 6).map(async i => { i.image = await pageImage(i); }));
  }
  for (const i of items) if (!i.image) { i.image = await wikiPhoto(i.source); if (i.image) i.fallback_image = true; }
  const n = items.filter(i => i.image).length;
  console.log(`Images: ${n}/${items.length} (${items.filter(i => i.fallback_image).length} are source photos)`);
}
await fillImages([...new Set([...articles, ...articlesCa, ...articlesUs, ...articlesWorld, ...articlesMore, ...debates]), ...official, ...ticker]); // ticker images feed the News story mode (Reels)

const now = new Date();
const card = a => ({
  title: a.title, source: a.source, url: a.url, snippet: a.snippet, image: a.image || undefined, fallback_image: a.fallback_image || undefined,
  time: fmt(a.date, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }),
  coverage: a.coverage > 1 ? a.coverage : undefined,
  region: a.region, canus: a.canus || undefined, topic: a._topic ? a._topic.label : undefined, why: a._topic ? a._topic.why : undefined, ts: a.date.getTime(),
});
const out = {
  generated_at: fmt(now, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET',
  date_key: now.toLocaleDateString('en-CA', { timeZone: TZ }),
  updated_ts: now.getTime(),
  articles: articles.map(card),
  articles_ca: articlesCa.map(card),
  articles_us: articlesUs.map(card),
  articles_world: articlesWorld.map(card),
  articles_more: articlesMore.map(card),
  sections: Object.fromEntries(Object.entries(bySection).map(([k, v]) => [k, v.map(i => i.url)])), // links into the lists above
  debates: debates.map(a => ({ ...card(a), topic: a._debate.topic, question: a._debate.question || undefined, also: a.also.length ? a.also : undefined })),
  outlets: [...new Set(results.flat().filter(i => !i.official && !i.signal).map(i => i.source))],
  feeds_failed: feedStatus.filter(f => !f.ok).map(f => f.source + ': ' + (f.error || 'no items') + ' · ' + f.url),
  official: official.map(card),
  ticker: ticker.map(t => {
    const sameDay = t.date.toLocaleDateString('en-CA', { timeZone: TZ }) === now.toLocaleDateString('en-CA', { timeZone: TZ });
    return { time: fmt(t.date, sameDay ? { hour: 'numeric', minute: '2-digit' } : { month: 'short', day: 'numeric' }), title: t.source + ' — ' + t.title, url: t.url, ts: t.date.getTime(), region: t.region, topic: t._topic.label, why: t._topic.why,
      snippet: t.snippet || undefined, image: t.image || undefined, fallback_image: t.fallback_image || undefined };
  }),
};

writeFileSync('news.json', JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote news.json: ${out.articles.length} articles, ${out.articles_ca.length} Canada, ${out.articles_us.length} U.S., ${out.articles_world.length} world, ${out.debates.length} debates, ${out.official.length} official, ${out.ticker.length} ticker rows.`);
