// Hand-rolled SVG chart helpers for Indonesia in Figures.
// No libraries: every chart is plain SVG built from the data in data.js.

const NAVY = '#0f2a43';
const TEAL = '#0e7c7b';
const RED = '#c8102e';
const BLUE = '#2f6fb2';
const GREY = '#8a97a5';
const LIGHT = '#e8eef2';

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmt(value, decimals = 1) {
  return Number(value).toFixed(decimals);
}

// Vertical bar chart. data: [{label, value}]. Negative values draw below the zero line.
export function barChart(data, { width = 640, height = 250, unit = '%', color = TEAL, negativeColor = RED } = {}) {
  const padL = 44;
  const padB = 30;
  const padT = 18;
  const plotW = width - padL - 8;
  const plotH = height - padT - padB;
  const max = Math.max(...data.map((d) => Math.abs(d.value)), 1);
  const zeroY = padT + plotH / 2;
  const slot = plotW / data.length;
  const barW = Math.min(46, slot * 0.62);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" class="chart">`;
  svg += `<line x1="${padL}" y1="${zeroY}" x2="${width - 8}" y2="${zeroY}" stroke="${GREY}" stroke-width="1"/>`;
  data.forEach((d, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const h = (Math.abs(d.value) / max) * (plotH / 2);
    const y = d.value >= 0 ? zeroY - h : zeroY;
    const fill = d.value >= 0 ? color : negativeColor;
    svg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${fill}"/>`;
    svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="chart-val">${fmt(d.value)}${unit}</text>`;
    svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" class="chart-label">${esc(d.label ?? d.year ?? '')}</text>`;
  });
  svg += '</svg>';
  return svg;
}

// Horizontal bar chart, best for ranked categories. data: [{label, value, color?}]
export function hbarChart(data, { width = 640, unit = '%', color = TEAL } = {}) {
  const rowH = 34;
  const labelW = 190;
  const height = data.length * rowH + 16;
  const max = Math.max(...data.map((d) => d.value), 1);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart" class="chart">`;
  data.forEach((d, i) => {
    const y = 8 + i * rowH;
    const barW = ((width - labelW - 64) * d.value) / max;
    svg += `<text x="0" y="${y + 15}" class="chart-label">${esc(d.label ?? d.name ?? '')}</text>`;
    svg += `<rect x="${labelW}" y="${y}" width="${Math.max(barW, 2).toFixed(1)}" height="20" rx="3" fill="${d.color || color}"/>`;
    svg += `<text x="${(labelW + barW + 8).toFixed(1)}" y="${y + 15}" class="chart-val">${fmt(d.value)}${unit}</text>`;
  });
  svg += '</svg>';
  return svg;
}

// Line chart with dots and value labels. data: [{label, value}]
export function lineChart(data, { width = 640, height = 250, unit = '', decimals = 1, color = NAVY } = {}) {
  const padL = 48;
  const padB = 30;
  const padT = 24;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const x = (i) => padL + (i * plotW) / (data.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * plotH;
  const points = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" class="chart">`;
  [0.25, 0.5, 0.75].forEach((f) => {
    const gy = padT + plotH * f;
    svg += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - 12}" y2="${gy.toFixed(1)}" stroke="${LIGHT}" stroke-width="1"/>`;
  });
  svg += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  data.forEach((d, i) => {
    const lx = Math.min(Math.max(x(i), 42), width - 42);
    svg += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    svg += `<text x="${lx.toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" text-anchor="middle" class="chart-val">${fmt(d.value, decimals)}${unit}</text>`;
    svg += `<text x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" class="chart-label">${esc(d.label ?? d.year ?? '')}</text>`;
  });
  svg += '</svg>';
  return svg;
}

// Donut chart with a centre label and a legend list. data: [{name, share}]
export function donutChart(data, { size = 260, centerLabel = '', colors = [TEAL, NAVY, BLUE, '#e07a3f', '#7a9e3f', '#b25f8a', '#5b8c5a', GREY] } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = data.reduce((s, d) => s + d.share, 0);
  let angle = -Math.PI / 2;
  let paths = '';
  data.forEach((d, i) => {
    const frac = d.share / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + inner * Math.cos(a1);
    const y2 = cy + inner * Math.sin(a1);
    const x3 = cx + inner * Math.cos(a0);
    const y3 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
    angle = a1;
  });
  let svg = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" class="chart donut">${paths}`;
  if (centerLabel) {
    svg += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-centre">${esc(centerLabel)}</text>`;
  }
  svg += '</svg>';
  const legend = data
    .map(
      (d, i) =>
        `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${esc(d.name)} <strong>${fmt(d.share, 0)}%</strong></li>`,
    )
    .join('');
  return `<div class="donut-wrap">${svg}<ul class="legend">${legend}</ul></div>`;
}

// Population pyramid: male bars to the left, female to the right.
// data: [{group, male, female}] in percent of total population.
export function pyramidChart(data, { width = 640 } = {}) {
  const rowH = 24;
  const height = data.length * rowH + 34;
  const max = Math.max(...data.map((d) => Math.max(d.male, d.female)), 1);
  const gap = 22; // clear lane down the middle for the age-group labels
  const half = (width - 70 - gap * 2) / 2;
  const midX = width / 2;
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Population pyramid" class="chart">`;
  svg += `<text x="${midX - half - gap + 4}" y="16" class="chart-label">Male</text>`;
  svg += `<text x="${midX + half + gap - 4}" y="16" text-anchor="end" class="chart-label">Female</text>`;
  data.forEach((d, i) => {
    const y = 24 + i * rowH;
    const mw = (d.male / max) * half;
    const fw = (d.female / max) * half;
    svg += `<rect x="${(midX - gap - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="18" rx="2" fill="${BLUE}"/>`;
    svg += `<rect x="${midX + gap}" y="${y}" width="${fw.toFixed(1)}" height="18" rx="2" fill="${RED}"/>`;
    svg += `<text x="${midX}" y="${y + 13}" text-anchor="middle" class="chart-label">${esc(d.group)}</text>`;
    svg += `<text x="${(midX - gap - mw - 6).toFixed(1)}" y="${y + 13}" text-anchor="end" class="chart-val">${fmt(d.male)}</text>`;
    svg += `<text x="${(midX + gap + fw + 6).toFixed(1)}" y="${y + 13}" class="chart-val">${fmt(d.female)}</text>`;
  });
  svg += '</svg>';
  return svg;
}
