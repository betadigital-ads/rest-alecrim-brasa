// probe.mjs <w> <h> <file-with-js-expression> [screenshot.png]  -> avalia a expressão na página
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const [w, h, exprFile, shotFile] = process.argv.slice(2);
const DIR = path.dirname(fileURLToPath(import.meta.url));
const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=9334', '--user-data-dir=' + path.join(DIR, 'qa', 'prof2'), '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch('http://127.0.0.1:9334/json')).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const logs = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } if (m.method === 'Log.entryAdded' || m.method === 'Runtime.exceptionThrown') logs.push(JSON.stringify(m.params).slice(0, 300)); });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 900 });
await send('Page.navigate', { url: 'http://127.0.0.1:8765/' }); await sleep(3500);
const r = await send('Runtime.evaluate', { expression: fs.readFileSync(exprFile, 'utf8'), awaitPromise: true, returnByValue: true });
console.log(JSON.stringify(r.result.result.value ?? r.result, null, 1));
if (shotFile) { const s = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(shotFile, Buffer.from(s.result.data, 'base64')); }
if (logs.length) console.log('LOGS', logs);
ws.close(); ch.kill(); process.exit(0);
