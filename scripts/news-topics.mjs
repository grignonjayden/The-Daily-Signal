// Sorting rules for two News sections (Dec 28, 2026, Jayden): "Financial news" (strictly money stories)
// and "Controversial in Canada" (Canadian stories people are arguing about). Used by fetch-news.mjs.

// ---------- Financial news ----------
const FINANCE_OUTLETS = new Set(['WSJ Markets', 'CNBC', 'MarketWatch', 'Bloomberg', 'Yahoo Finance', 'Investing.com', 'Fox Business', 'Financial Post', 'BNN Bloomberg', 'CBC Business']);
// Clear money words: enough on their own, whoever published the story.
const FIN_STRONG = /\b(stock ?markets?|stocks?|equities|tsx|s&p 500|nasdaq|dow jones|the dow|wall street|bay street|bond (yields?|markets?|prices?|sales?)|treasury yields?|interest rates?|rate (cuts?|hikes?|hold|decision)|mortgage rates?|mortgages?|bank of canada|federal reserve|the fed|inflation|cpi|gdp|recession|earnings|quarterly (results|profits?|loss)|dividends?|ipo|takeover|buyout|mergers?|acquisitions?|investors?|hedge funds?|etfs?|loonie|canadian dollar|u\.s\. dollar|oil prices?|crude|opec|gold prices?|bitcoin|crypto\w*|trade deficit|trade surplus|jobs report|unemployment|payrolls|layoffs?|home (sales|prices)|housing market|retail sales|consumer spending|bankruptcy|insolvency|creditor protection|tfsa|rrsp|fhsa|pension funds?|credit card (debt|rates?)|economy|economists?|gas prices|natural gas|energy patch|private equity|venture capital|market cap|short[- ]sellers?)(?!\w)/i;
// Words that are about money in a business outlet but not always elsewhere ("shares a story", "gold medal", "signs a deal").
const FIN_WEAK = /\b(shares?|markets?|economic|profits?|revenue|sales|(?<!big )deal|tariffs?|fed|bonds?|yields?|treasur(y|ies)|oil|gold|silver|copper|lumber|dollar|currency|banks?|lenders?|loans?|debt|deficit|budget|tax(es)?|exports?|imports?|prices?|costs?|fund|funds|funding|invest\w*|valuation|billion|million|trillion|chipmakers?|automakers?|retailers?|insurers?|ceo|cfo|companies|startup|rally|slump|forecast|guidance|commodit(y|ies)|futures|settlement)\b/i;
const NOT_FIN = /\b(world juniors|olympic|playoffs?|goalie|hockey|nba|nfl|nhl|mlb|movie|film|album|concert|recipe|horoscope|obituary|dead at|killed|stabb\w*|shooting|homicide|murder|crash(es)? on highway|collision|smash-and-grab|arrested|snow|storm|weather|lottery)\b/i;
// Stock-pick columns and data-feed stubs: TDS never tells anyone what to buy.
const PICKS = /\b(investment case|stocks? to (buy|own|watch|sell)|should you buy|best stocks?|top (stock )?picks?|buy the dip|strategy does better|price target|market talk|time to buy|worth buying|analysts? (love|like))\b/i;
export function isFinancial(i) {
  const t = i.title || '';
  if (NOT_FIN.test(t) || PICKS.test(t)) return false;
  return FIN_STRONG.test(t) || (FINANCE_OUTLETS.has(i.source) && FIN_WEAK.test(t));
}

