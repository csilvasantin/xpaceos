import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  DIGITAL_TWINS,
  PRIMARY_ORIGIN,
  FALLBACK_ORIGIN,
  findObjectById,
  buildObjectUrls,
  initObjectsPicker,
} from './objects-picker.mjs';
import { collectXpaceObjects, classifyXpaceElement } from './objects-xpace-catalog.mjs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const barra = html.slice(html.indexOf('<div id="topBar">'), html.indexOf('id="projectContextChip"'));

test('la barra superior coloca Objects exactamente entre Venue y Style', () => {
  const xp = barra.indexOf('id="topbarXpace"');
  const ve = barra.indexOf('id="topbarVenue"');
  const ob = barra.indexOf('id="topbarObjects"');
  const st = barra.indexOf('id="topbarStyle"');
  const qu = barra.indexOf('id="topbarQuality"');
  // xpaceos.com no tiene el combo Style (oculto) de admira.store: Objects va entre Venue y Quality.
  if (st === -1) assert.ok(xp > 0 && ve > xp && ob > ve && qu > ob, 'orden Xpacio → Venue → Objects → Quality');
  else assert.ok(xp > 0 && ve > xp && ob > ve && st > ob && qu > st, 'orden Xpaces → Venue → Objects → Style → Quality');
  assert.match(barra, /id="topbarObjects"[^>]*class="topbar-picker"/);
  assert.match(barra, /data-es="Objects" data-en="Objects">Objects</);
  assert.ok(html.includes('scripts/objects-picker.mjs?v=objects-2'));
});

test('el catálogo de Objects incluye todos los gemelos digitales reales de ainimation.studio/digital-twins/', () => {
  const expectedIds = [
    'galleon-100',
    'apple-watch-ultra',
    'iphone-14-pro-max-macstudio',
    'iphone-pro-max',
    'eink-sy11-ab',
    'galaxy-z-fold5',
    'samsung-fold',
    'iphone-duo',
    'iphone-duo-fisico',
    'trio',
    'stream-deck',
    'admiranext01',
    'admiranext05',
    'taza',
  ];
  assert.deepEqual(DIGITAL_TWINS.map((d) => d.id), expectedIds);
  for (const twin of DIGITAL_TWINS) {
    assert.ok(twin.name.length > 0, twin.id);
    assert.ok(twin.subEs && twin.subEn, twin.id);
    const urlsEs = buildObjectUrls(twin, 'es');
    const urlsEn = buildObjectUrls(twin, 'en');
    assert.ok(urlsEs.primary.startsWith(PRIMARY_ORIGIN + '/'));
    assert.ok(urlsEs.fallback.startsWith(FALLBACK_ORIGIN + '/'));
    assert.ok(urlsEn.primary.endsWith('?lang=en'));
  }
  assert.equal(findObjectById('corsair')?.id, 'galleon-100');
  assert.equal(findObjectById('fold')?.id, 'samsung-fold');
  assert.equal(findObjectById('duo')?.id, 'iphone-duo-fisico');
});

function createFakeDom(url = 'https://admira.store/admira-xp/?autostart=xtanco&lang=en', lang = 'en') {
  const byId = new Map();
  class FakeEl {
    constructor(tag) {
      this.tagName = tag.toUpperCase();
      this.children = [];
      this.attrs = new Map();
      this.dataset = {};
      this.style = {};
      this.listeners = new Map();
      this._id = '';
      this.className = '';
      this.textContent = '';
      this.open = false;
      this.classList = {
        _set: new Set(),
        add: (...cls) => cls.forEach((c) => this.classList._set.add(c)),
        remove: (...cls) => cls.forEach((c) => this.classList._set.delete(c)),
        toggle: (c, force) => {
          if (force === undefined) {
            if (this.classList._set.has(c)) this.classList._set.delete(c);
            else this.classList._set.add(c);
          } else if (force) this.classList._set.add(c);
          else this.classList._set.delete(c);
        },
        contains: (c) => this.classList._set.has(c),
      };
    }
    set id(v) {
      this._id = v;
      if (v) byId.set(v, this);
    }
    get id() {
      return this._id;
    }
    appendChild(child) {
      this.children.push(child);
      return child;
    }
    replaceChildren(...nodes) {
      this.children = [...nodes];
    }
    setAttribute(k, v) {
      this.attrs.set(k, String(v));
    }
    getAttribute(k) {
      return this.attrs.get(k) ?? null;
    }
    removeAttribute(k) {
      this.attrs.delete(k);
    }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }
    dispatch(type) {
      for (const fn of this.listeners.get(type) || []) fn({});
    }
    querySelector(sel) {
      if (sel === 'iframe') {
        for (const c of this.children) {
          if (c.tagName === 'IFRAME') return c;
          const nested = c.querySelector?.(sel);
          if (nested) return nested;
        }
      }
      return null;
    }
    getBoundingClientRect() {
      return { top: 0, bottom: 46, height: 46 };
    }
  }

  const doc = {
    documentElement: { lang },
    body: new FakeEl('body'),
    createElement: (tag) => new FakeEl(tag),
    getElementById: (id) => byId.get(id) || null,
  };

  for (const [id, tag] of [
    ['topBar', 'div'],
    ['topbarObjects', 'details'],
    ['topbarObjectsValue', 'span'],
    ['topbarObjectsList', 'div'],
    ['projectSelector', 'select'],
    ['projectVenueSelector', 'select'],
  ]) {
    const el = doc.createElement(tag);
    el.id = id;
  }

  let currentUrl = new URL(url);
  const win = {
    location: {
      get href() { return currentUrl.href; },
      get pathname() { return currentUrl.pathname; },
      get search() { return currentUrl.search; },
      get hash() { return currentUrl.hash; },
    },
    history: {
      replaceState(_s, _t, next) {
        currentUrl = new URL(next, currentUrl.origin);
      },
    },
    addEventListener() {},
  };

  return { doc, win, byId };
}

