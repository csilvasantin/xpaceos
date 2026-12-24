// Catálogo y clasificación de elementos 3D e IoT del Xpacio activo (Carlos, 20-dic-2026).
// Separa los elementos 3D del espacio en:
//   1) IoT controlables (pantallas, iPad, altavoces, iluminación, sensores, quioscos)
//   2) Elementos 3D para gestión del TPV (caja, barra, vitrina, mesas, sillas, estanterías, cestas…)

export const IOT_TYPES = new Set([
  'ipadLandscape',
  'led',
  'tablet',
  'turnKiosk',
  'aroma',
  'metahuman',
  'djBooth',
  'floorLamp',
  'screen',
  'tv',
  'speaker',
  'sensor',
  'camera',
  'totem',
  'kiosk',
  'iot',
]);

export const STARBUCKS_IOT_DEVICES = Object.freeze([
  {
    id: 'starbucks-wall-06',
    nameEs: 'Pantalla Menuboard 1',
    nameEn: 'Menuboard Screen 1',
    subEs: 'Pared fondo · Grupo 1 (Café)',
    subEn: 'Back wall · Group 1 (Coffee)',
    kind: 'iot',
    iotKind: 'wall',
    screenNumber: 1,
    zone: 'wall',
  },
  {
    id: 'starbucks-wall-05',
    nameEs: 'Pantalla Menuboard 2',
    nameEn: 'Menuboard Screen 2',
    subEs: 'Pared fondo · Grupo 1 (Café)',
    subEn: 'Back wall · Group 1 (Coffee)',
    kind: 'iot',
    iotKind: 'wall',
    screenNumber: 2,
    zone: 'wall',
  },
  {
    id: 'starbucks-wall-04',
    nameEs: 'Pantalla Menuboard 3',
    nameEn: 'Menuboard Screen 3',
    subEs: 'Pared fondo · Grupo 1 (Café)',
    subEn: 'Back wall · Group 1 (Coffee)',
    kind: 'iot',
    iotKind: 'wall',
    screenNumber: 3,
    zone: 'wall',
  },
  {
    id: 'starbucks-wall-03',
    nameEs: 'Pantalla Menuboard 4',
    nameEn: 'Menuboard Screen 4',
    subEs: 'Pared fondo · Individual (Bebidas frías)',
    subEn: 'Back wall · Individual (Cold drinks)',
    kind: 'iot',
    iotKind: 'wall',
    screenNumber: 4,
    zone: 'wall',
  },
  {
    id: 'starbucks-wall-02',
    nameEs: 'Pantalla Menuboard 5',
    nameEn: 'Menuboard Screen 5',
    subEs: 'Pared fondo · Grupo 2 (Starbucks)',
    subEn: 'Back wall · Group 2 (Starbucks)',
    kind: 'iot',
    iotKind: 'wall',
    screenNumber: 5,
    zone: 'wall',
  },
  {
    id: 'starbucks-wall-01',
    nameEs: 'Pantalla Menuboard 6',
    nameEn: 'Menuboard Screen 6',
    subEs: 'Pared fondo · Grupo 2 (Starbucks)',
    subEn: 'Back wall · Group 2 (Starbucks)',
    kind: 'iot',
    iotKind: 'wall',
    screenNumber: 6,
    zone: 'wall',
  },
  {
    id: 'starbucks-ipad-01',
    nameEs: 'iPad horizontal · Gestor de colas',
    nameEn: 'Landscape iPad · Queue Display',
    subEs: 'Mostrador · Pantalla 1024×768 · PDG103-IPAD-01',
    subEn: 'Counter · 1024×768 Display · PDG103-IPAD-01',
    kind: 'iot',
    iotKind: 'ipad',
    code: 'PDG103-IPAD-01',
    zone: 'counter',
  },
  {
    id: 'starbucks-tpv-01',
    nameEs: 'Pantalla TPV cliente · Visual musical',
    nameEn: 'Customer POS Screen · Music Visual',
    subEs: 'Caja · Display 360×640 sincronizado',
    subEn: 'Checkout · Synced 360×640 display',
    kind: 'iot',
    iotKind: 'tpv-screen',
    zone: 'checkout',
  },
  {
    id: 'starbucks-alsea-paseo-de-gracia',
    nameEs: 'Altavoz · Hilo musical',
    nameEn: 'Speaker · Background Music',
    subEs: 'Pared entrada · Audio de tienda',
    subEn: 'Entrance wall · In-store audio',
    kind: 'iot',
    iotKind: 'speaker',
    zone: 'entrance',
  },
  {
    id: 'starbucks-totem-01',
    nameEs: 'Tótem interactivo · Quiosco pedido',
    nameEn: 'Interactive Totem · Order Kiosk',
    subEs: 'Sala · Pedidos autoservicio',
    subEn: 'Floor · Self-service orders',
    kind: 'iot',
    iotKind: 'totem',
    zone: 'floor',
  },
]);

