# The Daily Signal

Financial news made easier: a free daily briefing for Canadians who don't work in finance.

**Live site:** https://grignonjayden.github.io/The-Daily-Signal/
**Try the portfolio tools:** https://grignonjayden.github.io/The-Daily-Signal/#sample

Designed and built by Jayden Grignon.

## What's inside
- **Daily Signal button** (header, every tab): the day in a few short blurbs: biggest story, markets, crypto, and Canada when a rate changes or something big happens. The story and Canada blurbs come from `daily_signal` in `markets.json`; rate changes come from `canada.json`.
- **Markets and Crypto:** live prices, a plain-language mood for each index, sectors and the day's biggest moves.
- **News:** only stories that can affect a portfolio or a money decision, in three lists: Canada, U.S. (with what it could mean for Canadian portfolios) and World (with how it reaches Canada). Also Controversial in Canada (money and policy debates, with a neutral question and other outlets' coverage), federal decisions and official releases.
- **For you reel** (first circle in News story mode): how your own holdings moved, then the markets and crypto. Built on your device.
- **Canada:** gas prices, the loonie, Bank of Canada rate, mortgage and GIC rates.
- **Benefits:** which government benefits you may qualify for, and payment dates.
- **Portfolio:** holdings, watchlist, net worth, and risk and reward explained simply. Everything stays in your browser.

## How it works
- One static page: `index.html` (layout and styles) and `app.js` (everything else), hosted on GitHub Pages. No framework, no tracking, no accounts. Optional device sync keeps an encrypted copy in the visitor’s own GitHub gist.
- After editing `app.js`, change the `?v=` number on its `<script>` tag in `index.html` so browsers pick up the new version.
- Every data update goes through `scripts/check-data.mjs` (refuses broken files) and `scripts/commit-data.sh` (safe when several updates push at once). Three failures in a row open a GitHub issue.
- GitHub Actions run small Node scripts (`scripts/`) that pull prices, headlines and official statistics into JSON files.
- News and market prices refresh about every 2 minutes, portfolio prices about every 15, and Canadian statistics several times a day.
- Written analysis is researched with Claude, an AI assistant, and follows `docs/editorial-guide.md`. If it gets out of date, the site hides it and shows live numbers only.

A research digest, not investment advice.
