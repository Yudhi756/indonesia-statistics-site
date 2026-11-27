# Indonesia in Figures

An original national statistics site for Indonesia — population, economy,
health, education, trade and all 38 provinces — built as plain static files
(HTML + CSS + ES modules, no frameworks, no network requests).

## Pages

- **Overview** (`#/`) — headline indicator cards with year-on-year changes,
  real GDP growth 2019–2024, population trend 2015–2024, and key insights.
- **Population** (`#/population`) — age pyramid, growth trend, and a table of
  all 38 provinces with live search and clickable column sorting.
- **Economy** (`#/economy`) — a switcher between GDP growth, inflation and
  unemployment charts, plus GDP-by-sector composition (bars or donut).
- **Society & trade** (`#/society`) — health, education and export panels with
  a chart switcher, top export commodities, and 2024 trade figures.
- **Regions** (`#/regions`) — pick any province to see its population, capital,
  area, density and share of the national population.
- **About** (`#/about`) — methodology, sources and coverage notes.

## Figures

Values are rounded estimates compiled from BPS – Statistics Indonesia and
World Bank public releases (2024 unless noted). Provincial figures are
approximate estimates, labelled as such on the site.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand in (make.fun entry)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-frontend.ts` library.

## License

MIT — see `LICENSE`.