export const STARBUCKS_TPV_FALLBACK = Object.freeze([
  { id: 'sb-pos', nameEs: 'Mostrador de caja · TPV', nameEn: 'Checkout Counter · POS', code: 'PDG103-MOS-01', type: 'counter', tpvRole: 'pos', col: 3, row: 3 },
  { id: 'sb-backbar', nameEs: 'Barra de preparación · Espresso y horno', nameEn: 'Backbar · Espresso & Oven', code: 'PDG103-BAR-01', type: 'counter', tpvRole: 'bar', col: 3, row: 0 },
  { id: 'sb-pastry', nameEs: 'Vitrina · Bollería y bebidas', nameEn: 'Pastry & Drinks Showcase', code: 'PDG103-VIT-01', type: 'vending', tpvRole: 'showcase', col: 7, row: 3 },
  { id: 'sb-mugs', nameEs: 'Estantería · Tazas y café en grano', nameEn: 'Mugs & Coffee Beans Shelf', code: 'PDG103-EST-01', type: 'shelves', tpvRole: 'retail', col: 0, row: 3 },
  { id: 'sb-table-a', nameEs: 'Mesa redonda 1', nameEn: 'Round Table 1', code: 'PDG103-MES-01', type: 'cafeTable', tpvRole: 'table', col: 3, row: 6 },
  { id: 'sb-table-b', nameEs: 'Mesa redonda 2', nameEn: 'Round Table 2', code: 'PDG103-MES-02', type: 'cafeTable', tpvRole: 'table', col: 6, row: 6 },
  { id: 'sb-chair-1', nameEs: 'Silla 1 (Mesa 1)', nameEn: 'Chair 1 (Table 1)', code: 'PDG103-SIL-01', type: 'chair', tpvRole: 'seating', col: 3, row: 5.9 },
  { id: 'sb-chair-2', nameEs: 'Silla 2 (Mesa 1)', nameEn: 'Chair 2 (Table 1)', code: 'PDG103-SIL-02', type: 'chair', tpvRole: 'seating', col: 3, row: 7.5 },
  { id: 'sb-chair-3', nameEs: 'Silla 3 (Mesa 2)', nameEn: 'Chair 3 (Table 2)', code: 'PDG103-SIL-03', type: 'chair', tpvRole: 'seating', col: 6, row: 5.9 },
  { id: 'sb-chair-4', nameEs: 'Silla 4 (Mesa 2)', nameEn: 'Chair 4 (Table 2)', code: 'PDG103-SIL-04', type: 'chair', tpvRole: 'seating', col: 6, row: 7.5 },
  { id: 'sb-water-rack', nameEs: 'Botellero Solán de Cabras', nameEn: 'Solán de Cabras Bottle Rack', code: 'PDG103-BOT-01', type: 'wineRack', tpvRole: 'retail', col: 1.8, row: 3.4 },
  { id: 'sb-cup-basket', nameEs: 'Cesta de vasos · BE GREEN', nameEn: 'Reusable Cups Basket · BE GREEN', code: 'PDG103-CES-01', type: 'starbucksCupBasket', tpvRole: 'retail', col: 2.04, row: 3.8 },
  { id: 'sb-snack-basket', nameEs: 'Cesta de snacks', nameEn: 'Snacks Basket', code: 'PDG103-CES-02', type: 'starbucksSnackBasket', tpvRole: 'retail', col: 2.74, row: 4.18 },
  { id: 'sb-coffee-basket', nameEs: 'Cesta de café 1971', nameEn: '1971 Coffee Basket', code: 'PDG103-CES-03', type: 'starbucksCoffeeBasket', tpvRole: 'retail', col: 1.08, row: 4.98 },
  { id: 'sb-pillar', nameEs: 'Pilar estructural', nameEn: 'Structural Pillar', code: 'PDG103-PIL-01', type: 'custom', tpvRole: 'structure', col: 2, row: 3 },
]);

