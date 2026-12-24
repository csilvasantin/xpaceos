// Selector «Objects» entre Venue y Style en la barra superior de XpaceOS (Carlos, 20-dic-2026).
// Lista TODOS los elementos 3D del Xpacio activo separados en:
//   - IoT · Controlables (pantallas, iPad, altavoz, tótem, sensores, iluminación) → panel de control IoT
//   - Elementos 3D · Gestión TPV (caja, barra, vitrina, mesas, sillas, estanterías, cestas…) → panel TPV
// Y conserva el catálogo de gemelos digitales externos de ainimation.studio/digital-twins/.

import {
  collectXpaceObjects,
  classifyXpaceElement,
  tpvRoleLabel,
  tpvStatusOptions,
  tpvQuickItems,
} from './objects-xpace-catalog.mjs?v=objects-2';

export { collectXpaceObjects, classifyXpaceElement };

export const PRIMARY_ORIGIN = 'https://ainimation.studio';
export const FALLBACK_ORIGIN = 'https://ainimation.pages.dev';

export const DIGITAL_TWINS = Object.freeze([
  {
    id: 'galleon-100',
    name: 'Corsair Galleon 100 SD',
    path: 'digital-twins/galleon-100/',
    subEs: 'Teclado · pantalla + 12 teclas LCD',
    subEn: 'Keyboard · display + 12 LCD keys',
    descEs: 'Gemelo 3D, emisiones horizontal y vertical, playlist e iluminación.',
    descEn: '3D twin, landscape and portrait output, playlist and lighting.',
  },
  {
    id: 'apple-watch-ultra',
    name: 'Apple Watch Ultra',
    path: 'digital-twins/apple-watch-ultra/',
    subEs: 'Reloj · esfera 410 × 502',
    subEn: 'Watch · 410 × 502 face',
    descEs: 'Gemelo 3D con correa Ocean azul, playlist propia y control cruzado con el reloj físico.',
    descEn: '3D twin with blue Ocean band, its own playlist and two-way control with the physical watch.',
  },
  {
    id: 'iphone-14-pro-max-macstudio',
    name: 'iPhone 14 Pro Max',
    path: 'digital-twins/iphone-14-pro-max-macstudio/',
    subEs: 'Mac Studio · pantalla 430 × 932',
    subEn: 'Mac Studio · 430 × 932 screen',
    descEs: 'Controla el iPhone del Mac Studio, consulta las descargas y compara el vídeo con el player.',
    descEn: 'Control the Mac Studio iPhone, check its downloads and compare the video with the player snapshot.',
  },
  {
    id: 'iphone-pro-max',
    name: 'iPhone Pro Max',
    path: 'digital-twins/iphone-pro-max/',
    subEs: 'Teléfono · pantalla 440 × 956',
    subEn: 'Phone · 440 × 956 screen',
    descEs: 'Gemelo 3D con cable USB-C, playlist propia y control cruzado con el iPhone físico.',
    descEn: '3D twin with USB-C cable, its own playlist and two-way control with the physical iPhone.',
  },
  {
    id: 'eink-sy11-ab',
    name: 'SY11-ab',
    path: 'digital-twins/eink-sy11-ab/',
    subEs: 'Tinta electrónica · 480 × 800 BWRY',
    subEn: 'E-ink · 480 × 800 BWRY',
    descEs: 'Gemelo 3D de la pantallita de tinta sincronizada con el reloj del servidor iPhone · Galleon.',
    descEn: '3D twin of the e-ink display locked to the iPhone · Galleon mirror server clock.',
  },
  {
    id: 'galaxy-z-fold5',
    name: 'Samsung Galaxy Z Fold5',
    path: 'digital-twins/galaxy-z-fold5/',
    subEs: 'Fold5 · bisagra articulada en Blender',
    subEn: 'Fold5 · articulated Blender hinge',
    descEs: 'Explora el objeto abierto, Flex o cerrado con estado del player nativo.',
    descEn: 'Explore the open, Flex or closed object with native player state.',
  },
  {
    id: 'samsung-fold',
    name: 'Samsung Galaxy Z Fold 8',
    path: 'digital-twins/samsung-fold/',
    subEs: 'Interior 2256 × 2504 · Exterior 1080 × 2520',
    subEn: 'Inner 2256 × 2504 · Cover 1080 × 2520',
    descEs: 'Player Android con la playlist #fold8, previo del contenido y mando propio.',
    descEn: 'Android player with its own #fold8 playlist, content preview and remote.',
  },
  {
    id: 'iphone-duo',
    name: 'iPhone Duo · ThinkPad X1',
    path: 'digital-twins/iphone-duo/',
    subEs: 'Plegable · monitor ThinkPad + teclado',
    subEn: 'Foldable · ThinkPad monitor + keyboard',
    descEs: 'Gemelo 3D del Duo plegado con la app Windows 11 y playlist #iphoneDuo en directo.',
    descEn: '3D twin of the folded Duo running the Windows 11 app with live #iphoneDuo playlist.',
  },
  {
    id: 'iphone-duo-fisico',
    name: 'iPhone Duo',
    path: 'digital-twins/iphone-duo-fisico/',
    subEs: 'Plegable · dos pantallas · mini portátil',
    subEn: 'Foldable · two screens · mini laptop',
    descEs: 'Gemelo 3D del iPhone Duo físico de titanio abierto como un mini portátil.',
    descEn: '3D twin of the physical titanium iPhone Duo opened like a mini laptop.',
  },
  {
    id: 'trio',
    name: 'Trío · reloj + iPhone + Fold',
    path: 'digital-twins/trio/',
    subEs: 'Escenario · tres pantallas como una',
    subEn: 'Scene · three screens as one',
    descEs: 'Los tres aparatos a escala real sobre la mesa: sincronizados o extendidos.',
    descEn: 'The three devices at real scale on the table: synchronised or extended.',
  },
  {
    id: 'stream-deck',
    name: 'Stream Deck XL',
    path: 'digital-twins/stream-deck/',
    subEs: 'Controlador · 32 teclas LCD',
    subEn: 'Controller · 32 LCD keys',
    descEs: 'Cara 8 × 4, modelo 3D y señal del perfil activo cuando el puente está disponible.',
    descEn: '8 × 4 face, 3D model and active profile feed when the bridge is available.',
  },
  {
    id: 'admiranext01',
    name: 'AdmiraNeXT01',
    path: 'digital-twins/admiranext01/',
    subEs: 'Ordenador · 7 pantallas circulares',
    subEn: 'Computer · 7 circular displays',
    descEs: 'El gemelo de METAHUMAN: piezas del Stock, seis modos de reparto e iluminación por ventilador.',
    descEn: 'The METAHUMAN twin: Stock pieces, six distribution modes and per-fan lighting.',
  },
  {
    id: 'admiranext05',
    name: 'AdmiraNeXT05',
    path: 'digital-twins/admiranext05/',
    subEs: 'Ordenador · 7 pantallas circulares',
    subEn: 'Computer · 7 circular displays',
    descEs: 'Su propia disposición de ventiladores, contenidos y luz por componente en vivo.',
    descEn: 'Its own fan layout, content and per-component lighting live.',
  },
  {
    id: 'taza',
    name: 'PlayerTaza',
    path: 'taza/',
    subEs: 'Taza · display integrado',
    subEn: 'Mug · integrated display',
    descEs: 'El player de la taza, con sus proyectos y pruebas de contenido ya disponibles.',
    descEn: 'The mug player, with its existing projects and content tests.',
  },
]);

