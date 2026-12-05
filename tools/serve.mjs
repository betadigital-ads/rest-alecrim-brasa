// Servidor estático local que aplica os cabeçalhos do vercel.json (para testar a CSP real).
// Uso: node tools/serve.mjs [pasta-do-site] [porta]
// Só escuta em 127.0.0.1 e só serve os ficheiros que vão para a Vercel (ver .vercelignore).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(process.argv[2] || '.');
const PORT = +process.argv[3] || 8765;
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2' };
const ALLOW = /^\/(index\.html|privacidade\.html|robots\.txt|sitemap\.xml|llms\.txt|(img|fonts|js)\/[\w.-]+)$/;
const toRe = (src) => new RegExp('^' + src.replace(/\(\.\*\)/g, '(.*)') + '$');
const notFound = (res, code = 404) => { res.writeHead(code); res.end(String(code)); };
http.createServer((req, res) => {
  let url;
  try { url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { return notFound(res, 400); }
  const rel = url === '/' ? '/index.html' : url;
  if (!ALLOW.test(rel)) return notFound(res);
  const file = path.resolve(ROOT, '.' + rel);
  const inside = path.relative(ROOT, file);
  if (!inside || inside.startsWith('..') || path.isAbsolute(inside)) return notFound(res);
  let st; try { st = fs.statSync(file); } catch { return notFound(res); }
  if (!st.isFile()) return notFound(res);
  for (const h of cfg.headers) if (toRe(h.source).test(url)) for (const kv of h.headers) res.setHeader(kv.key, kv.value);
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log('on http://127.0.0.1:' + PORT));
