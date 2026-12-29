import test from 'node:test';
import assert from 'node:assert/strict';
import {perimetro, siteForHost, isPublicPath, safeReturnTo} from '../functions/_perimetro.js';

const env = {PERIMETRO_SIGNING_KEY:'k'.repeat(64), WHITELIST_SITE_TOKEN:'t'.repeat(64)};
const ctx = (url, headers = {}) => ({
  request:new Request(url, {headers}), env,
  next:async () => new Response('<html>contenido</html>', {headers:{'content-type':'text/html'}})
});
const noFetch = async () => { throw new Error('sin red en el test'); };

test('cada dominio es su web; pages.dev y previews también; lo demás no', () => {
  assert.equal(siteForHost('www.xpaceos.com').id, 'xpaceos');
  assert.equal(siteForHost('www.admira.store').id, 'admira-store');
  assert.equal(siteForHost('abc123.xpaceos.pages.dev').id, 'xpaceos');
  assert.equal(siteForHost('evil-xpaceos.pages.dev'), null);
  assert.equal(siteForHost('ejemplo.com'), null);
});

// «Carlos, 29-dic-2026: hay que proteger todas las demos»
test('rutas públicas acordadas: solo el MCP; gemelo y xpacios piden sesión', () => {
  assert.ok(!isPublicPath('/admira-xp/'));
  assert.ok(!isPublicPath('/admira-xp/index.html'));
  assert.ok(!isPublicPath('/xpacios/cafebreria/'));
  assert.ok(isPublicPath('/mcp/'));
  assert.ok(isPublicPath('/avatar-ask'));
  assert.ok(!isPublicPath('/avatar-ask-falso'));
  assert.ok(!isPublicPath('/'));
  assert.ok(!isPublicPath('/admira-xpfalso/'));
});

test('la pregunta del avatar no exige sesión y no abre la portada', async () => {
  assert.equal((await perimetro(ctx('https://www.xpaceos.com/avatar-ask', {Accept:'application/json'}), noFetch)).status, 200);
  assert.equal((await perimetro(ctx('https://abc.xpaceos.pages.dev/avatar-ask', {Accept:'*/*'}), noFetch)).status, 200);
});

test('sin sesión, la portada redirige al login y no entrega el HTML', async () => {
  const r = await perimetro(ctx('https://www.xpaceos.com/inventario/', {Accept:'*/*'}), noFetch);
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), 'https://www.xpaceos.com/auth/login?return_to=%2Finventario%2F');
});

test('el apex manda al login del canónico', async () => {
  const r = await perimetro(ctx('https://admira.store/'), noFetch);
  assert.equal(r.headers.get('location'), 'https://www.admira.store/auth/login?return_to=%2F');
});

// «Carlos, 29-dic-2026: hay que proteger todas las demos»
test('el gemelo pide sesión; los assets comunes salen sin ella', async () => {
  assert.equal((await perimetro(ctx('https://www.xpaceos.com/admira-xp/'), noFetch)).status, 302);
  // El asset sale con su tipo real: un .png que llegara como HTML sería la portada en fallback (404 desde el 22-oct-2026).
  const png = {request:new Request('https://www.xpaceos.com/assets/logo.png'), env, next:async () => new Response('x', {headers:{'content-type':'image/png'}})};
  assert.equal((await perimetro(png, noFetch)).status, 200);
});

test('una cookie falsificada no abre nada', async () => {
  const r = await perimetro(ctx('https://www.xpaceos.com/', {Cookie:'__Host-perimetro_session=eyJ2IjoxfQ.firmafalsa'}), noFetch);
  assert.equal(r.status, 302);
});

test('host desconocido → 421', async () => {
  assert.equal((await perimetro(ctx('https://otro.example/'), noFetch)).status, 421);
});

test('la página de login lleva el callback del propio host', async () => {
  const r = await perimetro(ctx('https://www.admira.store/auth/login?return_to=%2Fx'), noFetch);
  assert.equal(r.status, 401);
  const html = await r.text();
  assert.match(html, /data-login_uri="https:\/\/www\.admira\.store\/auth\/callback"/);
  assert.match(r.headers.get('set-cookie'), /__Host-perimetro_nonce=/);
});

test('callback sin credencial válida no da sesión', async () => {
  const form = new FormData(); form.set('credential', 'a.b.c');
  const request = new Request('https://www.xpaceos.com/auth/callback', {method:'POST', body:form});
  const r = await perimetro({request, env, next:async () => new Response('x')}, noFetch);
  assert.equal(r.status, 401);
  assert.doesNotMatch(r.headers.get('set-cookie') || '', /__Host-perimetro_session=[^;]/);
});

