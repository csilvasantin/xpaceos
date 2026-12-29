#!/usr/bin/env node
// Paquete de GitHub Pages para www.xpaceos.com («Carlos, 29-dic-2026: hay que proteger todas las demos»).
//
// GitHub Pages no ejecuta functions/_perimetro.js: lo que entra en este paquete lo ve cualquiera. Mientras el
// CNAME de GoDaddy no apunte a xpaceos.pages.dev, aquí solo se publica la portada, /mcp/ y lo que necesitan.
// Cada página protegida se sustituye por un salto, sin contenido, a la misma ruta en la copia con perímetro de
// servidor, y los assets de las demos no se publican. Es el mismo destino que ya usaban session-access.js y
// /assets/: www.admira.store, donde funcionan el login, el registro de proyectos y las APIs de los gemelos.
//
// Uso: node scripts/paquete-publico.mjs <_site>
import {readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, statSync, rmdirSync} from 'node:fs';
import {join, resolve, relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {isDemoPath, isDocumentPath, isPublicPath, DEMO_PREFIXES} from '../functions/_perimetro.js';

export const DESTINO = 'https://www.admira.store';
// Páginas que solo existen en este repo: van a la copia con perímetro de XpaceOS.
export const DESTINO_PROPIO = 'https://xpaceos.pages.dev';
export const SOLO_XPACEOS = ['/admira-xp/calibrador-pantallas.html'];
const FUERA = ['/functions', '/tests', '/scripts', '/.github', '/.claude'];
const AUTH = ['login', 'logout', 'permisos', 'agente', 'solicitar-acceso'];
const under = (p, x) => p === x || p.startsWith(x + '/');

export const destinoDe = (ruta) => (SOLO_XPACEOS.includes(ruta) ? DESTINO_PROPIO : DESTINO) + ruta;

export function salto(destino) {
  const esc = destino.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const js = JSON.stringify(destino).replace(/</g, '\\u003c');
  return '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>XpaceOS · Acceso</title>' +
    '<script>(function(){var t=new URL(' + js + ');t.search=location.search;t.hash=location.hash;' +
    "try{if(t.pathname==='/admira-xp/'){var l=localStorage.getItem('xtanco_lang'),q=localStorage.getItem('xtanco_render');" +
    "if(!t.searchParams.has('lang')&&['es','en'].includes(l))t.searchParams.set('lang',l);" +
    "if(!t.searchParams.has('quality')&&!t.searchParams.has('visual')&&['16bit','good','better','best','matrix'].includes(q))t.searchParams.set('quality',q);}}catch(_){}" +
    'location.replace(t.href);})();</script>' +
    '<noscript><meta http-equiv="refresh" content="0;url=' + esc + '"></noscript>' +
    '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#03080c;color:#e9f1f5;font-family:system-ui,sans-serif}a{color:#00e5ff}</style>' +
    '</head><body><p>Acceso protegido / Protected access · <a href="' + esc + '">Continuar / Continue</a></p></body></html>\n';
}

function ficheros(dir, out = []) {
  for (const e of readdirSync(dir, {withFileTypes: true})) {
    const p = join(dir, e.name);
    if (e.isDirectory()) ficheros(p, out); else out.push(p);
  }
  return out;
}
function poda(dir) {
  for (const e of readdirSync(dir, {withFileTypes: true})) if (e.isDirectory()) poda(join(dir, e.name));
  if (!readdirSync(dir).length) rmdirSync(dir);
}

export function quedaPublico(ruta) {
  if (FUERA.some((x) => under(ruta, x))) return false;
  if (/\.(sh|py)$|\.test\.(c|m)?js$/.test(ruta)) return false;
  if (ruta.endsWith('.md') && !under(ruta, '/mcp')) return false;
  if (isDemoPath(ruta)) return false;
  if (isDocumentPath(ruta)) return ruta === '/index.html' || ruta === '/404.html' || isPublicPath(ruta);
  return true;
}

export function empaqueta(site) {
  const n = {saltos: 0, fuera: 0, quedan: 0};
  for (const f of ficheros(site)) {
    const ruta = '/' + relative(site, f).split(sep).join('/');
    if (quedaPublico(ruta)) { n.quedan++; continue; }
    if (/\.html?$/.test(ruta) && !FUERA.some((x) => under(ruta, x))) {
      writeFileSync(f, salto(destinoDe(ruta.replace(/(^|\/)index\.html$/, '$1'))));
      n.saltos++;
    } else { rmSync(f); n.fuera++; }
  }
  poda(site);
  // /auth/* no existe en GitHub Pages (daba 404): salta al login que sí funciona.
  mkdirSync(join(site, 'auth'), {recursive: true});
  for (const a of AUTH) writeFileSync(join(site, 'auth', a + '.html'), salto(DESTINO + '/auth/' + a));
  // Rutas de demo que solo existen en admira.store (p. ej. /xpacios/altadis-18/): la 404 también las reenvía.
  const nf = join(site, '404.html');
  const reenvio = '<script>(function(){var p=location.pathname;if(/\\.[a-z0-9]+$/i.test(p)&&!/\\.html?$/i.test(p))return;' +
    'if(' + JSON.stringify(['/auth', '/objeto', '/portaventura', ...DEMO_PREFIXES]) + ".some(function(x){return p===x||p.indexOf(x+'/')===0}))location.replace(" +
    JSON.stringify(DESTINO) + '+p+location.search+location.hash);})();</script>';
  writeFileSync(nf, readFileSync(nf, 'utf8').replace('</head>', () => reenvio + '</head>'));
  return n;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const site = process.argv[2];
  if (!site || !statSync(site).isDirectory()) { console.error('Uso: node scripts/paquete-publico.mjs <_site>'); process.exit(2); }
  console.log('paquete público:', empaqueta(resolve(site)));
}
