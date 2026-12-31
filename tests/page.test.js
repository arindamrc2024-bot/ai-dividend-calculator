// Loads index.html in a simulated browser and checks its figures against kit/method.md.
// Run: npm test
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const METHOD = fs.readFileSync(path.join(ROOT, 'kit', 'method.md'), 'utf8');
const ALPHA = 0.05;

// ---- Helpers -----------------------------------------------------------------
function open(inputs = {}) {
  const dom = new JSDOM(HTML, { runScripts: 'dangerously', url: 'https://example.test/' });
  const { document, Event } = dom.window;
  for (const [id, v] of Object.entries(inputs)) {
    const el = document.getElementById(id);
    assert.ok(el, 'no input with id ' + id);
    el.value = String(v);
  }
  document.dispatchEvent(new Event('input', { bubbles: true }));
  const text = id => document.getElementById(id).textContent.replace(/\s+/g, ' ').trim();
  return { window: dom.window, document, text };
}
const toNum = s => Number(String(s).replace(/[,\s%]/g, '').replace('−', '-'));
const bold = (page, id) => [...page.document.querySelectorAll('#' + id + ' b')].map(b => b.textContent);

function tables(md) {                                // each markdown table as { header, rows }
  const out = []; let block = [];
  for (const line of md.split('\n').concat([''])) {
    if (line.startsWith('|')) block.push(line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
    else if (block.length) { out.push({ header: block[0], rows: block.slice(2) }); block = []; }
  }
  return out;
}
const TABLES = tables(METHOD);
const table = (first, cols) => {
  const t = TABLES.find(x => x.header[0] === first && x.header.length === cols);
  assert.ok(t, 'method.md has no table starting "' + first + '" with ' + cols + ' columns');
  return t;
};

function rng(seed) {                                  // small seeded generator, so failures repeat
  return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));

// ---- The sample test against method.md ---------------------------------------
test('items to check with no errors allowed match method.md', () => {
  const { rows } = table('Highest error rate you can accept', 2);
  assert.ok(rows.length >= 5);
  for (const [rate, n] of rows) {
    const page = open({ 's-rate': parseInt(rate, 10) });
    assert.equal(bold(page, 's-need')[0], n, 'at ' + rate);
  }
});

test('items to check allowing 1 to 3 errors match method.md', () => {
  const { rows } = table('Highest error rate you can accept', 5);
  assert.ok(rows.length >= 3);
  for (const [rate, ...sizes] of rows) {
    const page = open({ 's-rate': parseInt(rate, 10) });
    assert.deepEqual(bold(page, 's-need'), sizes, 'at ' + rate);
  }
});

test('error bounds match method.md', () => {
  const { rows } = table('Items checked', 3);
  assert.ok(rows.length >= 5);
  for (const [n, k, bound] of rows) {
    const page = open({ 's-n': n, 's-k': k });
    assert.equal(bold(page, 's-result')[2], bound, k + ' errors in ' + n);
  }
});

test('each sample size is the smallest that works, for every rate on the slider', () => {
  const { window } = open();
  for (let pctRate = 1; pctRate <= 20; pctRate++) {
    const r = pctRate / 100;
    for (let k = 0; k <= 3; k++) {
      const n = window.sampleSize(r, k, ALPHA);
      assert.ok(window.binomCdf(n, k, r) <= ALPHA, `n=${n} too small at ${pctRate}%, k=${k}`);
      assert.ok(window.binomCdf(n - 1, k, r) > ALPHA, `n=${n} not the smallest at ${pctRate}%, k=${k}`);
    }
  }
});

test('the page says when a sample does not support the rate set', () => {
  const page = open({ 's-rate': 5, 's-n': 59, 's-k': 1 });
  assert.match(page.text('s-result'), /does not support the claim/);
  const ok = open({ 's-rate': 5, 's-n': 93, 's-k': 1 });
  assert.match(ok.text('s-result'), /within the 5%/);
});

// ---- The saving split against the formulas in method.md ----------------------
test('buyer figures follow the formulas in method.md', () => {
  const r = rng(7);
  for (let run = 0; run < 40; run++) {
    const i = { old: int(r, 0, 500) * 1000, cut: int(r, 0, 40), before: int(r, 0, 10), hours: int(r, 0, 20),
                rate: int(r, 0, 80), claim: int(r, 0, 90), labour: int(r, 20, 90) };
    const page = open({ 'b-old': i.old, 'b-cut': i.cut, 'b-hours-before': i.before, 'b-hours': i.hours,
                        'b-rate': i.rate, 'b-claim': i.claim, 'b-labour': i.labour });
    const cut = i.old * i.cut / 100;
    const extra = (i.hours - i.before) * 52 * i.rate;
    const gross = i.old * (i.labour / 100) * (i.claim / 100);
    const close = (shown, want, what) => assert.ok(Math.abs(toNum(page.text(shown)) - want) <= 1,
      `${what}: page ${page.text(shown)}, formula ${want} (${JSON.stringify(i)})`);
    close('b-t-cut', cut, 'price cut');
    close('b-t-rework', extra, 'extra rework');
    close('b-t-real', cut - extra, 'real saving');
    close('b-t-gross', gross, 'labour cost removed');
  }
});

