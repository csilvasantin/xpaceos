// Visita Guiada automática en 3 actos y 7 paradas para la escena Best de la cafetería (alsea-sbux-021).
// Sincronizada con starbucks-best-franja.mjs (Mañana · Tarde · Campaña) y con la cámara real de life-renderer.mjs.
// Cero logos de Starbucks y cero precios inventados.

export const STARBUCKS_BEST_TOUR_STOPS = Object.freeze([
  {
    id: 'fachada',
    act: 'Acto 1 · Intro',
    franja: 'manana',
    title: 'Fachada, Rótulo & Escaparate 2.500 nits',
    text: 'Apertura de mañana: fachada acristalada, rótulo exterior neutro y escaparate digital de alto brillo en sincronía.',
    durationMs: 6000,
    camera: { box: [0.5, 0.0, 7.6, 13.5, 3.3, 12.2], angle: 1.05, elevation: 0.42, margin: 1.18, maxZoom: 2.2 },
  },
  {
    id: 'estanteria',
    act: 'Acto 1 · Intro',
    franja: 'manana',
    title: 'Estantería Retail · Café en Grano y Merch',
    text: 'Zona retail a la entrada con mueble Hiperreal PBR (sb-mugs-best), café en grano y artículos de colección.',
    durationMs: 6000,
    camera: { objectName: 'starbucks:sb-mugs', angle: 0.72, elevation: 0.46, margin: 1.65, maxZoom: 3.1 },
  },
  {
    id: 'vitrina',
    act: 'Acto 1 · Intro',
    franja: 'manana',
    title: 'Vitrina de Pastelería y Bebidas',
    text: 'Encuadre limpio de la vitrina refrigerada Hiperreal PBR (sb-pastry-best) con bollería recién horneada y bebidas.',
    durationMs: 6000,
    camera: { objectName: 'starbucks:sb-pastry', angle: 1.12, elevation: 0.50, margin: 1.48, maxZoom: 2.8 },
  },
  {
    id: 'barra',
    act: 'Acto 2 · Nudo',
    franja: 'tarde',
    title: 'Barra Espresso · Preparación en Vivo',
    text: 'Transición a franja de tarde cálida sobre la barra trasera (sb-backbar-best), molinos y estación espresso.',
    durationMs: 6000,
    camera: { objectName: 'starbucks:sb-backbar', angle: 0.96, elevation: 0.52, margin: 1.38, maxZoom: 2.5 },
  },
  {
    id: 'caja',
    act: 'Acto 2 · Nudo',
    franja: 'tarde',
    title: 'Caja / Cobro · TPV Digital Activo',
    text: 'Mostrador de cobro Hiperreal PBR (sb-register-best) con pantalla TPV viva y cestas de impulso junto al pilar.',
    durationMs: 6000,
    camera: { objectName: 'starbucks:sb-pos', angle: 0.88, elevation: 0.50, margin: 1.62, maxZoom: 3.0 },
  },
  {
    id: 'menuboards',
    act: 'Acto 3 · Desenlace',
    franja: 'campana',
    title: '6 Menú Boards Digitales Sincronizados (3 / 1 / 2)',
    text: 'Modo Campaña: los 6 menú boards verticales pasan al unísono a Takeover Circuito con iluminación contrastada.',
    durationMs: 6000,
    camera: { box: [3.1, 1.55, 0.0, 12.0, 3.05, 0.65], angle: 1.18, elevation: 0.38, margin: 1.35, maxZoom: 2.6 },
  },
  {
    id: 'sala-panoramica',
    act: 'Acto 3 · Desenlace',
    franja: 'campana',
    title: 'Sala Clientes · Panorámica Nocturna 8/8 SYNC',
    text: 'Cierre panorámico nocturno: las 3 lámparas colgantes, el rótulo exterior y las 8/8 pantallas sincronizadas en Campaña.',
    durationMs: 6500,
    camera: { box: [0.0, 0.0, 0.0, 14.0, 3.3, 11.8], angle: 0.86, elevation: 0.54, margin: 1.10, maxZoom: 1.5 },
  },
]);

const FRANJA_BADGE = Object.freeze({
  manana: '☀ Mañana · 8/8 SYNC',
  tarde: '◐ Tarde · 8/8 SYNC',
  campana: '✦ Campaña · 8/8 SYNC',
});

function isEditableTarget(target) {
  if (!target || typeof target !== 'object') return false;
  const tag = String(target.tagName || '').toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target.isContentEditable);
}