export const OBJECT_GROUPS = Object.freeze([
  {
    id: 'digital-twins',
    titleEs: 'Gemelos digitales',
    titleEn: 'Digital Twins',
    items: DIGITAL_TWINS,
  },
]);

const OTHER_TWIN_PANES = ['computerPane', 'objetoPane', 'portaventuraPane'];
const OBJECT_ALIASES = {
  corsair: 'galleon-100',
  galleon: 'galleon-100',
  watch: 'apple-watch-ultra',
  fold: 'samsung-fold',
  fold8: 'samsung-fold',
  fold5: 'galaxy-z-fold5',
  duo: 'iphone-duo-fisico',
  playertaza: 'taza',
  metahuman: 'admiranext01',
};

const TPV_STORAGE_KEY = 'xpaceos.objects.tpv.v1';
const IOT_STORAGE_KEY = 'xpaceos.objects.iot.v1';

export function findObjectById(raw) {
  if (!raw) return null;
  const key = String(raw).trim().toLowerCase();
  const id = OBJECT_ALIASES[key] || key;
  return DIGITAL_TWINS.find((item) => item.id === id) || null;
}

export function buildObjectUrls(item, lang = 'es') {
  const l = lang === 'en' ? 'en' : 'es';
  const cleanPath = String(item.path || '').replace(/^\/+/, '');
  return {
    primary: `${PRIMARY_ORIGIN}/${cleanPath}?lang=${l}`,
    fallback: `${FALLBACK_ORIGIN}/${cleanPath}?lang=${l}`,
  };
}