export function classifyXpaceElement(item) {
  if (!item) return 'tpv';
  if (item.kind === 'iot') return 'iot';
  const cat = String(item.category || '').toLowerCase();
  if (cat === 'iot' || cat === 'pantalla' || cat === 'screen' || cat === 'audio') return 'iot';
  const type = String(item.type || '');
  if (IOT_TYPES.has(type)) return 'iot';
  const hay = `${item.id || ''} ${type} ${item.label || ''} ${item.nameEs || ''}`.toLowerCase();
  if (/(ipad|wall-0|tpv-0|screen|pantalla|led|speaker|altavoz|hilo musical|totem|kiosk|quiosco|aroma|l[aá]mpara|lamp|sensor|c[aá]mara|camera|metahuman|djbooth|tablet|turnkiosk)/.test(hay)) {
    return 'iot';
  }
  return 'tpv';
}

export function inferIotKind(item) {
  if (item.iotKind) return item.iotKind;
  const hay = `${item.id || ''} ${item.type || ''} ${item.label || ''}`.toLowerCase();
  if (/wall-0|menuboard/.test(hay)) return 'wall';
  if (/ipad/.test(hay)) return 'ipad';
  if (/tpv-0/.test(hay)) return 'tpv-screen';
  if (/speaker|altavoz|hilo musical|djbooth|music/.test(hay)) return 'speaker';
  if (/totem|kiosk|quiosco|metahuman|turnkiosk/.test(hay)) return 'totem';
  if (/led|screen|pantalla|tv|tablet/.test(hay)) return 'screen';
  if (/lamp|luz|light/.test(hay)) return 'light';
  if (/aroma|sensor|camera/.test(hay)) return 'sensor';
  return 'generic-iot';
}

export function inferTpvRole(item) {
  if (item.tpvRole) return item.tpvRole;
  const hay = `${item.id || ''} ${item.type || ''} ${item.label || ''} ${item.nameEs || ''}`.toLowerCase();
  if (/sb-pos|caja|tpv|checkout/.test(hay)) return 'pos';
  if (/backbar|espresso|barra|horno/.test(hay)) return 'bar';
  if (/pastry|vitrina|vending|nevera|helado|fresco/.test(hay)) return 'showcase';
  if (/table|mesa|comunal|manager|escritorio/.test(hay)) return 'table';
  if (/chair|silla/.test(hay)) return 'seating';
  if (/shelves|estant|mugs|basket|cesta|rack|botellero|magazine|revistero|lottery|loter|impulso|pasillo/.test(hay)) return 'retail';
  return 'structure';
}

const ROLE_LABELS = {
  pos: { es: 'TPV · Punto de cobro', en: 'POS · Checkout terminal' },
  bar: { es: 'TPV · Zona de preparación', en: 'POS · Preparation bar' },
  showcase: { es: 'TPV · Vitrina y stock frío', en: 'POS · Showcase & chilled stock' },
  table: { es: 'TPV · Servicio en mesa', en: 'POS · Table service' },
  seating: { es: 'TPV · Aforo y sala', en: 'POS · Floor seating' },
  retail: { es: 'TPV · Expositor y venta retail', en: 'POS · Retail display & stock' },
  structure: { es: 'TPV · Zona y elemento del local', en: 'POS · Venue zone & fixture' },
};

export function tpvRoleLabel(role, lang = 'es') {
  const entry = ROLE_LABELS[role] || ROLE_LABELS.structure;
  return lang === 'en' ? entry.en : entry.es;
}

