// Nyomtatható próba-ZH-k (A, B, C változat) megoldókulccsal: node tools/build-pdf.mjs
// A kérdéseket a kérdésbankból válogatja, rögzített véletlenmaggal – újrafuttatva ugyanazt adja.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import path from 'node:path';
import { loadBank } from './validate.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'Dietetika_proba-ZH_A-B-C.pdf');

const D = loadBank();
const topicOf = new Map(D.topics.map((t) => [t.id, t]));
const PLAN = { tf: 10, sc: 12, mc: 6, fi: 6, ma: 2, nu: 1, op: 3 };
const PTS = { tf: 1, sc: 1, mc: 2, fi: 1, ma: 3, nu: 2, op: 5 };
const ORDER = ['tf', 'sc', 'mc', 'fi', 'ma', 'nu', 'op'];
const TITLE = {
  tf: ['Igaz vagy hamis?', 'Írj I vagy H betűt a vonalra.'],
  sc: ['Egyszeres választás', 'Karikázd be az egyetlen helyes választ.'],
  mc: ['Többszörös választás', 'Több helyes válasz van; karikázd be mindet. Hibás jelölésért pontlevonás jár.'],
  fi: ['Kiegészítés', 'Írd be a hiányzó szót vagy számot.'],
  ma: ['Párosítás', 'Írd a bal oldali sorszám mellé a hozzá tartozó betűt.'],
  nu: ['Számolás', 'A levezetést is írd le.'],
  op: ['Kifejtős kérdések', 'Válaszolj vázlatpontokban vagy néhány mondatban.'],
};

