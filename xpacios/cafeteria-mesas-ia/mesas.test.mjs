import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { VENUE, VIDEO, DURATION, STEPS, TABLES, WEEK, stateAt, predict, clock, isDemo, stepById, clampX } from './guion.mjs';
import { ProjectClient, venueUrl, withLocalVenues } from '../../admira-xp/scripts/central-project-client.mjs';

const read = p => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
const mesa = (t, n = 2) => stateAt(t).tables[n - 1];

test('los pasos cubren todo el vídeo sin huecos', () => {
  assert.equal(STEPS[0].from, 0); assert.equal(STEPS.at(-1).to, DURATION);
  STEPS.slice(1).forEach((s, i) => assert.equal(s.from, STEPS[i].to));
  for (const s of STEPS) { assert.equal(s.es.length, 2); assert.equal(s.en.length, 2); }
  assert.equal(stepById('3').id, 'alerta');
  assert.equal(stateAt(DURATION + 1).step, 'resumen');
});

test('llegada: libre → ocupada con cuenta atrás desde 05:00', () => {
  assert.equal(mesa(13).state, 'libre');
  assert.equal(mesa(14).state, 'ocupada');
  assert.equal(clock(mesa(14).timer), '05:00');
  assert.equal(clock(mesa(14.8).timer), '04:59');
  assert.ok(mesa(16).timer < 299 && mesa(16).timer > 0);
});

test('a cero: mano levantada y aviso al móvil', () => {
  const s = stateAt(18.5);
  assert.equal(clock(s.tables[1].timer), '00:00');
  assert.ok(s.actors.some(a => a.hand));
  assert.equal(s.alerts[0].es.join(' · '), 'Mesa 2 · Llevan 5 min sin atender');
});

test('por recoger, limpieza y nuevos clientes', () => {
  const s = stateAt(23.5);
  assert.equal(s.tables[1].state, 'recoger'); assert.ok(s.tables[1].dishes); assert.equal(s.alerts[0].id, 'recoger');
  assert.equal(mesa(26.5).state, 'libre'); assert.ok(!mesa(26.5).dishes);
  assert.equal(mesa(27.9).state, 'ocupada');
});

test('cola: todo ocupado y predicción de la mesa que lleva más tiempo', () => {
  const s = stateAt(31);
  assert.equal(s.counts.ocupada, TABLES.length);
  assert.equal(s.actors.filter(a => a.queue).length, 5);
  const first = s.tables.filter(t => t.predict.first);
  assert.equal(first.length, 1); assert.equal(first[0].predict.left, 8);
  assert.equal(predict({ 1: 10, 2: 30 })[0].n, 2);
});

test('informe semanal con horas punta', () => {
  assert.ok(stateAt(36).chart); assert.ok(WEEK.some(w => w.peak) && WEEK.some(w => !w.peak));
});

test('modo demo y vídeo enlazado desde el stock', () => {
  assert.ok(isDemo('?modo=demo') && isDemo('?demo=1') && !isDemo('?lang=es'));
  assert.match(VIDEO.url, /^https:\/\/stock\.admira\.store\/stock\/1798542610488-fbn3cu\//);
  assert.ok(!fs.readdirSync(new URL('.', import.meta.url)).some(f => f.endsWith('.mp4')));
});

test('la página usa el shell común y reutiliza la escena de la Cafebrería', () => {
  const html = read('./index.html');
  assert.match(html, /xpace-shell\.js/); assert.match(html, /admiranext-version/);
  const scene = read('./escena.mjs');
  assert.match(scene, /\/inventario\/cafebreria\/scene\.glb/); assert.match(scene, /createLifeRenderer/);
  const ids = new Set(JSON.parse(read('../../inventario/cafebreria/scene.inventory.json')).items.map(i => i.id));
  for (const t of TABLES) for (const id of [t.src, ...(t.chairs || [])]) assert.ok(ids.has(id), id);
});

test('aparece en el combo Local de Admira sin duplicarse ni conceder proyectos', async () => {
  const project = { id: 'admiraxperience', name: 'Admira', circuit: 'admiraxperience' };
  const cat = { projects: [project], venues: [{ id: 'g', project_id: 'admiraxperience', xpace_url: 'https://www.admira.store/xpacios/garagexperience/' }] };
  const c = new ProjectClient({ fetchImpl: async () => Response.json(cat) });
  const got = await c.demos();
  assert.equal(got.venues[0].id, 'g');
  const v = got.venues.find(x => x.id === VENUE.id);
  const u = new URL(venueUrl('https://www.xpaceos.com/admira-xp/', v, project, 'better', { publicDemo: true }));
  assert.equal(u.origin + u.pathname, 'https://www.xpaceos.com' + VENUE.path);
  assert.equal(u.searchParams.get('venue'), VENUE.id);
  assert.equal(withLocalVenues(got).venues.length, 2);
  const other = { projects: [{ id: 'starbucks' }], venues: [] };
  assert.equal(withLocalVenues(other), other);
});

test('listado y documentación', () => {
  for (const p of ['../index.html', '../cafebreria/index.html', '../../admira-xp/help.html', '../../help/index.html', '../../help/cli/index.html', '../../mcp/index.html', '../../admira-xp/docs/cafeteria-mesas-ia.md']) assert.ok(read(p).includes('cafeteria-mesas-ia'), p);
  for (const p of ['../../mcp/manifest.json', '../../mcp/funcionalidades.json']) assert.equal(JSON.parse(read(p)).cafeteria_mesas_ia.venue, VENUE.id);
});

test('la etiqueta de la cola no se corta en los bordes', () => {
  assert.equal(clampX(10, 120, 390), 68); assert.equal(clampX(380, 120, 390), 322); assert.equal(clampX(200, 120, 390), 200); assert.equal(clampX(5, 500, 390), 195);
  assert.match(read('./mesas.mjs'), /g === queueTag \|\| g === camTag \? clampX\(/);
});