// ---------- Controversial in Canada ----------
// Each topic has one neutral question, so readers see what the disagreement is about without TDS picking a side.
const DEBATES = [
  ['Immigration', /\b(immigra\w*|refugees?|asylum|newcomers?|temporary foreign workers?|international students?|deport\w*|permanent residents?)\b/i, 'How many newcomers should Canada take in, and how should it balance jobs and humanitarian goals with pressure on housing and services?'],
  ['Energy & climate', /\b(pipelines?|carbon (tax|price|pricing)|emissions? cap|oil ?sands|climate (policy|plan|targets?|rules?)|coal mine|ev mandate|tanker ban)\b/i, 'How should Canada weigh energy jobs and growth against climate and environmental goals?'],
  ['Separation & unity', /\b(separati\w*|sovereignt\w*|independence (vote|referendum|movement|petition)|referendum|alberta independence|national unity)\b/i, 'How much power should provinces have, and should any be able to vote on leaving Canada?'],
  ['Language & religion laws', /\b(bill 21|bill 96|secularism|religious symbols|notwithstanding clause|french[- ]language law|language law)\b/i, 'Where is the line between a province’s right to set its rules and people’s Charter rights?'],
  ['Indigenous rights', /\b(land claims?|aboriginal title|treaty rights|duty to consult|first nations?|indigenous|m[ée]tis|residential schools?)\b/i, 'How should governments, companies and Indigenous nations share decisions about land, resources and services?'],
  ['Guns', /\b(firearms?|gun (ban|buyback|control|laws?|owners?)|buyback)\b/i, 'Do tighter gun rules make people safer, or mostly affect licensed owners?'],
  ['Assisted dying', /\b(maid|medical assistance in dying|assisted dying)\b/i, 'Who should qualify for medical assistance in dying, and what safeguards are needed?'],
  ['Drug policy', /\b(safe(r)? supply|supervised (consumption|injection)|decriminali\w*|involuntary (care|treatment)|overdose prevention)\b/i, 'Should drug policy lean more on treatment and enforcement or on harm reduction?'],
  ['Justice & policing', /\b(bail|parole|sentenc\w*|charter|supreme court of canada|rcmp|police (conduct|oversight|budget)|police watchdog)\b/i, 'How should the system balance public safety with people’s rights and accountability?'],
  ['Labour disputes', /\b(labou?r (dispute|action|board)|lockout|picket\w*|back-to-work|unions?|strike (vote|mandate|deadline)|walkout|job action)\b/i, 'What is fair pay and job security, and when should governments step in?'],
  ['Health care', /\b(health ?care|hospitals?|emergency rooms?|private clinics?|pharmacare|nurses?|doctors?|surger(y|ies)|blood services)\b/i, 'How should health care be paid for and run, and who should deliver it?'],
  ['Schools & gender', /\b(pronouns?|gender|transgender|school boards?|book ban|curriculum|parental rights|dei)\b/i, 'Who should decide what happens in schools: parents, educators or government?'],
  ['Speech & media', /\b(online harms|censor\w*|hate speech|cbc funding|defund the cbc|online (news|streaming) act|free speech|antisemiti\w*|islamophobi\w*)\b/i, 'Where should Canada draw the line between free expression and preventing harm?'],
  ['Housing', /\b(housing|encampments?|homeless\w*|rent (control|increase|hike)s?|renters?|tenants?|landlords?|zoning|bike lanes?)\b/i, 'Who should housing rules protect, and who should pay to fix the shortage?'],
  ['Foreign policy & defence', /\b(gaza|israel\w*|palestin\w*|ukraine|cuba|airstrikes?|air strikes?|nato|defen[cs]e spending|fighter jets?|f-35s?|submarines?|foreign interference|china|india|sanctions)\b/i, 'What role should Canada play abroad, and how closely should it line up with its allies?'],
  ['Trade with the U.S.', /\b(tariffs?|cusma|usmca|trade (war|talks|deal)|counter-?tariffs?|buy canadian|51st state|annex\w*)\b/i, 'How hard should Canada push back against U.S. pressure, and what is it worth giving up for a deal?'],
  ['Public money', /\b(taxpayers?|subsid\w*|bailouts?|stellantis|\$[\d.,]+ ?(m|b|million|billion)|budget|deficit|tax(es)?|spending|procurement|contracts?|crown corporation)\b/i, 'Is this a good use of public money, and who benefits?'],
  ['Politics & ethics', /\b(ethics|conflict of interest|carney|poilievre|premiers?|ministers?|mps?|mpps?|liberals?|conservatives?|ndp|bloc|parliament|house of commons|senate|doug ford|danielle smith|legault|eby|mayor)\b/i, 'Did those in power act properly, and what should happen next?'],
];
// Words that mean people disagree. "Strong" ones are enough with any Canadian story.
const HEAT_STRONG = /\b(controvers\w*|backlash|outrage\w*|uproar|under fire|scandal\w*|divisive|polariz\w*|boycott\w*|fierce debate|heated debate)\b/i;
const HEAT = /\b(critic(s|ize[sd]?|izing|ism|al of)|slams?|slammed|condemn\w*|denounc\w*|blast(s|ed)|accus\w*|defends?|defended|oppos(e|es|ed|ing|ition)|protest\w*|rall(y|ies|ied) against|calls? (for|on)|resign\w*|lawsuit|sues?|sued|suing|court challenge|unconstitutional|scrap(s|ped|ping)?|bans?|banned|disput\w*|clash\w*|divided?|debat\w*|poll|majority of canadians|violat\w*|(public|judicial|ethics|commons|coroner.s|national) (inquiry|probe)|reject\w*|demands?|blockade\w*|walkout|repeal\w*|deeply concerned|concerns? (over|about)|pushback|push back|fears?|warns?|threaten\w*|split over|at odds|standoff|fallout)\b/i;
const NOT_DEBATE = /\b(world juniors|hockey|leafs|canucks|oilers|habs|raptors|blue jays|goalie|coach|movie|album|concert|recipe|lottery|dead at|storm|snowfall|freezing rain|weather|smash-and-grab|collision|recall(s|ed)?)\b/i;
const LOCAL_CRIME = /\b(found dead|dies|killed|siu investigat\w*|police (seek|search|investigat\w*)|stabb\w*|shooting|homicide|murder\w*|sexual assault|charged (with|after|in)|arrested|missing (man|woman|person|boy|girl|teen)|carjack\w*|robbery)\b/i;
export function debateFor(i) {
  if (i.region !== 'ca') return null;
  const t = i.title || '', all = t + ' ' + (i.snippet || '');
  if (NOT_DEBATE.test(t) || LOCAL_CRIME.test(t)) return null;
  const strong = HEAT_STRONG.test(all), heat = strong || HEAT.test(all);
  if (!heat) return null;
  const topic = DEBATES.find(([, re]) => re.test(t)) || (strong ? DEBATES.find(([, re]) => re.test(all)) : null);
  if (!topic && !strong) return null;
  return { topic: topic ? topic[0] : 'In dispute', question: topic ? topic[2] : '', strong };
}
