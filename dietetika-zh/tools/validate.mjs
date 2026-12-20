// A kérdésbank szerkezeti ellenőrzése: node tools/validate.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = ['data.js', 'q-1.js', 'q-2.js', 'q-3.js', 'q-4.js', 'q-5.js', 'q-6.js'];

export function loadBank() {
  const ctx = { window: {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const f of files) {
    const src = readFileSync(path.join(root, 'js', f), 'utf8');
    vm.runInContext(src + '\n;if (typeof DZH === "undefined" && window.DZH) { globalThis.DZH = window.DZH; }', ctx, { filename: f });
  }
  return ctx.window.DZH;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const D = loadBank();
  const errors = [];
  const err = (id, msg) => errors.push(id + ': ' + msg);
  const ids = new Set();
  const perTopic = {};
  const perKind = {};

  for (const it of D.items) {
    if (ids.has(it.id)) err(it.id, 'duplicate id');
    ids.add(it.id);
    perKind[it.k] = (perKind[it.k] || 0) + 1;
    (perTopic[it.t] = perTopic[it.t] || {})[it.k] = ((perTopic[it.t] || {})[it.k] || 0) + 1;
    if (!D.topics.find((t) => t.id === it.t)) err(it.id, 'unknown topic');
    const txt = (s) => typeof s === 'string' && s.trim().length > 0;

    if (it.k === 'sc') {
      if (!txt(it.q)) err(it.id, 'empty question');
      if (!Array.isArray(it.o) || it.o.length !== 4) err(it.id, 'sc needs 4 options, has ' + (it.o && it.o.length));
      else if (new Set(it.o).size !== it.o.length) err(it.id, 'duplicate options');
    } else if (it.k === 'mc') {
      if (!txt(it.q)) err(it.id, 'empty question');
      const n = it.c.filter(Boolean).length;
      if (n < 2) err(it.id, 'mc needs at least 2 correct options, has ' + n);
      if (n === it.o.length) err(it.id, 'mc has no wrong option');
      if (it.o.length < 4) err(it.id, 'mc needs at least 4 options');
      if (new Set(it.o).size !== it.o.length) err(it.id, 'duplicate options');
    } else if (it.k === 'tf') {
      if (!txt(it.q)) err(it.id, 'empty statement');
      if (!it.a && !txt(it.x)) err(it.id, 'false statement without explanation');
    } else if (it.k === 'fi') {
      if (!txt(it.q) || it.q.split('___').length !== 2) err(it.id, 'fi needs exactly one ___');
      if (!Array.isArray(it.a) || !it.a.length || !it.a.every(txt)) err(it.id, 'fi needs accepted answers');
    } else if (it.k === 'nu') {
      if (typeof it.a !== 'number' || typeof it.tol !== 'number') err(it.id, 'nu needs numeric answer and tolerance');
      if (!txt(it.unit)) err(it.id, 'nu needs a unit');
      if (!txt(it.x)) err(it.id, 'nu needs a worked solution');
    } else if (it.k === 'ma') {
      if (!Array.isArray(it.p) || it.p.length < 3) err(it.id, 'ma needs at least 3 pairs');
      else {
        if (new Set(it.p.map((p) => p[0])).size !== it.p.length) err(it.id, 'duplicate left side');
        if (new Set(it.p.map((p) => p[1])).size !== it.p.length) err(it.id, 'duplicate right side');
      }
    } else if (it.k === 'op') {
      if (!txt(it.q)) err(it.id, 'empty question');
      if (!Array.isArray(it.kp) || it.kp.length < 5) err(it.id, 'op needs at least 5 key points');
    } else if (it.k === 'fc') {
      if (!txt(it.f) || !txt(it.b)) err(it.id, 'empty card');
    }
  }

  for (const t of D.topics) {
    const c = perTopic[t.id] || {};
    if (c.op !== 1) err('topic ' + t.id, 'needs exactly one op');
    for (const k of ['sc', 'mc', 'tf', 'fi', 'fc']) if (!c[k]) err('topic ' + t.id, 'no ' + k);
  }

  const kinds = ['op', 'sc', 'mc', 'tf', 'fi', 'ma', 'nu', 'fc'];
  console.log('topic ' + kinds.map((k) => k.padStart(3)).join(' ') + '  sum');
  for (const t of D.topics) {
    const c = perTopic[t.id] || {};
    const sum = kinds.reduce((a, k) => a + (c[k] || 0), 0);
    console.log(String(t.id).padStart(5) + ' ' + kinds.map((k) => String(c[k] || 0).padStart(3)).join(' ') + '  ' + sum);
  }
  console.log('total ' + kinds.map((k) => String(perKind[k] || 0).padStart(3)).join(' ') + '  ' + D.items.length);

  if (errors.length) {
    console.error('\n' + errors.length + ' problem(s):');
    for (const e of errors) console.error('  ' + e);
    process.exit(1);
  }
  console.log('\nOK: ' + D.items.length + ' items, ' + D.topics.length + ' topics');
}