export function tpvStatusOptions(role) {
  if (role === 'table' || role === 'seating') {
    return [
      { id: 'available', es: 'Libre', en: 'Available', tone: 'ok' },
      { id: 'occupied', es: 'Ocupada', en: 'Occupied', tone: 'busy' },
      { id: 'bill', es: 'Cuenta pedida', en: 'Check requested', tone: 'warn' },
      { id: 'cleaning', es: 'Limpieza', en: 'Cleaning', tone: 'off' },
    ];
  }
  if (role === 'showcase' || role === 'retail') {
    return [
      { id: 'stock-ok', es: 'Stock OK', en: 'In stock', tone: 'ok' },
      { id: 'promo', es: 'Promoción TPV', en: 'POS Promo', tone: 'busy' },
      { id: 'restock', es: 'Reponer', en: 'Restock', tone: 'warn' },
      { id: 'paused', es: 'Pausado', en: 'Paused', tone: 'off' },
    ];
  }
  return [
    { id: 'active', es: 'Activo en TPV', en: 'Active in POS', tone: 'ok' },
    { id: 'preparing', es: 'En preparación', en: 'Preparing', tone: 'busy' },
    { id: 'attention', es: 'Revisar', en: 'Needs check', tone: 'warn' },
    { id: 'offline', es: 'Fuera de servicio', en: 'Out of service', tone: 'off' },
  ];
}

export function tpvQuickItems(project = '') {
  const p = String(project || '').toLowerCase();
  if (/starbucks|cafe/.test(p)) {
    return [
      { id: 'espresso', es: 'Espresso', en: 'Espresso', price: 2.4 },
      { id: 'cappuccino', es: 'Cappuccino Grande', en: 'Grande Cappuccino', price: 4.1 },
      { id: 'latte', es: 'Iced Latte', en: 'Iced Latte', price: 4.5 },
      { id: 'croissant', es: 'Croissant mantequilla', en: 'Butter Croissant', price: 2.6 },
      { id: 'mug', es: 'Taza cerámica', en: 'Ceramic Mug', price: 14.9 },
      { id: 'beans', es: 'Café en grano 1971', en: '1971 Coffee Beans', price: 9.5 },
    ];
  }
  if (/supermercado/.test(p)) {
    return [
      { id: 'water', es: 'Agua mineral', en: 'Mineral Water', price: 1.2 },
      { id: 'bread', es: 'Barra panadería', en: 'Bakery Loaf', price: 1.8 },
      { id: 'fresh', es: 'Pack frescos', en: 'Fresh Pack', price: 6.5 },
      { id: 'ice', es: 'Helado artesanal', en: 'Ice Cream', price: 3.9 },
    ];
  }
  return [
    { id: 'item-a', es: 'Artículo estándar', en: 'Standard Item', price: 3.5 },
    { id: 'item-b', es: 'Prensa / Revista', en: 'Press / Magazine', price: 2.2 },
    { id: 'item-c', es: 'Bebida / Snack', en: 'Drink / Snack', price: 2.8 },
    { id: 'item-d', es: 'Lotería / Servicio', en: 'Lottery / Service', price: 5.0 },
  ];
}

function isStarbucksContext(space, project) {
  const s = String(space || '').toLowerCase();
  const p = String(project || '').toLowerCase();
  return s === 'starbucks_pg103' || p === 'starbucks' || s.includes('starbucks');
}

function formatPosition(col, row) {
  if (!Number.isFinite(col) || !Number.isFinite(row)) return '';
  return `(${Number(col).toFixed(1)}, ${Number(row).toFixed(1)})`;
}