test('seleccionar un gemelo digital lo abre en el visor integrado, actualiza URL y permite volver al Venue o hacer fallback', () => {
  const { doc, win, byId } = createFakeDom();
  const api = initObjectsPicker({ document: doc, window: win });
  assert.ok(api);
  assert.equal(byId.get('topbarObjectsValue').textContent, 'Elements');

  // Abre Corsair Galleon 100 SD
  assert.equal(api.openObject('galleon-100'), true);
  assert.equal(byId.get('topbarObjectsValue').textContent, 'Corsair Galleon 100 SD');
  assert.equal(doc.body.classList.contains('xp-twin-open'), true);
  assert.equal(new URL(win.location.href).searchParams.get('object'), 'galleon-100');

  const pane = byId.get('objectsTwinPane');
  assert.equal(pane.style.display, 'flex');
  const frame = pane.querySelector('iframe');
  assert.equal(frame.getAttribute('src'), 'https://ainimation.studio/digital-twins/galleon-100/?lang=en');

  // Fallback automático a ainimation.pages.dev ante error
  frame.onerror();
  assert.equal(frame.getAttribute('src'), 'https://ainimation.pages.dev/digital-twins/galleon-100/?lang=en');

  // Cambiar de Venue cierra el objeto y restaura la URL
  byId.get('projectVenueSelector').dispatch('change');
  assert.equal(pane.style.display, 'none');
  assert.equal(doc.body.classList.contains('xp-twin-open'), false);
  assert.equal(byId.get('topbarObjectsValue').textContent, 'Elements');
  assert.equal(new URL(win.location.href).searchParams.get('object'), null);
});

test('parámetro ?object=<slug> abre el gemelo digital automáticamente al arrancar', () => {
  const { doc, win, byId } = createFakeDom('https://admira.store/admira-xp/?autostart=xtanco&object=iphone-duo-fisico&lang=es', 'es');
  const api = initObjectsPicker({ document: doc, window: win });
  assert.equal(api.getActive()?.id, 'iphone-duo-fisico');
  assert.equal(byId.get('topbarObjectsValue').textContent, 'iPhone Duo');
  const frame = byId.get('objectsTwinPane').querySelector('iframe');
  assert.equal(frame.getAttribute('src'), 'https://ainimation.studio/digital-twins/iphone-duo-fisico/?lang=es');
});