test('return_to no puede salir del sitio', () => {
  assert.equal(safeReturnTo('//evil.com'), '/');
  assert.equal(safeReturnTo('https://evil.com'), '/');
  assert.equal(safeReturnTo('/%2F%2Fevil.com'), '/');
  assert.equal(safeReturnTo('/auth/callback'), '/');
  assert.equal(safeReturnTo('/xpacios/?a=1'), '/xpacios/?a=1');
});

test('/auth/permisos sin sesión manda al login', async () => {
  const r = await perimetro(ctx('https://www.xpaceos.com/auth/permisos'), noFetch);
  assert.equal(r.status, 302);
  assert.match(r.headers.get('location'), /\/auth\/login/);
});

async function sesion(email, aud = 'xpaceos') {
  const b64 = (s) => Buffer.from(s).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const payload = b64(JSON.stringify({v:1, aud, email, sub:'1', iat:now, exp:now + 3600}));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.PERIMETRO_SIGNING_KEY), {name:'HMAC', hash:'SHA-256'}, false, ['sign']);
  const sig = Buffer.from(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode('perimetro:' + payload))).toString('base64url');
  return `__Host-perimetro_session=${payload}.${sig}`;
}
const lista = (grants) => async (url, opts = {}) => {
  const u = new URL(url);
  if (u.pathname === '/access') {
    const email = u.searchParams.get('email');
    const owner = email === 'csilva@admira.com';
    return Response.json({ok:true, allowed:owner || grants.includes(email), superuser:owner});
  }
  if (u.pathname === '/sites') return Response.json({ok:true, owners:['csilva@admira.com'], users:['ana@admira.com', 'luis@admira.com'], sites:{xpaceos:grants}});
  if (u.pathname === '/site-grant') { const b = JSON.parse(opts.body); grants.push(b.email); return Response.json({ok:true}); }
  throw new Error('inesperado ' + url);
};

test('con sesión y permiso, la portada sale; con sesión de otra web, no', async () => {
  const f = lista(['ana@admira.com']);
  const ok = await perimetro(ctx('https://www.xpaceos.com/', {Cookie:await sesion('ana@admira.com')}), f);
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get('cache-control'), 'private, no-store');
  const otra = await perimetro(ctx('https://www.xpaceos.com/', {Cookie:await sesion('ana@admira.com', 'admira-store')}), f);
  assert.equal(otra.status, 302);
});

test('sesión válida pero sin casilla → login', async () => {
  const r = await perimetro(ctx('https://www.xpaceos.com/', {Cookie:await sesion('luis@admira.com')}), lista([]));
  assert.equal(r.status, 302);
});

test('/auth/permisos: superuser ve las casillas y puede dar acceso; usuario normal, 403', async () => {
  const grants = [];
  const f = lista(grants);
  const page = await perimetro(ctx('https://www.xpaceos.com/auth/permisos', {Cookie:await sesion('csilva@admira.com')}), f);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /luis@admira\.com/);
  assert.match(html, /owner · siempre/);
  const form = new FormData(); form.set('email', 'luis@admira.com'); form.set('allow', '1');
  const post = await perimetro({request:new Request('https://www.xpaceos.com/auth/permisos', {method:'POST', body:form, headers:{Cookie:await sesion('csilva@admira.com'), Origin:'https://www.xpaceos.com'}}), env, next:async () => new Response('x')}, f);
  assert.equal(post.status, 200);
  assert.deepEqual(grants, ['luis@admira.com']);
  const csrf = await perimetro({request:new Request('https://www.xpaceos.com/auth/permisos', {method:'POST', body:form, headers:{Cookie:await sesion('csilva@admira.com'), Origin:'https://evil.example'}}), env, next:async () => new Response('x')}, f);
  assert.equal(csrf.status, 403);
  grants.push('ana@admira.com');
  const normal = await perimetro(ctx('https://www.xpaceos.com/auth/permisos', {Cookie:await sesion('ana@admira.com')}), f);
  assert.equal(normal.status, 403);
});

// ── Entrada de servicio de agentes (/auth/agente) ──
const TOKEN = 'a'.repeat(48);
const envAgente = {...env, ADMIRA_AGENT_LOGIN_TOKEN:TOKEN};
const pide = (url, init = {}, e = envAgente) => ({
  request:new Request(url, init), env:e,
  next:async () => new Response('<html>contenido</html>', {headers:{'content-type':'text/html'}})
});
const registro = (usos) => async (url, opts = {}) => {
  if (new URL(url).pathname === '/agent-log') { usos.push(JSON.parse(opts.body)); return Response.json({ok:true}); }
  throw new Error('inesperado ' + url);
};
const cookieDe = (r) => r.headers.get('set-cookie').split(';')[0];

