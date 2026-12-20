// Dietetika ZH-gyakorló – a felület és a tesztmotor.
// A kérdések a data.js + q-*.js fájlokban vannak (window.DZH).
(() => {
  'use strict';

  const D = window.DZH;
  const app = document.getElementById('app');
  const byId = new Map(D.items.map((it) => [it.id, it]));
  const topicOf = new Map(D.topics.map((t) => [t.id, t]));

  const TEST = ['sc', 'mc', 'tf', 'fi', 'ma', 'nu'];
  const KIND = {
    sc: 'Egyszeres választás', mc: 'Többszörös választás', tf: 'Igaz–hamis', fi: 'Kiegészítés',
    ma: 'Párosítás', nu: 'Számolás', op: 'Kifejtős', fc: 'Villámkártya',
  };
  const HINT = {
    mc: 'Több helyes válasz van – jelöld be mindet.',
    fi: 'Írd be a hiányzó szót vagy számot.',
    ma: 'Válaszd ki minden sorhoz a párját.',
    op: 'Fejtsd ki néhány mondatban; vázlatpontokban is jó.',
  };
  const testItems = D.items.filter((it) => TEST.includes(it.k));
  const cardItems = D.items.filter((it) => it.k === 'fc');
  const essayOf = new Map(D.items.filter((it) => it.k === 'op').map((it) => [it.t, it]));

  // A ZH-szimuláció összetétele és pontozása.
  const EXAM = { tf: 10, sc: 12, mc: 6, fi: 6, ma: 2, nu: 1, op: 3 };
  const PTS = { sc: 1, tf: 1, fi: 1, mc: 2, ma: 3, nu: 2, op: 5 };
  const EXAM_ORDER = ['tf', 'sc', 'mc', 'fi', 'ma', 'nu', 'op'];
  const EXAM_MIN = 40;
  const SHARE = { sc: 0.3, tf: 0.25, fi: 0.2, mc: 0.15, ma: 0.05, nu: 0.05 };
  const GRADES = [[0.88, 'jeles (5)'], [0.75, 'jó (4)'], [0.62, 'közepes (3)'], [0.5, 'elégséges (2)'], [0, 'elégtelen (1)']];

  // ---------- mentett haladás (csak ebben a böngészőben) ----------

  const KEY = 'dzh:v1';
  let store = { q: {}, open: {}, c: {}, hist: [], cfg: null };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) store = Object.assign(store, JSON.parse(raw));
  } catch (e) { /* tárolás nélkül is működik, csak nem jegyez meg semmit */ }
  let saveTimer = 0;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ld. fent */ }
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 400); }

  const cfg = Object.assign({ n: 20, kinds: TEST.slice() }, store.cfg || {});
  cfg.kinds = cfg.kinds.filter((k) => TEST.includes(k));
  if (!cfg.kinds.length) cfg.kinds = TEST.slice();

  let S = {
    view: 'home', sess: null, cards: null,
    essay: 1, essayShown: false, ai: null,
    bank: { q: '', t: 0, k: '', ans: true, lim: 40 },
    onlyWrong: false,
  };

  // ---------- segédek ----------

  const PROPS = new Set(['value', 'checked', 'disabled', 'selected', 'hidden']);
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'style') Object.assign(el.style, v);
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else if (PROPS.has(k)) el[k] = v;
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const fmt = (x) => String(Math.round(x * 10) / 10).replace('.', ',');
  const pct = (x) => Math.round(x * 100) + '%';
  const clock = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };
  const fold = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const norm = (s) => fold(s).replace(/[–—−]/g, '-').replace(/,/g, '.').replace(/[%.\s]+$/, '').replace(/[\s-]+/g, '');

  // Igaz, ha a két szöveg legfeljebb egy betűben tér el (elütés).
  function near(a, b) {
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    let ja = a.length - 1;
    let jb = b.length - 1;
    while (ja >= i && jb >= i && a[ja] === b[jb]) { ja--; jb--; }
    return ja - i + 1 <= 1 && jb - i + 1 <= 1;
  }
  function matchText(ans, accepted) {
    const u = norm(ans == null ? '' : ans);
    if (!u) return false;
    return accepted.some((a) => {
      const n = norm(a);
      return n === u || (n.length >= 6 && !/\d/.test(n) && near(n, u));
    });
  }
  function parseNum(s) {
    const m = String(s == null ? '' : s).replace(/\s/g, '').replace(',', '.').match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : null;
  }

  const getItem = (id) => byId.get(id) || (S.sess && S.sess.gen && S.sess.gen[id]);

  function hasAnswer(it, ans) {
    if (ans == null) return false;
    if (it.k === 'mc') return ans.length > 0;
    if (it.k === 'fi' || it.k === 'nu') return String(ans).trim() !== '';
    if (it.k === 'ma') return ans.some((v) => v != null);
    if (it.k === 'op') return !!(ans.text && ans.text.trim());
    return true;
  }

  // 0 és 1 közötti pontszám.
  function grade(it, ans) {
    if (!hasAnswer(it, ans) && it.k !== 'op') return 0;
    switch (it.k) {
      case 'sc': return ans === 0 ? 1 : 0;
      case 'tf': return ans === it.a ? 1 : 0;
      case 'mc': {
        const set = new Set(ans);
        let hit = 0;
        let bad = 0;
        it.c.forEach((c, i) => { if (set.has(i)) { if (c) hit++; else bad++; } });
        const nc = it.c.filter(Boolean).length;
        return hit === nc && bad === 0 ? 1 : Math.max(0, Math.min(0.99, (hit - bad) / nc));
      }
      case 'fi': return matchText(ans, it.a) ? 1 : 0;
      case 'nu': {
        const v = parseNum(ans);
        return v != null && Math.abs(v - it.a) <= it.tol + 1e-9 ? 1 : 0;
      }
      case 'ma': return it.p.filter((_, i) => ans[i] === i).length / it.p.length;
      case 'op': return ans && ans.ticks ? ans.ticks.filter(Boolean).length / it.kp.length : 0;
      default: return 0;
    }
  }

  function record(it, score) {
    if (it.id.startsWith('gen.') || it.k === 'op') return;
    const r = store.q[it.id] || [0, 0, 0, 0];
    r[0]++;
    if (score >= 1) r[1]++;
    r[2] = Math.round(score * 100) / 100;
    r[3] = Date.now();
    store.q[it.id] = r;
    save();
  }

  function statsFor(filter) {
    let n = 0;
    let seen = 0;
    let sum = 0;
    let wrong = 0;
    for (const it of testItems) {
      if (!filter(it)) continue;
      n++;
      const r = store.q[it.id];
      if (r) { seen++; sum += r[2]; if (r[2] < 1) wrong++; }
    }
    return { n, seen, wrong, mastery: n ? sum / n : 0 };
  }
  const isWrong = (it) => { const r = store.q[it.id]; return !!r && r[2] < 1; };

  // ---------- kérdések kiválasztása ----------

  // Először a legutóbb elrontottak, aztán az újak, végül a régen látottak – tételenként szétterítve.
  function pickSmart(pool, n) {
    const prio = (it) => { const r = store.q[it.id]; return !r ? 1 : r[2] < 1 ? 0 : 2; };
    const last = (it) => (store.q[it.id] ? store.q[it.id][3] : 0);
    const perTopic = new Map();
    for (const it of shuffle(pool)) {
      if (!perTopic.has(it.t)) perTopic.set(it.t, []);
      perTopic.get(it.t).push(it);
    }
    const ranked = [];
    for (const list of perTopic.values()) {
      list.sort((a, b) => prio(a) - prio(b) || last(a) - last(b));
      list.forEach((it, rank) => ranked.push({ it, key: prio(it) * 1000 + rank + Math.random() * 0.9 }));
    }
    ranked.sort((a, b) => a.key - b.key);
    // Típusonként felső korlát, hogy egy tesztben minden kérdésforma előforduljon.
    const kinds = [...new Set(pool.map((it) => it.k))];
    const total = kinds.reduce((sum, k) => sum + SHARE[k], 0);
    const cap = {};
    for (const k of kinds) cap[k] = Math.max(1, Math.round((n * SHARE[k]) / total));
    const out = [];
    const rest = [];
    const used = {};
    for (const { it } of ranked) {
      if ((used[it.k] || 0) < cap[it.k]) { out.push(it); used[it.k] = (used[it.k] || 0) + 1; } else rest.push(it);
    }
    return shuffle(out.concat(rest).slice(0, n));
  }

  function pool(filter) {
    const p = testItems.filter((it) => cfg.kinds.includes(it.k) && filter(it));
    return p.length ? p : testItems.filter(filter);
  }

  function buildExam() {
    const count = (k) => D.items.filter((it) => it.k === k).length;
    const slots = Object.entries(EXAM).flatMap(([k, n]) => Array(n).fill(k)).sort((a, b) => count(a) - count(b));
    const used = new Map();
    const taken = new Set();
    const picked = [];
    for (const k of slots) {
      const cand = shuffle(D.items.filter((it) => it.k === k && !taken.has(it.id)));
      cand.sort((a, b) => (used.get(a.t) || 0) - (used.get(b.t) || 0));
      const it = cand[0];
      if (!it) continue;
      taken.add(it.id);
      used.set(it.t, (used.get(it.t) || 0) + 1);
      picked.push(it);
    }
    const sorted = [];
    for (const k of EXAM_ORDER) sorted.push(...shuffle(picked.filter((it) => it.k === k)));
    return sorted;
  }

  // Harris–Benedict-feladat véletlen adatokkal (a képlet a 3. tétel része).
  function genHB(n) {
    const male = Math.random() < 0.5;
    const w = rnd(48, 98);
    const cm = rnd(152, 192);
    const age = rnd(19, 82);
    const v = male ? 66.5 + 13.8 * w + 5.0 * cm - 6.8 * age : 655 + 9.6 * w + 1.9 * cm - 4.7 * age;
    const f = (x) => fmt(x);
    const steps = male
      ? `66,5 + 13,8 × ${w} + 5,0 × ${cm} − 6,8 × ${age} = 66,5 + ${f(13.8 * w)} + ${f(5 * cm)} − ${f(6.8 * age)}`
      : `655 + 9,6 × ${w} + 1,9 × ${cm} − 4,7 × ${age} = 655 + ${f(9.6 * w)} + ${f(1.9 * cm)} − ${f(4.7 * age)}`;
    return {
      id: 'gen.hb' + n, t: 3, k: 'nu',
      q: `Számítsd ki a Harris–Benedict-képlettel egy ${age} éves, ${w} kg-os, ${cm} cm magas ${male ? 'férfi' : 'nő'} alapanyagcseréjét! (kcal/nap, egészre kerekítve)`,
      a: Math.round(v), tol: 12, unit: 'kcal',
      x: `${male ? 'Férfi' : 'Nő'}: ${steps} ≈ ${Math.round(v)} kcal.`,
    };
  }

  function makeSession(mode, title, items) {
    const sess = {
      mode, title, ids: items.map((it) => it.id), i: 0,
      a: {}, order: {}, res: {}, checked: {}, gen: {},
      startedAt: Date.now(), endedAt: 0, limit: 0, done: false,
    };
    for (const it of items) {
      if (it.id.startsWith('gen.')) sess.gen[it.id] = it;
      if (it.k === 'sc' || it.k === 'mc') sess.order[it.id] = shuffle(it.o.map((_, i) => i));
      if (it.k === 'ma') sess.order[it.id] = shuffle(it.p.map((_, i) => i));
    }
    return sess;
  }

  function startPractice(title, items) {
    if (!items.length) return;
    go('quiz', { sess: makeSession('practice', title, items) });
  }
  const startMix = () => startPractice('Vegyes teszt', pickSmart(pool(() => true), cfg.n));
  const startTopic = (tid) => startPractice(`${tid}. tétel – ${topicOf.get(tid).title}`, pickSmart(pool((it) => it.t === tid), cfg.n));
  const startGroup = (g) => startPractice(g.name, pickSmart(pool((it) => topicOf.get(it.t).g === g.id), cfg.n));
  const startWrong = () => startPractice('Hibáim újra', shuffle(testItems.filter(isWrong)).slice(0, 30));
  const startCalc = () => startPractice('Számolás', shuffle([...testItems.filter((it) => it.k === 'nu'), genHB(1), genHB(2), genHB(3)]));
  function startExam() {
    const sess = makeSession('exam', 'ZH-szimuláció', buildExam());
    sess.limit = EXAM_MIN * 60 * 1000;
    go('exam', { sess });
  }
  function startCards(filter, title) {
    const rank = (it) => { const r = store.c[it.id]; return !r ? 1 : r[2] === 2 ? 2 : 0; };
    const items = shuffle(cardItems.filter(filter || (() => true))).sort((a, b) => rank(a) - rank(b));
    go('cards', { cards: { title: title || 'Villámkártyák', ids: items.map((it) => it.id), total: items.length, known: 0, flipped: false } });
  }
  const openEssay = (tid) => go('essay', { essay: tid, essayShown: false });

  // ---------- megjelenítés ----------

  let timer = 0;
  const VIEWS = {};

  function render() {
    clearInterval(timer);
    timer = 0;
    if (['quiz', 'exam', 'results'].includes(S.view) && !S.sess) S.view = 'home';
    if (S.view === 'cards' && !S.cards) S.view = 'home';
    app.replaceChildren();
    app.className = '';
    (VIEWS[S.view] || VIEWS.home)();
    const current = { 'nav-essays': ['essays', 'essay'], 'nav-cards': ['cards'], 'nav-bank': ['bank'] };
    for (const [id, views] of Object.entries(current)) {
      const b = document.getElementById(id);
      if (!b) continue;
      if (views.includes(S.view)) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    }
  }

  function go(view, patch) {
    Object.assign(S, patch || {});
    S.view = view;
    render();
    window.scrollTo(0, 0);
    focusInput();
  }

  function focusInput() {
    if (S.view === 'cards') {
      const card = document.getElementById('card');
      if (card) card.focus({ preventScroll: true });
      return;
    }
    if (S.view !== 'quiz') return;
    const el = app.querySelector('.q input[type="text"]:not(:disabled)');
    if (el) el.focus({ preventScroll: true });
  }

  // ---------- kérdésblokk (teszt, ZH és átnézés közös eleme) ----------

  function choices(it, sess, rev, list, multi, changed) {
    const cur = () => sess.a[it.id];
    const isSel = (v) => (multi ? (cur() || []).includes(v) : cur() === v);
    const wrap = h('div', {
      class: 'opts' + (it.k === 'tf' ? ' two' : ''),
      role: multi ? 'group' : 'radiogroup',
      'aria-label': 'Válaszlehetőségek',
    });
    const btns = list.map((o) => {
      const b = h('button', { type: 'button', class: 'opt', id: o.id, role: multi ? 'checkbox' : 'radio', disabled: rev },
        h('span', { class: 'opt-key', 'aria-hidden': 'true' }, o.key),
        h('span', { class: 'opt-text' }, o.text));
      if (rev) {
        const sel = isSel(o.v);
        if (o.correct) {
          b.classList.add(multi && !sel ? 'miss' : 'ok');
          b.append(h('span', { class: 'opt-mark' }, multi && !sel ? 'kimaradt' : 'helyes'));
        } else if (sel) {
          b.classList.add('bad');
          b.append(h('span', { class: 'opt-mark' }, 'téves'));
        }
      } else {
        b.addEventListener('click', () => {
          if (multi) {
            const s = new Set(cur() || []);
            if (s.has(o.v)) s.delete(o.v); else s.add(o.v);
            sess.a[it.id] = [...s];
          } else {
            sess.a[it.id] = o.v;
          }
          sync();
          changed();
        });
      }
      return [b, o];
    });
    function sync() {
      for (const [b, o] of btns) {
        const sel = isSel(o.v);
        b.classList.toggle('sel', sel);
        b.setAttribute('aria-checked', String(sel));
      }
    }
    sync();
    for (const [b] of btns) wrap.append(b);
    return wrap;
  }

  function kpList(it, ticks, onChange, prefix) {
    const score = h('p', { class: 'kp-score' });
    const upd = () => { score.textContent = `${ticks.filter(Boolean).length} / ${it.kp.length} kulcspont megvolt`; };
    const ul = h('ul', { class: 'kp' }, it.kp.map((text, i) => {
      const cb = h('input', { type: 'checkbox', id: `${prefix}-kp${i}`, checked: !!ticks[i] });
      cb.addEventListener('change', () => { ticks[i] = cb.checked; upd(); onChange(ticks); });
      return h('li', null, h('label', null, cb, h('span', null, text)));
    }));
    upd();
    return h('div', null,
      h('p', { class: 'q-hint' }, 'Pipáld ki azokat a kulcspontokat, amelyeket leírtál – a kimaradtakat nézd át újra.'),
      ul, score);
  }

  function feedback(it, sess, o) {
    const sc = sess.res[it.id] || 0;
    const ans = sess.a[it.id];
    const answered = hasAnswer(it, ans);
    const fb = h('div', { class: 'fb ' + (sc >= 1 ? 'ok' : sc > 0 ? 'part' : 'bad') },
      h('div', { class: 'fb-verdict' }, sc >= 1 ? 'Helyes' : sc > 0 ? 'Részben jó' : answered ? 'Nem jó' : 'Nincs válasz'));
    const line = (text) => fb.append(h('p', null, text));
    if (it.k === 'sc' && sc < 1) line('Helyes válasz: ' + it.o[0]);
    if (it.k === 'tf' && sc < 1) line(it.a ? 'Az állítás igaz.' : 'Az állítás hamis.');
    if (it.k === 'fi' && sc < 1) line('Helyes válasz: ' + it.a[0]);
    if (it.k === 'mc' && sc < 1) {
      const set = new Set(ans || []);
      const nc = it.c.filter(Boolean).length;
      const hit = it.c.filter((c, i) => c && set.has(i)).length;
      const bad = it.c.filter((c, i) => !c && set.has(i)).length;
      line(`${hit} / ${nc} helyes választ jelöltél meg` + (bad ? `, és ${bad} téveset.` : '.'));
    }
    if (it.k === 'ma' && sc < 1) line(`${it.p.filter((_, i) => ans && ans[i] === i).length} / ${it.p.length} pár helyes.`);
    if (it.k === 'nu') line(`Eredmény: ${fmt(it.a)} ${it.unit}`);
    if (it.x) line(it.x);
    if (o.override && it.k === 'fi' && sc < 1 && answered) {
      fb.append(h('button', { type: 'button', class: 'btn small', id: 'quiz-accept', onclick: () => o.override(it) }, 'Mégis jó volt – elfogadom'));
    }
    return fb;
  }

  // o: { n, review, showTopic, pts, onAnswer(it), onScore(it), override(it) }
  function qBlock(it, sess, o) {
    const rev = !!o.review;
    const changed = () => { if (o.onAnswer) o.onAnswer(it); };
    const box = h('section', { class: 'q' });
    const head = h('header', { class: 'q-head' });
    if (o.n) head.append(h('span', { class: 'q-num' }, o.n + '.'));
    head.append(h('span', { class: 'q-kind' }, KIND[it.k]));
    if (o.showTopic) head.append(h('span', { class: 'q-topic' }, `${it.t}. tétel · ${topicOf.get(it.t).title}`));
    let ptsEl = null;
    const ptsText = () => (rev ? `${fmt(PTS[it.k] * (sess.res[it.id] || 0))} / ${PTS[it.k]} pont` : `${PTS[it.k]} pont`);
    if (o.pts) { ptsEl = h('span', { class: 'q-pts' }, ptsText()); head.append(ptsEl); }
    box.append(head);

    if (it.k === 'fi') {
      const [pre, post] = it.q.split('___');
      const inp = h('input', {
        type: 'text', id: `q-${it.id}-in`, class: 'blank' + (rev ? (sess.res[it.id] >= 1 ? ' ok' : ' bad') : ''),
        autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Hiányzó szó vagy szám',
        value: sess.a[it.id] || '', disabled: rev,
      });
      inp.addEventListener('input', () => { sess.a[it.id] = inp.value; changed(); });
      box.append(h('p', { class: 'q-text' }, pre, inp, post));
    } else {
      box.append(h('p', { class: 'q-text' }, it.q));
    }
    if (!rev && HINT[it.k]) box.append(h('p', { class: 'q-hint' }, HINT[it.k]));

    if (it.k === 'sc' || it.k === 'mc') {
      const multi = it.k === 'mc';
      const list = sess.order[it.id].map((oi, pos) => ({
        v: oi, text: it.o[oi], key: 'ABCDEFGH'[pos], id: `q-${it.id}-o${pos}`, correct: multi ? it.c[oi] : oi === 0,
      }));
      box.append(choices(it, sess, rev, list, multi, changed));
    } else if (it.k === 'tf') {
      box.append(choices(it, sess, rev, [
        { v: true, text: 'Igaz', key: 'I', id: `q-${it.id}-t1`, correct: it.a === true },
        { v: false, text: 'Hamis', key: 'H', id: `q-${it.id}-t0`, correct: it.a === false },
      ], false, changed));
    } else if (it.k === 'nu') {
      const inp = h('input', {
        type: 'text', inputmode: 'decimal', id: `q-${it.id}-in`, class: rev ? (sess.res[it.id] >= 1 ? 'ok' : 'bad') : '',
        autocomplete: 'off', 'aria-label': `Eredmény (${it.unit})`, value: sess.a[it.id] || '', disabled: rev,
      });
      inp.addEventListener('input', () => { sess.a[it.id] = inp.value; changed(); });
      box.append(h('div', { class: 'nu-row' }, inp, h('span', { class: 'nu-unit' }, it.unit)));
    } else if (it.k === 'ma') {
      const cur = sess.a[it.id] || [];
      const rows = it.p.map((pair, li) => {
        const sel = h('select', { id: `q-${it.id}-s${li}`, disabled: rev });
        sel.append(h('option', { value: '' }, '– válassz –'));
        for (const ri of sess.order[it.id]) sel.append(h('option', { value: String(ri), selected: cur[li] === ri }, it.p[ri][1]));
        sel.addEventListener('change', () => {
          const a = sess.a[it.id] || Array(it.p.length).fill(null);
          a[li] = sel.value === '' ? null : Number(sel.value);
          sess.a[it.id] = a;
          changed();
        });
        const ok = cur[li] === li;
        return h('div', { class: 'pair' + (rev ? (ok ? ' ok' : ' bad') : '') },
          h('label', { class: 'pair-l', for: sel.id }, pair[0]), sel,
          rev && !ok ? h('div', { class: 'pair-fix' }, 'Helyesen: ' + pair[1]) : null);
      });
      box.append(h('div', { class: 'pairs' }, rows));
    } else if (it.k === 'op') {
      const a = sess.a[it.id] || (sess.a[it.id] = { text: '', ticks: [] });
      const ta = h('textarea', { id: `q-${it.id}-ta`, 'aria-label': 'Válasz', placeholder: 'Ide írd a válaszod…', value: a.text, disabled: rev });
      ta.addEventListener('input', () => { a.text = ta.value; changed(); });
      box.append(ta);
      if (rev) {
        box.append(kpList(it, a.ticks, () => {
          sess.res[it.id] = grade(it, a);
          if (ptsEl) ptsEl.textContent = ptsText();
          if (o.onScore) o.onScore(it);
        }, `q-${it.id}`));
      }
    }

    if (rev && it.k !== 'op') box.append(feedback(it, sess, o));
    return box;
  }

  // ---------- főoldal ----------

  VIEWS.home = function viewHome() {
    const wrongN = testItems.filter(isWrong).length;
    const nuN = testItems.filter((it) => it.k === 'nu').length;

    const hero = h('section', { class: 'hero' },
      h('p', { class: 'eyebrow' }, `${D.topics.length} tétel · ${testItems.length} tesztkérdés · ${essayOf.size} kifejtős · ${cardItems.length} kártya`),
      h('h1', null, 'Mennyit tudsz a ', h('span', { class: 'hl' }, '30 tételből'), '?'),
      h('p', { class: 'lede' }, 'Nem tudni, milyen formájú lesz a ZH, ezért itt mindegyikre gyakorolhatsz: feleletválasztás, igaz–hamis, kiegészítés, párosítás, számolás és kifejtős tételek. A felület megjegyzi, mit rontottál el, és azt kérdezi vissza először.'),
      h('div', { class: 'row hero-cta' },
        h('button', { type: 'button', class: 'btn primary', id: 'cta-mix', onclick: startMix }, 'Vegyes teszt indítása'),
        h('button', { type: 'button', class: 'btn', id: 'cta-exam', onclick: startExam }, 'ZH-szimuláció')));

    let resume = null;
    if (S.sess && !S.sess.done) {
      const s = S.sess;
      resume = (h('p', { class: 'note', style: { marginBottom: '24px' } },
        `Félbehagytad: ${s.title}${s.mode === 'exam' ? ' (az idő közben megy)' : ` (${s.i + 1} / ${s.ids.length}. kérdés)`}. `,
        h('button', { type: 'button', class: 'btn small', id: 'resume', onclick: () => go(s.mode === 'exam' ? 'exam' : 'quiz') }, 'Folytatás')));
    }

    const modes = [
      ['mix', 'Vegyes teszt', `${cfg.n} kérdés`, 'Azonnali visszajelzés magyarázattal. Először a legutóbb elrontott és a még nem látott kérdéseket kapod, minden tételből.', startMix],
      ['exam', 'ZH-szimuláció', `40 kérdés · ${EXAM_MIN} perc`, 'Vegyes feladatlap időre, pontozással és tájékoztató jeggyel – ahogy egy éles zárthelyin.', startExam],
      ['essays', 'Kifejtős tételek', `${essayOf.size} tétel`, 'Írd le a tételt fejből, aztán vesd össze a kulcspontokkal.', () => go('essays')],
      ['cards', 'Villámkártyák', `${cardItems.length} kártya`, 'Definíciók, számok és határértékek gyors átismétlése.', () => startCards()],
      ['calc', 'Számolás', `${nuN + 3} feladat`, 'Energia- és fehérjeszükséglet, Harris–Benedict-képlet, energiaszázalékok.', startCalc],
      ['wrong', 'Hibáim újra', wrongN ? `${wrongN} kérdés` : 'nincs hibás', 'Csak azok a kérdések, amelyeket legutóbb elrontottál.', startWrong, !wrongN],
      ['bank', 'Kérdésbank', `${D.items.length} elem`, 'Minden kérdés a válasszal együtt, kereshetően – átolvasáshoz.', () => go('bank')],
    ];
    const menu = h('ul', { class: 'menu' }, modes.map(([id, name, meta, desc, run, off]) =>
      h('li', null, h('button', { type: 'button', class: 'menu-item', id: 'mode-' + id, onclick: run, disabled: !!off },
        h('span', { class: 'menu-line' },
          h('span', { class: 'menu-name' }, name),
          h('span', { class: 'menu-dots', 'aria-hidden': 'true' }),
          h('span', { class: 'menu-meta' }, meta)),
        h('span', { class: 'menu-desc' }, desc)))));

    const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Kérdések száma' }, [10, 20, 30, 50].map((n) =>
      h('button', {
        type: 'button', id: 'n-' + n, 'aria-pressed': String(cfg.n === n),
        onclick: () => { cfg.n = n; store.cfg = cfg; save(); render(); },
      }, String(n))));
    const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Kérdéstípusok' }, TEST.map((k) =>
      h('button', {
        type: 'button', class: 'chip', id: 'kind-' + k, 'aria-pressed': String(cfg.kinds.includes(k)),
        onclick: () => {
          const on = cfg.kinds.includes(k);
          if (on && cfg.kinds.length === 1) return;
          cfg.kinds = on ? cfg.kinds.filter((x) => x !== k) : TEST.filter((x) => x === k || cfg.kinds.includes(x));
          store.cfg = cfg;
          save();
          render();
        },
      }, KIND[k])));
    const settings = h('div', { class: 'settings' },
      h('div', null, h('h3', null, 'Kérdések száma egy tesztben'), seg),
      h('div', null, h('h3', null, 'Kérdéstípusok a tesztekben'), chips));

    app.append(h('div', { class: 'home-grid' },
      h('div', null, hero, resume,
        h('section', { 'aria-labelledby': 'modes-title' },
          h('h2', { class: 'sec-title', id: 'modes-title' }, 'Gyakorlási módok'), menu, settings)),
      buildLabel()));
  };

  function buildLabel() {
    const all = statsFor(() => true);
    const box = h('section', { class: 'label', 'aria-labelledby': 'label-title' },
      h('h2', { class: 'label-title', id: 'label-title' }, 'Tudásérték'),
      h('p', { class: 'label-serv' }, `Adag: ${D.topics.length} tétel (${all.n} tesztkérdés)`),
      h('div', { class: 'label-big' }, h('b', null, 'Összes tudás'), h('span', { class: 'num' }, pct(all.mastery))),
      h('div', { class: 'label-sub' }, h('span', null, 'Látott kérdés'), h('b', null, `${all.seen} / ${all.n}`)),
      h('div', { class: 'label-sub' }, h('span', null, 'Ebből legutóbb hibás'), h('b', null, String(all.wrong))),
      h('div', { class: 'label-colhead' }, 'Tudás %*'));

    function toggle(btn, build) {
      const open = btn.getAttribute('aria-expanded') === 'true';
      box.querySelectorAll('.label-detail').forEach((d) => d.remove());
      box.querySelectorAll('[aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      if (!open) { btn.setAttribute('aria-expanded', 'true'); btn.after(build()); }
    }

    for (const g of D.groups) {
      const gs = statsFor((it) => topicOf.get(it.t).g === g.id);
      const gBtn = h('button', { type: 'button', class: 'label-row group', id: 'grp-' + g.id, 'aria-expanded': 'false' },
        h('span', { class: 'nm' }, g.name), h('span', { class: 'val' }, gs.seen ? pct(gs.mastery) : '–'));
      gBtn.addEventListener('click', () => toggle(gBtn, () => h('div', { class: 'label-detail' },
        h('p', null, `${gs.seen} / ${gs.n} kérdést láttál a témakörből${gs.wrong ? `, ${gs.wrong} legutóbb hibás` : ''}.`),
        h('div', { class: 'row' },
          h('button', { type: 'button', class: 'btn small primary', id: `grp-${g.id}-test`, onclick: () => startGroup(g) }, 'Teszt a témakörből'),
          h('button', { type: 'button', class: 'btn small', id: `grp-${g.id}-cards`, onclick: () => startCards((it) => topicOf.get(it.t).g === g.id, g.name) }, 'Kártyák')))));
      box.append(gBtn);

      for (const t of D.topics.filter((x) => x.g === g.id)) {
        const st = statsFor((it) => it.t === t.id);
        const tag = !st.seen ? h('span', { class: 'tag new' }, 'új')
          : st.wrong >= 2 ? h('span', { class: 'tag gap' }, 'hiány')
            : st.seen === st.n && !st.wrong ? h('span', { class: 'tag done' }, 'megvan') : null;
        const tBtn = h('button', { type: 'button', class: 'label-row topic', id: 'topic-' + t.id, 'aria-expanded': 'false' },
          h('span', { class: 'no' }, t.id + '.'), h('span', { class: 'nm' }, t.title), tag,
          st.seen ? h('span', { class: 'val' }, pct(st.mastery)) : null);
        tBtn.addEventListener('click', () => toggle(tBtn, () => {
          const rec = store.open[t.id];
          const nCards = cardItems.filter((it) => it.t === t.id).length;
          const essay = rec && rec.ts ? `Kifejtős: ${rec.ticks.filter(Boolean).length} / ${essayOf.get(t.id).kp.length} kulcspont.` : 'A kifejtőst még nem írtad meg.';
          return h('div', { class: 'label-detail' },
            h('p', null, `${st.seen} / ${st.n} kérdést láttál${st.wrong ? `, ${st.wrong} legutóbb hibás` : ''}. ${essay}`),
            h('div', { class: 'row' },
              h('button', { type: 'button', class: 'btn small primary', id: `topic-${t.id}-test`, onclick: () => startTopic(t.id) }, 'Teszt'),
              h('button', { type: 'button', class: 'btn small', id: `topic-${t.id}-essay`, onclick: () => openEssay(t.id) }, 'Kifejtős'),
              h('button', { type: 'button', class: 'btn small', id: `topic-${t.id}-cards`, onclick: () => startCards((it) => it.t === t.id, `${t.id}. tétel – ${t.title}`) }, `Kártyák (${nCards})`)));
        }));
        box.append(tBtn);
      }
    }

    const foot = h('div', { class: 'label-foot' },
      h('p', null, '* A tesztkérdésekre adott legutóbbi válaszaidból számolva. Kattints egy tételre a gyakorláshoz. A haladást ez a böngésző jegyzi meg.'));
    const lastExam = store.hist[store.hist.length - 1];
    if (lastExam) foot.append(h('p', null, `Legutóbbi ZH-szimuláció: ${fmt(lastExam.pts)} / ${lastExam.max} pont (${pct(lastExam.pts / lastExam.max)}).`));
    const resetRow = h('div', { class: 'row' });
    const askReset = () => {
      resetRow.replaceChildren(
        h('span', null, 'Biztosan törlöd az összes eddigi eredményt?'),
        h('button', {
          type: 'button', class: 'btn small danger', id: 'reset-yes',
          onclick: () => { store = { q: {}, open: {}, c: {}, hist: [], cfg }; save(); render(); },
        }, 'Igen, törlöm'),
        h('button', { type: 'button', class: 'btn small', id: 'reset-no', onclick: drawReset }, 'Mégsem'));
    };
    function drawReset() {
      resetRow.replaceChildren(h('button', { type: 'button', class: 'btn small ghost', id: 'reset', onclick: askReset }, 'Haladás törlése'));
    }
    drawReset();
    if (all.seen || Object.keys(store.open).length || Object.keys(store.c).length) foot.append(resetRow);
    box.append(foot);
    return box;
  }

  // ---------- gyakorló teszt ----------

  function checkCurrent(force) {
    const sess = S.sess;
    const it = getItem(sess.ids[sess.i]);
    if (sess.checked[it.id]) return;
    if (!force && !hasAnswer(it, sess.a[it.id])) { focusInput(); return; }
    const sc = grade(it, sess.a[it.id]);
    sess.res[it.id] = sc;
    sess.checked[it.id] = true;
    record(it, sc);
    render();
    const nextBtn = document.getElementById('quiz-next');
    if (nextBtn) nextBtn.focus();
  }

  function nextQuestion() {
    const sess = S.sess;
    if (sess.i < sess.ids.length - 1) {
      sess.i++;
      render();
      window.scrollTo(0, 0);
      focusInput();
    } else {
      sess.done = true;
      sess.endedAt = Date.now();
      go('results', { onlyWrong: true });
    }
  }

  VIEWS.quiz = function viewQuiz() {
    app.className = 'narrow';
    const sess = S.sess;
    const n = sess.ids.length;
    const it = getItem(sess.ids[sess.i]);
    const done = !!sess.checked[it.id];
    const instant = it.k === 'sc' || it.k === 'tf';

    app.append(
      h('div', { class: 'quiz-top' },
        h('button', { type: 'button', class: 'btn ghost small', id: 'quiz-exit', onclick: () => go('home') }, '← Kilépés'),
        h('h1', null, sess.title),
        h('span', { class: 'quiz-count' }, `${sess.i + 1} / ${n}`)),
      h('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Haladás', 'aria-valuemin': '0', 'aria-valuemax': String(n), 'aria-valuenow': String(sess.i + (done ? 1 : 0)) },
        h('i', { style: { width: ((sess.i + (done ? 1 : 0)) / n) * 100 + '%' } })),
      qBlock(it, sess, {
        review: done, showTopic: true,
        onAnswer: instant ? () => checkCurrent(false) : null,
        override: (item) => {
          sess.res[item.id] = 1;
          const r = store.q[item.id];
          if (r) { r[1]++; r[2] = 1; save(); }
          render();
          const nb = document.getElementById('quiz-next');
          if (nb) nb.focus();
        },
      }));

    const actions = h('div', { class: 'actions' });
    if (done) {
      actions.append(h('button', { type: 'button', class: 'btn primary', id: 'quiz-next', onclick: nextQuestion }, sess.i < n - 1 ? 'Következő kérdés' : 'Eredmény'),
        h('span', { class: 'kbd-hint' }, 'Enter: tovább'));
    } else {
      if (!instant) actions.append(h('button', { type: 'button', class: 'btn primary', id: 'quiz-check', onclick: () => checkCurrent(false) }, 'Ellenőrzés'));
      actions.append(h('button', { type: 'button', class: 'btn ghost', id: 'quiz-skip', onclick: () => checkCurrent(true) }, 'Nem tudom – mutasd a választ'),
        h('span', { class: 'kbd-hint' }, it.k === 'tf' ? 'Billentyűk: I / H' : it.k === 'sc' ? 'Billentyűk: 1–4 vagy A–D' : it.k === 'mc' ? 'Billentyűk: 1–6, majd Enter' : 'Enter: ellenőrzés'));
    }
    app.append(actions);
  };

  // ---------- ZH-szimuláció ----------

  function submitExam() {
    const sess = S.sess;
    if (!sess || sess.done) return;
    for (const id of sess.ids) {
      const it = getItem(id);
      const sc = grade(it, sess.a[id]);
      sess.res[id] = sc;
      sess.checked[id] = true;
      record(it, sc);
    }
    sess.done = true;
    sess.endedAt = Date.now();
    store.hist.push({ ts: sess.endedAt, pts: examPoints(sess).pts, max: examPoints(sess).max });
    store.hist = store.hist.slice(-30);
    save();
    go('results', { onlyWrong: false });
  }

  function examPoints(sess) {
    let pts = 0;
    let max = 0;
    for (const id of sess.ids) {
      const it = getItem(id);
      max += PTS[it.k];
      pts += PTS[it.k] * (sess.res[id] || 0);
    }
    return { pts, max };
  }

  VIEWS.exam = function viewExam() {
    app.className = 'narrow';
    const sess = S.sess;
    const items = sess.ids.map(getItem);
    const answeredN = () => items.filter((it) => hasAnswer(it, sess.a[it.id])).length;

    const tEl = h('span', { class: 'timer', id: 'exam-timer', role: 'timer', 'aria-label': 'Hátralévő idő' });
    const cEl = h('span', { id: 'exam-count' });
    const confirmEl = h('div', { class: 'row', style: { flexBasis: '100%' }, hidden: true });
    const updCount = () => { cEl.textContent = `${answeredN()} / ${items.length} megválaszolva`; };
    const trySubmit = () => {
      const left = items.length - answeredN();
      if (!left) { submitExam(); return; }
      confirmEl.hidden = false;
      confirmEl.replaceChildren(
        h('span', null, `Még ${left} kérdésre nem válaszoltál.`),
        h('button', { type: 'button', class: 'btn small', id: 'exam-submit-yes', onclick: submitExam }, 'Így is beadom'),
        h('button', { type: 'button', class: 'btn small', id: 'exam-submit-no', onclick: () => { confirmEl.hidden = true; } }, 'Folytatom'));
    };

    app.append(h('div', { class: 'exam-bar' },
      h('b', null, 'ZH-szimuláció'), tEl, cEl, h('span', { class: 'grow' }),
      h('button', { type: 'button', class: 'btn small', id: 'exam-submit', onclick: trySubmit }, 'Beadás'),
      confirmEl));
    app.append(h('h1', { class: 'vh' }, 'ZH-szimuláció'));

    let lastKind = '';
    items.forEach((it, i) => {
      if (it.k !== lastKind) {
        lastKind = it.k;
        const cnt = items.filter((x) => x.k === it.k).length;
        app.append(h('h2', { class: 'exam-sec' }, KIND[it.k], h('span', null, `${cnt} × ${PTS[it.k]} pont`)));
      }
      app.append(qBlock(it, sess, { n: i + 1, review: false, pts: false, onAnswer: updCount }));
    });
    app.append(h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn primary', id: 'exam-submit-2', onclick: () => { trySubmit(); } }, 'Beadás és értékelés'),
      h('button', { type: 'button', class: 'btn ghost', id: 'exam-quit', onclick: () => { S.sess = null; go('home'); } }, 'Megszakítás (nem számít bele)')));

    updCount();
    const tick = () => {
      const left = sess.startedAt + sess.limit - Date.now();
      tEl.textContent = clock(left);
      tEl.classList.toggle('low', left <= 5 * 60 * 1000);
      if (left <= 0) { clearInterval(timer); setTimeout(submitExam, 0); }
    };
    tick();
    timer = setInterval(tick, 500);
  };

  // ---------- eredmény ----------

  VIEWS.results = function viewResults() {
    app.className = 'narrow';
    const sess = S.sess;
    const exam = sess.mode === 'exam';
    const items = sess.ids.map(getItem).filter((it) => sess.checked[it.id]);
    const wrong = () => items.filter((it) => (sess.res[it.id] || 0) < 1);
    const scoreBox = h('section', { class: 'score' });

    function fillScore() {
      const w = wrong();
      scoreBox.replaceChildren();
      if (exam) {
        const { pts, max } = examPoints(sess);
        const p = max ? pts / max : 0;
        const g = GRADES.find(([min]) => p >= min)[1];
        scoreBox.append(
          h('p', { class: 'eyebrow' }, 'ZH-szimuláció · eredmény'),
          h('div', { class: 'score-line' },
            h('div', { class: 'score-big' }, fmt(pts), h('small', null, ` / ${max} pont`)),
            h('div', { class: 'score-grade' }, `${pct(p)} · ${g}`)),
          h('p', { class: 'score-meta' }, `Felhasznált idő: ${clock(sess.endedAt - sess.startedAt)}. Tájékoztató ponthatárok: 50% elégséges, 62% közepes, 75% jó, 88% jeles. A kifejtős kérdéseket lent, a kulcspontok kipipálásával te pontozod – a pontszám ezzel együtt frissül.`));
      } else {
        const ok = items.length - w.length;
        scoreBox.append(
          h('p', { class: 'eyebrow' }, `${sess.title} · eredmény`),
          h('div', { class: 'score-line' },
            h('div', { class: 'score-big' }, String(ok), h('small', null, ` / ${items.length} helyes`)),
            h('div', { class: 'score-grade' }, items.length ? pct(ok / items.length) : '–')),
          h('p', { class: 'score-meta' }, w.length ? 'A hibás kérdéseket megjegyeztem: a következő tesztekben ezek jönnek először.' : 'Hibátlan kör.'));
      }
      const retry = w.filter((it) => it.k !== 'op');
      scoreBox.append(h('div', { class: 'row' },
        retry.length ? h('button', { type: 'button', class: 'btn primary', id: 'res-retry', onclick: () => startPractice('Hibás kérdések újra', shuffle(retry)) }, `Hibás kérdések újra (${retry.length})`) : null,
        h('button', { type: 'button', class: 'btn' + (retry.length ? '' : ' primary'), id: 'res-again', onclick: exam ? startExam : startMix }, exam ? 'Új ZH-szimuláció' : 'Új vegyes teszt'),
        h('button', { type: 'button', class: 'btn ghost', id: 'res-home', onclick: () => go('home') }, 'Főoldal')));
    }
    fillScore();
    app.append(h('h1', { class: 'vh' }, 'Eredmény'), scoreBox);

    const weak = [...new Set(wrong().map((it) => it.t))].sort((a, b) => a - b);
    if (weak.length) {
      app.append(h('section', { class: 'todo' },
        h('h2', null, 'Ezeket a tételeket nézd át'),
        h('div', { class: 'chips' }, weak.map((tid) =>
          h('button', { type: 'button', class: 'chip', id: 'weak-' + tid, onclick: () => startTopic(tid) }, `${tid}. ${topicOf.get(tid).title}`)))));
    }

    const list = h('div');
    const drawList = () => {
      const shown = S.onlyWrong ? wrong() : items;
      list.replaceChildren();
      if (!shown.length) { list.append(h('p', { class: 'empty' }, 'Nincs hibás kérdés.')); return; }
      for (const it of shown) {
        list.append(qBlock(it, sess, {
          n: sess.ids.indexOf(it.id) + 1, review: true, showTopic: true, pts: exam,
          onScore: () => {
            fillScore();
            const a = sess.a[it.id];
            if (a.text.trim()) store.open[it.t] = { text: a.text, ticks: a.ticks.slice(), ts: Date.now() };
            const last = store.hist[store.hist.length - 1];
            if (last && last.ts === sess.endedAt) last.pts = examPoints(sess).pts;
            saveSoon();
          },
        }));
      }
    };
    const only = h('input', { type: 'checkbox', id: 'res-only-wrong', checked: S.onlyWrong });
    only.addEventListener('change', () => { S.onlyWrong = only.checked; drawList(); });
    app.append(h('div', { class: 'review-head' },
      h('h2', null, 'Átnézés'),
      h('label', { class: 'check', for: 'res-only-wrong' }, only, 'Csak a hibásak')));
    drawList();
    app.append(list);
  };

  // ---------- kifejtős tételek ----------

  VIEWS.essays = function viewEssays() {
    app.className = 'narrow';
    app.append(h('div', { class: 'page-head' },
      h('p', { class: 'eyebrow' }, `${essayOf.size} tétel`),
      h('h1', null, 'Kifejtős tételek'),
      h('p', null, 'Válassz egy tételt, írd le fejből, amit tudsz, aztán nézd meg a kulcspontokat. Ha a ZH esszékérdéses vagy szóbeli jellegű lesz, ez a legjobb próba.'),
      h('div', { class: 'row', style: { marginTop: '14px' } },
        h('button', { type: 'button', class: 'btn primary', id: 'essay-random', onclick: () => openEssay(rnd(1, D.topics.length)) }, 'Véletlen tétel húzása'))));
    app.append(h('ul', { class: 'essay-list' }, D.topics.map((t) => {
      const it = essayOf.get(t.id);
      const rec = store.open[t.id];
      return h('li', null, h('button', { type: 'button', class: 'essay-row', id: 'essay-' + t.id, onclick: () => openEssay(t.id) },
        h('span', { class: 'no' }, t.id + '.'), h('span', { class: 'nm' }, it.q),
        h('span', { class: 'val' }, rec && rec.ts ? `${rec.ticks.filter(Boolean).length} / ${it.kp.length}` : '')));
    })));
  };

  let sample = null;
  const HIDE_AI = ['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'];

  async function aiGrade(tid) {
    const it = essayOf.get(tid);
    const rec = store.open[tid];
    if (!sample || !rec || !rec.text.trim()) return;
    S.ai = { tid, busy: true, text: '' };
    render();
    const prompt = [
      'Egyetemi dietetika zárthelyire készülő hallgató kifejtős válaszát értékeled. Magyarul válaszolj, tegeződve, tárgyszerűen.',
      'Kérdés: ' + it.q,
      'A tananyag kulcspontjai (kizárólag ezekhez mérd a választ, ne a saját tudásodhoz):\n' + it.kp.map((k, i) => `${i + 1}. ${k}`).join('\n'),
      'A hallgató válasza:\n"""\n' + rec.text.slice(0, 6000) + '\n"""',
      'Csak egy JSON-objektumot adj vissza, más szöveg nélkül, ebben a formában: {"covered":[1,4],"feedback":"..."}. A "covered" azoknak a kulcspontoknak a sorszáma, amelyek érdemben szerepelnek a válaszban (rokon értelmű megfogalmazás is jó). A "feedback" 2–4 mondat: mi volt jó, mi hiányzik leginkább, és van-e a kulcspontoknak ellentmondó tárgyi tévedés.',
    ].join('\n\n');
    let out = { tid, busy: false, text: '' };
    try {
      const res = await sample.json(prompt);
      const covered = Array.isArray(res && res.covered) ? res.covered.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= it.kp.length) : [];
      rec.ticks = it.kp.map((_, i) => covered.includes(i + 1));
      rec.ts = Date.now();
      save();
      out.text = (res && typeof res.feedback === 'string' && res.feedback.trim()) || 'Nem érkezett szöveges értékelés.';
      out.text += '\n\nA pipákat Claude javaslata szerint állítottam be – nézd át, és javítsd, ha nem értesz egyet.';
      if (S.view === 'essay' && S.essay === tid) S.essayShown = true;
    } catch (e) {
      const code = e && e.code;
      if (HIDE_AI.includes(code)) { sample = null; out = null; }
      else if (code === 'rate_limited') out.text = 'Most túl sok a kérés – próbáld újra kicsit később.';
      else if (code === 'session_expired') out.text = 'Lejárt a munkamenet – jelentkezz be újra, és próbáld meg ismét.';
      else out.text = 'Most nem sikerült az értékelés. Próbáld újra később – addig a kulcspontokat magad is kipipálhatod.';
    }
    S.ai = out;
    if (S.view === 'essay' && S.essay === tid) render();
  }

  VIEWS.essay = function viewEssay() {
    app.className = 'narrow';
    const tid = topicOf.has(S.essay) ? S.essay : 1;
    const it = essayOf.get(tid);
    const rec = store.open[tid] || (store.open[tid] = { text: '', ticks: [], ts: 0 });
    const ai = S.ai && S.ai.tid === tid ? S.ai : null;

    const ta = h('textarea', { id: 'essay-text', 'aria-label': 'A válaszod', placeholder: 'Írd le fejből, amit a tételről tudsz…', value: rec.text });
    const aiBtn = h('button', { type: 'button', class: 'btn', id: 'essay-ai', hidden: !sample, disabled: !!(ai && ai.busy) || !rec.text.trim(), onclick: () => aiGrade(tid) }, ai && ai.busy ? 'Claude értékel…' : 'Értékelés Claude-dal');
    ta.addEventListener('input', () => { rec.text = ta.value; aiBtn.disabled = !rec.text.trim() || !!(S.ai && S.ai.busy); saveSoon(); });

    app.append(
      h('div', { class: 'quiz-top' },
        h('button', { type: 'button', class: 'btn ghost small', id: 'essay-back', onclick: () => go('essays') }, '← Tételek'),
        h('span', { class: 'eyebrow' }, `${tid}. tétel · kifejtős`)),
      h('h1', { class: 'essay-q' }, it.q),
      ta,
      h('div', { class: 'actions', style: { marginTop: '12px' } },
        S.essayShown ? null : h('button', { type: 'button', class: 'btn primary', id: 'essay-show', onclick: () => { S.essayShown = true; rec.ts = rec.ts || Date.now(); save(); render(); } }, 'Kulcspontok megmutatása'),
        aiBtn,
        h('button', {
          type: 'button', class: 'btn ghost', id: 'essay-clear',
          onclick: () => { store.open[tid] = { text: '', ticks: [], ts: 0 }; S.essayShown = false; S.ai = null; save(); render(); },
        }, 'Újrakezdés')));

    if (ai && (ai.busy || ai.text)) {
      app.append(h('div', { class: 'ai-box', id: 'essay-ai-out', 'aria-live': 'polite' },
        h('b', null, 'Claude értékelése'), ai.busy ? 'Gondolkodik… ez fél percig is eltarthat.' : ai.text));
    }
    if (S.essayShown) {
      app.append(h('section', { class: 'panel' },
        h('h2', null, 'Kulcspontok'),
        kpList(it, rec.ticks, () => { rec.ts = Date.now(); saveSoon(); }, 'essay')));
    }
    const n = D.topics.length;
    app.append(h('div', { class: 'actions', style: { marginTop: '18px' } },
      h('button', { type: 'button', class: 'btn', id: 'essay-prev', onclick: () => openEssay(tid === 1 ? n : tid - 1) }, '← Előző tétel'),
      h('button', { type: 'button', class: 'btn', id: 'essay-next', onclick: () => openEssay(tid === n ? 1 : tid + 1) }, 'Következő tétel →'),
      h('button', { type: 'button', class: 'btn ghost', id: 'essay-topic-test', onclick: () => startTopic(tid) }, 'Teszt ebből a tételből')));
  };

  // ---------- villámkártyák ----------

  function flipCard() {
    if (!S.cards || S.cards.flipped || !S.cards.ids.length) return;
    S.cards.flipped = true;
    render();
    const b = document.getElementById('rate-2');
    if (b) b.focus();
  }

  function rateCard(v) {
    const c = S.cards;
    if (!c || !c.flipped || !c.ids.length) return;
    const id = c.ids.shift();
    const r = store.c[id] || [0, 0, 0];
    r[0]++;
    if (v === 2) r[1]++;
    r[2] = v;
    store.c[id] = r;
    save();
    if (v === 2) c.known++;
    else c.ids.splice(Math.min(c.ids.length, v === 0 ? 3 : 7), 0, id);
    c.flipped = false;
    render();
    const card = document.getElementById('card');
    if (card) card.focus();
  }

  VIEWS.cards = function viewCards() {
    app.className = 'narrow';
    const c = S.cards;
    app.append(h('div', { class: 'quiz-top' },
      h('button', { type: 'button', class: 'btn ghost small', id: 'cards-exit', onclick: () => go('home') }, '← Kilépés'),
      h('h1', null, c.title),
      h('span', { class: 'quiz-count' }, `${c.known} / ${c.total}`)),
    h('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Megtanult kártyák', 'aria-valuemin': '0', 'aria-valuemax': String(c.total), 'aria-valuenow': String(c.known) },
      h('i', { style: { width: (c.total ? (c.known / c.total) * 100 : 100) + '%' } })));

    if (!c.ids.length) {
      app.append(h('section', { class: 'score' },
        h('p', { class: 'eyebrow' }, 'Villámkártyák'),
        h('div', { class: 'score-line' }, h('div', { class: 'score-big' }, String(c.total), h('small', null, ' kártya megvan'))),
        h('div', { class: 'row' },
          h('button', { type: 'button', class: 'btn primary', id: 'cards-again', onclick: () => startCards() }, 'Összes kártya újra'),
          h('button', { type: 'button', class: 'btn ghost', id: 'cards-home', onclick: () => go('home') }, 'Főoldal'))));
      return;
    }

    const it = byId.get(c.ids[0]);
    const topic = h('span', { class: 'fcard-topic' }, `${it.t}. tétel · ${topicOf.get(it.t).title}`);
    const front = h('span', { class: 'fcard-front' }, it.f);
    if (!c.flipped) {
      app.append(h('button', { type: 'button', class: 'fcard', id: 'card', onclick: flipCard }, topic, front,
        h('span', { class: 'fcard-tap' }, 'Mondd ki magadban a választ, aztán fordítsd meg (kattintás vagy szóköz).')));
    } else {
      app.append(h('div', { class: 'fcard', id: 'card', tabindex: '-1', 'aria-live': 'polite' }, topic, front, h('span', { class: 'fcard-back' }, it.b)),
        h('div', { class: 'rate' },
          h('button', { type: 'button', class: 'btn no', id: 'rate-0', onclick: () => rateCard(0) }, 'Nem tudtam'),
          h('button', { type: 'button', class: 'btn', id: 'rate-1', onclick: () => rateCard(1) }, 'Bizonytalan'),
          h('button', { type: 'button', class: 'btn yes', id: 'rate-2', onclick: () => rateCard(2) }, 'Tudtam')),
        h('p', { class: 'kbd-hint', style: { marginTop: '10px', textAlign: 'right' } }, 'Billentyűk: 1 / 2 / 3'));
    }
    app.append(h('p', { class: 'muted small', style: { marginTop: '14px' } }, `Még ${c.ids.length} kártya van a pakliban. Amit nem tudtál, pár kártya múlva visszajön.`));
  };

  // ---------- kérdésbank ----------

  const searchText = new Map();
  function textOf(it) {
    if (!searchText.has(it.id)) {
      const parts = [it.q, it.f, it.b, it.x, ...(it.o || []), ...(it.kp || []), ...(Array.isArray(it.a) ? it.a : []), ...(it.p || []).flat()];
      searchText.set(it.id, fold(parts.filter(Boolean).join(' ')));
    }
    return searchText.get(it.id);
  }

  function answerOf(it) {
    const ul = (rows) => h('ul', null, rows.map((r) => h('li', null, r)));
    const x = it.x ? h('span', { class: 'x' }, it.x) : null;
    switch (it.k) {
      case 'sc': return [it.o[0], x];
      case 'mc': return [ul(it.o.filter((_, i) => it.c[i])), x];
      case 'tf': return [it.a ? 'Igaz' : 'Hamis', x];
      case 'fi': return [it.a[0], x];
      case 'nu': return [`${fmt(it.a)} ${it.unit}`, x];
      case 'ma': return [ul(it.p.map((p) => `${p[0]} → ${p[1]}`))];
      case 'op': return [ul(it.kp)];
      case 'fc': return [it.b];
      default: return [];
    }
  }

  VIEWS.bank = function viewBank() {
    const b = S.bank;
    const list = h('ul', { class: 'bank-list', id: 'bank-list' });
    const info = h('p', { class: 'muted small', style: { margin: '0 0 10px' }, 'aria-live': 'polite' });
    const more = h('div', { class: 'row', style: { marginTop: '14px' } });

    function draw() {
      const q = fold(b.q.trim());
      const found = D.items.filter((it) => (!b.t || it.t === b.t) && (!b.k || it.k === b.k) && (!q || textOf(it).includes(q)));
      info.textContent = `${found.length} találat`;
      list.replaceChildren();
      if (!found.length) list.append(h('li', { class: 'empty' }, 'Nincs a szűrésnek megfelelő kérdés.'));
      for (const it of found.slice(0, b.lim)) {
        list.append(h('li', { class: 'bank-item' },
          h('div', { class: 'bank-meta' },
            h('span', { class: 'q-kind' }, KIND[it.k]),
            h('span', { class: 'q-topic' }, `${it.t}. tétel · ${topicOf.get(it.t).title}`)),
          h('div', { class: 'bank-q' }, it.k === 'fc' ? it.f : it.q),
          b.ans ? h('div', { class: 'bank-ans' }, answerOf(it)) : null));
      }
      more.replaceChildren();
      if (found.length > b.lim) {
        more.append(h('button', { type: 'button', class: 'btn', id: 'bank-more', onclick: () => { b.lim += 60; draw(); } }, `Továbbiak (${found.length - b.lim})`));
      }
    }

    const qIn = h('input', { type: 'text', id: 'bank-q', placeholder: 'Keresés (pl. INR, ozmolaritás, MCT)…', 'aria-label': 'Keresés a kérdésbankban', value: b.q, autocomplete: 'off' });
    qIn.addEventListener('input', () => { b.q = qIn.value; b.lim = 40; draw(); });
    const tSel = h('select', { id: 'bank-t', 'aria-label': 'Tétel' }, h('option', { value: '0' }, 'Minden tétel'),
      D.topics.map((t) => h('option', { value: String(t.id), selected: b.t === t.id }, `${t.id}. ${t.title}`)));
    tSel.addEventListener('change', () => { b.t = Number(tSel.value); b.lim = 40; draw(); });
    const kSel = h('select', { id: 'bank-k', 'aria-label': 'Kérdéstípus' }, h('option', { value: '' }, 'Minden típus'),
      Object.keys(KIND).map((k) => h('option', { value: k, selected: b.k === k }, KIND[k])));
    kSel.addEventListener('change', () => { b.k = kSel.value; b.lim = 40; draw(); });
    const ansCb = h('input', { type: 'checkbox', id: 'bank-ans', checked: b.ans });
    ansCb.addEventListener('change', () => { b.ans = ansCb.checked; draw(); });

    app.append(
      h('div', { class: 'page-head' },
        h('p', { class: 'eyebrow' }, `${D.items.length} elem · ${D.topics.length} tétel`),
        h('h1', null, 'Kérdésbank'),
        h('p', null, 'Minden kérdés egy helyen, a válasszal együtt. Kapcsold ki a válaszokat, ha fejben akarod kikérdezni magad.')),
      h('div', { class: 'bank-controls' }, qIn, tSel, kSel, h('label', { class: 'check', for: 'bank-ans' }, ansCb, 'Válaszok')),
      info, list, more);
    draw();
  };

  // ---------- billentyűk, navigáció, indulás ----------

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    const key = e.key.toLowerCase();

    if (S.view === 'quiz' && S.sess) {
      const sess = S.sess;
      const it = getItem(sess.ids[sess.i]);
      const done = !!sess.checked[it.id];
      if (e.key === 'Enter') {
        if (tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'SELECT') return;
        e.preventDefault();
        if (done) nextQuestion(); else checkCurrent(false);
        return;
      }
      if (typing || done) return;
      if (it.k === 'tf' && (key === 'i' || key === 'h')) {
        const b = document.getElementById(`q-${it.id}-t${key === 'i' ? 1 : 0}`);
        if (b) b.click();
      }
      if (it.k === 'sc' || it.k === 'mc') {
        let pos = '123456'.indexOf(key);
        if (pos < 0) pos = 'abcdef'.indexOf(key);
        const b = pos >= 0 ? document.getElementById(`q-${it.id}-o${pos}`) : null;
        if (b) b.click();
      }
    } else if (S.view === 'cards' && S.cards && !typing) {
      if (!S.cards.flipped && key === ' ' && tag !== 'BUTTON') { e.preventDefault(); flipCard(); }
      if (S.cards.flipped && '123'.includes(key) && key !== '') rateCard(Number(key) - 1);
    }
  });

  const nav = { 'nav-home': () => go('home'), 'nav-essays': () => go('essays'), 'nav-cards': () => startCards(), 'nav-bank': () => go('bank') };
  for (const [id, fn] of Object.entries(nav)) {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', fn);
  }

  // Claude-értékelés a kifejtős válaszokhoz – csak ha a megjelenítő engedi.
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('sample').then((ns) => {
      sample = ns || null;
      const b = document.getElementById('essay-ai');
      if (sample && b) b.hidden = false;
    }).catch(() => {});
  }

  let started = false;
  function start(data) {
    if (started) return;
    started = true;
    if (data && typeof data === 'object' && data.view) S = Object.assign(S, data);
    if (S.ai && S.ai.busy) S.ai = null;
    render();
  }
  const hot = window.claude && window.claude.hot;
  try { if (hot && hot.snapshot) hot.snapshot(() => JSON.parse(JSON.stringify(S))); } catch (e) { /* nincs hot reload */ }
  if (hot && typeof hot.ready === 'function') {
    try { hot.ready(start); } catch (e) { start({}); }
    setTimeout(() => start({}), 1500);
  } else {
    start((hot && hot.data) || {});
  }

  window.DZH_APP = { state: () => S, store: () => store };
})();