test('Starbucks (cafeteria) lista todos los elementos 3D separados en IoT controlables y gestión TPV', () => {
  const catalog = collectXpaceObjects({
    space: 'starbucks_pg103',
    project: 'starbucks',
    layout: [
      { id: 'starbucks-ipad-01', type: 'ipadLandscape', col: 7.6, row: 0.4, label: 'iPad horizontal' },
      { id: 'sb-backbar', type: 'counter', col: 3, row: 0, label: 'Barra de preparación · Espresso' },
      { id: 'sb-pos', type: 'counter', col: 3, row: 3, label: 'Caja · TPV' },
      { id: 'sb-pastry', type: 'vending', col: 7, row: 3, label: 'Vitrina · Bollería y bebidas' },
      { id: 'sb-mugs', type: 'shelves', col: 0, row: 3, label: 'Tazas · Café en grano' },
      { id: 'sb-table-a', type: 'cafeTable', col: 3, row: 6, label: 'Mesa redonda' },
      { id: 'sb-table-b', type: 'cafeTable', col: 6, row: 6, label: 'Mesa redonda' },
    ],
  });

  assert.equal(catalog.iot.length, 10);
  assert.ok(catalog.iot.some((e) => e.id === 'starbucks-wall-01'));
  assert.ok(catalog.iot.some((e) => e.id === 'starbucks-ipad-01'));
  assert.ok(catalog.iot.some((e) => e.id === 'starbucks-tpv-01'));
  assert.ok(catalog.iot.some((e) => e.id === 'starbucks-alsea-paseo-de-gracia'));

  assert.ok(catalog.tpv.length >= 15);
  assert.ok(catalog.tpv.some((e) => e.id === 'sb-pos' && e.tpvRole === 'pos'));
  assert.ok(catalog.tpv.some((e) => e.id === 'sb-backbar' && e.tpvRole === 'bar'));
  assert.ok(catalog.tpv.some((e) => e.id === 'sb-pastry' && e.tpvRole === 'showcase'));
  assert.ok(catalog.tpv.some((e) => e.id === 'sb-table-a' && e.tpvRole === 'table'));
  assert.ok(catalog.tpv.some((e) => e.id === 'sb-mugs' && e.tpvRole === 'retail'));
});

test('otros Xpaces (p. ej. xtanco) clasifican dinámicamente sus elementos 3D en IoT vs gestión TPV', () => {
  const catalog = collectXpaceObjects({
    space: 'xtanco',
    project: 'estancos',
    layout: [
      { id: 'counter', type: 'counter', col: 1, row: 2, label: 'Mostrador+Caja+PC' },
      { id: 'shelves', type: 'shelves', col: 4, row: 1, label: 'Estantería' },
      { id: 'led', type: 'led', col: 0, row: 0, label: 'LED Banner' },
      { id: 'tablet', type: 'tablet', col: 13, row: 5, label: 'Tablet Satisfacción' },
      { id: 'aroma', type: 'aroma', col: 13, row: 1, label: 'Máquina olores' },
      { id: 'metahuman', type: 'metahuman', col: 13, row: 3, label: 'Metahuman AI' },
    ],
  });

  assert.deepEqual(catalog.iot.map((e) => e.id).sort(), ['aroma', 'led', 'metahuman', 'tablet']);
  assert.deepEqual(catalog.tpv.map((e) => e.id).sort(), ['counter', 'shelves']);
  assert.equal(classifyXpaceElement({ id: 'led', type: 'led' }), 'iot');
  assert.equal(classifyXpaceElement({ id: 'shelves', type: 'shelves' }), 'tpv');
});

test('seleccionar un elemento IoT o un elemento TPV abre su panel de control correspondiente', () => {
  const { doc, win, byId } = createFakeDom('https://admira.store/admira-xp/?autostart=cafeteria&loc=alsea-sbux-021&project=starbucks', 'es');
  const mem = new Map();
  const storage = {
    getItem: (k) => mem.get(k) ?? null,
    setItem: (k, v) => mem.set(k, String(v)),
  };
  let highlighted = null;
  win.XpaceSceneScreens = { screenHighlight: (id) => { highlighted = id; } };
  const api = initObjectsPicker({
    document: doc,
    window: win,
    storage,
    readScene: () => ({
      space: 'starbucks_pg103',
      project: 'starbucks',
      layout: [
        { id: 'sb-pos', type: 'counter', col: 3, row: 3, label: 'Caja · TPV' },
        { id: 'sb-table-a', type: 'cafeTable', col: 3, row: 6, label: 'Mesa redonda' },
      ],
    }),
  });

  const catalog = api.getCatalog();
  const wallScreen = catalog.iot.find((e) => e.id === 'starbucks-wall-06');
  assert.ok(wallScreen);
  api.openElementControl(wallScreen);
  const panel = byId.get('objectsControlPanel');
  assert.equal(panel.style.display, 'flex');
  assert.equal(panel.dataset.elementKind, 'iot');
  assert.equal(panel.dataset.elementId, 'starbucks-wall-06');
  assert.equal(highlighted, 'starbucks-wall-06');

  const table = catalog.tpv.find((e) => e.id === 'sb-table-a');
  assert.ok(table);
  api.openElementControl(table);
  assert.equal(panel.dataset.elementKind, 'tpv');
  assert.equal(panel.dataset.elementId, 'sb-table-a');
  assert.equal(highlighted, 'sb-table-a');

  api.closeElementControl();
  assert.equal(panel.style.display, 'none');
  assert.equal(highlighted, null);
});
