# The Daily Signal

Financial news made easier: a free daily briefing for Canadians who don't work in finance.

**Live site:** https://grignonjayden.github.io/The-Daily-Signal/
**Try the portfolio tools:** https://grignonjayden.github.io/The-Daily-Signal/#sample

Designed and built by Jayden Grignon.

## What's inside
- **Markets and Crypto:** live prices, a plain-language mood for each index, sectors and the day's biggest moves.
- **News:** Financial news (money stories only), Controversial in Canada (what people are arguing about, with a neutral question and other outlets' coverage), top headlines, federal decisions and official releases.
- **Canada:** gas prices, the loonie, Bank of Canada rate, mortgage and GIC rates.
- **Benefits:** which government benefits you may qualify for, and payment dates.
- **Portfolio:** holdings, watchlist, net worth, and risk and reward explained simply. Everything stays in your browser.

## How it works
- One static page (`index.html`), hosted on GitHub Pages. No framework, no tracking, no accounts.
- GitHub Actions run small Node scripts (`scripts/`) that pull prices, headlines and official statistics into JSON files.
- News and market prices refresh about every 3 minutes, portfolio prices about every 15, and Canadian statistics several times a day.
- Written analysis is researched with Claude, an AI assistant, and follows `docs/editorial-guide.md`. If it gets out of date, the site hides it and shows live numbers only.

A research digest, not investment advice.