export function mountStarbucksBestTour({
  stage,
  franjaBar,
  getViewer,
  applyFranja,
  doc = globalThis.document,
  win = globalThis.window,
}) {
  let active = false;
  let paused = false;
  let finished = false;
  let disposed = false;
  let index = 0;
  let elapsedMs = 0;
  let lastTickMs = null;

  // Botón ▶ Visita Guiada integrado en .life-starbucks-franja
  let triggerBtn = null;
  if (franjaBar && doc?.createElement) {
    triggerBtn = doc.createElement('button');
    triggerBtn.type = 'button';
    triggerBtn.className = 'life-tour-trigger';
    triggerBtn.dataset.tourToggle = 'true';
    triggerBtn.setAttribute('aria-pressed', 'false');
    triggerBtn.textContent = '▶ Visita Guiada';
    triggerBtn.onclick = (event) => {
      event?.stopPropagation?.();
      if (active) stop();
      else start(0);
    };
    franjaBar.append(triggerBtn);
  }

  // Panel compacto de Visita Guiada encima de la barra de franjas
  let panel = null;
  let actEl, stepEl, franjaEl, titleEl, descEl, fillEl, btnPrev, btnToggle, btnNext, btnCloseTop, btnClose, dotEls = [];
  if (stage && doc?.createElement) {
    panel = doc.createElement('aside');
    panel.className = 'life-starbucks-tour';
    panel.setAttribute('aria-label', 'Visita Guiada automática');
    panel.hidden = true;
    const dotsHtml = STARBUCKS_BEST_TOUR_STOPS.map(
      (s, i) => '<button type="button" class="life-tour-dot" data-tour-idx="' + i + '" aria-label="Ir a parada ' + (i + 1) + ': ' + s.title + '" title="' + (i + 1) + '/7 · ' + s.title + '"></button>'
    ).join('');
    panel.innerHTML =
      '<div class="life-tour-head">' +
        '<span class="life-tour-act"></span>' +
        '<span class="life-tour-step"></span>' +
        '<span class="life-tour-franja"></span>' +
        '<button type="button" class="life-tour-x" aria-label="Cerrar visita guiada">✕</button>' +
      '</div>' +
      '<div class="life-tour-body">' +
        '<strong class="life-tour-title"></strong>' +
        '<p class="life-tour-desc"></p>' +
      '</div>' +
      '<div class="life-tour-progress"><span class="life-tour-progress-fill"></span></div>' +
      '<div class="life-tour-controls">' +
        '<div class="life-tour-dots">' + dotsHtml + '</div>' +
        '<div class="life-tour-actions">' +
          '<button type="button" data-tour-action="prev">← Anterior</button>' +
          '<button type="button" data-tour-action="toggle">⏸ Pausar</button>' +
          '<button type="button" data-tour-action="next">Siguiente →</button>' +
          '<button type="button" data-tour-action="close">✕ Cerrar</button>' +
        '</div>' +
      '</div>';
    stage.append(panel);
    actEl = panel.querySelector('.life-tour-act');
    stepEl = panel.querySelector('.life-tour-step');
    franjaEl = panel.querySelector('.life-tour-franja');
    titleEl = panel.querySelector('.life-tour-title');
    descEl = panel.querySelector('.life-tour-desc');
    fillEl = panel.querySelector('.life-tour-progress-fill');
    btnCloseTop = panel.querySelector('.life-tour-x');
    btnPrev = panel.querySelector('[data-tour-action="prev"]');
    btnToggle = panel.querySelector('[data-tour-action="toggle"]');
    btnNext = panel.querySelector('[data-tour-action="next"]');
    btnClose = panel.querySelector('[data-tour-action="close"]');
    dotEls = [...panel.querySelectorAll('.life-tour-dot')];

    btnCloseTop.onclick = (e) => { e?.stopPropagation?.(); stop(); };
    btnClose.onclick = (e) => { e?.stopPropagation?.(); stop(); };
    btnPrev.onclick = (e) => { e?.stopPropagation?.(); prev(); };
    btnNext.onclick = (e) => { e?.stopPropagation?.(); next(); };
    btnToggle.onclick = (e) => {
      e?.stopPropagation?.();
      if (finished) { start(0); return; }
      if (paused) resume(); else pause();
    };
    for (const dot of dotEls) {
      dot.onclick = (e) => {
        e?.stopPropagation?.();
        goTo(Number(dot.dataset.tourIdx));
      };
    }
  }

  function updateUI() {
    const stopItem = STARBUCKS_BEST_TOUR_STOPS[index];
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-pressed', String(active));
      triggerBtn.classList.toggle('is-active', active);
      triggerBtn.textContent = active ? '■ Detener Tour' : '▶ Visita Guiada';
    }
    if (!panel || !stopItem) return;
    panel.hidden = !active;
    panel.dataset.act = stopItem.act;
    panel.dataset.franja = stopItem.franja;
    panel.dataset.step = String(index + 1);
    actEl.textContent = stopItem.act;
    stepEl.textContent = (index + 1) + '/' + STARBUCKS_BEST_TOUR_STOPS.length;
    franjaEl.textContent = FRANJA_BADGE[stopItem.franja] || FRANJA_BADGE.manana;
    titleEl.textContent = stopItem.title;
    descEl.textContent = stopItem.text;
    const pct = finished ? 100 : Math.max(0, Math.min(100, (elapsedMs / stopItem.durationMs) * 100));
    fillEl.style.width = pct.toFixed(1) + '%';
    btnPrev.disabled = index === 0;
    btnNext.disabled = index === STARBUCKS_BEST_TOUR_STOPS.length - 1;
    btnToggle.textContent = finished ? '↻ Repetir' : paused ? '▶ Reanudar' : '⏸ Pausar';
    dotEls.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      dot.classList.toggle('is-done', i < index);
    });
  }

  function applyStop(idx, { instant = false } = {}) {
    const clamped = Math.max(0, Math.min(STARBUCKS_BEST_TOUR_STOPS.length - 1, Number(idx) || 0));
    index = clamped;
    elapsedMs = 0;
    finished = false;
    lastTickMs = null;
    const stopItem = STARBUCKS_BEST_TOUR_STOPS[index];
    applyFranja?.(stopItem.franja, instant ? { instant: true } : undefined);
    const viewer = getViewer?.();
    viewer?.focusTarget?.(stopItem.camera, { durationMs: 1150, instant });
    updateUI();
  }

  function start(startIndex = 0, opts = {}) {
    if (disposed) return getState();
    active = true;
    paused = false;
    finished = false;
    applyStop(startIndex, opts);
    return getState();
  }

  function stop() {
    if (disposed) return getState();
    active = false;
    paused = false;
    finished = false;
    elapsedMs = 0;
    lastTickMs = null;
    getViewer?.()?.cancelCameraTween?.();
    updateUI();
    return getState();
  }

  function pause() {
    if (!active || paused || disposed) return getState();
    paused = true;
    lastTickMs = null;
    getViewer?.()?.cancelCameraTween?.();
    updateUI();
    return getState();
  }

  function resume() {
    if (!active || disposed) return getState();
    if (finished) return start(0);
    paused = false;
    lastTickMs = null;
    updateUI();
    return getState();
  }

  function goTo(targetIndex, opts = {}) {
    if (disposed) return getState();
    if (!active) active = true;
    applyStop(targetIndex, opts);
    return getState();
  }

  function next() {
    if (!active) return start(0);
    if (index < STARBUCKS_BEST_TOUR_STOPS.length - 1) return goTo(index + 1);
    finished = true;
    paused = true;
    updateUI();
    return getState();
  }

  function prev() {
    if (!active) return start(0);
    if (index > 0) return goTo(index - 1);
    return goTo(0);
  }

  function tick(now) {
    if (disposed || !active || paused || finished) return;
    const t = Number.isFinite(now) ? now : 0;
    if (lastTickMs === null) {
      lastTickMs = t;
      return;
    }
    const dt = Math.max(0, Math.min(250, t - lastTickMs));
    lastTickMs = t;
    elapsedMs += dt;
    const stopItem = STARBUCKS_BEST_TOUR_STOPS[index];
    if (elapsedMs >= stopItem.durationMs) {
      if (index < STARBUCKS_BEST_TOUR_STOPS.length - 1) {
        applyStop(index + 1);
      } else {
        elapsedMs = stopItem.durationMs;
        finished = true;
        paused = true;
        updateUI();
      }
      return;
    }
    if (fillEl) {
      fillEl.style.width = Math.min(100, (elapsedMs / stopItem.durationMs) * 100).toFixed(1) + '%';
    }
  }

  function onUserInteract() {
    if (active && !paused) pause();
  }

  function onKeyDown(event) {
    if (!active || disposed) return;
    if (isEditableTarget(event.target)) return;
    if (event.key === ' ' || event.code === 'Space') {
      event.preventDefault();
      event.stopPropagation?.();
      if (finished) start(0);
      else if (paused) resume();
      else pause();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation?.();
      next();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      event.stopPropagation?.();
      prev();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation?.();
      stop();
    }
  }

  win?.addEventListener?.('keydown', onKeyDown, true);

  function getState() {
    const stopItem = STARBUCKS_BEST_TOUR_STOPS[index];
    return {
      active,
      paused,
      finished,
      index,
      step: index + 1,
      total: STARBUCKS_BEST_TOUR_STOPS.length,
      id: stopItem.id,
      act: stopItem.act,
      title: stopItem.title,
      franja: stopItem.franja,
      progress: Number(Math.max(0, Math.min(1, elapsedMs / stopItem.durationMs)).toFixed(3)),
    };
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    active = false;
    paused = false;
    win?.removeEventListener?.('keydown', onKeyDown, true);
    panel?.remove?.();
    panel = null;
    triggerBtn?.remove?.();
    triggerBtn = null;
  }

  return {
    start,
    stop,
    pause,
    resume,
    goTo,
    next,
    prev,
    tick,
    onUserInteract,
    isActive: () => active,
    getState,
    dispose,
  };
}