test('sin secret configurado, la entrada de agentes no existe', async () => {
  const r = await perimetro(pide('https://www.xpaceos.com/auth/agente', {method:'POST', headers:{Authorization:`Bearer ${TOKEN}`}}, env), noFetch);
  assert.equal(r.status, 404);
  const corto = await perimetro(pide('https://www.xpaceos.com/auth/agente', {}, {...env, ADMIRA_AGENT_LOGIN_TOKEN:'corto'}), noFetch);
  assert.equal(corto.status, 404);
});

test('token correcto por Bearer: 200 JSON, cookie, entra en la portada y queda registrado', async () => {
  const usos = [];
  const f = registro(usos);
  const login = await perimetro(pide('https://www.xpaceos.com/auth/agente', {method:'POST', headers:{Authorization:`Bearer ${TOKEN}`, 'X-Agente':'NeoMBP14', 'X-Return-To':'/inventario/'}}), f);
  assert.equal(login.status, 200);
  assert.deepEqual(await login.json(), {ok:true, email:'agentes@silicio.admiranext.com', name:'NeoMBP14', agent:true});
  assert.match(login.headers.get('set-cookie'), /^__Host-perimetro_session=.+; Path=\/; Max-Age=86400; HttpOnly; Secure; SameSite=Lax$/);
  assert.equal(usos.length, 1);
  assert.equal(usos[0].ok, true);
  assert.equal(usos[0].agente, 'NeoMBP14');
  assert.equal(usos[0].site, 'xpaceos');
  assert.ok(!JSON.stringify(usos).includes(TOKEN));
  const Cookie = cookieDe(login);
  // La sesión de agente no consulta la lista: ni /access ni red.
  const portada = await perimetro(pide('https://www.xpaceos.com/', {headers:{Cookie}}), noFetch);
  assert.equal(portada.status, 200);
  const quien = await perimetro(pide('https://www.xpaceos.com/auth/session', {headers:{Cookie}}), noFetch);
  assert.deepEqual(await quien.json(), {ok:true, email:'agentes@silicio.admiranext.com', site:'xpaceos', agent:true});
  assert.equal(quien.headers.get('set-cookie'), null, 'agent lifetime is not extended');
});

test('Bearer sin X-Agente → 200 con nombre «agente»', async () => {
  const usos = [];
  const f = registro(usos);
  const login = await perimetro(pide('https://www.admira.store/auth/agente', {method:'POST', headers:{Authorization:`Bearer ${TOKEN}`}}), f);
  assert.equal(login.status, 200);
  assert.deepEqual(await login.json(), {ok:true, email:'agentes@silicio.admiranext.com', name:'agente', agent:true});
  assert.match(login.headers.get('set-cookie'), /^__Host-perimetro_session=/);
  assert.equal(usos[0].agente, 'agente');
});

test('token por formulario también entra; token malo, no, y queda registrado el intento', async () => {
  const usos = [];
  const f = registro(usos);
  const bueno = new FormData(); bueno.set('token', TOKEN); bueno.set('agente', 'TrinityMBP14');
  const ok = await perimetro(pide('https://www.admira.store/auth/agente', {method:'POST', body:bueno, headers:{Origin:'https://www.admira.store'}}), f);
  assert.equal(ok.status, 303);
  const malo = new FormData(); malo.set('token', 'b'.repeat(48)); malo.set('agente', 'Intruso');
  const no = await perimetro(pide('https://www.admira.store/auth/agente', {method:'POST', body:malo}), f);
  assert.equal(no.status, 401);
  assert.equal(no.headers.get('set-cookie'), null);
  assert.match(await no.text(), /Token no válido/);
  const bearerMalo = await perimetro(pide('https://www.admira.store/auth/agente', {method:'POST', headers:{Authorization:'Bearer ' + 'c'.repeat(48)}}), f);
  assert.equal(bearerMalo.status, 401);
  const vacio = await perimetro(pide('https://www.admira.store/auth/agente', {method:'POST'}), f);
  assert.equal(vacio.status, 401);
  assert.deepEqual(usos.map((u) => u.ok), [true, false, false, false]);
  const ajeno = await perimetro(pide('https://www.admira.store/auth/agente', {method:'POST', body:bueno, headers:{Origin:'https://evil.example'}}), f);
  assert.equal(ajeno.status, 403);
});

