// «Carlos, 29-dic-2026: hay que proteger todas las demos».
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {perimetro, isPublicPath, isDemoPath, DEMO_PREFIXES, SHARED_DEMO_ASSETS, SELF_GUARDED_APIS} from '../functions/_perimetro.js';
import {mkdtempSync, mkdirSync, writeFileSync, existsSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import vm from 'node:vm';
import {empaqueta, quedaPublico, destinoDe, DESTINO, DESTINO_PROPIO} from '../scripts/paquete-publico.mjs';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const leer = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const todos = execFileSync('git', ['ls-files'], {cwd: raiz, encoding: 'utf8'}).split('\n').filter(Boolean);
const BASE = 'https://xpaceos.pages.dev';
const env = {PERIMETRO_SIGNING_KEY: 'k'.repeat(64), WHITELIST_SITE_TOKEN: 't'.repeat(64)};
const ahora = Math.floor(Date.now() / 1000);
const carga = Buffer.from(JSON.stringify({v: 1, aud: 'xpaceos', email: 'persona@admira.com', sub: '1', iat: ahora, exp: ahora + 30 * 86400})).toString('base64url');
const Cookie = '__Host-perimetro_session=' + carga + '.' + createHmac('sha256', env.PERIMETRO_SIGNING_KEY).update('perimetro:' + carga).digest('base64url');
const lista = async () => Response.json({ok: true, allowed: true});
const pide = (ruta, headers = {}) => perimetro({request: new Request(BASE + ruta, {headers}), env,
  next: async () => new Response('x', {headers: {'content-type': 'application/octet-stream'}})}, lista);

const PAGINAS = ['/xpacios/', '/xpacios/cafebreria/', '/xpacios/cafeteria-mesas-ia/', '/xpacios/cafeteria-mesas-ia/?lang=es&modo=demo',
  '/xpacios/starbucks-paseo-de-gracia/', '/xpacios/starbucks-centros/', '/xpacios/gran-de-gracia-51/', '/xpacios/sneakerstore/?vista=foto&modo=demo',
  '/xpacios/garagexperience/', '/admira-xp/', '/admira-xp/index.html?autostart=xtanco', '/xperiencias/batcueva/', '/Xsuperman/', '/inventario/'];
const ASSETS = ['/xpacios/cafeteria-mesas-ia/guion.mjs', '/admira-xp/demos.json', '/admira-xp/docs/cafeteria-mesas-ia.md',
  '/inventario/cafebreria/scene.glb', '/inventario/catalog.json', '/data/xpacios/alsea-sbux-021.json', '/altadis/media/01-vertical-1080x1920.mp4'];

test('sin sesión, cada demo va al login, abierta o incrustada', async () => {
  for (const p of PAGINAS) for (const dest of ['document', 'iframe', 'empty']) {
    const r = await pide(p, {'Sec-Fetch-Dest': dest});
    assert.equal(r.status, 302, p + ' ' + dest);
    assert.equal(r.headers.get('location'), BASE + '/auth/login?return_to=' + encodeURIComponent(p));
  }
});

test('sin sesión, los assets de las demos tampoco salen, ni con la ruta disfrazada', async () => {
  for (const p of [...ASSETS, '/%78pacios/cafeteria-mesas-ia/guion.mjs', '//inventario/catalog.json', '/admira-xp/music/..%2Fdemos.json']) assert.equal((await pide(p)).status, 302, p);
});

test('ninguna página del repo salvo /mcp/ es pública', () => {
  const publicas = todos.filter((f) => f.endsWith('.html') && isPublicPath('/' + f.replace(/index\.html$/, '')));
  assert.deepEqual(publicas, ['mcp/index.html']);
  for (const d of DEMO_PREFIXES) assert.ok(todos.some((f) => '/' + f === d || ('/' + f).startsWith(d + '/')), d + ' existe');
  for (const a of SHARED_DEMO_ASSETS) assert.ok(todos.some((f) => '/' + f === a || ('/' + f).startsWith(a + '/')), a + ' existe');
});

test('con sesión se entra, en privado y noindex', async () => {
  for (const p of [...PAGINAS, ...ASSETS]) {
    const r = await pide(p, {Cookie});
    assert.equal(r.status, 200, p);
    assert.match(r.headers.get('cache-control'), /^private, /);
    assert.equal(r.headers.get('x-robots-tag'), 'noindex, nofollow');
  }
});

test('lo imprescindible sigue saliendo sin sesión', async () => {
  for (const p of ['/mcp/', '/mcp/galaxia.json', '/mcp/llms.txt', '/avatar-ask', '/robots.txt', '/sitemap.xml', '/llms.txt', '/favicon.ico', '/version.json',
    '/assets/xpace-shell.js', '/admira-xp/scripts/panel-resize.mjs', '/inventario/model.mjs', ...SELF_GUARDED_APIS]) assert.equal((await pide(p)).status, 200, p);
  assert.ok(isDemoPath('/admira-xp/music/'), 'la excepción es solo para archivos');
  const login = await pide('/auth/login?return_to=%2Fxpacios%2F');
  assert.equal(login.status, 401);
  assert.match(await login.text(), /g_id_signin/);
});

test('sitemap, robots y llms.txt ya no anuncian demos', () => {
  const demo = /\/(xpacios|admira-xp|xperiencias|objeto|Xcaixa|Xsuperman|altadis|arcade|inventario)\//;
  assert.doesNotMatch(leer('sitemap.xml'), demo);
  assert.ok(leer('sitemap.xml').includes('<loc>https://www.xpaceos.com/mcp/</loc>'));
  assert.match(leer('robots.txt'), /^Disallow: \/$/m);
  assert.doesNotMatch(leer('robots.txt').split('\n').filter((l) => l.startsWith('Allow')).join('\n'), demo);
  assert.doesNotMatch(leer('llms.txt'), /https:\/\/www\.[a-z.]+\/(xpacios|admira-xp|objeto)\//);
});

test('el vídeo de referencia de Cafetería · Mesas IA no está en ningún archivo público', () => {
  let hits = [];
  try { hits = execFileSync('git', ['grep', '-l', '17985426' + '10488'], {cwd: raiz, encoding: 'utf8'}).split('\n').filter(Boolean); } catch (_) {}
  assert.ok(hits.includes('xpacios/cafeteria-mesas-ia/guion.mjs'));
  assert.deepEqual(hits.filter((f) => !isDemoPath('/' + f)), []);
});

test('GitHub Pages: el paquete de www.xpaceos.com no lleva demos y /auth/login deja de dar 404', () => {
  const site = mkdtempSync(join(tmpdir(), 'paquete-'));
  const pon = (f, c = 'SECRETO') => { mkdirSync(join(site, f, '..'), {recursive: true}); writeFileSync(join(site, f), c); };
  for (const f of ['index.html', 'mcp/index.html', 'mcp/galaxia.json', 'assets/xpace-shell.js', 'inventario/model.mjs', 'xpacios/cafebreria/index.html',
    'xpacios/cafeteria-mesas-ia/guion.mjs', 'inventario/a.glb', 'admira-xp/xpl.html', 'help/index.html', 'game.html', 'tests/x.html', 'functions/_perimetro.js']) pon(f);
  pon('404.html', '<html><head></head><body></body></html>');
  empaqueta(site);
  const lee = (f) => readFileSync(join(site, f), 'utf8');
  for (const f of ['index.html', 'mcp/index.html', 'mcp/galaxia.json', 'assets/xpace-shell.js', 'inventario/model.mjs']) assert.equal(lee(f), 'SECRETO', f);
  for (const f of ['xpacios/cafeteria-mesas-ia/guion.mjs', 'inventario/a.glb', 'tests/x.html', 'functions/_perimetro.js']) assert.ok(!existsSync(join(site, f)), f);
  const salta = (f, search = '', hash = '', pathname = '/') => {
    const html = lee(f); assert.doesNotMatch(html, /SECRETO/);
    let out = null;
    vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], {URL, location: {search, hash, pathname, replace: (u) => { out = u; }}, localStorage: {getItem: () => null}});
    return out;
  };
  assert.equal(salta('xpacios/cafebreria/index.html', '?modo=demo&lang=es', '#a'), DESTINO + '/xpacios/cafebreria/?modo=demo&lang=es#a');
  assert.equal(salta('admira-xp/xpl.html'), DESTINO + '/admira-xp/xpl.html');
  assert.equal(salta('help/index.html'), DESTINO + '/help/');
  assert.equal(salta('game.html'), DESTINO + '/game.html');
  assert.equal(salta('auth/login.html', '?return_to=%2Fxpacios%2F'), DESTINO + '/auth/login?return_to=%2Fxpacios%2F');
  assert.equal(salta('404.html', '', '', '/xpacios/altadis-18/'), DESTINO + '/xpacios/altadis-18/');
  assert.equal(salta('404.html', '', '', '/no-existe/'), null);
  assert.equal(destinoDe('/admira-xp/calibrador-pantallas.html'), DESTINO_PROPIO + '/admira-xp/calibrador-pantallas.html');
  rmSync(site, {recursive: true});
  assert.deepEqual(todos.filter((f) => f.endsWith('.html') && quedaPublico('/' + f)).sort(), ['404.html', 'index.html', 'mcp/index.html']);
  assert.match(leer('.github/workflows/pages.yml'), /node scripts\/paquete-publico\.mjs _site/);
});

test('en www.xpaceos.com la portada abre el gemelo en una pestaña, no en un iframe sin cookie', () => {
  const home = leer('index.html');
  assert.match(home, /const PR_CON_LOGIN = /);
  assert.match(home, /if \(PR_CON_LOGIN\) \{ if \(abrir\) window\.open\(url, '_blank', 'noopener'\); \}/);
});
