// Cafetería · Mesas IA — guion puro de la simulación (sin DOM ni WebGL).
// Todo el estado se deriva del segundo t, así el escenario se puede pausar, saltar
// y sincronizar con el vídeo de referencia del modo demo.
// Guía / Guide: /admira-xp/docs/cafeteria-mesas-ia.md

export const VENUE = Object.freeze({
  slug: 'cafeteria-mesas-ia',
  id: 'demo-cafeteria-mesas-ia',
  project: 'admiraxperience',
  circuit: 'admiraxperience',
  path: '/xpacios/cafeteria-mesas-ia/',
});

// Vídeo de referencia ya publicado en el stock de Admira: se enlaza, no se copia.
export const VIDEO = Object.freeze({
  url: 'https://stock.admira.store/stock/1798542610488-fbn3cu/asset.mp4?v=4875993',
  asset: '1798542610488-fbn3cu',
  duration: 57.4,
});
export const DURATION = VIDEO.duration;
export const FREE_LOOP = 48; // sin vídeo, el cierre dura menos
export const WAIT_LIMIT = 300; // 05:00

export const COLORS = Object.freeze({ libre: '#1fd67a', ocupada: '#ff3b3b', recoger: '#ffa21a' });

// Coordenadas en metros del suelo de la Cafebrería (x 1–12, z 1–8.5).
export const DOOR = Object.freeze([1.25, 7.45]);
export const TABLES = Object.freeze([
  { n: 1, x: 4.0, z: 4.95, top: 0.78, r: 1.02, src: 'mesa-1', chairs: ['silla-1', 'silla-2'] },
  { n: 2, x: 5.45, z: 7.35, top: 0.78, r: 1.02, src: 'mesa-2', chairs: ['silla-3', 'silla-4'] },
  { n: 3, x: 6.9, z: 4.95, top: 0.78, r: 1.02, src: 'mesa-3', chairs: ['silla-5', 'silla-6'] },
  { n: 4, x: 8.35, z: 7.35, top: 0.78, r: 1.02, src: 'mesa-1', chairs: ['silla-1', 'silla-2'], clone: true },
  { n: 5, x: 9.8, z: 4.95, top: 0.78, r: 1.02, src: 'mesa-3', chairs: ['silla-5', 'silla-6'], clone: true },
  { n: 6, x: 10.8, z: 2.3, top: 0.45, r: 1.0, src: 'mesa-baja', lounge: true },
].map(t => Object.freeze(t)));
export const FOCUS = 2;

export const STEPS = Object.freeze([
  { id: 'resumen', from: 0, to: 12,
    es: ['La sala, de un vistazo', 'La IA analiza la imagen de la cámara y marca cada mesa: verde libre, rojo ocupada.'],
    en: ['The room at a glance', 'AI reads the camera feed and marks every table: green free, red taken.'] },
  { id: 'llegada', from: 12, to: 17,
    es: ['Se sientan: empieza la cuenta', 'La mesa 2 pasa a rojo y arranca una cuenta atrás de 5 minutos para atenderla.'],
    en: ['Guests sit: the countdown starts', 'Table 2 turns red and a 5-minute countdown to serve it begins.'] },
  { id: 'alerta', from: 17, to: 22,
    es: ['5 minutos sin camarero', 'La cuenta llega a cero y el encargado recibe un aviso en el móvil.'],
    en: ['5 minutes without a waiter', 'The countdown hits zero and the manager gets an alert on their phone.'] },
  { id: 'recoger', from: 22, to: 28,
    es: ['Mesa por recoger', 'Los clientes se van y dejan la vajilla. El equipo recibe el aviso, la recoge y la mesa vuelve a estar libre.'],
    en: ['Table to clear', 'Guests leave the dishes behind. Staff get the alert, clear it and the table is free again.'] },
  { id: 'cola', from: 28, to: 35,
    es: ['Cola en la puerta', 'Todo lleno. Según el tiempo que lleva comiendo cada mesa, el sistema estima cuál se libera antes.'],
    en: ['Queue at the door', 'Fully booked. From how long each table has been eating, the system estimates which frees up first.'] },
  { id: 'analitica', from: 35, to: 39,
    es: ['Horas punta de la semana', 'Al cerrar la semana, la ocupación por horas ayuda a dimensionar los turnos.'],
    en: ['Peak hours of the week', 'At the end of the week, hourly occupancy helps size staff shifts.'] },
  { id: 'camaras', from: 39, to: DURATION,
    es: ['Con las cámaras que ya tienes', 'Funciona con las cámaras de seguridad que ya están en la pared. Sin sensores nuevos.'],
    en: ['With the cameras you already have', 'It works with the security cameras already on the wall. No new sensors.'] },
].map(s => Object.freeze(s)));

// Ocupación media simulada por hora (%).
export const WEEK = Object.freeze([
  ['11:00', 48], ['12:00', 55], ['13:00', 84], ['14:00', 96],
  ['15:00', 78], ['16:00', 40], ['17:00', 36], ['18:00', 52], ['19:00', 66], ['20:00', 88], ['21:00', 93], ['22:00', 58],
].map(([h, v]) => Object.freeze({ h, v, peak: v >= 85 })));

