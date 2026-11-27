// Page renderers for Indonesia in Figures. Each render function returns HTML
// for #app; interactive controls are wired up in main.js after the render.

import {
  HEADLINE,
  GDP_GROWTH,
  POPULATION_TREND,
  AGE_PYRAMID,
  SECTORS,
  INFLATION,
  UNEMPLOYMENT,
  LIFE_EXPECTANCY,
  EXPORTS,
  TRADE,
  EDUCATION,
  HEALTH,
  PROVINCES,
  META,
} from './data.js';
import { barChart, hbarChart, lineChart, donutChart, pyramidChart } from './charts.js';

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pageHead(kicker, title, intro) {
  return `<header class="page-head"><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><p class="lede">${intro}</p></header>`;
}

function sourceLine() {
  return `<p class="source-note">Source: ${esc(META.sourceNote)}</p>`;
}

function card(item) {
  const arrow = item.up ? '▲' : '▼';
  const cls = item.up ? 'up' : 'down';
  return `<article class="stat-card"><p class="stat-label">${esc(item.label)}</p><p class="stat-value">${esc(item.value)}</p><p class="stat-change ${cls}">${arrow} ${esc(item.change)}</p><p class="stat-note">${esc(item.note)}</p></article>`;
}

export function renderOverview() {
  const cards = HEADLINE.map(card).join('');
  return `
  ${pageHead('National statistics · Indonesia', 'Indonesia in Figures', 'The key numbers for the world’s fourth most populous country — population, economy, health and education — in one place. All figures are rounded estimates from public releases.')}
  <section class="card-grid" aria-label="Headline indicators">${cards}</section>
  <div class="two-col">
    <section class="panel"><h2>Real GDP growth, 2019–2024</h2>
      <p class="panel-sub">Annual change in real GDP, percent. The 2020 contraction was the pandemic recession; growth has held at about 5% since.</p>
      ${barChart(GDP_GROWTH, { unit: '%' })}
      ${sourceLine()}
    </section>
    <section class="panel"><h2>Population, 2015–2024</h2>
      <p class="panel-sub">Total population, millions (estimates). Indonesia passed 280 million people in 2024.</p>
      ${lineChart(POPULATION_TREND, { unit: 'm', decimals: 0 })}
      ${sourceLine()}
    </section>
  </div>
  <section class="panel"><h2>Three things to know</h2>
    <ol class="insights">
      <li><strong>A young, growing country.</strong> More than a quarter of Indonesians are under 15, and the working-age share keeps rising — a demographic dividend that lasts into the 2030s.</li>
      <li><strong>Steady 5% growth.</strong> After the 2020 pandemic contraction, real GDP growth returned to around 5% a year, driven by household consumption and manufacturing.</li>
      <li><strong>Java is the centre of gravity.</strong> Over half the population lives on Java, an island of about 7% of the land area — which is why regional statistics matter so much.</li>
    </ol>
  </section>`;
}

function provinceRows(list) {
  return list
    .map((p, i) => {
      const share = ((p.pop / META.populationMillions) * 100).toFixed(1);
      return `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td class="num">${p.pop.toFixed(1)}</td><td class="num">${share}%</td><td>${esc(p.capital)}</td><td class="num">${p.area.toLocaleString('en-US')}</td></tr>`;
    })
    .join('');
}

export function renderPopulation() {
  return `
  ${pageHead('People', 'Population', 'Who lives in Indonesia, how the population is changing, and where people live — all 38 provinces.')}
  <div class="two-col">
    <section class="panel"><h2>Age pyramid, 2024</h2>
      <p class="panel-sub">Share of the total population by age group and sex, percent. A wide base means a young population.</p>
      ${pyramidChart(AGE_PYRAMID)}
      ${sourceLine()}
    </section>
    <section class="panel"><h2>Population growth, 2015–2024</h2>
      <p class="panel-sub">Total population, millions (estimates). Growth has slowed to under 1% a year.</p>
      ${lineChart(POPULATION_TREND, { unit: 'm', decimals: 0 })}
      <dl class="facts">
        <div><dt>Median age</dt><dd>30.1 years</dd></div>
        <div><dt>Under 15</dt><dd>25.4% of population</dd></div>
        <div><dt>65 and over</dt><dd>6.8% of population</dd></div>
        <div><dt>Urban share</dt><dd>58.6%</dd></div>
        <div><dt>Density</dt><dd>≈149 people / km²</dd></div>
        <div><dt>Annual growth</dt><dd>≈0.9%</dd></div>
      </dl>
      ${sourceLine()}
    </section>
  </div>
  <section class="panel"><h2>Population by province, 2024</h2>
    <p class="panel-sub">Approximate estimates, millions. Type to filter the table; click a column heading to sort.</p>
    <div class="table-tools">
      <label class="search-box">Search provinces <input id="prov-search" type="search" placeholder="e.g. Jawa, Papua, Bali" aria-label="Search provinces"></label>
      <p class="table-count" id="prov-count"></p>
    </div>
    <div class="table-scroll"><table id="prov-table">
      <thead><tr>
        <th data-sort="rank">#</th>
        <th data-sort="name">Province</th>
        <th data-sort="pop" class="num">Population (m)</th>
        <th data-sort="share" class="num">Share</th>
        <th data-sort="capital">Capital</th>
        <th data-sort="area" class="num">Area (km²)</th>
      </tr></thead>
      <tbody id="prov-body">${provinceRows(PROVINCES)}</tbody>
    </table></div>
    <p class="source-note">Provincial figures are approximate estimates compiled from BPS releases; totals may not sum exactly due to rounding.</p>
  </section>`;
}

