// Sorting rules for the News tab: which stories can affect a portfolio or a money decision (Dec 30, 2026),
// and which Canadian money stories people are arguing about ("Controversial in Canada", Dec 28). Used by fetch-news.mjs.

// ---------- What counts as news on TDS (Dec 30, 2026, Jayden: "I don't want random news stories") ----------
// A story is kept only if its headline is about something that can move a portfolio or a money decision.
// marketTopic() returns { key, label, weight, why } or null. `why` is written for Canadians, 90 characters at most (Reels show it whole), and depends on where the story is from.
// Everything else (crime, sports, weather, celebrities, reader-advice columns, stock picks) is dropped from every News list.
const JUNK = /\b(world juniors|olympic\w*|playoffs?|goalie|hockey|maple leafs|raptors|blue jays|nba|nfl|nhl|mlb|movies?|film|album|concert|singer|actor|actress|celebrit\w*|bungalow|mansion|holiday decor|recipes?|horoscope|obituary|dead at|dies at|stabb\w*|shooting|homicide|murder\w*|strangled|sexual assault|collision|smash-and-grab|arrest(ed|s)?|suspects?|snow\w*|blizzard|windstorm|lottery|lotto|jackpot|pok[ée]mon|santa's|santa claus is|spacewalk\w*|astronauts?|museum|podcast|odd lots|masters in business|perspective:|wedding|royal family|gift cards?|class[- ]action|tribute|restaurant in|penalty imposed|city of|stole|warship|soccer|epstein|battery fires?|human rights|cybersecurity test)\b/i;
const COLUMN = /\b(investment case|stocks? to (buy|own|watch|sell)|should (you|i)\b|best stocks?|top (stock )?picks?|favorite stocks?|buy the dip|bull case|bear case|price target|market talk|time to buy|worth buying|analysts? (love|like|say)|this analyst|jefferies comments|upside across|comparison|daily chart|charts? of the (day|year)|why is .* stock|stocks making the biggest moves|close of trade|market call this week|news of the day|morning update|front page|best mortgage rates|best (gic|savings)|wild predictions|year in review|how data and graphics|ready to retire|closing bell|what time|what's open|open on christmas|jim cramer|jon erlichman|\d+ stocks|^is it\b|gifting|charitable|here's what to do|may cover|family member|strategy does better|dogs of the dow|hotel bill|stock movers|latest oil market news|futures today:|dollar index|little changed\b(?!.*:)|here's (what|why) i\b)/i;
const FIRST_PERSON = /(^|[^A-Za-z])(I|I'm|I've|I'll|I'd|My|my|we're|We're|we'll|We'll|We spent|we spent|our|Our)(?![A-Za-z.])/;
const BIG_US = /\b(nvidia|apple|microsoft|amazon|alphabet|google|meta|tesla|broadcom|oracle|berkshire|jpmorgan|goldman|bank of america|citigroup|wells fargo|morgan stanley|walmart|costco|exxon\w*|chevron|eli lilly|unitedhealth|visa|mastercard|netflix|amd|intel|micron|openai|anthropic|spacex|boeing|big tech|megacap\w*|magnificent seven)\b/i;
const BIG_CA = /\b(rbc|royal bank|td bank|scotiabank|bmo|cibc|national bank|desjardins|shopify|enbridge|suncor|cenovus|cnrl|canadian natural|imperial oil|tc energy|cn rail|cpkc|air canada|westjet|porter|bce|bell canada|rogers|telus|loblaw|metro inc|canadian tire|couche-tard|dollarama|brookfield|manulife|sun life|intact|nutrien|barrick|agnico|teck|cameco|sherritt|magna|bombardier|cae|hydro-qu[ée]bec|hydro one|canada post|via rail|maple leaf foods|constellation software|cohere|celestica|cpp investments|caisse|teachers' pension)\b/i;
const MONEY = /\b(shares?|stocks?|market\w*|invest\w*|profits?|earnings|revenue|sales|deals?|bills?|borrow\w*|financ\w*|spending|spend|bet|billion|trillion|million|export\w*|curbs?|tariffs?|ipo|bonds?|debt|valuation|takeover|acqui\w*|merger|layoffs?|cuts?|jobs|prices?|slump\w*|rally|rallies|surge\w*|soar\w*|slide\w*|tumble\w*|fall|falls|rise|rises|strike vote|lockout|regulat\w*|cyber\w*|hack(ed|ers)?|data breach|outage|antitrust|forecast\w*|outlook|slowdown|risks?|demand|supply|plant|factory|trade|results|ceo|coo|president|costs?|fund\w*)\b|[$€£]\d/i;
// Small overseas markets and local stories that don't reach Canadian wallets.
const MINOR = /\b(singapore|malaysia\w*|colombia\w*|netherlands|dutch|dominican|ecuador|philippin\w*|thailand|vietnam|pakistan|nigeria|kenya|serbia|chile|peru|argentina|turkey|turkish|emkay|nifty|uk jobs|panda bond|property tycoon|youth sport)\b/i;
const MAJOR = /\b(china|chinese|beijing|hong kong|japan\w*|nikkei|yen|asian?|europe\w*|euro|eurozone|eu|germany|german|france|french|u\.?k\.?|britain|british|ftse|london|india\w*|mexic\w*|opec\+?|saudi\w*|iran\w*|israel\w*|russia\w*|ukrain\w*|mideast|middle east|gulf|hormuz|red sea|taiwan\w*|south korea\w*|sk hynix|samsung|tsmc|australia\w*|brazil\w*|venezuela\w*|cuba\w*|world|global\w*|imf|oecd|g7|g20|nato|wto)(?![a-z])/i;

const c = (key, label, weight, re, ca, us, world, need) => ({ key, label, weight, re, need, why: { ca, us: us || ca, world: world || us || ca } });
const TOPICS = [
  c('boc', 'Interest rates', 7, /\b(bank of canada('s)?|boc('s)?|macklem|overnight rate)\b/i,
    'The Bank of Canada’s rate steers mortgages, lines of credit, GIC rates and bond prices.'),
  c('fed', 'Interest rates', 7, { test: t => /\b(Fed|FOMC)\b/.test(t) || /\b(federal reserve|the fed|fomc|warsh|powell)\b/i.test(t) },
    'Fed moves tend to push Canadian bond yields, fixed mortgage rates and the loonie.'),
  c('cbank', 'Interest rates', 5, /\b(ecb|european central bank|bank of england|boe|bank of japan|boj|people's bank of china|pboc|banxico|central banks?|central bankers?)\b/i,
    'Rate moves abroad can shift bond yields, which feed into Canadian mortgage rates.'),
  c('markets', 'Markets', 4, /\b(stock ?markets?|stocks|equities|wall st(reet)?|bay street|tsx|s&p( 500)?|nasdaq|the dow|dow (jones|futures|falls?|rises?|and)|stock futures|bond (yields?|markets?|prices?|sales?|traders?)|treasury (yields?|bonds?)|treasuries|yields?|bonds|nikkei|ftse|hang seng|world shares|global markets|sell-?off|death cross(es)?|bull market|bear market|market crash|etfs?)\b/i,
    'This is the direct read on Canadian stocks, index funds and most pensions.',
    'U.S. stocks are a large part of most Canadian RRSPs, TFSAs and pensions.',
    'Overseas markets often set the tone for the TSX open and move international funds.'),
  c('crypto', 'Crypto', 2, /\b(bitcoin|crypto\w*|ethereum|ether|stablecoins?)\b/i,
    'This matters if you hold coins, crypto ETFs or crypto-linked stocks.'),
  c('trade', 'Trade', 6, /\b(tariffs?|counter-?tariffs?|trade (war|deals?|talks?|truce|pact|deficit|surplus|agreement|minister|tensions?|negotiat\w*)|cusma|usmca|exports?|imports?|export (curbs?|controls?|bans?)|duties|sanctions?|rare earths?|supply chains?|soybeans|(output|production) (capacity|curbs?|cuts?)|chip (curbs?|bill|export\w*)|buy canadian)\b/i,
    'Most Canadian exports go to the U.S., so this can affect jobs, prices and TSX companies.',
    'The U.S. buys most of our exports, so this can move TSX companies and the loonie.',
    'Trade fights can raise prices here and move the global stocks in Canadian funds.'),
  c('energy', 'Energy', 5, /\b(oil|crude|opec\+?|brent|wti|natural[- ]gas|lng|pipelines?|refiner(y|s|ies)|energy patch|oil ?patch|oil ?sands|gasoline|gas prices|diesel|electricity (prices|rates)|energy (prices|stocks|sector))\b/i,
    'Energy is one of the biggest parts of the TSX, and it shows up in gas and heating bills.',
    'Energy prices move Canadian producers on the TSX, the loonie and what we pay at the pump.'),
  c('inflation', 'Cost of living', 6, /\b(inflation|cpi|pce|consumer prices?|producer prices?|cost of living|affordability|(grocery|food|rent) (prices?|bills?|costs?)|price (hikes?|increases?))\b/i,
    'Rising prices eat into savings and make it harder for the Bank of Canada to cut rates.',
    'U.S. inflation steers the Fed, which feeds into Canadian mortgage rates and stocks.',
    'Inflation abroad can raise import prices here and shift global interest rates.'),
  c('housing', 'Housing', 5, /^(?!.*(diplomat|drone|missile)).*\b(mortgages?|housing|canada homes|home ?(sales|prices|buyers?|owners?|building|builders?)|real estate|condos?|rents?|renters?|landlords?)\b/i,
    'Housing is most Canadians’ biggest cost and a big part of what our banks earn.',
    'U.S. housing is a clue to the wider economy and to demand for Canadian lumber.',
    'Housing trouble in a big economy can spread to banks, metals prices and global growth.'),
  c('metals', 'Metals & materials', 4, /\b(gold|silver|copper|alumin(i)?um|steel|lumber|softwood|potash|uranium|lithium|nickel|precious metals|critical minerals?|bullion|commodit(y|ies)|mining|miners?|mine|fertilizer|wheat|canola|crops?)\b(?! medal)/i,
    'Miners are a big part of the TSX, so these prices move Canadian index funds.'),
  c('tax', 'Taxes & budgets', 5, /\b(tax(es)?|taxpayers?|budget|deficits?|cpp|old age security|oas|tfsas?|rrsps?|fhsas?|resps?|pensions?|pension funds?|debt ceiling|government shutdown|stimulus|subsid(y|ies)|bailouts?|national debt|spending cuts?)\b/i,
    'Tax and benefit changes affect take-home pay and retirement savings.',
    'This can move bond yields and the U.S. stocks many RRSPs and TFSAs hold.',
    'Big spending changes abroad can move bond yields and growth, which reach Canadian funds.'),
  c('jobs', 'Jobs', 5, /\b(jobs? (report|numbers|growth|cuts?|market)|jobs|unemployment|jobless|payrolls?|lay ?offs?|hiring|wages?|labou?r (market|shortage|force|dispute)|lockout|strike (vote|mandate|notice|deadline)|back-to-work|minimum wage)\b/i,
    'Jobs and pay drive spending, loan defaults and the Bank of Canada’s next rate decision.',
    'The U.S. job market steers the Fed and demand for what Canada sells there.'),
  c('autos', 'Autos', 4, /\b(automakers?|auto (sector|industry|plants?|parts|sales)|car ?makers?|stellantis|general motors|ford motor|honda|toyota|nissan|evs?|electric vehicles?|magna)\b/i,
    'Auto plants support thousands of Ontario jobs and are tied into U.S. supply chains.',
    'Canadian auto plants and parts makers are built into U.S. supply chains.',
    'Global carmakers run plants in Ontario, so their plans can affect jobs here.'),
  c('currency', 'Currencies', 4, /\b(loonie|canadian dollar|u\.?s\.? dollar|(?<!-)dollar(?! (tree|general|store))|greenback|yen|yuan|euro|currenc(y|ies)|foreign exchange)\b/i,
    'The loonie affects import and travel costs, and what your U.S. investments are worth.',
    'A stronger U.S. dollar raises import prices here but lifts the value of U.S. holdings.',
    'Big currency moves can shake global stocks and what international funds are worth.'),
  c('ai', 'AI & chips', 4, { test: t => /\bAI\b/.test(t) || /\b(chips?|chipmakers?|chipmaking|semiconductors?|data[- ]cent(er|re)s?|nvidia|openai|anthropic|broadcom|tsmc|sk hynix|samsung|cohere)\b/i.test(t) },
    'AI spending is reshaping Canadian tech, power demand and big pension fund investments.',
    'AI giants are a big slice of the S&P 500, which many RRSPs and TFSAs hold.',
    'Asian chipmakers supply the AI boom, so this can move tech stocks in global funds.', MONEY),
  c('economy', 'Economy', 5, /\b(econom(y|ies|ic|ists?)|recession|gdp|retail sales|consumer (spending|confidence|sentiment)|manufacturing|productivity|factory (output|activity)|business investment|bankruptc(y|ies)|insolvenc(y|ies))\b/i,
    'How fast the economy grows shapes jobs, company profits and interest rates.',
    'When the U.S. economy shifts, Canadian exports and stocks usually feel it.',
    'Growth in big economies drives demand for Canadian oil, metals and grain.'),
  c('banks', 'Banks', 4, /\b(?<!food |blood |west |power |student )(banks?|lenders?|insurers?|insurance|credit cards?|loans?|private credit|private equity|hedge funds?|cash (shortage|demand|withdrawals?)|demand for cash|low on cash|securities (commission|regulator)|osc)\b/i,
    'Banks are the largest group on the TSX, and this can touch accounts and borrowing.',
    'Trouble or strength at U.S. lenders often carries over to Canadian bank stocks.',
    'Stress in banking abroad can spread quickly to bank stocks and credit everywhere.', /./),
  c('company', 'Companies', 3, /\b(takeover|acquir(e|es|ed|ing)|acquisition|merger|buyout|earnings|quarterly|profits?|revenue|dividends?|ipo|creditor protection|shares|investors?|private placement|business investment)\b(?! (image|video|photo|story|tips|details))/i,
    'Company news like this can move the stock and the Canadian funds that hold it.',
    'This company is widely held, so news here can move U.S. index funds many Canadians own.',
    'Deals this size can move international funds and signal where companies see growth.'),
  c('bigco', 'Companies', 3, { test: t => BIG_US.test(t) || BIG_CA.test(t) },
    'Company news like this can move the stock and the Canadian funds that hold it.',
    'This company is widely held, so news here can move U.S. index funds many Canadians own.', '', MONEY),
  c('spending', 'Public spending', 3, /\$ ?[\d.,]+ ?-?(b|bn|billion)\b/i,
    'This can create work for Canadian companies and add to government debt.',
    'This can move U.S. companies and bond yields that Canadian funds are tied to.'),
  // Conflicts count only when several outlets are covering them (checked in fetch-news.mjs) and never fill a list.
  c('conflict', 'Conflict', 3, { test: t => /\b(strikes?|airstrikes?|war|attack(s|ed)?|missiles?|invasion|ceasefire|truce|blockade|escalat\w*|nuclear)\b/i.test(t) && /\b(cuba\w*|iran\w*|israel\w*|russia\w*|ukrain\w*|china|taiwan|venezuela|saudi|mideast|middle east|hormuz|red sea|nato|north korea)\b/i.test(t) },
    'Conflict can push up oil and gold, weaken the loonie and make stocks jumpy.'),
];
const CONFLICT_LOCAL = /\b(killed|kills|soldier|rejoice|front ?line|poll|protest\w*|cruise passengers|what to know|live updates here)\b/i;
const plain = s => (s || '').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"');
export function marketTopic(i) {
  const t = plain(i.title), region = i.region === 'ca' ? 'ca' : i.region === 'us' ? 'us' : 'world';
  if (JUNK.test(t) || COLUMN.test(t) || FIRST_PERSON.test(t.replace(/"[^"]*"|(^|\s)'[^']*'/g, ' '))) return null;
  const hit = TOPICS.find(x => x.re.test(t) && (!x.need || x.need.test(t)));
  if (!hit) return null;
  if (hit.key === 'conflict' && (CONFLICT_LOCAL.test(t) || (region === 'ca' && !/\b(airlines?|flights?|oil|gas|exports?|prices?|markets?|sanctions?|econom\w*)\b/i.test(t)))) return null;
  // One company's news only counts outside Canada when the company is widely held.
  if (hit.key === 'company' && region !== 'ca' && !BIG_US.test(t)) return null;
  // World stories must be about a big economy, or about something priced worldwide.
  if (region !== 'ca' && MINOR.test(t)) return null;
  if (region === 'world' && !MAJOR.test(t) && !['energy', 'metals', 'ai'].includes(hit.key)) return null;
  return { key: hit.key, label: hit.label, weight: hit.weight, why: hit.why[region] };
}
// ---------- News by topic (Dec 30, Jayden): the eight sections on the News tab ----------
// The headline decides the main section, then the topic found by marketTopic(). A headline that also names a central bank or bonds shows there too.
const SEC_BY_TOPIC = { boc: 'rates', fed: 'rates', cbank: 'rates', markets: 'stocks', inflation: 'economy', jobs: 'economy', economy: 'economy', housing: 'economy', tax: 'economy', spending: 'economy',
  company: 'companies', bigco: 'companies', ai: 'companies', autos: 'companies', energy: 'commodities', metals: 'commodities', currency: 'commodities', trade: 'world', conflict: 'world', banks: 'banks' };
const SEC_RULES = [
  ['', /\b(copper (network|wires?|lines?)|landlines?)\b/i],
  ['commodities', /^(spot )?(gold|silver|oil|crude|brent|natural gas|copper|alumin(i)?um|loonie|canadian dollar|dollar|yen)\b(?! (tree|general))/i],
  ['banks', /\b(pension (funds?|plans?)|hoopp|cpp investments|cppib|teachers'? pension|omers|caisse|cdpq|optrust|blackrock|vanguard|asset managers?|hedge funds?|private equity|investment bank\w*|goldman|jpmorgan|morgan stanley|citigroup|wells fargo|bank of america|rbc|royal bank|td bank|scotiabank|bmo|cibc|national bank|manulife|sun life|osfi)\b/i],
  ['stocks', /(^|: )((asian?|european|u\.?s\.?|canadian|chinese|japan\w*|global|world) )?(stocks?|shares|stock futures|equities)\b|\b(tsx|s&p 500|nasdaq|the dow|dow jones|wall street|nikkei|ftse|stock markets?|stock futures|death cross(es)?)\b/i],
  ['bonds', /\b(bonds?|treasur(y|ies) (yields?|notes?|bonds?|auctions?|market)|treasuries|yields?|yield curve|credit (spreads?|ratings?|markets?|risk)|junk debt|high-yield|private credit|gilts?|debt (sales?|market))\b/i],
  ['world', /\b(sanctions?|tariffs?|air ?strikes?|strikes? on|ceasefire|blockade|hormuz)\b/i],
];
const secRule = k => SEC_RULES.find(x => x[0] === k)[1];
export function sectionsFor(title, topicKey) {
  const t = plain(title), r = SEC_RULES.find(x => x[1].test(t));
  if (r && !r[0]) return [];
  const rates = SEC_BY_TOPIC[topicKey] === 'rates', out = new Set();
  const main = rates && !secRule('stocks').test(t) ? 'rates' : r ? r[0] : SEC_BY_TOPIC[topicKey];
  if (main) out.add(main);
  if (rates) out.add('rates');
  if (secRule('bonds').test(t)) out.add('bonds');
  return [...out];
}
// Official releases: only the ones people act on (rates, prices, jobs, growth, trade, housing, markets rules).
const OFFICIAL_KEY = /\b(policy (interest )?rate|interest rate|fomc|minutes|monetary policy|financial stability|stress test|summary of deliberations|business outlook|consumer expectations|consumer price|price index|labour force|employment|job vacanc\w*|payroll|gross domestic product|gdp|retail trade|wholesale trade|manufacturing|merchandise trade|international trade|securities transactions|balance (of payments|sheets?)|building (permits|construction)|housing|new home|mortgage|household|income|budget|fiscal|tax\w*|tariffs?|remission|trade|debt|bonds?|inflation|crypto\w*|stablecoins?|energy|crude|natural gas|farm|bank(s|ing)?)\b/i;
export const officialMatters = i => i.source === 'Bank of Canada' ? !/\b(museum|award|scholarship|standards advisory|fellowship|appoint\w*|holiday schedule)\b/i.test(i.title) : OFFICIAL_KEY.test(i.title) && !/\b(community reinvestment|standards advisory|enforcement action|termination of|charges?|approval of (application|proposal)|appoint\w*)\b/i.test(i.title);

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