test('el token no se acepta en la URL y sin él la web sigue pidiendo Google', async () => {
  const f = registro([]);
  const enUrl = await perimetro(pide(`https://www.xpaceos.com/auth/agente?token=${TOKEN}`), f);
  assert.equal(enUrl.status, 200);
  assert.equal(enUrl.headers.get('set-cookie'), null);
  assert.ok(!(await enUrl.text()).includes(TOKEN));
  const portada = await perimetro(pide(`https://www.xpaceos.com/?token=${TOKEN}`, {headers:{Authorization:`Bearer ${TOKEN}`}}), f);
  assert.equal(portada.status, 302);
  assert.match(portada.headers.get('location'), /\/auth\/login/);
});

test('la sesión de agente es de su web, no gestiona permisos y muere al cambiar el token', async () => {
  const f = registro([]);
  const login = await perimetro(pide('https://www.xpaceos.com/auth/agente', {method:'POST', headers:{Authorization:`Bearer ${TOKEN}`}}), f);
  const Cookie = cookieDe(login);
  const otraWeb = await perimetro(pide('https://www.admira.store/', {headers:{Cookie}}), noFetch);
  assert.equal(otraWeb.status, 302);
  const permisos = await perimetro(pide('https://www.xpaceos.com/auth/permisos', {headers:{Cookie}}), noFetch);
  assert.equal(permisos.status, 403);
  const rotado = {...env, ADMIRA_AGENT_LOGIN_TOKEN:'z'.repeat(48)};
  assert.equal((await perimetro(pide('https://www.xpaceos.com/', {headers:{Cookie}}, rotado), noFetch)).status, 302);
  assert.equal((await perimetro(pide('https://www.xpaceos.com/', {headers:{Cookie}}, env), noFetch)).status, 302);
});

test('una sesión de Google con el correo de agente, sin huella, no entra', async () => {
  const todos = async () => Response.json({ok:true, allowed:true, superuser:true});
  const r = await perimetro(pide('https://www.xpaceos.com/', {headers:{Cookie:await sesion('agentes@silicio.admiranext.com')}}), todos);
  assert.equal(r.status, 302);
});

// ── Fuga del login (FLT-102614, 22-oct-2026): un asset inexistente no devuelve la portada ──
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const raizRepo = join(dirname(fileURLToPath(import.meta.url)), '..');
const fallbackPortada = (url, headers = {}) => ({
  request:new Request(url, {headers}), env,
  next:async () => new Response('<html>portada</html>', {status:200, headers:{'content-type':'text/html; charset=utf-8'}})
});
const assetReal = (url, type) => ({
  request:new Request(url), env,
  next:async () => new Response('x', {status:200, headers:{'content-type':type}})
});

test('un asset que no existe y vuelve como HTML (fallback a index.html) es 404, no la portada', async () => {
  for (const path of ['/zzz.txt', '/qqq.json', '/ayuda/zzz.css']) {
    const r = await perimetro(fallbackPortada('https://www.xpaceos.com' + path), noFetch);
    assert.equal(r.status, 404, path);
    assert.doesNotMatch(await r.text(), /portada/, path);
  }
});

// «Carlos, 29-dic-2026: hay que proteger todas las demos»
test('los assets reales y las páginas públicas siguen saliendo', async () => {
  assert.equal((await perimetro(assetReal('https://www.xpaceos.com/version.json', 'application/json'), noFetch)).status, 200);
  assert.equal((await perimetro(assetReal('https://www.xpaceos.com/robots.txt', 'text/plain'), noFetch)).status, 200);
  assert.equal((await perimetro(assetReal('https://www.xpaceos.com/llms.txt', 'text/plain; charset=utf-8'), noFetch)).status, 200);
  assert.equal((await perimetro(fallbackPortada('https://www.xpaceos.com/admira-xp/'), noFetch)).status, 302);
  assert.equal((await perimetro(fallbackPortada('https://www.xpaceos.com/mcp/'), noFetch)).status, 200);
  assert.equal((await perimetro(fallbackPortada('https://www.xpaceos.com/'), noFetch)).status, 302);
});

test('404.html mínimo y llms.txt de texto en la raíz (sin ellos Pages sirve la portada a lo inexistente)', () => {
  const notFound = readFileSync(join(raizRepo, '404.html'), 'utf8');
  assert.match(notFound, /href="\/auth\/login"/);
  assert.ok(notFound.length < 4000, '404.html debe ser mínimo, sin contenido privado');
  assert.doesNotMatch(notFound, /admiranext-version|catálogo|clientes/i);
  const llms = readFileSync(join(raizRepo, 'llms.txt'), 'utf8');
  assert.match(llms, /https:\/\/mcp\.admira\.store\/llms\.txt/);
  assert.match(llms, /\/mcp\//);
  assert.match(llms, /sitemap\.xml/);
  assert.doesNotMatch(llms, /<html|<!doctype/i);
});