// mulberry32
let seed = 20261220;
function rand() {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = (x) => String(x).replace('.', ',');
const count = (k) => D.items.filter((it) => it.k === k).length;

const usedGlobally = new Set();
function buildVariant() {
  const perTopic = new Map();
  const picked = [];
  const slots = Object.entries(PLAN).flatMap(([k, n]) => Array(n).fill(k)).sort((a, b) => count(a) - count(b));
  for (const k of slots) {
    const cand = shuffle(D.items.filter((it) => it.k === k && !usedGlobally.has(it.id)));
    cand.sort((a, b) => (perTopic.get(a.t) || 0) - (perTopic.get(b.t) || 0));
    const it = cand[0];
    usedGlobally.add(it.id);
    perTopic.set(it.t, (perTopic.get(it.t) || 0) + 1);
    picked.push(it);
  }
  const out = [];
  for (const k of ORDER) {
    for (const it of shuffle(picked.filter((x) => x.k === k))) {
      const q = { it };
      if (k === 'sc' || k === 'mc') q.order = shuffle(it.o.map((_, i) => i));
      if (k === 'ma') q.order = shuffle(it.p.map((_, i) => i));
      out.push(q);
    }
  }
  return out;
}

const L = 'abcdefgh';

function questionHtml(q, n) {
  const { it } = q;
  const num = `<span class="n">${n}.</span>`;
  if (it.k === 'tf') return `<div class="q tf">${num}<span class="slot"></span><span>${esc(it.q)}</span></div>`;
  if (it.k === 'sc' || it.k === 'mc') {
    const opts = q.order.map((oi, pos) => `<li><b>${L[pos]})</b> ${esc(it.o[oi])}</li>`).join('');
    return `<div class="q">${num}<div><p>${esc(it.q)}</p><ul class="opts">${opts}</ul></div></div>`;
  }
  if (it.k === 'fi') return `<div class="q">${num}<p>${esc(it.q).replace('___', '<span class="blank"></span>')}</p></div>`;
  if (it.k === 'ma') {
    const left = it.p.map((p, i) => `<li><b>${i + 1}.</b> ${esc(p[0])} <span class="slot"></span></li>`).join('');
    const right = q.order.map((ri, pos) => `<li><b>${L[pos]})</b> ${esc(it.p[ri][1])}</li>`).join('');
    return `<div class="q">${num}<div><p>${esc(it.q)}</p><div class="pairs"><ul>${left}</ul><ul>${right}</ul></div></div></div>`;
  }
  if (it.k === 'nu') return `<div class="q">${num}<div><p>${esc(it.q)}</p><div class="lines l3"></div><p class="res">Eredmény: <span class="blank"></span> ${esc(it.unit)}</p></div></div>`;
  return `<div class="q">${num}<div><p>${esc(it.q)}</p><div class="lines l9"></div></div></div>`;
}

function keyHtml(q, n) {
  const { it } = q;
  const num = `<b>${n}.</b> `;
  const why = it.x ? ` <span class="why">– ${esc(it.x)}</span>` : '';
  if (it.k === 'tf') return `<li>${num}${it.a ? 'Igaz' : 'Hamis'}${it.a ? '' : why}</li>`;
  if (it.k === 'sc') return `<li>${num}${L[q.order.indexOf(0)]}) ${esc(it.o[0])}</li>`;
  if (it.k === 'mc') return `<li>${num}${q.order.map((oi, pos) => (it.c[oi] ? L[pos] : '')).filter(Boolean).join(', ')}</li>`;
  if (it.k === 'fi') return `<li>${num}${esc(it.a[0])}</li>`;
  if (it.k === 'ma') return `<li>${num}${it.p.map((_, i) => `${i + 1}–${L[q.order.indexOf(i)]}`).join(', ')}</li>`;
  if (it.k === 'nu') return `<li>${num}${fmt(it.a)} ${esc(it.unit)}${why}</li>`;
  return `<li class="wide">${num}${esc(it.q)} <span class="why">(${it.t}. tétel; kulcspontonként arányosan, összesen ${PTS.op} pont)</span><ul>${it.kp.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></li>`;
}

const maxPts = Object.entries(PLAN).reduce((s, [k, n]) => s + n * PTS[k], 0);
const variants = ['A', 'B', 'C'].map((name) => ({ name, qs: buildVariant() }));

let body = '';
for (const v of variants) {
  body += `<section class="sheet"><header class="head"><div><p class="eyebrow">Dietetika · próba-zárthelyi</p><h1>${v.name} változat</h1></div>
<div class="meta"><p>Név: <span class="fill"></span></p><p>Idő: 40 perc &nbsp;·&nbsp; Pontszám: <span class="fill short"></span> / ${maxPts}</p></div></header>
<p class="scale">Tájékoztató ponthatárok: 50% (${Math.ceil(maxPts * 0.5)} pont) elégséges · 62% (${Math.ceil(maxPts * 0.62)}) közepes · 75% (${Math.ceil(maxPts * 0.75)}) jó · 88% (${Math.ceil(maxPts * 0.88)}) jeles</p>`;
  let n = 0;
  for (const k of ORDER) {
    const qs = v.qs.filter((q) => q.it.k === k);
    body += `<h2><span>${TITLE[k][0]}</span><em>${qs.length} × ${PTS[k]} pont</em></h2><p class="inst">${TITLE[k][1]}</p>`;
    body += `<div class="${k === 'tf' ? 'tfs' : 'qs'}">` + qs.map((q) => questionHtml(q, ++n)).join('') + '</div>';
  }
  body += '</section>';
}
for (const v of variants) {
  body += `<section class="sheet key"><header class="head"><div><p class="eyebrow">Dietetika · próba-zárthelyi</p><h1>${v.name} változat – megoldókulcs</h1></div></header>`;
  let n = 0;
  for (const k of ORDER) {
    const qs = v.qs.filter((q) => q.it.k === k);
    body += `<h2><span>${TITLE[k][0]}</span><em>${qs.length} × ${PTS[k]} pont</em></h2><ul class="keys k-${k}">` + qs.map((q) => keyHtml(q, ++n)).join('') + '</ul>';
  }
  const topics = [...new Set(v.qs.map((q) => q.it.t))].sort((a, b) => a - b);
  body += `<p class="scale">Érintett tételek (${topics.length} / ${D.topics.length}): ${topics.join(', ')}.</p></section>`;
}

const html = `<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><title>Dietetika próba-ZH – A, B, C változat</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Literata:opsz,wght@7..72,400..700&display=swap">
<style>
@page { size: A4; margin: 15mm 15mm 17mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Literata', Georgia, serif; font-size: 10.2pt; line-height: 1.38; color: #10162a; }
p { margin: 0; }
ul { margin: 0; padding: 0; list-style: none; }
.sheet { break-before: page; }
.sheet:first-child { break-before: auto; }
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16pt; padding-bottom: 5pt; border-bottom: 5pt solid #10162a; }
.eyebrow { font-family: 'Archivo', Arial, sans-serif; font-size: 8pt; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; color: #56607a; }
h1 { margin: 0; font-family: 'Archivo', 'Arial Narrow', Arial, sans-serif; font-stretch: 68%; font-weight: 900; font-size: 27pt; line-height: 1; text-transform: uppercase; }
.meta { font-family: 'Archivo', Arial, sans-serif; font-size: 9.5pt; text-align: right; }
.meta p + p { margin-top: 7pt; }
.fill { display: inline-block; width: 150pt; border-bottom: 0.8pt solid #10162a; }
.fill.short { width: 30pt; }
.scale { margin-top: 5pt; font-family: 'Archivo', Arial, sans-serif; font-size: 8pt; color: #56607a; }
h2 { display: flex; justify-content: space-between; align-items: baseline; margin: 13pt 0 2pt; padding-bottom: 2pt; border-bottom: 1.4pt solid #10162a; font-family: 'Archivo', 'Arial Narrow', Arial, sans-serif; font-stretch: 72%; font-weight: 800; font-size: 13.5pt; text-transform: uppercase; break-after: avoid; }
h2 em { font-family: 'Archivo', Arial, sans-serif; font-stretch: 100%; font-style: normal; font-weight: 700; font-size: 8.5pt; text-transform: none; color: #56607a; }
.inst { font-family: 'Archivo', Arial, sans-serif; font-size: 8.5pt; color: #56607a; margin-bottom: 5pt; break-after: avoid; }
.q { display: flex; gap: 6pt; padding: 3.5pt 0; break-inside: avoid; }
.q > div { flex: 1; min-width: 0; }
.n { flex: none; width: 19pt; font-family: 'Archivo', Arial, sans-serif; font-weight: 800; text-align: right; }
.tf .slot { flex: none; }
.slot { display: inline-block; width: 22pt; height: 11pt; border-bottom: 0.8pt solid #10162a; vertical-align: baseline; }
.opts { display: grid; grid-template-columns: 1fr 1fr; gap: 1pt 14pt; margin-top: 2pt; font-size: 9.6pt; }
.opts li { padding-left: 13pt; text-indent: -13pt; }
.opts b, .pairs b { font-family: 'Archivo', Arial, sans-serif; font-weight: 700; }
.blank { display: inline-block; width: 86pt; border-bottom: 0.8pt solid #10162a; }
.pairs { display: grid; grid-template-columns: 1fr 1.25fr; gap: 0 18pt; margin-top: 3pt; font-size: 9.6pt; }
.pairs li { padding: 1.5pt 0; }
.pairs ul:first-child li { display: flex; gap: 4pt; align-items: baseline; }
.pairs ul:first-child .slot { margin-left: auto; }
.lines { margin-top: 3pt; background-image: linear-gradient(transparent calc(100% - 0.6pt), #9aa3b8 calc(100% - 0.6pt)); background-size: 100% 17pt; }
.lines.l3 { height: 51pt; }
.lines.l9 { height: 153pt; }
.res { margin-top: 7pt; }
.keys { font-size: 9.4pt; }
.keys li { padding: 1.2pt 0; break-inside: avoid; }
.keys > li > b { font-family: 'Archivo', Arial, sans-serif; }
.k-tf, .k-sc, .k-fi, .k-mc, .k-ma { columns: 2; column-gap: 18pt; }
.k-mc, .k-ma { columns: 3; }
.why { color: #56607a; }
.keys .wide { margin-bottom: 5pt; }
.keys .wide ul { margin: 2pt 0 0 14pt; list-style: disc; padding-left: 10pt; }
.keys .wide ul li { padding: 0; }
.key h2 { margin-top: 10pt; }
</style></head><body>${body}</body></html>`;

const htmlPath = process.argv[2];
if (htmlPath) writeFileSync(htmlPath, html);

const { chromium } = require('playwright');
const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
const browser = await chromium.launch({ proxy });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: OUT, format: 'A4', printBackground: true, displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: '<div style="width:100%;padding:0 15mm;font-family:Arial,sans-serif;font-size:7pt;color:#56607a;display:flex;justify-content:space-between"><span>Dietetika próba-ZH · A, B, C változat megoldókulccsal</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
  margin: { top: '15mm', right: '15mm', bottom: '17mm', left: '15mm' },
});
await browser.close();
console.log('PDF:', OUT, '| változatok:', variants.map((v) => `${v.name}: ${v.qs.length} kérdés, ${new Set(v.qs.map((q) => q.it.t)).size} tétel`).join('; '), '| max pont:', maxPts);