function readJsonStorage(storage, key) {
  try {
    const raw = storage?.getItem?.(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeJsonStorage(storage, key, value) {
  try {
    storage?.setItem?.(key, JSON.stringify(value));
  } catch {}
}

function formatEur(amount, lang = 'es') {
  const n = Number(amount) || 0;
  return lang === 'en' ? `€${n.toFixed(2)}` : `${n.toFixed(2).replace('.', ',')} €`;
}

export function initObjectsPicker(env = {}) {
  const doc = env.document || (typeof document !== 'undefined' ? document : null);
  const win = env.window || (typeof window !== 'undefined' ? window : null);
  if (!doc) return null;

  const picker = doc.getElementById('topbarObjects');
  const valueEl = doc.getElementById('topbarObjectsValue');
  const listEl = doc.getElementById('topbarObjectsList');
  if (!picker || !valueEl || !listEl) return null;

  const storage = env.storage || win?.localStorage || null;
  let activeItem = null; // External digital twin
  let activeElement = null; // Active 3D Xpace element (IoT or TPV)
  let fallbackTimer = null;
  let filterTab = 'all'; // 'all' | 'iot' | 'tpv' | 'twins'
  let searchQuery = '';
  let starbucksUnits = [];
  let manifestLoaded = false;
  let screenDisplayMod = null;

  const isEn = () => doc.documentElement?.lang === 'en';
  const langCode = () => (isEn() ? 'en' : 'es');
  const t = (es, en) => (isEn() ? en : es);

  // Lazy load screen-display module in browser for wall display sync modes
  if (typeof window !== 'undefined' && win === window) {
    import('./screen-display.mjs?v=number-layout-1')
      .then((mod) => { screenDisplayMod = mod; })
      .catch(() => {});
  }

  function loadStarbucksManifest() {
    if (manifestLoaded || typeof fetch !== 'function' || !win?.location?.href) return;
    manifestLoaded = true;
    try {
      const url = new URL('../inventario/starbucks/manifest.json', win.location.href);
      fetch(url.href, { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (Array.isArray(data?.units)) {
            starbucksUnits = data.units;
            renderList();
            if (activeElement) renderControlPanel();
          }
        })
        .catch(() => {});
    } catch {}
  }

  function readSceneSnapshot() {
    if (typeof env.readScene === 'function') {
      return env.readScene() || {};
    }
    const inv = win?.XpaceInventorySource?.read?.();
    if (inv && (inv.space || Array.isArray(inv.layout))) {
      return inv;
    }
    try {
      const loc = win?.location?.href ? new URL(win.location.href) : null;
      const qs = loc?.searchParams;
      if (qs?.get('loc') === 'alsea-sbux-021' || qs?.get('project') === 'starbucks') {
        return {
          space: 'starbucks_pg103',
          project: 'starbucks',
          layout: win?.XpaceStarbucks?.layout?.() || [],
        };
      }
      const proj = qs?.get('project') || qs?.get('autostart') || '';
      return { space: proj || 'xpacio', project: proj || 'xpacio', layout: [] };
    } catch {
      return { space: '', project: '', layout: [] };
    }
  }

  function getCatalog() {
    const snap = readSceneSnapshot();
    if (snap.space === 'starbucks_pg103' || snap.project === 'starbucks') {
      loadStarbucksManifest();
    }
    return collectXpaceObjects({
      space: snap.space,
      project: snap.project,
      layout: Array.isArray(snap.layout) ? snap.layout : [],
      manifestUnits: starbucksUnits,
    });
  }

  function stateKey(space, id) {
    return `${space || 'xpacio'}::${id}`;
  }

  function getTpvState(space, item) {
    const all = readJsonStorage(storage, TPV_STORAGE_KEY);
    const key = stateKey(space, item.id);
    const saved = all[key] || {};
    const options = tpvStatusOptions(item.tpvRole);
    const status = options.some((o) => o.id === saved.status) ? saved.status : options[0].id;
    const lines = Array.isArray(saved.lines) ? saved.lines : [];
    const note = typeof saved.note === 'string' ? saved.note : '';
    const lastAction = typeof saved.lastAction === 'string' ? saved.lastAction : '';
    return { status, lines, note, lastAction };
  }

  function saveTpvState(space, id, patch) {
    const all = readJsonStorage(storage, TPV_STORAGE_KEY);
    const key = stateKey(space, id);
    all[key] = { ...(all[key] || {}), ...patch, updatedAt: Date.now() };
    writeJsonStorage(storage, TPV_STORAGE_KEY, all);
  }

  function getLocalIotState(space, id) {
    const all = readJsonStorage(storage, IOT_STORAGE_KEY);
    const saved = all[stateKey(space, id)] || {};
    return {
      power: saved.power !== false,
      mode: saved.mode || 'auto',
    };
  }

  function saveLocalIotState(space, id, patch) {
    const all = readJsonStorage(storage, IOT_STORAGE_KEY);
    const key = stateKey(space, id);
    all[key] = { ...(all[key] || {}), ...patch, updatedAt: Date.now() };
    writeJsonStorage(storage, IOT_STORAGE_KEY, all);
  }

  function iotBadge(space, item) {
    if (item.iotKind === 'speaker') {
      const st = win?.XpaceStarbucksMusic?.getState?.();
      if (st) {
        if (st.muted) return { text: t('MUTE', 'MUTE'), tone: 'warn' };
        if (st.playing) return { text: t('ON AIR', 'ON AIR'), tone: 'ok' };
      }
      const local = getLocalIotState(space, item.id);
      return local.power ? { text: 'ON', tone: 'ok' } : { text: 'OFF', tone: 'off' };
    }
    if (item.iotKind === 'wall' || item.iotKind === 'ipad' || item.iotKind === 'tpv-screen') {
      const sp = win?.XpaceScenePlaylists?.state?.();
      if (sp?.off?.includes(item.id)) return { text: 'OFF', tone: 'off' };
      if (item.iotKind === 'ipad' && win?.XpaceIpadCola?.hasOrders?.()) {
        return { text: t('Cola', 'Queue'), tone: 'busy' };
      }
      if (sp && sp.enabled === false) return { text: 'PAUSA', tone: 'warn' };
      return { text: 'IoT · ON', tone: 'ok' };
    }
    if (item.iotKind === 'totem') {
      const on = !!win?.XpaceTotem?.on?.();
      return on ? { text: t('Quiosco', 'Kiosk'), tone: 'ok' } : { text: 'IoT', tone: 'busy' };
    }
    const local = getLocalIotState(space, item.id);
    return local.power ? { text: 'IoT · ON', tone: 'ok' } : { text: 'IoT · OFF', tone: 'off' };
  }

  function tpvBadge(space, item) {
    const st = getTpvState(space, item);
    const opts = tpvStatusOptions(item.tpvRole);
    const opt = opts.find((o) => o.id === st.status) || opts[0];
    const count = st.lines.reduce((acc, l) => acc + (Number(l.qty) || 0), 0);
    const total = st.lines.reduce((acc, l) => acc + (Number(l.qty) || 0) * (Number(l.price) || 0), 0);
    if (count > 0) {
      return {
        text: `${count} ud · ${formatEur(total, langCode())}`,
        tone: 'busy',
      };
    }
    return {
      text: isEn() ? opt.en : opt.es,
      tone: opt.tone,
    };
  }

  function highlightSceneElement(id) {
    try {
      win?.XpaceSceneScreens?.screenHighlight?.(id || null);
    } catch {}
    try {
      if (win?.XpaceStarbucks) win.XpaceStarbucks.dropTarget = id || null;
    } catch {}
  }

  function clearFallbackTimer() {
    if (fallbackTimer !== null && typeof clearTimeout === 'function') {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
  }

  function syncTwinOpenClass() {
    const body = doc.body;
    if (!body || !body.classList) return;
    const anyOpen = [...OTHER_TWIN_PANES, 'objectsTwinPane'].some((id) => {
      const p = doc.getElementById(id);
      return !!(p && p.style && p.style.display && p.style.display !== 'none');
    });
    body.classList.toggle('xp-twin-open', anyOpen);
  }

  function hideOtherTwinPanes() {
    for (const id of OTHER_TWIN_PANES) {
      const p = doc.getElementById(id);
      if (p && p.style) p.style.display = 'none';
    }
  }

  function topBarBottom() {
    const bar = doc.getElementById('topBar');
    if (bar && typeof bar.getBoundingClientRect === 'function') {
      const rect = bar.getBoundingClientRect();
      if (rect && rect.height > 0 && rect.bottom > 0) return Math.round(rect.bottom);
    }
    return 46;
  }

  function updateUrlParam(slug) {
    try {
      const loc = win?.location || (typeof location !== 'undefined' ? location : null);
      const hist = win?.history || (typeof history !== 'undefined' ? history : null);
      if (!loc || !hist || typeof hist.replaceState !== 'function') return;
      const u = new URL(loc.href);
      if (slug) u.searchParams.set('object', slug);
      else u.searchParams.delete('object');
      const next = u.pathname + u.search + u.hash;
      if (next !== loc.pathname + loc.search + loc.hash) hist.replaceState(null, '', next);
    } catch {}
  }

  function elementLabel(el) {
    return isEn() ? (el.nameEn || el.nameEs || el.id) : (el.nameEs || el.nameEn || el.id);
  }

  function syncSummary() {
    if (activeItem) {
      valueEl.textContent = activeItem.name;
      valueEl.removeAttribute('data-es');
      valueEl.removeAttribute('data-en');
      picker.classList.add('has-active-object');
    } else if (activeElement) {
      valueEl.textContent = elementLabel(activeElement);
      valueEl.removeAttribute('data-es');
      valueEl.removeAttribute('data-en');
      picker.classList.add('has-active-object');
    } else {
      const cat = getCatalog();
      const countLabel = cat.total > 0 ? ` (${cat.total})` : '';
      valueEl.setAttribute('data-es', 'Elementos');
      valueEl.setAttribute('data-en', 'Elements');
      valueEl.textContent = `${t('Elementos', 'Elements')}${countLabel}`;
      picker.classList.remove('has-active-object');
    }

    const headLabel = doc.getElementById('topbarObjectsLabel');
    if (headLabel) {
      headLabel.setAttribute('data-es', 'Objects · Elementos 3D del Xpacio');
      headLabel.setAttribute('data-en', 'Objects · Xpace 3D Elements');
      headLabel.textContent = t('Objects · Elementos 3D del Xpacio', 'Objects · Xpace 3D Elements');
    }
  }

  function ensureControlPanel() {
    let panel = doc.getElementById('objectsControlPanel');
    if (panel) return panel;

    panel = doc.createElement('aside');
    panel.id = 'objectsControlPanel';
    panel.className = 'objects-control-panel';
    panel.setAttribute('role', 'region');
    panel.style.display = 'none';
    doc.body.appendChild(panel);
    return panel;
  }

  function closeElementControl() {
    activeElement = null;
    highlightSceneElement(null);
    const panel = doc.getElementById('objectsControlPanel');
    if (panel && panel.style) panel.style.display = 'none';
    syncSummary();
    renderList();
  }

  function renderIotPanelBody(panel, catalog, item) {
    const body = doc.createElement('div');
    body.className = 'ocp-body';

    const meta = doc.createElement('div');
    meta.className = 'ocp-meta';
    const sub = doc.createElement('p');
    sub.className = 'ocp-sub';
    sub.textContent = isEn() ? (item.subEn || item.subEs || '') : (item.subEs || item.subEn || '');
    meta.appendChild(sub);

    const badge = iotBadge(catalog.space, item);
    const statusChip = doc.createElement('span');
    statusChip.className = `ocp-pill ocp-pill-${badge.tone}`;
    statusChip.textContent = badge.text;
    meta.appendChild(statusChip);
    body.appendChild(meta);

    // Live readout from scene runtimes
    const readout = doc.createElement('div');
    readout.className = 'ocp-card';
    if (item.iotKind === 'speaker') {
      const st = win?.XpaceStarbucksMusic?.getState?.();
      const trackTitle = st?.track?.title || st?.title || t('Hilo musical de tienda', 'In-store background music');
      readout.textContent = `${t('En emisión:', 'Now playing:')} ${trackTitle}`;
    } else if (item.iotKind === 'wall' || item.iotKind === 'ipad' || item.iotKind === 'tpv-screen') {
      const media = win?.XpaceScreenMedia?.get?.(item.id);
      const sp = win?.XpaceScenePlaylists?.state?.();
      const modeText = sp?.mode ? ` · ${t('Modo', 'Mode')}: ${sp.mode}` : '';
      const mediaTitle = media?.title || (media?.kind === 'off' ? t('Pantalla apagada', 'Screen off') : t('Playlist activa en escena', 'Scene playlist active'));
      readout.textContent = `${t('Contenido:', 'Content:')} ${mediaTitle}${modeText}`;
    } else if (item.iotKind === 'totem') {
      const on = !!win?.XpaceTotem?.on?.();
      readout.textContent = on
        ? t('Modo activo: Quiosco interactivo de pedidos', 'Active mode: Interactive order kiosk')
        : t('Modo activo: Avatar / Pantalla estándar', 'Active mode: Standard avatar / display');
    } else {
      const local = getLocalIotState(catalog.space, item.id);
      readout.textContent = `${t('Control IoT del gemelo:', 'Twin IoT control:')} ${local.power ? t('Encendido', 'Powered ON') : t('Apagado', 'Powered OFF')} · ${t('Modo', 'Mode')}: ${local.mode}`;
    }
    body.appendChild(readout);

    // Controls section
    const actions = doc.createElement('div');
    actions.className = 'ocp-actions';

    if (item.iotKind === 'wall') {
      const modeTitle = doc.createElement('div');
      modeTitle.className = 'ocp-section-label';
      modeTitle.textContent = t('Reparto de pantallas de pared (1–6)', 'Wall screen sync mode (1–6)');
      body.appendChild(modeTitle);

      const modeRow = doc.createElement('div');
      modeRow.className = 'ocp-btn-row';
      const currentMode = screenDisplayMod?.getScreenDisplayMode?.() || win?.XpaceScenePlaylists?.state?.()?.mode || 'individual';
      for (const [mId, mEs, mEn] of [
        ['individual', 'Individual', 'Individual'],
        ['groups', 'Grupos (1-3 · 4 · 5-6)', 'Groups (1-3 · 4 · 5-6)'],
        ['total', 'Total (1–6)', 'Full wall (1–6)'],
      ]) {
        const b = doc.createElement('button');
        b.type = 'button';
        b.className = 'ocp-btn' + (currentMode === mId ? ' is-active' : '');
        b.dataset.iotAction = `wall-mode-${mId}`;
        b.textContent = t(mEs, mEn);
        b.addEventListener('click', () => {
          try { screenDisplayMod?.setScreenDisplayMode?.(mId); } catch {}
          renderControlPanel();
          renderList();
        });
        modeRow.appendChild(b);
      }
      body.appendChild(modeRow);

      const sp = win?.XpaceScenePlaylists;
      const toggleBtn = doc.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'ocp-btn ocp-btn-primary';
      toggleBtn.dataset.iotAction = 'toggle-schedule';
      const enabled = sp ? sp.enabled !== false : getLocalIotState(catalog.space, item.id).power;
      toggleBtn.textContent = enabled
        ? t('Pausar emisión en escena', 'Pause scene playback')
        : t('Reanudar emisión en escena', 'Resume scene playback');
      toggleBtn.addEventListener('click', () => {
        if (sp && typeof sp.set === 'function') sp.set(!enabled);
        else saveLocalIotState(catalog.space, item.id, { power: !enabled });
        renderControlPanel();
        renderList();
      });
      actions.appendChild(toggleBtn);
    } else if (item.iotKind === 'ipad') {
      const openQueue = doc.createElement('button');
      openQueue.type = 'button';
      openQueue.className = 'ocp-btn ocp-btn-primary';
      openQueue.dataset.iotAction = 'ipad-open';
      openQueue.textContent = t('Abrir pantalla Gestor de colas ↗', 'Open Queue Display ↗');
      openQueue.addEventListener('click', () => {
        try { win?.XpaceIpadCola?.command?.('abrir'); } catch {}
      });
      actions.appendChild(openQueue);

      const toggleQueue = doc.createElement('button');
      toggleQueue.type = 'button';
      toggleQueue.className = 'ocp-btn';
      toggleQueue.dataset.iotAction = 'ipad-toggle';
      toggleQueue.textContent = t('Alternar Cola / Playlist', 'Toggle Queue / Playlist');
      toggleQueue.addEventListener('click', () => {
        try {
          const isOn = !!win?.XpaceIpadCola?.on?.();
          win?.XpaceIpadCola?.command?.(isOn ? 'off' : 'cola');
        } catch {}
        renderControlPanel();
        renderList();
      });
      actions.appendChild(toggleQueue);
    } else if (item.iotKind === 'tpv-screen') {
      const openOrders = doc.createElement('button');
      openOrders.type = 'button';
      openOrders.className = 'ocp-btn ocp-btn-primary';
      openOrders.dataset.iotAction = 'tpv-orders';
      openOrders.textContent = t('Abrir panel Pedidos · TPV', 'Open Orders · POS panel');
      openOrders.addEventListener('click', () => {
        const box = doc.getElementById('kioskOrders');
        if (box) box.classList.add('on');
        else try { win?.XpaceTotemKiosk?.on?.(); } catch {}
      });
      actions.appendChild(openOrders);

      const goPos = doc.createElement('button');
      goPos.type = 'button';
      goPos.className = 'ocp-btn';
      goPos.dataset.iotAction = 'switch-to-pos';
      goPos.textContent = t('Gestionar Mostrador TPV →', 'Manage POS Counter →');
      goPos.addEventListener('click', () => {
        const pos = catalog.tpv.find((e) => e.id === 'sb-pos' || e.tpvRole === 'pos');
        if (pos) openElementControl(pos);
      });
      actions.appendChild(goPos);
    } else if (item.iotKind === 'speaker') {
      const muteBtn = doc.createElement('button');
      muteBtn.type = 'button';
      muteBtn.className = 'ocp-btn ocp-btn-primary';
      muteBtn.dataset.iotAction = 'speaker-toggle';
      const st = win?.XpaceStarbucksMusic?.getState?.();
      muteBtn.textContent = st && !st.muted
        ? t('Silenciar hilo musical', 'Mute background music')
        : t('Activar / escuchar audio', 'Unmute / listen audio');
      muteBtn.addEventListener('click', () => {
        const local = getLocalIotState(catalog.space, item.id);
        saveLocalIotState(catalog.space, item.id, { power: !local.power });
        try { win?.toggleMusic?.(); } catch {}
        renderControlPanel();
        renderList();
      });
      actions.appendChild(muteBtn);

      const nextBtn = doc.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ocp-btn';
      nextBtn.dataset.iotAction = 'speaker-next';
      nextBtn.textContent = t('Siguiente pista ⏭', 'Next track ⏭');
      nextBtn.addEventListener('click', () => {
        try { win?.XpaceStarbucksMusic?.next?.(); } catch {}
        renderControlPanel();
      });
      actions.appendChild(nextBtn);
    } else if (item.iotKind === 'totem') {
      const on = !!win?.XpaceTotem?.on?.();
      const kioskBtn = doc.createElement('button');
      kioskBtn.type = 'button';
      kioskBtn.className = 'ocp-btn ocp-btn-primary';
      kioskBtn.dataset.iotAction = 'totem-toggle';
      kioskBtn.textContent = on ? t('Desactivar Quiosco', 'Disable Kiosk') : t('Activar Quiosco pedido', 'Enable Order Kiosk');
      kioskBtn.addEventListener('click', () => {
        try {
          if (on) win?.XpaceTotemKiosk?.off?.();
          else win?.XpaceTotemKiosk?.on?.();
        } catch {}
        renderControlPanel();
        renderList();
      });
      actions.appendChild(kioskBtn);
    } else {
      const local = getLocalIotState(catalog.space, item.id);
      const powerBtn = doc.createElement('button');
      powerBtn.type = 'button';
      powerBtn.className = 'ocp-btn ocp-btn-primary';
      powerBtn.dataset.iotAction = 'iot-power';
      powerBtn.textContent = local.power ? t('Apagar dispositivo (IoT)', 'Turn OFF (IoT)') : t('Encender dispositivo (IoT)', 'Turn ON (IoT)');
      powerBtn.addEventListener('click', () => {
        saveLocalIotState(catalog.space, item.id, { power: !local.power });
        renderControlPanel();
        renderList();
      });
      actions.appendChild(powerBtn);

      const modeBtn = doc.createElement('button');
      modeBtn.type = 'button';
      modeBtn.className = 'ocp-btn';
      modeBtn.dataset.iotAction = 'iot-mode';
      const modes = ['auto', 'eco', 'demo'];
      const nextMode = modes[(modes.indexOf(local.mode) + 1) % modes.length];
      modeBtn.textContent = `${t('Cambiar modo', 'Switch mode')}: ${nextMode}`;
      modeBtn.addEventListener('click', () => {
        saveLocalIotState(catalog.space, item.id, { mode: nextMode });
        renderControlPanel();
        renderList();
      });
      actions.appendChild(modeBtn);
    }

    // Highlight in 3D + Inventory link
    const hlBtn = doc.createElement('button');
    hlBtn.type = 'button';
    hlBtn.className = 'ocp-btn';
    hlBtn.dataset.iotAction = 'highlight';
    hlBtn.textContent = t('Resaltar en escena 3D', 'Highlight in 3D scene');
    hlBtn.addEventListener('click', () => highlightSceneElement(item.id));
    actions.appendChild(hlBtn);

    if (win?.XpaceInventoryUI?.open) {
      const invBtn = doc.createElement('button');
      invBtn.type = 'button';
      invBtn.className = 'ocp-btn';
      invBtn.dataset.iotAction = 'open-inventory';
      invBtn.textContent = t('Abrir ficha Inventario 3D', 'Open 3D Inventory record');
      invBtn.addEventListener('click', () => win.XpaceInventoryUI.open('inventory'));
      actions.appendChild(invBtn);
    }

    body.appendChild(actions);
    panel.appendChild(body);
  }

  function renderTpvPanelBody(panel, catalog, item) {
    const body = doc.createElement('div');
    body.className = 'ocp-body';
    const st = getTpvState(catalog.space, item);
    const options = tpvStatusOptions(item.tpvRole);
    const quick = tpvQuickItems(catalog.project);

    const meta = doc.createElement('div');
    meta.className = 'ocp-meta';
    const sub = doc.createElement('p');
    sub.className = 'ocp-sub';
    const posStr = Number.isFinite(item.col) && Number.isFinite(item.row)
      ? ` · (${Number(item.col).toFixed(1)}, ${Number(item.row).toFixed(1)})`
      : '';
    sub.textContent = `${tpvRoleLabel(item.tpvRole, langCode())}${item.code ? ' · ' + item.code : ''}${posStr}`;
    meta.appendChild(sub);

    const demoPill = doc.createElement('span');
    demoPill.className = 'ocp-pill ocp-pill-tpv';
    demoPill.textContent = t('TPV local · demo', 'Local POS · demo');
    meta.appendChild(demoPill);
    body.appendChild(meta);

    // 1. Operational status selector
    const statusLabel = doc.createElement('div');
    statusLabel.className = 'ocp-section-label';
    statusLabel.textContent = t('Estado operativo en TPV', 'POS operational status');
    body.appendChild(statusLabel);

    const statusRow = doc.createElement('div');
    statusRow.className = 'ocp-btn-row';
    for (const opt of options) {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'ocp-btn' + (st.status === opt.id ? ' is-active' : '');
      b.dataset.tpvStatus = opt.id;
      b.textContent = isEn() ? opt.en : opt.es;
      b.addEventListener('click', () => {
        saveTpvState(catalog.space, item.id, { status: opt.id });
        renderControlPanel();
        renderList();
      });
      statusRow.appendChild(b);
    }
    body.appendChild(statusRow);

    // 2. Quick-add POS items
    const addLabel = doc.createElement('div');
    addLabel.className = 'ocp-section-label';
    addLabel.textContent = t('Añadir a comanda / ticket del elemento', 'Add to element POS order');
    body.appendChild(addLabel);

    const quickRow = doc.createElement('div');
    quickRow.className = 'ocp-quick-grid';
    for (const prod of quick) {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'ocp-quick-btn';
      b.dataset.tpvAdd = prod.id;
      b.textContent = `+ ${isEn() ? prod.en : prod.es} (${formatEur(prod.price, langCode())})`;
      b.addEventListener('click', () => {
        const cur = getTpvState(catalog.space, item);
        const nextLines = cur.lines.map((l) => ({ ...l }));
        const found = nextLines.find((l) => l.id === prod.id);
        if (found) found.qty += 1;
        else nextLines.push({ id: prod.id, es: prod.es, en: prod.en, price: prod.price, qty: 1 });
        const nextStatus = item.tpvRole === 'table' && cur.status === 'available' ? 'occupied' : cur.status;
        saveTpvState(catalog.space, item.id, { lines: nextLines, status: nextStatus, lastAction: '' });
        renderControlPanel();
        renderList();
      });
      quickRow.appendChild(b);
    }
    body.appendChild(quickRow);

    // 3. Active ticket lines
    const ticket = doc.createElement('div');
    ticket.className = 'ocp-card ocp-ticket';
    const total = st.lines.reduce((acc, l) => acc + (Number(l.qty) || 0) * (Number(l.price) || 0), 0);

    if (!st.lines.length) {
      const empty = doc.createElement('div');
      empty.className = 'ocp-empty';
      empty.textContent = st.lastAction || t('Sin artículos en comanda.', 'No items in current order.');
      ticket.appendChild(empty);
    } else {
      for (const line of st.lines) {
        const row = doc.createElement('div');
        row.className = 'ocp-ticket-row';
        const label = doc.createElement('span');
        label.textContent = `${line.qty}× ${isEn() ? line.en : line.es}`;
        const price = doc.createElement('strong');
        price.textContent = formatEur(line.qty * line.price, langCode());
        const minus = doc.createElement('button');
        minus.type = 'button';
        minus.className = 'ocp-qty-btn';
        minus.textContent = '−';
        minus.setAttribute('aria-label', t('Quitar unidad', 'Remove one'));
        minus.addEventListener('click', () => {
          const cur = getTpvState(catalog.space, item);
          const nextLines = cur.lines
            .map((l) => (l.id === line.id ? { ...l, qty: l.qty - 1 } : l))
            .filter((l) => l.qty > 0);
          saveTpvState(catalog.space, item.id, { lines: nextLines });
          renderControlPanel();
          renderList();
        });
        row.appendChild(label); row.appendChild(price); row.appendChild(minus);
        ticket.appendChild(row);
      }
      const totalRow = doc.createElement('div');
      totalRow.className = 'ocp-ticket-total';
      totalRow.innerHTML = `<span>${t('Total ticket', 'Order total')}</span><strong>${formatEur(total, langCode())}</strong>`;
      ticket.appendChild(totalRow);
    }
    body.appendChild(ticket);

    // Ticket actions
    const ticketActions = doc.createElement('div');
    ticketActions.className = 'ocp-btn-row';
    const sendBtn = doc.createElement('button');
    sendBtn.type = 'button';
    sendBtn.className = 'ocp-btn ocp-btn-primary';
    sendBtn.dataset.tpvAction = 'send-bar';
    sendBtn.disabled = st.lines.length === 0;
    sendBtn.textContent = t('Enviar a barra', 'Send to bar');
    sendBtn.addEventListener('click', () => {
      saveTpvState(catalog.space, item.id, {
        status: item.tpvRole === 'table' ? 'occupied' : 'preparing',
        lastAction: t('Comanda enviada a barra (demo)', 'Order sent to bar (demo)'),
      });
      renderControlPanel();
      renderList();
    });

    const payBtn = doc.createElement('button');
    payBtn.type = 'button';
    payBtn.className = 'ocp-btn';
    payBtn.dataset.tpvAction = 'charge';
    payBtn.disabled = st.lines.length === 0;
    payBtn.textContent = t('Cobrar (simulado)', 'Charge (simulated)');
    payBtn.addEventListener('click', () => {
      const paidStr = formatEur(total, langCode());
      saveTpvState(catalog.space, item.id, {
        lines: [],
        status: options[0].id,
        lastAction: t(`Cobrado ${paidStr} (demo local)`, `Paid ${paidStr} (local demo)`),
      });
      renderControlPanel();
      renderList();
    });

    const clearBtn = doc.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'ocp-btn';
    clearBtn.dataset.tpvAction = 'clear';
    clearBtn.disabled = st.lines.length === 0;
    clearBtn.textContent = t('Vaciar', 'Clear');
    clearBtn.addEventListener('click', () => {
      saveTpvState(catalog.space, item.id, { lines: [], lastAction: '' });
      renderControlPanel();
      renderList();
    });

    ticketActions.appendChild(sendBtn); ticketActions.appendChild(payBtn); ticketActions.appendChild(clearBtn);
    body.appendChild(ticketActions);

    // 4. Operational note
    const noteLabel = doc.createElement('label');
    noteLabel.className = 'ocp-section-label';
    noteLabel.textContent = t('Nota operativa TPV', 'POS operational note');
    const noteInput = doc.createElement('input');
    noteInput.type = 'text';
    noteInput.className = 'ocp-input';
    noteInput.value = st.note;
    noteInput.placeholder = t('Ej. Sin lactosa, reponer vasos, prioridad…', 'E.g. Oat milk, restock cups, priority…');
    noteInput.addEventListener('change', () => {
      saveTpvState(catalog.space, item.id, { note: noteInput.value.trim() });
    });
    body.appendChild(noteLabel); body.appendChild(noteInput);

    // 5. Shortcuts
    const footerActions = doc.createElement('div');
    footerActions.className = 'ocp-btn-row';
    const ordersBox = doc.getElementById('kioskOrders');
    if (ordersBox || win?.XpaceTotemKiosk) {
      const kioskBtn = doc.createElement('button');
      kioskBtn.type = 'button';
      kioskBtn.className = 'ocp-btn';
      kioskBtn.dataset.tpvAction = 'open-kiosk-orders';
      kioskBtn.textContent = t('Pedidos · TPV', 'Orders · POS');
      kioskBtn.addEventListener('click', () => {
        const b = doc.getElementById('kioskOrders');
        if (b) b.classList.add('on');
        else try { win?.XpaceTotemKiosk?.on?.(); } catch {}
      });
      footerActions.appendChild(kioskBtn);
    }
    if (win?.XpaceInventoryUI?.open) {
      const invBtn = doc.createElement('button');
      invBtn.type = 'button';
      invBtn.className = 'ocp-btn';
      invBtn.dataset.tpvAction = 'open-inventory';
      invBtn.textContent = t('Ficha Inventario 3D', '3D Inventory record');
      invBtn.addEventListener('click', () => win.XpaceInventoryUI.open('inventory'));
      footerActions.appendChild(invBtn);
    }
    if (footerActions.children.length) body.appendChild(footerActions);

    panel.appendChild(body);
  }

  function renderControlPanel() {
    if (!activeElement) return;
    const panel = ensureControlPanel();
    const catalog = getCatalog();
    panel.style.top = `${topBarBottom() + 8}px`;
    panel.style.display = 'flex';
    panel.dataset.elementKind = activeElement.kind;
    panel.dataset.elementId = activeElement.id;
    panel.replaceChildren();

    const head = doc.createElement('div');
    head.className = 'ocp-head';

    const titleWrap = doc.createElement('div');
    titleWrap.className = 'ocp-title-wrap';
    const kindBadge = doc.createElement('span');
    kindBadge.className = `ocp-kind-badge ocp-kind-${activeElement.kind}`;
    kindBadge.textContent = activeElement.kind === 'iot' ? 'IoT' : t('TPV', 'POS');

    const title = doc.createElement('h3');
    title.className = 'ocp-title';
    title.textContent = elementLabel(activeElement);
    titleWrap.appendChild(kindBadge); titleWrap.appendChild(title);

    const closeBtn = doc.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ocp-close';
    closeBtn.setAttribute('aria-label', t('Cerrar panel', 'Close panel'));
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => closeElementControl());

    head.appendChild(titleWrap); head.appendChild(closeBtn);
    panel.appendChild(head);

    if (activeElement.kind === 'iot') {
      renderIotPanelBody(panel, catalog, activeElement);
    } else {
      renderTpvPanelBody(panel, catalog, activeElement);
    }
  }

  function openElementControl(item) {
    if (!item) return false;
    if (activeItem) closeObject();
    activeElement = item;
    highlightSceneElement(item.id);
    syncSummary();
    renderControlPanel();
    renderList();
    return true;
  }

  function renderList() {
    listEl.replaceChildren();
    const catalog = getCatalog();

    if (activeItem) {
      const backBtn = doc.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'objects-back-btn';
      backBtn.dataset.action = 'close-object';
      backBtn.textContent = t('← Volver al Venue (cerrar objeto)', '← Back to Venue (close object)');
      backBtn.addEventListener('click', () => {
        closeObject();
        picker.open = false;
      });
      listEl.appendChild(backBtn);
    }

    // Search + Filter bar for active Xpace elements
    const controls = doc.createElement('div');
    controls.className = 'objects-filter-bar';

    const search = doc.createElement('input');
    search.type = 'search';
    search.className = 'objects-search';
    search.value = searchQuery;
    search.placeholder = t('Buscar elemento 3D…', 'Search 3D element…');
    search.setAttribute('aria-label', t('Buscar elemento 3D del Xpacio', 'Search Xpace 3D element'));
    search.addEventListener('input', () => {
      searchQuery = search.value;
      renderGroupsOnly();
    });
    controls.appendChild(search);

    const tabs = doc.createElement('div');
    tabs.className = 'objects-tabs';
    for (const [tabId, labelEs, labelEn, count] of [
      ['all', 'Todos', 'All', catalog.total],
      ['iot', 'IoT', 'IoT', catalog.iot.length],
      ['tpv', 'TPV', 'POS', catalog.tpv.length],
      ['twins', 'Gemelos', 'Twins', DIGITAL_TWINS.length],
    ]) {
      const tabBtn = doc.createElement('button');
      tabBtn.type = 'button';
      tabBtn.className = 'objects-tab' + (filterTab === tabId ? ' is-active' : '');
      tabBtn.dataset.filterTab = tabId;
      tabBtn.textContent = `${t(labelEs, labelEn)} (${count})`;
      tabBtn.addEventListener('click', () => {
        filterTab = tabId;
        for (const sibling of tabs.children) {
          sibling.classList.toggle('is-active', sibling.dataset.filterTab === filterTab);
        }
        renderGroupsOnly();
      });
      tabs.appendChild(tabBtn);
    }
    controls.appendChild(tabs);
    listEl.appendChild(controls);

    const groupsHost = doc.createElement('div');
    groupsHost.className = 'objects-groups-host';
    listEl.appendChild(groupsHost);

    function matchesQuery(text) {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return String(text || '').toLowerCase().includes(q);
    }

    function appendXpaceSection(sectionId, titleEs, titleEn, items, kind) {
      const filtered = items.filter((item) =>
        matchesQuery(`${item.nameEs || ''} ${item.nameEn || ''} ${item.id} ${item.code || ''} ${item.subEs || ''} ${item.subEn || ''}`)
      );
      if (!filtered.length) return;

      const heading = doc.createElement('div');
      heading.className = `objects-group-title objects-group-${kind}`;
      heading.dataset.group = sectionId;
      heading.textContent = `${t(titleEs, titleEn)} (${filtered.length})`;
      groupsHost.appendChild(heading);

      for (const item of filtered) {
        const btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = `objects-item objects-item-${kind}`;
        btn.dataset.xpaceObjectId = item.id;
        btn.dataset.xpaceObjectKind = kind;
        btn.setAttribute('aria-pressed', activeElement?.id === item.id ? 'true' : 'false');

        const topRow = doc.createElement('span');
        topRow.className = 'objects-item-row';

        const name = doc.createElement('span');
        name.className = 'objects-item-name';
        name.textContent = elementLabel(item);

        const badgeInfo = kind === 'iot' ? iotBadge(catalog.space, item) : tpvBadge(catalog.space, item);
        const pill = doc.createElement('span');
        pill.className = `objects-item-pill pill-${badgeInfo.tone}`;
        pill.textContent = badgeInfo.text;

        topRow.appendChild(name); topRow.appendChild(pill);

        const sub = doc.createElement('small');
        sub.className = 'objects-item-sub';
        sub.textContent = isEn() ? (item.subEn || item.subEs || '') : (item.subEs || item.subEn || '');

        btn.appendChild(topRow); btn.appendChild(sub);
        btn.addEventListener('click', () => {
          openElementControl(item);
          picker.open = false;
        });
        groupsHost.appendChild(btn);
      }
    }

    function appendTwinsSection() {
      for (const group of OBJECT_GROUPS) {
        const filtered = group.items.filter((item) =>
          matchesQuery(`${item.name} ${item.id} ${item.subEs} ${item.subEn}`)
        );
        if (!filtered.length) continue;

        const heading = doc.createElement('div');
        heading.className = 'objects-group-title';
        heading.dataset.group = group.id;
        heading.textContent = `${t(group.titleEs, group.titleEn)} (${filtered.length})`;
        groupsHost.appendChild(heading);

        for (const item of filtered) {
          const btn = doc.createElement('button');
          btn.type = 'button';
          btn.className = 'objects-item';
          btn.dataset.objectId = item.id;
          btn.setAttribute('aria-pressed', activeItem?.id === item.id ? 'true' : 'false');
          btn.title = t(item.descEs, item.descEn);

          const name = doc.createElement('span');
          name.className = 'objects-item-name';
          name.textContent = item.name;

          const sub = doc.createElement('small');
          sub.className = 'objects-item-sub';
          sub.textContent = t(item.subEs, item.subEn);

          btn.appendChild(name); btn.appendChild(sub);
          btn.addEventListener('click', () => {
            openObject(item);
            picker.open = false;
          });
          groupsHost.appendChild(btn);
        }
      }
    }

    function renderGroupsOnly() {
      groupsHost.replaceChildren();
      if (filterTab === 'all' || filterTab === 'iot') {
        appendXpaceSection('xpace-iot', 'IoT · Controlables del Xpacio', 'IoT · Controllable in Xpace', catalog.iot, 'iot');
      }
      if (filterTab === 'all' || filterTab === 'tpv') {
        appendXpaceSection('xpace-tpv', 'Elementos 3D · Gestión TPV', '3D Elements · POS Management', catalog.tpv, 'tpv');
      }
      if (filterTab === 'all' || filterTab === 'twins') {
        appendTwinsSection();
      }
      if (!groupsHost.children.length) {
        const empty = doc.createElement('div');
        empty.className = 'objects-empty';
        empty.textContent = t('No hay elementos 3D que coincidan.', 'No matching 3D elements.');
        groupsHost.appendChild(empty);
      }
    }

    renderGroupsOnly();
  }

  function ensurePane() {
    let pane = doc.getElementById('objectsTwinPane');
    if (pane) return pane;

    pane = doc.createElement('div');
    pane.id = 'objectsTwinPane';
    pane.className = 'objects-twin-pane';
    pane.style.display = 'none';

    const bar = doc.createElement('div');
    bar.className = 'objects-pane-bar';

    const badge = doc.createElement('span');
    badge.id = 'objectsPaneTitle';
    badge.className = 'objects-pane-title';

    const actions = doc.createElement('div');
    actions.className = 'objects-pane-actions';

    const ext = doc.createElement('a');
    ext.id = 'objectsPaneExternal';
    ext.className = 'objects-pane-ext';
    ext.target = '_blank';
    ext.rel = 'noopener';

    const closeBtn = doc.createElement('button');
    closeBtn.id = 'objectsPaneClose';
    closeBtn.type = 'button';
    closeBtn.className = 'objects-pane-close';
    closeBtn.addEventListener('click', () => closeObject());

    actions.appendChild(ext);
    actions.appendChild(closeBtn);
    bar.appendChild(badge);
    bar.appendChild(actions);

    const frame = doc.createElement('iframe');
    frame.id = 'objectsTwinFrame';
    frame.className = 'objects-twin-frame';
    frame.allow = 'fullscreen; autoplay; xr-spatial-tracking';
    frame.allowFullscreen = true;

    pane.appendChild(bar);
    pane.appendChild(frame);
    doc.body.appendChild(pane);
    return pane;
  }

  function syncPaneChrome() {
    const pane = doc.getElementById('objectsTwinPane');
    if (!pane || !activeItem) return;
    pane.style.top = `${topBarBottom()}px`;
    const titleEl = doc.getElementById('objectsPaneTitle');
    const extEl = doc.getElementById('objectsPaneExternal');
    const closeEl = doc.getElementById('objectsPaneClose');
    if (titleEl) titleEl.textContent = `Objects · ${activeItem.name}`;
    if (extEl) {
      extEl.textContent = t('Abrir fuera ↗', 'Open in tab ↗');
      extEl.href = buildObjectUrls(activeItem, isEn() ? 'en' : 'es').primary;
    }
    if (closeEl) closeEl.textContent = t('← Volver al Venue', '← Back to Venue');
  }

  function openObject(itemOrId) {
    const item = typeof itemOrId === 'string' ? findObjectById(itemOrId) : itemOrId;
    if (!item) return false;

    if (activeElement) closeElementControl();
    activeItem = item;
    hideOtherTwinPanes();
    const pane = ensurePane();
    pane.style.top = `${topBarBottom()}px`;
    pane.style.display = 'flex';
    syncPaneChrome();

    const frame = pane.querySelector('iframe');
    const urls = buildObjectUrls(item, isEn() ? 'en' : 'es');
    clearFallbackTimer();

    if (frame) {
      frame.title = item.name;
      frame.dataset.fallbackUsed = '0';
      const switchToFallback = () => {
        if (frame.dataset.fallbackUsed === '1') return;
        frame.dataset.fallbackUsed = '1';
        frame.setAttribute('src', urls.fallback);
        const extEl = doc.getElementById('objectsPaneExternal');
        if (extEl) extEl.href = urls.fallback;
      };
      frame.onload = () => {
        clearFallbackTimer();
      };
      frame.onerror = () => {
        clearFallbackTimer();
        switchToFallback();
      };
      if (frame.getAttribute('src') !== urls.primary) {
        frame.setAttribute('src', urls.primary);
      }
      if (typeof setTimeout === 'function') {
        fallbackTimer = setTimeout(() => {
          try {
            const empty = frame.contentDocument && frame.contentDocument.body && !frame.contentDocument.body.childElementCount;
            if (empty) switchToFallback();
          } catch {
            // Cross-origin: el iframe de ainimation.studio ha cargado con normalidad.
          }
        }, 7000);
      }
    }

    syncSummary();
    renderList();
    syncTwinOpenClass();
    updateUrlParam(item.id);
    return true;
  }

  function closeObject() {
    clearFallbackTimer();
    activeItem = null;
    const pane = doc.getElementById('objectsTwinPane');
    if (pane && pane.style) pane.style.display = 'none';
    syncSummary();
    renderList();
    syncTwinOpenClass();
    updateUrlParam(null);
  }

  // Refrescar al abrir el desplegable o al cambiar de Xpace / Venue / inventario.
  if (typeof picker.addEventListener === 'function') {
    picker.addEventListener('toggle', () => {
      if (picker.open) {
        syncSummary();
        renderList();
      }
    });
  }

  for (const id of ['projectSelector', 'projectVenueSelector']) {
    const el = doc.getElementById(id);
    if (el && typeof el.addEventListener === 'function') {
      el.addEventListener('change', () => {
        if (activeItem) closeObject();
        if (activeElement) closeElementControl();
        setTimeout(() => {
          syncSummary();
          renderList();
        }, 120);
      });
    }
  }

  if (typeof doc.addEventListener === 'function') {
    doc.addEventListener('xpaceos-inventory-change', () => {
      syncSummary();
      renderList();
    });
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeElement) closeElementControl();
    });
  }

  if (win && typeof win.addEventListener === 'function') {
    win.addEventListener('resize', () => {
      const pane = doc.getElementById('objectsTwinPane');
      if (pane && pane.style && pane.style.display !== 'none') {
        pane.style.top = `${topBarBottom()}px`;
      }
      const ctrl = doc.getElementById('objectsControlPanel');
      if (ctrl && ctrl.style && ctrl.style.display !== 'none') {
        ctrl.style.top = `${topBarBottom() + 8}px`;
      }
    });
    win.addEventListener('xpaceos:close-objects', () => {
      closeObject();
      closeElementControl();
    });
    win.addEventListener('xpaceos:starbucks-music', () => {
      if (activeElement?.iotKind === 'speaker') renderControlPanel();
    });
  }

  if (typeof MutationObserver === 'function' && doc.documentElement) {
    new MutationObserver(() => {
      syncSummary();
      renderList();
      syncPaneChrome();
      if (activeElement) renderControlPanel();
    }).observe(doc.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  syncSummary();
  renderList();

  // Soporte de enlace directo ?object=<slug> (funciona en modo demo pública sin cuenta).
  try {
    const loc = win?.location || (typeof location !== 'undefined' ? location : null);
    if (loc) {
      const slug = new URL(loc.href).searchParams.get('object');
      const initial = findObjectById(slug);
      if (initial) openObject(initial);
    }
  } catch {}

  const api = {
    openObject,
    closeObject,
    openElementControl,
    closeElementControl,
    getCatalog,
    getActive: () => activeItem,
    getActiveElement: () => activeElement,
  };
  if (win) win.XpaceObjects = api;
  return api;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initObjectsPicker(), { once: true });
  } else {
    initObjectsPicker();
  }
}