export function collectXpaceObjects({
  space = '',
  project = '',
  layout = [],
  manifestUnits = [],
  extraDevices = [],
} = {}) {
  const starbucks = isStarbucksContext(space, project);
  const iotMap = new Map();
  const tpvMap = new Map();

  const registerIot = (entry) => {
    if (!entry?.id) return;
    const prev = iotMap.get(entry.id) || {};
    iotMap.set(entry.id, {
      ...prev,
      ...entry,
      kind: 'iot',
      iotKind: inferIotKind({ ...prev, ...entry }),
    });
  };

  const registerTpv = (entry) => {
    if (!entry?.id) return;
    const prev = tpvMap.get(entry.id) || {};
    const merged = { ...prev, ...entry, kind: 'tpv' };
    merged.tpvRole = inferTpvRole(merged);
    tpvMap.set(entry.id, merged);
  };

  if (starbucks) {
    for (const dev of STARBUCKS_IOT_DEVICES) registerIot(dev);
    const byId = new Map(STARBUCKS_TPV_FALLBACK.map((u) => [u.id, u]));
    for (const fb of STARBUCKS_TPV_FALLBACK) {
      registerTpv({
        ...fb,
        subEs: `${tpvRoleLabel(fb.tpvRole, 'es')} · ${fb.code}`,
        subEn: `${tpvRoleLabel(fb.tpvRole, 'en')} · ${fb.code}`,
      });
    }
    for (const u of manifestUnits || []) {
      const id = u.instance_id || u.id;
      if (!id) continue;
      if (classifyXpaceElement({ id, category: u.category, label: u.name }) === 'iot') {
        registerIot({
          id,
          nameEs: u.name || id,
          nameEn: u.name_en || u.name || id,
          code: u.itil_code,
          assetNumber: u.asset_number,
        });
      } else {
        const fb = byId.get(id);
        const role = fb?.tpvRole || inferTpvRole({ id, label: u.name });
        registerTpv({
          id,
          nameEs: fb?.nameEs || u.name || id,
          nameEn: fb?.nameEn || u.name_en || u.name || id,
          code: u.itil_code || fb?.code,
          assetNumber: u.asset_number,
          tpvRole: role,
          subEs: `${tpvRoleLabel(role, 'es')}${u.itil_code ? ' · ' + u.itil_code : ''}`,
          subEn: `${tpvRoleLabel(role, 'en')}${u.itil_code ? ' · ' + u.itil_code : ''}`,
        });
      }
    }
  }

  for (const item of layout || []) {
    if (!item?.id) continue;
    const cls = classifyXpaceElement(item);
    const pos = formatPosition(item.col, item.row);
    if (cls === 'iot') {
      const existing = iotMap.get(item.id);
      registerIot({
        id: item.id,
        type: item.type,
        col: item.col,
        row: item.row,
        nameEs: existing?.nameEs || item.label || item.id,
        nameEn: existing?.nameEn || item.labelEn || item.label || item.id,
        subEs: existing?.subEs || `IoT · ${item.type || 'dispositivo'}${pos ? ' · ' + pos : ''}`,
        subEn: existing?.subEn || `IoT · ${item.type || 'device'}${pos ? ' · ' + pos : ''}`,
      });
    } else {
      const existing = tpvMap.get(item.id);
      const role = existing?.tpvRole || inferTpvRole(item);
      registerTpv({
        id: item.id,
        type: item.type,
        col: item.col,
        row: item.row,
        nameEs: existing?.nameEs || item.label || item.id,
        nameEn: existing?.nameEn || item.labelEn || item.label || item.id,
        code: existing?.code,
        tpvRole: role,
        subEs: existing?.subEs || `${tpvRoleLabel(role, 'es')}${pos ? ' · ' + pos : ''}`,
        subEn: existing?.subEn || `${tpvRoleLabel(role, 'en')}${pos ? ' · ' + pos : ''}`,
      });
    }
  }

  for (const dev of extraDevices || []) {
    if (!dev?.id) continue;
    registerIot({
      id: dev.id,
      nameEs: dev.nameEs || dev.name || dev.id,
      nameEn: dev.nameEn || dev.name || dev.id,
      subEs: dev.subEs || 'IoT · Dispositivo del Xpacio',
      subEn: dev.subEn || 'IoT · Xpace device',
      iotKind: dev.iotKind,
    });
  }

  const iot = [...iotMap.values()];
  const tpv = [...tpvMap.values()];
  return {
    space: space || (starbucks ? 'starbucks_pg103' : 'xpacio'),
    project: project || (starbucks ? 'starbucks' : 'xpacio'),
    iot,
    tpv,
    total: iot.length + tpv.length,
  };
}
