// Indonesia in Figures — all figures held in the site's own files.
// Values are rounded estimates compiled from BPS – Statistics Indonesia and
// World Bank public releases (2024 unless noted). See the About page.

export const META = {
  country: 'Indonesia',
  year: 2024,
  populationMillions: 284,
  sourceNote:
    'Figures compiled from BPS – Statistics Indonesia and World Bank public releases; values rounded, 2024 unless noted.',
};

export const HEADLINE = [
  { label: 'Population', value: '284.4m', change: '+0.9% vs 2023', up: true, note: '2024 estimate' },
  { label: 'GDP', value: 'US$1.4tn', change: '+5.0% real growth', up: true, note: '2024, current prices' },
  { label: 'GDP per capita', value: 'US$4,925', change: '+4.1% vs 2023', up: true, note: '2024' },
  { label: 'Inflation (CPI)', value: '1.57%', change: '−1.0 pp vs 2023', up: false, note: 'annual average, 2024' },
  { label: 'Unemployment', value: '4.91%', change: '−0.4 pp vs 2023', up: false, note: 'Aug 2024' },
  { label: 'Poverty rate', value: '8.57%', change: '−0.6 pp vs 2023', up: false, note: 'Sep 2024' },
  { label: 'Life expectancy', value: '72.0 yrs', change: '+0.3 yrs vs 2023', up: true, note: '2024 estimate' },
  { label: 'Literacy (15+)', value: '96.0%', change: '+0.2 pp vs 2023', up: true, note: '2024' },
];

export const GDP_GROWTH = [
  { year: '2019', value: 5.0 },
  { year: '2020', value: -2.1 },
  { year: '2021', value: 3.7 },
  { year: '2022', value: 5.3 },
  { year: '2023', value: 5.1 },
  { year: '2024', value: 5.0 },
];

export const POPULATION_TREND = [
  { year: '2015', value: 255 },
  { year: '2016', value: 259 },
  { year: '2017', value: 262 },
  { year: '2018', value: 266 },
  { year: '2019', value: 269 },
  { year: '2020', value: 272 },
  { year: '2021', value: 274 },
  { year: '2022', value: 277 },
  { year: '2023', value: 279 },
  { year: '2024', value: 284 },
];

// Share of total population (%) by 5-year age group, 2024 estimate.
export const AGE_PYRAMID = [
  { group: '0–4', male: 4.1, female: 3.9 },
  { group: '5–9', male: 4.2, female: 4.0 },
  { group: '10–14', male: 4.3, female: 4.1 },
  { group: '15–19', male: 4.3, female: 4.1 },
  { group: '20–24', male: 4.2, female: 4.0 },
  { group: '25–29', male: 4.1, female: 3.9 },
  { group: '30–34', male: 3.9, female: 3.8 },
  { group: '35–39', male: 3.7, female: 3.6 },
  { group: '40–44', male: 3.4, female: 3.3 },
  { group: '45–49', male: 3.0, female: 3.0 },
  { group: '50–54', male: 2.6, female: 2.6 },
  { group: '55–59', male: 2.1, female: 2.1 },
  { group: '60–64', male: 1.6, female: 1.7 },
  { group: '65–69', male: 1.2, female: 1.3 },
  { group: '70–74', male: 0.8, female: 0.9 },
  { group: '75+', male: 0.7, female: 0.9 },
];

export const SECTORS = [
  { name: 'Manufacturing', share: 19 },
  { name: 'Trade, hotels & restaurants', share: 13 },
  { name: 'Agriculture, forestry & fishing', share: 12 },
  { name: 'Construction', share: 10 },
  { name: 'Mining & quarrying', share: 9 },
  { name: 'Transport & communication', share: 9 },
  { name: 'Finance & business services', share: 4 },
  { name: 'Other services', share: 24 },
];

export const INFLATION = [
  { year: '2020', value: 1.7 },
  { year: '2021', value: 1.9 },
  { year: '2022', value: 5.5 },
  { year: '2023', value: 2.6 },
  { year: '2024', value: 1.6 },
];

export const UNEMPLOYMENT = [
  { year: '2020', value: 7.1 },
  { year: '2021', value: 6.5 },
  { year: '2022', value: 5.9 },
  { year: '2023', value: 5.3 },
  { year: '2024', value: 4.9 },
];

export const LIFE_EXPECTANCY = [
  { year: '2015', value: 70.5 },
  { year: '2017', value: 70.9 },
  { year: '2019', value: 71.3 },
  { year: '2021', value: 71.6 },
  { year: '2023', value: 71.7 },
  { year: '2024', value: 72.0 },
];

export const EXPORTS = [
  { name: 'Coal', share: 18 },
  { name: 'Palm oil & derivatives', share: 14 },
  { name: 'Iron & steel', share: 11 },
  { name: 'Copper & ores', share: 6 },
  { name: 'Natural gas', share: 5 },
  { name: 'Rubber & products', share: 4 },
  { name: 'Other goods', share: 42 },
];

export const TRADE = {
  exportsUsdBn: 265,
  importsUsdBn: 233,
  surplusUsdBn: 32,
  touristsMillions: 13.9,
  touristsChange: '+19% vs 2023',
};