// Minutos que lleva comiendo cada mesa durante la cola; estancia media 50 min.
export const AVG_STAY = 50;
export const EATING = Object.freeze({ 1: 18, 2: 9, 3: 42, 4: 25, 5: 31, 6: 14 });
export function predict(eating = EATING, avg = AVG_STAY) {
  const list = Object.entries(eating).map(([n, m]) => ({ n: +n, eating: m, left: Math.max(1, avg - m) }));
  list.sort((a, b) => a.left - b.left);
  return list;
}

export const wrap = t => ((t % DURATION) + DURATION) % DURATION;
export const stepAt = t => STEPS.find(s => t >= s.from && t < s.to) || STEPS[0];
export const stepById = id => STEPS.find(s => s.id === id) || STEPS[Number(id) - 1] || null;
export const clock = s => { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const clamp01 = v => Math.max(0, Math.min(1, v));
const span = (t, a, b) => clamp01((t - a) / (b - a));

export const T_SIT = 14, T_ZERO = 17, T_SERVED = 21.2, T_LEAVE = 22, T_DIRTY = 22.6, T_CLEAN = 26.2, T_RESIT = 27.8;

export function countdown(t) {
  if (t < T_SIT || t >= T_SERVED) return null;
  if (t >= T_ZERO) return 0;
  const e = t - T_SIT; // 3 s: primero a ritmo real (05:00 → 04:59), luego acelerado
  if (e < 0.4) return WAIT_LIMIT;
  if (e < 1.2) return WAIT_LIMIT - 1;
  return Math.round((WAIT_LIMIT - 1) * (1 - span(e, 1.2, 3)));
}

export function seats(table) {
  if (table.lounge) return [{ x: 10.4, z: 1.62, face: 0, y: 0.45 }, { x: 11.2, z: 1.62, face: 0, y: 0.45 }];
  return [{ x: table.x - 0.66, z: table.z, face: Math.PI / 2, y: 0.47 }, { x: table.x + 0.66, z: table.z, face: -Math.PI / 2, y: 0.47 }];
}

// Recorrido por tramos con progreso 0..1.
export function along(points, p) {
  const seg = []; let total = 0;
  for (let i = 1; i < points.length; i++) { const d = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]); seg.push(d); total += d; }
  let left = clamp01(p) * total;
  for (let i = 0; i < seg.length; i++) {
    const [ax, az] = points[i], [bx, bz] = points[i + 1];
    if (left <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, left / seg[i]) : 1;
      return { x: ax + (bx - ax) * k, z: az + (bz - az) * k, face: Math.atan2(bx - ax, bz - az) };
    }
    left -= seg[i];
  }
}

const BASE = { 1: 'ocupada', 2: 'libre', 3: 'ocupada', 4: 'libre', 5: 'ocupada', 6: 'libre' };
const LATE = { 1: 'libre', 2: 'ocupada', 3: 'ocupada', 4: 'recoger', 5: 'ocupada', 6: 'libre' };

export function tableState(n, t) {
  const step = stepAt(t).id;
  if (step === 'cola') return 'ocupada';
  if (step === 'analitica' || step === 'camaras') return LATE[n];
  if (n !== FOCUS) return BASE[n];
  if (t < T_SIT) return 'libre';
  if (t < T_DIRTY) return 'ocupada';
  if (t < T_CLEAN) return 'recoger';
  if (t < T_RESIT) return 'libre';
  return 'ocupada';
}

const table = n => TABLES[n - 1];
function route(n, i) {
  const tb = table(n), s = seats(tb)[i];
  return i === 0 ? [[DOOR[0], DOOR[1] - 0.2], [s.x - 0.5, s.z], [s.x, s.z]] : [[DOOR[0], DOOR[1] + 0.25], [s.x - 1.6, 8.2], [s.x + 0.2, 8.15], [s.x, s.z]];
}
const seated = (id, n, i, extra = {}) => { const s = seats(table(n))[i]; return { id, table: n, pose: 'sit', x: s.x, z: s.z, face: s.face, seat: s.y, ...extra }; };
const walking = (id, pts, p, extra = {}) => ({ id, pose: 'walk', ...along(pts, p), ...extra });

const WAITER_HOME = [8.75, 2.3], WAITER_SPOT = [5.45, 6.7];
const waiterPath = [WAITER_HOME, [8.7, 3.9], [5.45, 4.1], WAITER_SPOT];

