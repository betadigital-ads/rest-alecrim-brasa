// QA por CDP: overflow, imagens, links, lightbox, reserva, CSP, consola
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const OUT = process.argv[2];
const URL0 = 'http://127.0.0.1:8765/';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
fs.mkdirSync(OUT, { recursive: true });
const prof = path.join(OUT, 'prof4');
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9346', '--user-data-dir=' + prof, '--no-first-run', '--disable-gpu', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch('http://127.0.0.1:9346/json')).json(); break; } catch { await sleep(250); } }
const page = tabs.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const logs = [];
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') logs.push('EXC ' + JSON.stringify(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) logs.push(m.params.type.toUpperCase() + ' ' + m.params.args.map((a) => a.value ?? a.description).join(' '));
  if (m.method === 'Log.entryAdded' && m.params.entry.level !== 'verbose') logs.push('LOG ' + m.params.entry.level + ' ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
});
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(expr.slice(0, 80) + ' => ' + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
const shot = async (name) => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.result.data, 'base64')); };
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
const report = {};
async function load(w, h, lang, mobile) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  await send('Page.navigate', { url: URL0 });
  await sleep(1500);
  await ev(`localStorage.setItem('ds-lang','${lang}')`);
  await send('Page.reload'); await sleep(3500);
}
const widths = [[360, 740, true], [375, 812, true], [414, 896, true], [768, 1024, true], [1024, 768, false], [1280, 800, false]];
for (const lang of ['pt', 'en']) for (const [w, h, mob] of widths) {
  await load(w, h, lang, mob);
  await shot(`top-${lang}-${w}`);
  const r = await ev(`(async () => {
    const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 500) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); }
    await new Promise(r => setTimeout(r, 1200));
    const imgs = [...document.images].filter(i => i.getAttribute('src') && !i.closest('dialog'));
    const broken = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'));
    const over = [...document.querySelectorAll('body *')].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.right > innerWidth + 1 && !e.closest('.chips ul, .qtrack, .embers, dialog'); }).slice(0, 5).map(e => e.className || e.tagName);
    const top = document.querySelector('.top'); const st = document.querySelector('.top .status'); const lg = document.querySelector('.top .lang');
    const sb = st.getBoundingClientRect(), lb = lg.getBoundingClientRect();
    return { sw: document.documentElement.scrollWidth, iw: innerWidth, broken, over, statusText: st.innerText, statusOneLine: sb.height < 40, statusLangSameRow: Math.abs(sb.top + sb.height/2 - (lb.top + lb.height/2)) < 6, statusOverlaps: sb.right > lb.left, hiddenReveal: [...document.querySelectorAll('.reveal')].filter(e => getComputedStyle(e).opacity === '0').length };
  })()`);
  report[`${lang}-${w}`] = r;
}

// Estáticos: âncoras, ids, JSON-LD x HTML
await load(375, 812, 'pt', true);
report.static = await ev(`(() => {
  const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  const missing = [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(h => h && !document.getElementById(h));
  const ld = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
  const items = ld.hasMenu.hasMenuSection.flatMap(s => s.hasMenuItem.map(i => [i.name, i.offers.price]));
  const html = [...document.querySelectorAll('.cat .dish')].map(d => [d.querySelector('.dish-n .pt').textContent.trim(), d.querySelector('.price').textContent.replace(/[^0-9,]/g,'').replace(',','.')]);
  const diff = html.filter(([n, p]) => { const m = items.find(i => i[0] === n); return !m || m[1] !== p; });
  const catCount = [...document.querySelectorAll('.cat:not([hidden])')].map(c => [c.id, c.querySelectorAll('.dish').length, c.querySelector('.cat-n')?.textContent]);
  const ext = [...document.querySelectorAll('a[target=_blank]')].filter(a => !/noopener/.test(a.rel)).length;
  const imgNoAlt = [...document.images].filter(i => !i.hasAttribute('alt')).length;
  const tbd = [...document.querySelectorAll('.tbd')].filter(e => e.offsetParent).map(e => e.textContent);
  return { dup, missing, ldItems: items.length, htmlDishes: html.length, diff, catCount, extNoNoopener: ext, imgNoAlt, visibleTbd: tbd };
})()`);