test('only checking added since AI counts against the saving', () => {
  const page = open({ 'b-hours-before': 2, 'b-hours': 4, 'b-rate': 30, 'b-old': 120000, 'b-cut': 10 });
  assert.equal(page.text('b-t-rework'), '3,120');
  assert.equal(page.text('b-t-real'), '8,880');
});

test('the vendor tab converts its labour share of cost to a share of price', () => {
  const r = rng(11);
  for (let run = 0; run < 20; run++) {
    const labour = int(r, 20, 95), margin = int(r, 0, 40);
    const page = open({ labour, margin });
    const want = Math.round(labour * (100 - margin) / 100).toString() + '%';
    assert.ok(page.text('labour-eq').includes(want), `labour ${labour}%, margin ${margin}%: ${page.text('labour-eq')}`);
  }
});

// ---- The check under each table ----------------------------------------------
test('vendor and worker rows reconcile by two separate routes', () => {
  const r = rng(3);
  for (let run = 0; run < 40; run++) {
    const p = { price: int(r, 1, 50) * 100000, margin: int(r, 0, 40) / 100, labour: int(r, 20, 95) / 100,
                auto: int(r, 0, 90) / 100, ai: int(r, 0, 120) / 100, review: int(r, 0, 100) / 100,
                pass: int(r, 0, 100) / 100 };
    p.workers = int(r, 0, 100 - Math.round(p.pass * 100)) / 100;
    const { window } = open();
    const m = window.model(p);
    const remainder = m.net - m.buyer - m.workers;            // the old route: what is left over
    assert.ok(Math.abs(m.provider - remainder) < 1e-6, 'provider row: profit route ' + m.provider + ', remainder ' + remainder);

    const w = { heads: int(r, 0, 200), cost: int(r, 10, 90) * 1000, auto: int(r, 0, 90) / 100,
                review: int(r, 0, 100) / 100, share: int(r, 0, 100) / 100, ai: int(r, 0, 120) / 100 };
    const wm = window.workerModel(w);
    assert.ok(Math.abs(wm.rest - (wm.net - wm.shared)) < 1e-6, 'employer row: cost route ' + wm.rest);
  }
  const page = open();
  assert.match(page.text('p-cast'), /Cross-check: .*✓ agrees/);
  assert.match(page.text('w-cast'), /Cross-check: .*✓ agrees/);
});

test('a cross-check can fail: rows that do not add up are flagged', () => {
  const page = open();
  page.window.drawSplit('p-', [{ name: 'Only row', amt: 100, c: 's1', note: '' }], 250, 'routes');
  assert.match(page.text('p-cast'), /does not agree/);
});

test('the buyer table check says it only confirms the table adds up', () => {
  const page = open();
  assert.match(page.text('b-cast'), /^Presentation check: .*balancing figure.*It does not test the estimate\.$/);
});

// ---- Text kept out of the code, ready for translation --------------------------
test('every text key the script uses is in the strings block, and none is unused', () => {
  const strings = JSON.parse(HTML.match(/<script type="application\/json" id="strings">([\s\S]*?)<\/script>/)[1]);
  const script = HTML.slice(HTML.indexOf('// ---- Text'));
  const used = new Set([...script.matchAll(/'((?:buyer|sample|workers|vendor|split|check|copy)\.[\w.]+)'/g)].map(m => m[1]));
  for (const key of [...used]) if (/\.part\./.test(key)) used.add(key + '.note');
  const missing = [...used].filter(k => !(k in strings));
  const unused = Object.keys(strings).filter(k => k !== 'locale' && !used.has(k));
  assert.deepEqual(missing, [], 'keys used by the script but missing from the strings block');
  assert.deepEqual(unused, [], 'keys in the strings block that the script never uses');
});

// ---- Page basics --------------------------------------------------------------
test('without JavaScript the page points to the protocol and method', () => {
  const noscript = HTML.match(/<noscript>([\s\S]*?)<\/noscript>/);
  assert.ok(noscript, 'no <noscript> block');
  assert.match(noscript[1], /kit\/protocol\.md/);
  assert.match(noscript[1], /kit\/method\.md/);
});

test('the link preview image exists', () => {
  const img = HTML.match(/property="og:image" content="[^"]*\/([^"/]+)"/);
  assert.ok(img, 'no og:image tag');
  assert.ok(fs.existsSync(path.join(ROOT, img[1])), 'og:image points to ' + img[1] + ', which is not in the repository');
});
