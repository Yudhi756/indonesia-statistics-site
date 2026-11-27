// Router and interactions for Indonesia in Figures.
// Hash routes: #/ (Overview), #/population, #/economy, #/society, #/regions, #/about.
// After each render, window.__shotReady is set so screenshots can wait for it.

import { GDP_GROWTH, INFLATION, UNEMPLOYMENT, SECTORS, LIFE_EXPECTANCY, EXPORTS, PROVINCES, META } from './data.js';
import { barChart, hbarChart, lineChart, donutChart } from './charts.js';
import {
  renderOverview,
  renderPopulation,
  renderEconomy,
  renderSociety,
  renderRegions,
  renderAbout,
  regionStatsHtml,
} from './views.js';

const app = document.getElementById('app');

const ROUTES = {
  '/': { render: renderOverview, title: 'Overview' },
  '/population': { render: renderPopulation, title: 'Population' },
  '/economy': { render: renderEconomy, title: 'Economy' },
  '/society': { render: renderSociety, title: 'Society & trade' },
  '/regions': { render: renderRegions, title: 'Regions' },
  '/about': { render: renderAbout, title: 'About' },
};

function route() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] || ROUTES['/'];
}

function setActiveNav(path) {
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
    if (a.classList.contains('active')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function render() {
  const path = window.location.hash.replace(/^#/, '') || '/';
  const current = route();
  app.innerHTML = current.render();
  document.title = `${current.title} · Indonesia in Figures`;
  setActiveNav(path in ROUTES ? path : '/');
  bindPage(path);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bindPage(path) {
  if (path === '/population') bindPopulation();
  if (path === '/economy') bindEconomy();
  if (path === '/society') bindSociety();
  if (path === '/regions') bindRegions();
}

// --- Population: live search + clickable column sorting ---------------------

function bindPopulation() {
  const input = document.getElementById('prov-search');
  const body = document.getElementById('prov-body');
  const count = document.getElementById('prov-count');
  const table = document.getElementById('prov-table');
  let query = '';
  let sortKey = 'rank';
  let sortDir = 1;

  function rows() {
    let list = PROVINCES.map((p, i) => ({ ...p, rank: i + 1, share: (p.pop / META.populationMillions) * 100 }));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
    }
    const key = sortKey;
    list.sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (typeof av === 'string') return av.localeCompare(bv) * sortDir;
      return (av - bv) * sortDir;
    });
    return list;
  }

  function draw() {
    const list = rows();
    body.innerHTML = list
      .map(
        (p) =>
          `<tr><td>${p.rank}</td><td>${p.name}</td><td class="num">${p.pop.toFixed(1)}</td><td class="num">${p.share.toFixed(1)}%</td><td>${p.capital}</td><td class="num">${p.area.toLocaleString('en-US')}</td></tr>`,
      )
      .join('');
    count.textContent = list.length === PROVINCES.length ? `${PROVINCES.length} provinces` : `${list.length} of ${PROVINCES.length} provinces match`;
    table.querySelectorAll('th').forEach((th) => {
      const active = th.dataset.sort === sortKey;
      th.textContent = th.textContent.replace(/ [▲▼]$/, '');
      if (active) th.textContent += sortDir === 1 ? ' ▲' : ' ▼';
    });
  }

  input.addEventListener('input', () => {
    query = input.value.trim();
    draw();
  });
  table.querySelectorAll('th').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else {
        sortKey = key;
        sortDir = key === 'name' || key === 'capital' ? 1 : -1;
      }
      draw();
    });
  });
  draw();
}

// --- Economy: indicator switcher + sector chart type toggle -----------------

const ECON = {
  gdp: { title: 'Real GDP growth, 2019–2024', note: 'Annual change in real GDP, percent.', html: () => barChart(GDP_GROWTH, { unit: '%' }) },
  inflation: { title: 'Inflation (CPI), 2020–2024', note: 'Annual average change in the consumer price index, percent.', html: () => barChart(INFLATION, { unit: '%' }) },
  unemployment: { title: 'Unemployment rate, 2020–2024', note: 'Open unemployment rate, percent of the labour force.', html: () => barChart(UNEMPLOYMENT, { unit: '%' }) },
};

function bindEconomy() {
  const chart = document.getElementById('econ-chart');
  const title = document.getElementById('econ-chart-title');
  const note = document.getElementById('econ-chart-note');
  document.querySelectorAll('[data-econ]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-econ]').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const cfg = ECON[btn.dataset.econ];
      title.textContent = cfg.title;
      note.textContent = cfg.note;
      chart.innerHTML = cfg.html();
    });
  });
  const sectorChart = document.getElementById('sector-chart');
  document.querySelectorAll('[data-sector]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-sector]').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      sectorChart.innerHTML =
        btn.dataset.sector === 'donut'
          ? donutChart(SECTORS, { centerLabel: 'GDP 2024' })
          : hbarChart(SECTORS, { unit: '%' });
    });
  });
}

// --- Society: tabs switch the main chart between health / education / exports

const SOC = {
  health: { title: 'Life expectancy, 2015–2024', note: 'Life expectancy at birth, years.', html: () => lineChart(LIFE_EXPECTANCY, { unit: ' yrs', decimals: 1 }) },
  education: { title: 'School participation, 2024', note: 'Net enrolment rates by level, percent. Primary enrolment is near universal; the gap widens at senior secondary level.', html: () => hbarChart([{ label: 'Primary', value: 99.2 }, { label: 'Junior secondary', value: 95.4 }, { label: 'Senior secondary', value: 83.1 }, { label: 'Tertiary (gross)', value: 36.4 }], { unit: '%' }) },
  exports: { title: 'Top exports by value, 2024', note: 'Approximate shares of total export value, percent. Coal and palm oil lead; manufactures are a growing share.', html: () => hbarChart(EXPORTS, { unit: '%', color: '#2f6fb2' }) },
};

function bindSociety() {
  const chart = document.getElementById('soc-chart');
  const title = document.getElementById('soc-title');
  const note = document.getElementById('soc-note');
  document.querySelectorAll('[data-soc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-soc]').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const cfg = SOC[btn.dataset.soc];
      title.textContent = cfg.title;
      note.textContent = cfg.note;
      chart.innerHTML = cfg.html();
    });
  });
}

// --- Regions: province picker updates the stat panel ------------------------

function bindRegions() {
  const select = document.getElementById('region-select');
  const panel = document.getElementById('region-stats');
  function show() {
    const province = PROVINCES.find((p) => p.name === select.value) || PROVINCES[0];
    panel.innerHTML = regionStatsHtml(province);
  }
  select.addEventListener('change', show);
  show();
}

window.addEventListener('hashchange', render);
render();