// Lightbox em todas as miniaturas
report.lightbox = await ev(`(async () => {
  const out = [];
  for (const b of document.querySelectorAll('.thumb-b')) {
    b.click(); await new Promise(r => setTimeout(r, 400));
    const d = document.querySelector('dialog.lb'), im = d.querySelector('img');
    await new Promise(r => im.complete ? r() : im.onload = r);
    out.push([d.open, im.naturalWidth > 0, d.querySelector('#lb-t').textContent.trim().slice(0, 30)]);
    d.close(); await new Promise(r => setTimeout(r, 300));
  }
  return out;
})()`);

// Reserva
const nextDow = (dow) => { const d = new Date(); d.setDate(d.getDate() + ((dow - d.getDay() + 7) % 7 || 7)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
report.booking = await ev(`(async () => {
  const w = (ms) => new Promise(r => setTimeout(r, ms));
  let opened = null; window.open = (u) => { opened = u; return null; };
  const R = {};
  document.querySelector('.hero .js-book').click(); await w(300);
  const dlg = document.getElementById('book'), f = dlg.querySelector('form');
  R.opens = dlg.open; R.focusName = document.activeElement.id; R.scrollLocked = getComputedStyle(document.documentElement).overflow + '/' + getComputedStyle(document.body).overflow;
  f.requestSubmit(); await w(100);
  R.emptyNote = document.getElementById('bk-note').textContent; R.emptyOpened = opened;
  const setD = (v) => { f.elements.data.value = v; f.elements.data.dispatchEvent(new Event('change')); };
  setD('${nextDow(0)}'); R.sunday = [f.elements.hora.disabled, document.getElementById('bk-note').textContent];
  setD('${nextDow(1)}'); R.monday = [...f.elements.hora.querySelectorAll('optgroup')].map(g => g.label + ':' + g.children[0].value + '-' + g.lastElementChild.value);
  setD('${nextDow(3)}'); R.wednesday = [...f.elements.hora.querySelectorAll('optgroup')].map(g => g.label + ':' + g.children[0].value + '-' + g.lastElementChild.value);
  f.elements.nome.value = '  Ana & Rui  '; f.elements.tel.value = '12'; f.elements.pax.value = '4'; f.elements.hora.value = '20:00';
  f.requestSubmit(); await w(100); R.badPhone = document.getElementById('bk-note').textContent;
  f.elements.tel.value = '+351 912 345 678';
  document.querySelector('.top .lang [data-lang=en]').click(); await w(200);
  R.enKeeps = [f.elements.pax.value, f.elements.hora.value, f.elements.hora.querySelector('optgroup')?.label, dlg.open];
  f.requestSubmit(); await w(100);
  R.waUrl = opened ? decodeURIComponent(opened.split('text=')[1]) : null; R.closedAfter = !dlg.open;
  document.querySelector('.top .lang [data-lang=pt]').click(); await w(200);
  document.querySelector('#localizacao .js-book').click(); await w(200);
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  dlg.dispatchEvent(new MouseEvent('click', { bubbles: true })); await w(100); /* clique no backdrop */
  R.backdropClose = !dlg.open;
  return R;
})()`);
await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
await ev(`document.querySelector('.hero .js-book').click()`); await sleep(500);
await ev(`(() => { const f = document.querySelector('#book form'); f.elements.data.value = '${nextDow(1)}'; f.elements.data.dispatchEvent(new Event('change')); })()`);
await sleep(300); await shot('booking-375');
await ev(`document.getElementById('book').close()`);

// Cabeçalhos
const hr = await fetch(URL0);
report.headers = Object.fromEntries([...hr.headers].filter(([k]) => /security|policy|options|frame|cache/i.test(k)));
for (const p of ['robots.txt', 'sitemap.xml', 'img/logo-180.png', 'img/favicon-32.png']) report['GET ' + p] = (await fetch(URL0 + p)).status;
report.logs = logs;
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));
ws.close(); ch.kill();
process.exit(0);