export function actorsAt(t) {
  const out = [], step = stepAt(t).id;
  out.push({ id: 'barista', pose: 'work', x: 5.4, z: 2.15, face: 0, staff: true });
  for (const tb of TABLES) {
    const scripted = tb.n === FOCUS && t < 28;
    if (!scripted && tableState(tb.n, t) === 'ocupada') for (const i of [0, 1]) out.push(seated('g' + tb.n + i, tb.n, i));
  }
  if (t >= 12 && t < 28) {
    for (const i of [0, 1]) {
      const lag = i * 0.25, r = route(FOCUS, i);
      if (t < T_SIT) out.push(walking('a' + i, r, span(t, 12 + lag, T_SIT)));
      else if (t < T_LEAVE) out.push(seated('a' + i, FOCUS, i, { hand: i === 0 && t >= T_ZERO && t < T_SERVED - 0.4 }));
      else if (t < 24.2) out.push(walking('a' + i, [...r].reverse(), span(t, T_LEAVE + lag, 24.2)));
      if (t >= 25.9 && t < T_RESIT) out.push(walking('g' + FOCUS + i, r, span(t, 25.9 + lag, T_RESIT)));
      else if (t >= T_RESIT) out.push(seated('g' + FOCUS + i, FOCUS, i));
    }
  }
  // Camarero
  const w = { staff: true };
  if (t >= 19.4 && t < 21.4) out.push(walking('camarero', waiterPath, span(t, 19.4, 21.4), { ...w, tray: true }));
  else if (t >= 21.4 && t < 21.9) out.push({ id: 'camarero', pose: 'work', x: WAITER_SPOT[0], z: WAITER_SPOT[1], face: 0, ...w });
  else if (t >= 21.9 && t < 23.4) out.push(walking('camarero', [...waiterPath].reverse(), span(t, 21.9, 23.4), w));
  else if (t >= 23.6 && t < 25) out.push(walking('camarero', waiterPath, span(t, 23.6, 25), w));
  else if (t >= 25 && t < T_CLEAN) out.push({ id: 'camarero', pose: 'clean', x: WAITER_SPOT[0], z: WAITER_SPOT[1], face: 0, ...w });
  else if (t >= T_CLEAN && t < 28) out.push(walking('camarero', [...waiterPath].reverse(), span(t, T_CLEAN, 28), { ...w, tray: true }));
  else out.push({ id: 'camarero', pose: 'idle', x: WAITER_HOME[0], z: WAITER_HOME[1], face: 0.3, ...w });
  if (step === 'cola') {
    for (let i = 0; i < 5; i++) out.push({ id: 'q' + i, pose: 'idle', x: 3.75 - i * 0.58, z: 7.75 + (i % 2) * 0.28, face: Math.PI / 2 + (i % 2 ? -0.25 : 0.15), queue: true });
  }
  return out;
}

export function alertsAt(t) {
  const list = [];
  if (t >= T_ZERO + 0.6 && t < T_LEAVE) list.push({ id: 'espera', tone: 'ocupada',
    es: ['Mesa 2', 'Llevan 5 min sin atender'], en: ['Table 2', 'Waiting 5 min unattended'] });
  if (t >= T_DIRTY + 0.4 && t < T_CLEAN) list.push({ id: 'recoger', tone: 'recoger',
    es: ['Mesa 2', 'Por recoger · los clientes se han ido'], en: ['Table 2', 'To clear · guests have left'] });
  if (t >= 30 && t < 35) { const p = predict()[0]; list.push({ id: 'cola', tone: 'libre',
    es: ['Mesa ' + p.n, 'Libre en ' + p.left + ' min · 5 personas en cola'], en: ['Table ' + p.n, 'Free in ' + p.left + ' min · 5 people queueing'] }); }
  return list;
}

export function stateAt(time) {
  const t = wrap(time), step = stepAt(t), pred = predict();
  const tables = TABLES.map(tb => {
    const state = tableState(tb.n, t), focus = tb.n === FOCUS;
    const timer = focus ? countdown(t) : null;
    const dishes = state === 'recoger' || (state === 'ocupada' && !(focus && t < T_SERVED) && !(focus && t >= T_RESIT && t < 28));
    const p = step.id === 'cola' ? pred.find(x => x.n === tb.n) : null;
    return { n: tb.n, state, timer, dishes, predict: p ? { left: p.left, eating: p.eating, first: p.n === pred[0].n } : null };
  });
  const count = s => tables.filter(x => x.state === s).length;
  return {
    t, step: step.id, index: STEPS.indexOf(step), progress: span(t, step.from, step.to), tables,
    counts: { libre: count('libre'), ocupada: count('ocupada'), recoger: count('recoger') },
    actors: actorsAt(t), alerts: alertsAt(t),
    fast: t >= T_SIT + 1.2 && t < T_ZERO,
    chart: step.id === 'analitica', chartGrow: span(t, 35, 36.2),
    cameraFocus: step.id === 'camaras', queue: step.id === 'cola' ? 5 : 0,
  };
}

export function isDemo(search) {
  const q = new URLSearchParams(search);
  return q.get('modo') === 'demo' || q.get('mode') === 'demo' || ['1', 'on', 'true'].includes(q.get('demo'));
}

// Mantiene una etiqueta centrada en x dentro del escenario (en móvil la de la cola se cortaba por la izquierda).
export function clampX(x, width, stageWidth, margin = 8) {
  const half = width / 2 + margin;
  return half * 2 >= stageWidth ? stageWidth / 2 : Math.min(Math.max(x, half), stageWidth - half);
}
