// Cafetería · Mesas IA — interfaz, bucle y modo demo con vídeo lateral.
import { montarCombos } from '/assets/xpace-combos.mjs?v=puerta-1';
import { VENUE, VIDEO, DURATION, FREE_LOOP, WAIT_LIMIT, TABLES, STEPS, WEEK, FOCUS, DOOR, stateAt, stepById, clock, isDemo, wrap, clampX } from './guion.mjs?v=mesas-2';

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
if (params.get('lang') === 'en') document.documentElement.lang = 'en';
const en = () => /^en/i.test(document.documentElement.lang);
const L = () => (en() ? 'en' : 'es');
const TXT = {
  loading: ['Entrando en la cafetería…', 'Entering the café…'],
  eyebrow: ['XPACEOS · MESAS IA', 'XPACEOS · AI TABLES'],
  title: ['Cafetería inteligente', 'Smart café'],
  libre: ['Libre', 'Free'], ocupada: ['Ocupada', 'Taken'], recoger: ['Por recoger', 'To clear'],
  note: ['Con las cámaras de seguridad que ya tienes. Sin sensores nuevos.', 'With the security cameras you already have. No new sensors.'],
  sim: ['Escenario simulado', 'Simulated scenario'],
  manager: ['Móvil del encargado', 'Manager’s phone'],
  week: ['INFORME SEMANAL', 'WEEKLY REPORT'],
  chartTitle: ['Ocupación por horas', 'Occupancy by hour'],
  chartFoot: ['Horas punta: 14:00 y 20:00–21:00. Refuerza esos turnos.', 'Peak hours: 14:00 and 20:00–21:00. Add staff to those shifts.'],
  sideTitle: ['Modo demo · vídeo de referencia', 'Demo mode · reference video'],
  sync: ['Sincronizar la escena con el vídeo', 'Sync the scene with the video'],
  demoOn: ['▶ Modo demo', '▶ Demo mode'], demoOff: ['Salir del modo demo', 'Exit demo mode'],
  table: ['Mesa', 'Table'], now: ['ahora', 'now'],
  freeIn: ['Libre en {m} min', 'Free in {m} min'], eating: ['{e} min comiendo', '{e} min eating'],
  fast: ['⏩ tiempo acelerado', '⏩ sped up'],
  queue: ['Cola en la puerta · {n} personas', 'Queue at the door · {n} people'],
  cam: ['Cámara de seguridad', 'Security camera'],
  camBig: ['Tu cámara de siempre. Sin sensores nuevos.', 'Your existing camera. No new sensors.'],
  pause: ['Pausar', 'Pause'], play: ['Continuar', 'Resume'], close: ['Cerrar', 'Close'],
  muted: ['Pulsa el altavoz del vídeo para activar el sonido.', 'Tap the video speaker to turn sound on.'],
  videoErr: ['No se pudo cargar el vídeo. La escena sigue en bucle.', 'The video could not load. The scene keeps looping.'],
  err: ['No se pudo cargar la cafetería: ', 'Unable to load the café: '],
  canvas: ['Cafetería 3D: arrastra para girar, rueda para ampliar', '3D café: drag to orbit, scroll to zoom'],
};
const SHORT = { resumen: ['Sala', 'Room'], llegada: ['Llegada', 'Arrival'], alerta: ['Aviso', 'Alert'], recoger: ['Recoger', 'Clear'], cola: ['Cola', 'Queue'], analitica: ['Semana', 'Week'], camaras: ['Cámaras', 'Cameras'] };
const tr = (k, v = {}) => TXT[k][en() ? 1 : 0].replace(/\{(\w+)\}/g, (_, n) => v[n]);

const app = $('mi-app'), stage = $('mi-stage'), canvas = stage.querySelector('canvas'), layer = $('mi-labels-layer');
const video = $('mi-video'), side = $('mi-side'), sync = $('mi-sync'), msg = $('mi-side-msg');
const abort = new AbortController(), { signal } = abort;
const on = (el, ev, fn) => el && el.addEventListener(ev, fn, { signal });

let t = 0, playing = params.get('pausa') !== '1', demo = false, scene = null, raf = 0, last = performance.now(), stamp = '', videoFailed = false, coneOn = true;
const startStep = stepById(params.get('paso') || '');
if (startStep) t = startStep.from;
if (params.has('t') && Number.isFinite(+params.get('t'))) t = wrap(+params.get('t'));