export const EDUCATION = [
  { label: 'Adult literacy (15+)', value: '96.0%', detail: '2024' },
  { label: 'Primary school participation', value: '99.2%', detail: 'net enrolment, 2024' },
  { label: 'Junior secondary participation', value: '95.4%', detail: 'net enrolment, 2024' },
  { label: 'Senior secondary participation', value: '83.1%', detail: 'net enrolment, 2024' },
  { label: 'Mean years of schooling', value: '8.9 yrs', detail: 'population 25+, 2024' },
  { label: 'Tertiary enrolment (gross)', value: '36.4%', detail: '2023' },
];

export const HEALTH = [
  { label: 'Life expectancy at birth', value: '72.0 yrs', detail: '2024' },
  { label: 'Infant mortality', value: '16.2', detail: 'per 1,000 live births, 2024' },
  { label: 'Maternal mortality', value: '173', detail: 'per 100,000 live births, 2023' },
  { label: 'Hospital beds', value: '1.5', detail: 'per 1,000 people, 2023' },
  { label: 'Physicians', value: '0.7', detail: 'per 1,000 people, 2023' },
  { label: 'Health spending', value: '3.4%', detail: 'of GDP, 2023' },
];

// Population in millions (2024 approx.), capital and land area (km², approx.).
export const PROVINCES = [
  { name: 'Aceh', pop: 5.6, capital: 'Banda Aceh', area: 57956 },
  { name: 'Bali', pop: 4.4, capital: 'Denpasar', area: 5780 },
  { name: 'Banten', pop: 12.4, capital: 'Serang', area: 9663 },
  { name: 'Bengkulu', pop: 2.1, capital: 'Bengkulu', area: 19919 },
  { name: 'DI Yogyakarta', pop: 3.9, capital: 'Yogyakarta', area: 3133 },
  { name: 'DKI Jakarta', pop: 10.6, capital: 'Jakarta', area: 664 },
  { name: 'Gorontalo', pop: 1.2, capital: 'Gorontalo', area: 11257 },
  { name: 'Jambi', pop: 3.7, capital: 'Jambi', area: 50058 },
  { name: 'Jawa Barat', pop: 49.9, capital: 'Bandung', area: 35378 },
  { name: 'Jawa Tengah', pop: 37.9, capital: 'Semarang', area: 32801 },
  { name: 'Jawa Timur', pop: 41.8, capital: 'Surabaya', area: 47803 },
  { name: 'Kalimantan Barat', pop: 5.8, capital: 'Pontianak', area: 147307 },
  { name: 'Kalimantan Selatan', pop: 4.3, capital: 'Banjarmasin', area: 38744 },
  { name: 'Kalimantan Tengah', pop: 2.8, capital: 'Palangka Raya', area: 153564 },
  { name: 'Kalimantan Timur', pop: 4.0, capital: 'Samarinda', area: 127347 },
  { name: 'Kalimantan Utara', pop: 0.7, capital: 'Tanjung Selor', area: 75467 },
  { name: 'Kepulauan Bangka Belitung', pop: 1.5, capital: 'Pangkal Pinang', area: 16424 },
  { name: 'Kepulauan Riau', pop: 2.2, capital: 'Tanjung Pinang', area: 8202 },
  { name: 'Lampung', pop: 9.3, capital: 'Bandar Lampung', area: 34624 },
  { name: 'Maluku', pop: 2.0, capital: 'Ambon', area: 46914 },
  { name: 'Maluku Utara', pop: 1.4, capital: 'Sofifi', area: 31982 },
  { name: 'Nusa Tenggara Barat', pop: 5.6, capital: 'Mataram', area: 18572 },
  { name: 'Nusa Tenggara Timur', pop: 5.7, capital: 'Kupang', area: 47931 },
  { name: 'Papua', pop: 1.1, capital: 'Jayapura', area: 82680 },
  { name: 'Papua Barat', pop: 1.2, capital: 'Manokwari', area: 64134 },
  { name: 'Papua Barat Daya', pop: 0.6, capital: 'Sorong', area: 38066 },
  { name: 'Papua Pegunungan', pop: 1.4, capital: 'Wamena', area: 51213 },
  { name: 'Papua Selatan', pop: 0.5, capital: 'Merauke', area: 117849 },
  { name: 'Papua Tengah', pop: 1.3, capital: 'Nabire', area: 61073 },
  { name: 'Riau', pop: 6.7, capital: 'Pekanbaru', area: 87024 },
  { name: 'Sulawesi Barat', pop: 1.6, capital: 'Mamuju', area: 16787 },
  { name: 'Sulawesi Selatan', pop: 9.5, capital: 'Makassar', area: 46717 },
  { name: 'Sulawesi Tengah', pop: 3.2, capital: 'Palu', area: 61841 },
  { name: 'Sulawesi Tenggara', pop: 2.8, capital: 'Kendari', area: 38140 },
  { name: 'Sulawesi Utara', pop: 2.8, capital: 'Manado', area: 13892 },
  { name: 'Sumatera Barat', pop: 6.0, capital: 'Padang', area: 42013 },
  { name: 'Sumatera Selatan', pop: 9.0, capital: 'Palembang', area: 91592 },
  { name: 'Sumatera Utara', pop: 15.6, capital: 'Medan', area: 72981 },
];