export function renderEconomy() {
  return `
  ${pageHead('Economy', 'Economy', 'How Indonesia’s US$1.4 trillion economy is made up, how fast it grows, and what prices and jobs look like.')}
  <section class="panel"><h2 id="econ-chart-title">Real GDP growth, 2019–2024</h2>
    <div class="tab-row" role="tablist" aria-label="Choose indicator">
      <button class="tab active" data-econ="gdp" role="tab" aria-selected="true">GDP growth</button>
      <button class="tab" data-econ="inflation" role="tab" aria-selected="false">Inflation</button>
      <button class="tab" data-econ="unemployment" role="tab" aria-selected="false">Unemployment</button>
    </div>
    <div id="econ-chart">${barChart(GDP_GROWTH, { unit: '%' })}</div>
    <p class="source-note" id="econ-chart-note">Annual change in real GDP, percent.</p>
  </section>
  <div class="two-col">
    <section class="panel"><h2>GDP by sector, 2024</h2>
      <p class="panel-sub">Approximate shares of GDP, percent. Manufacturing is the largest single sector.</p>
      <div class="tab-row" role="tablist" aria-label="Sector chart type">
        <button class="tab active" data-sector="bars" role="tab" aria-selected="true">Bars</button>
        <button class="tab" data-sector="donut" role="tab" aria-selected="false">Donut</button>
      </div>
      <div id="sector-chart">${hbarChart(SECTORS, { unit: '%' })}</div>
      ${sourceLine()}
    </section>
    <section class="panel"><h2>At a glance</h2>
      <dl class="facts">
        <div><dt>GDP (nominal)</dt><dd>US$1,402 bn</dd></div>
        <div><dt>GDP per capita</dt><dd>US$4,925</dd></div>
        <div><dt>GDP (PPP)</dt><dd>US$4.7 tn</dd></div>
        <div><dt>Inflation, 2024</dt><dd>1.57%</dd></div>
        <div><dt>Unemployment</dt><dd>4.91%</dd></div>
        <div><dt>Poverty rate</dt><dd>8.57%</dd></div>
        <div><dt>Policy rate</dt><dd>5.75% (Dec 2024)</dd></div>
        <div><dt>Public debt</dt><dd>≈39% of GDP</dd></div>
      </dl>
      <p class="panel-sub">Indonesia is the world’s 16th-largest economy by nominal GDP and the largest in Southeast Asia.</p>
      ${sourceLine()}
    </section>
  </div>`;
}

export function renderSociety() {
  const edu = EDUCATION.map((e) => `<div><dt>${esc(e.label)}</dt><dd>${esc(e.value)} <span class="fact-detail">${esc(e.detail)}</span></dd></div>`).join('');
  const health = HEALTH.map((e) => `<div><dt>${esc(e.label)}</dt><dd>${esc(e.value)} <span class="fact-detail">${esc(e.detail)}</span></dd></div>`).join('');
  return `
  ${pageHead('Society & trade', 'Health, education & trade', 'How long Indonesians live, how much they learn, and what the country buys and sells.')}
  <section class="panel"><h2 id="soc-title">Life expectancy, 2015–2024</h2>
    <div class="tab-row" role="tablist" aria-label="Choose panel">
      <button class="tab active" data-soc="health" role="tab" aria-selected="true">Health</button>
      <button class="tab" data-soc="education" role="tab" aria-selected="false">Education</button>
      <button class="tab" data-soc="exports" role="tab" aria-selected="false">Exports</button>
    </div>
    <div id="soc-chart">${lineChart(LIFE_EXPECTANCY, { unit: ' yrs', decimals: 1 })}</div>
    <p class="source-note" id="soc-note">Life expectancy at birth, years.</p>
  </section>
  <div class="two-col">
    <section class="panel"><h2>Trade, 2024</h2>
      <dl class="facts">
        <div><dt>Exports</dt><dd>US$${TRADE.exportsUsdBn} bn</dd></div>
        <div><dt>Imports</dt><dd>US$${TRADE.importsUsdBn} bn</dd></div>
        <div><dt>Trade surplus</dt><dd>US$${TRADE.surplusUsdBn} bn</dd></div>
        <div><dt>Foreign visitors</dt><dd>${TRADE.touristsMillions} m (${esc(TRADE.touristsChange)})</dd></div>
      </dl>
      <h3>Top exports by value</h3>
      ${hbarChart(EXPORTS, { unit: '%', color: '#2f6fb2' })}
      <p class="source-note">Shares are approximate, of total export value.</p>
    </section>
    <section class="panel"><h2>Health</h2>
      <dl class="facts">${health}</dl>
      <h2>Education</h2>
      <dl class="facts">${edu}</dl>
      ${sourceLine()}
    </section>
  </div>`;
}