montarCombos({ proyecto: VENUE.project, local: [VENUE.id], calidad: () => params.get('quality') || 'better' });
$('mi-version').textContent = document.querySelector('meta[name="admiranext-version"]')?.content || '';

// Controles de pasos y barras
const dots = STEPS.map(s => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<i></i><span></span>'; on(b, 'click', () => seek(s.from + 0.01)); li.append(b); $('mi-dots').append(li); return b; });
const bars = WEEK.map((w, i) => { const d = document.createElement('div'); d.className = 'mi-bar' + (w.peak ? ' peak' : ''); d.innerHTML = '<i></i><span></span>'; d.lastChild.textContent = w.h; d.title = w.h + ' · ' + w.v + '%'; $('mi-bars').append(d); return d.firstChild; });

function tag() { const el = document.createElement('div'); el.className = 'mi-tag'; el.innerHTML = '<div></div>'; el.hidden = true; layer.append(el); return { el, inner: el.firstChild, key: '', at: null }; }
const tags = new Map(TABLES.map(tb => [tb.n, tag()]));
const camTag = tag(), queueTag = tag();
function setTag(g, html, at) { g.at = at; g.el.hidden = !html; if (html !== g.key) { g.inner.innerHTML = html; g.key = html; } }
const pill = (s, text, cls = '') => '<span class="mi-pill ' + cls + '" data-s="' + s + '">' + text + '</span>';

function tableHtml(tb, st) {
  const name = tr('table') + ' ' + tb.n;
  if (tb.n === 1 && st.t >= 12 && st.t < 28) return '';
  if (tb.timer !== null) return '<div class="mi-timer' + (tb.timer === 0 ? ' zero' : '') + '" style="--p:' + (tb.timer === 0 ? 100 : (tb.timer / WAIT_LIMIT) * 100).toFixed(1) + '%"><b>' + clock(tb.timer) + '</b></div>' + pill('ocupada', st.fast ? tr('fast') : name);
  if (tb.predict) return tb.predict.first ? pill('libre', tr('freeIn', { m: tb.predict.left }), 'big') + pill('ocupada', name + ' · ' + tr('eating', { e: tb.predict.eating }), 'small') : pill('ocupada', name + ' · ' + tb.predict.left + ' min', 'small');
  if (tb.state === 'recoger') return pill('recoger', tr('recoger'), tb.n === FOCUS ? 'big' : '') + pill('recoger', name, 'small');
  if (st.step === 'resumen' || (tb.n === FOCUS && st.t < 28)) return pill(tb.state, name + ' · ' + tr(tb.state));
  return pill(tb.state, name, 'small');
}

const synced = () => demo && sync.checked && !videoFailed && video.readyState >= 1;

function paint(st) {
  const key = [L(), st.step, playing, demo, st.fast, st.alerts.map(a => a.id).join(), JSON.stringify(st.tables)].join('|');
  dots.forEach((b, i) => { b.firstChild.style.width = (i < st.index ? 100 : i === st.index ? st.progress * 100 : 0) + '%'; });
  if (st.chart) bars.forEach((b, i) => { b.style.height = (WEEK[i].v * 0.88 * (1 - (1 - st.chartGrow) ** 3)) + '%'; });
  if (key === stamp) return; stamp = key;
  const s = STEPS[st.index];
  stage.dataset.step = st.step;
  $('mi-step-title').textContent = (st.index + 1) + '/' + STEPS.length + ' · ' + s[L()][0];
  $('mi-step-desc').textContent = s[L()][1];
  dots.forEach((b, i) => { if (i === st.index) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  for (const k of ['libre', 'ocupada', 'recoger']) $('mi-n-' + k).textContent = st.counts[k];
  $('mi-play').textContent = playing ? '❚❚' : '▶'; $('mi-play').setAttribute('aria-label', tr(playing ? 'pause' : 'play'));
  $('mi-demo').textContent = tr(demo ? 'demoOff' : 'demoOn'); $('mi-demo').setAttribute('aria-pressed', String(demo));
  $('mi-chart').hidden = !st.chart;
  $('mi-phone').hidden = !st.alerts.length;
  const ak = L() + st.alerts.map(a => a.id).join();
  if ($('mi-alerts').dataset.k !== ak) { $('mi-alerts').dataset.k = ak; $('mi-alerts').innerHTML = st.alerts.map(a => '<div class="mi-alert" data-s="' + a.tone + '"><small><span>XpaceOS · ' + (en() ? 'AI Tables' : 'Mesas IA') + '</span><span>' + tr('now') + '</span></small><p><b>' + a[L()][0] + '</b> · ' + a[L()][1] + '</p></div>').join(''); }
  st.tables.forEach((tb, i) => { const d = TABLES[i]; setTag(tags.get(tb.n), tableHtml(tb, st), { x: d.x, y: d.lounge ? 1.5 : tb.timer !== null ? 2.05 : 1.5, z: d.z }); });
  setTag(camTag, st.cameraFocus ? '<span class="mi-pill blue big">' + tr('camBig') + '</span>' : st.step === 'resumen' ? '<span class="mi-pill blue">' + tr('cam') + '</span>' : '', { x: 1.45, y: 3.2, z: 1.45 });
  setTag(queueTag, st.queue ? pill('ocupada', tr('queue', { n: st.queue })) : '', { x: DOOR[0] + 1.2, y: 1.95, z: 7.9 });
}

function place() {
  const r = stage.getBoundingClientRect();
  for (const g of [...tags.values(), camTag, queueTag]) {
    if (g.el.hidden || !g.at) continue;
    const p = scene.viewer.project(g.at);
    const y = g === camTag ? Math.max(p.y - r.top, 70) : p.y - r.top;
    const x = g === queueTag || g === camTag ? clampX(p.x - r.left, g.inner.offsetWidth, r.width) : p.x - r.left;
    g.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
  }
}

function translate() {
  document.title = en() ? 'Café · AI Tables · XpaceOS' : 'Cafetería · Mesas IA · XpaceOS';
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = tr(el.dataset.t);
  canvas.setAttribute('aria-label', tr('canvas')); $('mi-side-close').setAttribute('aria-label', tr('close'));
  dots.forEach((b, i) => { b.lastChild.textContent = SHORT[STEPS[i].id][en() ? 1 : 0]; b.title = STEPS[i][L()][0]; b.setAttribute('aria-label', b.title); });
  if (msg.dataset.k) msg.textContent = tr(msg.dataset.k);
  stamp = '';
}
const say = k => { msg.dataset.k = k || ''; msg.textContent = k ? tr(k) : ''; };

function seek(v) { t = wrap(v); if (demo && sync.checked && !videoFailed) { try { video.currentTime = t; } catch {} } }
function setPlaying(v) { playing = v; if (demo && sync.checked && !videoFailed) { if (v) startVideo(); else video.pause(); } }
async function startVideo() {
  try { await video.play(); }
  catch (e) {
    if (e?.name !== 'NotAllowedError' || !demo) return;
    video.muted = true; say('muted');
    try { await video.play(); } catch {}
  }
}
function setDemo(v) {
  demo = !!v; side.hidden = !demo; app.classList.toggle('demo', demo);
  const u = new URL(location.href);
  if (demo) u.searchParams.set('modo', 'demo'); else { u.searchParams.delete('modo'); u.searchParams.delete('mode'); u.searchParams.delete('demo'); }
  history.replaceState(history.state, '', u);
  if (demo) {
    if (!video.getAttribute('src')) video.src = VIDEO.url;
    if (sync.checked) { try { video.currentTime = t; } catch {} if (playing) startVideo(); }
  } else video.pause();
}
on(video, 'play', () => { if (demo && sync.checked) playing = true; });
on(video, 'pause', () => { if (demo && sync.checked && !video.ended) playing = false; });
on(video, 'seeked', () => { if (synced()) t = wrap(Math.min(video.currentTime, DURATION - 0.01)); });
on(video, 'volumechange', () => { if (!video.muted && msg.dataset.k === 'muted') say(''); });
on(video, 'error', () => { if (!video.getAttribute('src')) return; videoFailed = true; say('videoErr'); });
on(sync, 'change', () => { if (sync.checked && demo) { video.currentTime = t; if (playing) startVideo(); else video.pause(); } });
on($('mi-demo'), 'click', () => setDemo(!demo));
on($('mi-side-close'), 'click', () => setDemo(false));
on($('mi-play'), 'click', () => setPlaying(!playing));

translate();
new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
if (isDemo(location.search)) setDemo(true);
paint(stateAt(t));

function frame(now) {
  if (signal.aborted) return;
  const dt = Math.min(0.25, Math.max(0, (now - last) / 1000)); last = now;
  if (synced()) { if (!video.seeking) t = Math.min(video.currentTime, DURATION - 0.01); }
  else if (playing) { t = wrap(t + dt); if (!demo && t >= FREE_LOOP) t = 0; }
  const st = stateAt(t);
  scene.apply(st, now / 1000);
  scene.viewer.render(now);
  paint(st); place();
  raf = requestAnimationFrame(frame);
}

function wire() {
  const v = scene.viewer, click = (id, fn) => on($(id), 'click', fn);
  click('mi-opt-demo', () => setDemo(!demo)); click('mi-opt-play', () => setPlaying(!playing)); click('mi-opt-restart', () => { seek(0); setPlaying(true); });
  click('mi-home', () => scene.home(false)); click('mi-plan', () => v.preset('floor'));
  click('mi-zoom-in', () => v.zoomBy(1.2)); click('mi-zoom-out', () => v.zoomBy(1 / 1.2));
  click('mi-cone', () => scene.setCone(coneOn = !coneOn)); click('mi-labels', () => { layer.hidden = !layer.hidden; });
  for (const [id, l] of [['mi-day', 'day'], ['mi-evening', 'sunset'], ['mi-night', 'night']]) click(id, () => v.setLighting(l));
  const runDemo = args => { const a = String(Array.isArray(args) ? args.join(' ') : args || '').trim(); setDemo(/^(off|cerrar|close|salir)$/i.test(a) ? false : /^on$/i.test(a) ? true : !demo); return demo ? 'Modo demo · on' : 'Modo demo · off'; };
  window.XpaceShell.registerVerb({ id: 'mododemo', aliases: ['demomode'], es: '/mododemo [on|off]: vídeo de referencia al lado de la escena', en: '/demomode [on|off]: reference video beside the scene', run: runDemo });
  window.XpaceShell.registerVerb({ id: 'paso', aliases: ['step'], es: '/paso <1-7|' + STEPS.map(s => s.id).join('|') + '>', en: '/step <1-7|' + STEPS.map(s => s.id).join('|') + '>', run: args => { const s = stepById(String(args || '').trim().toLowerCase()); if (!s) return STEPS.map((x, i) => (i + 1) + ' ' + x.id).join(' · '); seek(s.from + 0.01); return s[L()][0]; } });
  const adapter = engine => { try { engine.registerAdapter({ id: 'mesas-ia-demo', demos: [{ name: 'mesas', run: args => runDemo(args) }] }); } catch {} };
  (window.AdmiraCommandAdapters = window.AdmiraCommandAdapters || []).push(adapter);
  if (window.AdmiraExperto) adapter(window.AdmiraExperto);
}

let observer;
on(window, 'pagehide', e => { if (e.persisted) return; abort.abort(); cancelAnimationFrame(raf); observer?.disconnect(); scene?.viewer.dispose(); });
try {
  const { createScene } = await import('./escena.mjs?v=mesas-2');
  scene = await createScene({ canvas, signal });
  observer = new ResizeObserver(() => scene.viewer.resize(stage.clientWidth, stage.clientHeight)); observer.observe(stage);
  scene.viewer.resize(stage.clientWidth, stage.clientHeight); scene.home(true);
  on(canvas, 'keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); scene.viewer.rotate(e.key === 'ArrowLeft' ? 1 : -1); }
    else if (e.key === '+' || e.key === '=') scene.viewer.zoomBy(1.14); else if (e.key === '-') scene.viewer.zoomBy(.88);
    else if (e.key === 'Home') scene.home(false); else if (e.key === ' ') { e.preventDefault(); setPlaying(!playing); }
  });
  if (window.XpaceShell?.registerVerb) wire(); else on(document, 'xpace:shell-ready', wire);
  $('mi-status').hidden = true;
  window.XpaceMesasIA = { state: () => stateAt(t), seek, setPlaying, setDemo, get demo() { return demo; } };
  last = performance.now(); frame(last);
  stage.dataset.ready = 'true';
} catch (error) {
  console.error(error);
  const s = $('mi-status'); s.hidden = false; delete s.dataset.t; s.textContent = tr('err') + error.message;
}