export function renderRegions() {
  const options = PROVINCES.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  return `
  ${pageHead('Regions', 'Regions explorer', 'Pick a province to see its key statistics. All figures are approximate estimates for 2024.')}
  <section class="panel"><h2>Choose a province</h2>
    <label class="select-label">Province
      <select id="region-select" aria-label="Choose a province">${options}</select>
    </label>
    <div id="region-stats" aria-live="polite"></div>
    <p class="source-note">Population figures are approximate estimates; areas are approximate land areas from public sources. Density is population divided by area.</p>
  </section>
  <section class="panel"><h2>Largest provinces by population</h2>
    <p class="panel-sub">The three Java provinces alone hold more than half of Indonesia’s people.</p>
    ${hbarChart([...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8).map((p) => ({ label: p.name, value: p.pop })), { unit: 'm', color: '#0e7c7b' })}
    ${sourceLine()}
  </section>`;
}

export function regionStatsHtml(province) {
  const density = Math.round((province.pop * 1_000_000) / province.area);
  const share = ((province.pop / META.populationMillions) * 100).toFixed(1);
  return `<dl class="facts region-facts">
    <div><dt>Province</dt><dd>${esc(province.name)}</dd></div>
    <div><dt>Capital</dt><dd>${esc(province.capital)}</dd></div>
    <div><dt>Population</dt><dd>${province.pop.toFixed(1)} million</dd></div>
    <div><dt>Share of Indonesia</dt><dd>${share}%</dd></div>
    <div><dt>Land area</dt><dd>${province.area.toLocaleString('en-US')} km²</dd></div>
    <div><dt>Density</dt><dd>${density.toLocaleString('en-US')} people / km²</dd></div>
  </dl>`;
}

export function renderAbout() {
  return `
  ${pageHead('About', 'About this site', 'How these figures were put together, what they cover, and what to keep in mind when you use them.')}
  <section class="panel"><h2>Methodology</h2>
    <p>Indonesia in Figures is an independent, original statistics site. Every figure on this site was compiled by hand from public releases and rounded for readability. Nothing here is copied from another statistics site: the design, text and charts are original work.</p>
    <ul class="bullets">
      <li><strong>Population</strong> figures are mid-year estimates for 2024; provincial values are approximate and rounded to one decimal place.</li>
      <li><strong>GDP</strong> is nominal GDP at current prices, converted at the average 2024 exchange rate; growth rates are real (inflation-adjusted).</li>
      <li><strong>Inflation</strong> is the annual average change in the consumer price index.</li>
      <li><strong>Unemployment and poverty</strong> follow the official survey definitions used in the public releases.</li>
      <li><strong>Trade</strong> figures are customs-based goods trade for the calendar year 2024.</li>
    </ul>
  </section>
  <section class="panel"><h2>Sources</h2>
    <p>${esc(META.sourceNote)}</p>
    <ul class="bullets">
      <li>BPS – Statistics Indonesia, public releases and statistical yearbooks.</li>
      <li>World Bank, World Development Indicators and country data pages.</li>
      <li>Bank Indonesia, public monetary and trade statistics.</li>
    </ul>
    <p>Where a figure is an estimate rather than a published headline number, the page says so. If a figure looks out of date, check the latest release from the source listed.</p>
  </section>
  <section class="panel"><h2>Coverage &amp; updates</h2>
    <p>This site covers Indonesia as a whole and all 38 provinces, with data for 2015–2024. It was last updated in November 2026. Figures are rounded estimates for orientation and research — for official use, always cite the original release.</p>
    <p>Built as a fully static site: no accounts, no tracking, no network requests. The whole site works offline once loaded.</p>
  </section>`;
}
