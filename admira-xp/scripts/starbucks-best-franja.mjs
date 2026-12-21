// Sincronización de franja horaria (Mañana · Tarde · Campaña) en Best para la cafetería alsea-sbux-021:
// - 8 pantallas digitales sincronizadas: 6 menú boards (starbucks-wall-01..06) + escaparate 55" 2.500 nits
//   (SBX021-FAC-01) + tótem exterior 49" IP65 (SBX021-FAC-02).
// - Iluminación 3D con interpolación suave: luz principal, hemisferio, relleno, contra, exposición, fondo,
//   3 lámparas colgantes de sb-sala-best.glb (SBX021-SAL-11), rótulo exterior neutro (SBX021-FAC-03) y
//   focos de fachada (SBX021-FAC-04).
// - Cero logos de Starbucks y cero precios inventados.

export const STARBUCKS_FRANJA_KEYS = Object.freeze(['manana', 'tarde', 'campana']);

// Correspondencia entre los surfaceId de starbucks-room.js y los 6 menú boards (1 lado calle → 6 fondo).
export const STARBUCKS_WALL_BOARD_MAP = Object.freeze({
  'starbucks-wall-01': 6,
  'starbucks-wall-02': 5,
  'starbucks-wall-03': 4,
  'starbucks-wall-04': 3,
  'starbucks-wall-05': 2,
  'starbucks-wall-06': 1,
});

export const STARBUCKS_FRANJA_PRESETS = Object.freeze({
  manana: {
    key: 'manana',
    label: 'Mañana',
    short: 'MAÑANA · 07:30–12:00',
    exteriorMode: 'day',
    sunColor: '#fff4e2',
    sunIntensity: 3.10,
    hemiSky: '#f4f8ff',
    hemiGround: '#87745a',
    hemiIntensity: 1.95,
    fillColor: '#dcebff',
    fillIntensity: 0.78,
    rimColor: '#fff0d4',
    rimIntensity: 0.72,
    bg: '#dce4db',
    ground: '#c8c3b5',
    exposure: 1.12,
    pendants: 1.60,
    sign: 1.15,
    spotlights: 1.80,
    emissiveMenu: 0.94,
    emissiveWin: 1.28,
    emissiveTot: 1.18,
  },
  tarde: {
    key: 'tarde',
    label: 'Tarde',
    short: 'TARDE · 12:00–20:00',
    exteriorMode: 'sunset',
    sunColor: '#ffbe7a',
    sunIntensity: 2.65,
    hemiSky: '#ffe4c0',
    hemiGround: '#7a5a44',
    hemiIntensity: 1.32,
    fillColor: '#ffd8b0',
    fillIntensity: 0.48,
    rimColor: '#ffcf8e',
    rimIntensity: 0.95,
    bg: '#d4bda8',
    ground: '#a38f7c',
    exposure: 1.05,
    pendants: 2.80,
    sign: 1.30,
    spotlights: 2.60,
    emissiveMenu: 1.00,
    emissiveWin: 1.34,
    emissiveTot: 1.22,
  },
  campana: {
    key: 'campana',
    label: 'Campaña',
    short: 'CAMPAÑA · TAKEOVER 8/8',
    exteriorMode: 'night',
    sunColor: '#ffc98a',
    sunIntensity: 0.78,
    hemiSky: '#b8b0c8',
    hemiGround: '#241d18',
    hemiIntensity: 0.58,
    fillColor: '#8aa4cc',
    fillIntensity: 0.26,
    rimColor: '#ffb96e',
    rimIntensity: 0.48,
    bg: '#13171d',
    ground: '#1c1916',
    exposure: 0.98,
    pendants: 4.60,
    sign: 1.85,
    spotlights: 3.80,
    emissiveMenu: 1.14,
    emissiveWin: 1.48,
    emissiveTot: 1.36,
  },
});

const MENU_BOARDS_BY_FRANJA = {
  manana: {
    1: { titulo: 'Espresso & Clásicos', sub: '07:30–12:00 · Recién molido', items: ['Flat White', 'Cappuccino', 'Latte', 'Cortado', 'Americano', 'Doble Espresso'], bg: ['#0f3a2c', '#062419'], icon: 'cup' },
    2: { titulo: 'Cold Brew & Iced', sub: 'Mañana · Infusión fría', items: ['Cold Brew Nitro', 'Iced Latte', 'Iced Caramel', 'Matcha Frío', 'Refrescos Botánicos'], bg: ['#123f3a', '#07211f'], icon: 'ice' },
    3: { titulo: 'Especialidades & Temporada', sub: 'Recetas de mañana', items: ['Latte Vainilla', 'Chai Especiado', 'Mocha Oscuro', 'Bebidas Vegetales', 'Avena · Almendra'], bg: ['#3a2a1d', '#1d130c'], icon: 'leaf' },
    4: { titulo: 'Desayuno de Origen', sub: '07:30–12:00 · Franja Mañana', heroLines: ['Desayuno', 'de Origen'], heroSub: ['Café de origen', '& bollería recién horneada'], heroFoot: 'Admira Digital Signage · 8/8 Sync', bg: ['#24170f', '#0b1f17'], halo: ['#c98b45', '#5a3520'], icon: 'hero', hero: true },
    5: { titulo: 'Bollería & Horno', sub: 'Horneado cada mañana', items: ['Croissant Mantequilla', 'Napolitana Chocolate', 'Cinnamon Roll', 'Cheesecake Frutos Rojos', 'Carrot Cake'], bg: ['#efe3cc', '#d9c6a3'], icon: 'croissant', light: true },
    6: { titulo: 'Desayunos, Salados & Zumos', sub: 'Para empezar el día', items: ['Focaccias', 'Paninis', 'Wraps', 'Parfait Yogur & Granola', 'Zumos Prensados en Frío'], bg: ['#16352a', '#0a1c15'], icon: 'juice' },
  },
  tarde: {
    1: { titulo: 'Cold Brew & Nitro', sub: '12:00–20:00 · Hielo artesanal', items: ['Cold Brew Clásico', 'Cold Brew Nitro', 'Vanilla Sweet Cream', 'Cold Brew Tónica', 'Espresso Tonic'], bg: ['#16334a', '#0b1b2b'], accent: '#e8a855', icon: 'ice' },
    2: { titulo: 'Iced Latte & Frappés', sub: 'Franja Tarde · Cremosos', items: ['Iced Caramel Latte', 'Iced Mocha', 'Frappé Café', 'Frappé Matcha', 'Iced Chai Vainilla'], bg: ['#1e4158', '#0d2233'], accent: '#f0b869', icon: 'ice' },
    3: { titulo: 'Refreshers & Tés Helados', sub: 'Botánicos fríos', items: ['Hibisco & Frutos Rojos', 'Lima & Menta', 'Té Verde Melocotón', 'Té Negro Limón', 'Matcha Yuzu'], bg: ['#194950', '#0b262c'], accent: '#7ce0d3', icon: 'leaf' },
    4: { titulo: 'Tarde de Cold Brew', sub: '12:00–20:00 · Franja Tarde', heroLines: ['Tarde de', 'Cold Brew'], heroSub: ['Hielo artesanal', '& pausa de merienda'], heroFoot: 'Admira Digital Signage · 8/8 Sync', bg: ['#18354d', '#0c1a2a'], halo: ['#e39a42', '#265378'], accent: '#f0b869', icon: 'ice', hero: true },
    5: { titulo: 'Repostería & Meriendas', sub: 'Especial tarde', items: ['Cheesecake Frutos Rojos', 'Carrot Cake', 'Brownie Belga', 'Cookie Pepitas', 'Muffin Arándanos'], bg: ['#f2e6d5', '#dcc4a4'], accent: '#b86b24', icon: 'croissant', light: true },
    6: { titulo: 'Wraps, Ensaladas & Zumos', sub: 'Pausa de tarde', items: ['Wrap Pollo & Pesto', 'Focaccia Caprese', 'Panini Ibérico', 'Yogur & Granola', 'Zumo Verde Prensado'], bg: ['#3d2817', '#1f130b'], accent: '#e8a855', icon: 'juice' },
  },
  campana: {
    1: { titulo: 'Edición Reserva', sub: 'Takeover 8/8 · Cosecha Altura', items: ['Origen Etiopía', 'Origen Colombia', 'Tueste Ligero', 'Extracción Precisa', 'Solo Esta Temporada'], bg: ['#111316', '#060708'], accent: '#e8b85c', border: '#2ce090', icon: 'cup' },
    2: { titulo: 'Notas de Cacao & Avellana', sub: 'Takeover 8/8 · Perfil Sensorial', items: ['Espresso Reserva', 'Flat White Reserva', 'Cortado Intenso', 'Cold Brew Reserva', 'Maridaje Cacao 70%'], bg: ['#16120f', '#070605'], accent: '#e8b85c', border: '#e8b85c', icon: 'cup' },
    3: { titulo: 'Lanzamiento Digital', sub: 'Takeover 8/8 · Circuito Admira', items: ['Experiencia Inmersiva', 'Cartelería en Vivo', 'Cambio de Franja', 'Sincronía Total', 'Demo Alsea'], bg: ['#0c1a15', '#050b09'], accent: '#2ce090', border: '#2ce090', icon: 'leaf' },
    4: { titulo: 'TAKEOVER CIRCUITO', sub: '8/8 PANTALLAS SYNC · CAMPAÑA', heroLines: ['TAKEOVER', 'CIRCUITO'], heroSub: ['Edición Reserva · 8/8 Sync', 'Cosecha de Altura'], heroFoot: 'Admira Digital Signage · Sync 8/8', bg: ['#14110e', '#060708'], halo: ['#e8a94a', '#174f3b'], accent: '#2ce090', border: '#2ce090', icon: 'hero', hero: true },
    5: { titulo: 'Maridaje de Temporada', sub: 'Takeover 8/8 · Horno & Cacao', items: ['Croissant Reserva', 'Brownie Cacao 70%', 'Tartaleta Avellana', 'Cookie Caramelo', 'Selección del Día'], bg: ['#191410', '#090706'], accent: '#e8b85c', border: '#e8b85c', icon: 'croissant' },
    6: { titulo: 'Circuito Sincronizado', sub: 'Takeover 8/8 · Tiempo Real', items: ['6 Menú Boards Barra', 'Escaparate 2500 nits', 'Tótem Exterior IP65', 'Control Centralizado', 'Admira Signage'], bg: ['#0c1914', '#050a08'], accent: '#2ce090', border: '#2ce090', icon: 'juice' },
  },
};

const FACADE_SCREENS_BY_FRANJA = {
  manana: {
    win: {
      bg: ['#132f25', '#0b1e18', '#23160d'],
      halo: ['rgba(229, 173, 96, 0.85)', 'rgba(138, 84, 38, 0.42)'],
      border: 'rgba(222, 184, 112, 0.68)',
      accent: '#e5c17b',
      badge: 'BUENOS DÍAS · 07:30–12:00',
      h1: 'Tueste',
      h2: 'Recién Hecho',
      s1: 'Espresso de especialidad',
      s2: '& bollería recién horneada',
      foot: 'ADMIRA DIGITAL SIGNAGE · MAÑANA · 8/8 SYNC',
    },
    tot: {
      bg: ['#1b3d30', '#0d2019'],
      border: 'rgba(222, 184, 112, 0.60)',
      accent: '#e5c17b',
      badge: 'MENÚ MAÑANA · 07:30–12:00',
      h1: 'Coffee &',
      h2: 'Roastery',
      items: [
        ['ESPRESSO BAR', 'Tueste propio · Bebidas vegetales'],
        ['HORNO DE MAÑANA', 'Croissant · Bollería artesanal'],
        ['DESAYUNOS & ZUMOS', 'Focaccias · Zumos prensados'],
        ['SALA LOUNGE', 'Wi-Fi · Mesa comunal · Ambiente cálido'],
      ],
      foot: 'ADMIRA DIGITAL SIGNAGE · MAÑANA · 8/8 SYNC',
    },
  },
  tarde: {
    win: {
      bg: ['#15344c', '#0b1d2e', '#2a1d11'],
      halo: ['rgba(240, 176, 86, 0.88)', 'rgba(34, 90, 130, 0.48)'],
      border: 'rgba(124, 224, 211, 0.72)',
      accent: '#f0b869',
      badge: 'FRANJA TARDE · 12:00–20:00',
      h1: 'Refresca tu',
      h2: 'Tarde · Cold Brew',
      s1: 'Hielo artesanal, Iced Latte',
      s2: '& pausa de merienda',
      foot: 'ADMIRA DIGITAL SIGNAGE · TARDE · 8/8 SYNC',
    },
    tot: {
      bg: ['#183a54', '#0b1b2b'],
      border: 'rgba(124, 224, 211, 0.68)',
      accent: '#f0b869',
      badge: 'MENÚ TARDE · 12:00–20:00',
      h1: 'Cold Brew',
      h2: '& Merienda',
      items: [
        ['COLD BREW NITRO', 'Infusión en frío · Hielo artesanal'],
        ['ICED LATTE & FRAPPÉS', 'Caramel · Matcha · Cremosos'],
        ['REFRESHERS FRÍOS', 'Hibisco · Botánicos · Tés helados'],
        ['REPOSTERÍA & PAUSA', 'Cheesecake · Brownie · Wraps'],
      ],
      foot: 'ADMIRA DIGITAL SIGNAGE · TARDE · 8/8 SYNC',
    },
  },
  campana: {
    win: {
      bg: ['#111316', '#07080a', '#0c1b15'],
      halo: ['rgba(232, 169, 74, 0.92)', 'rgba(24, 96, 68, 0.55)'],
      border: '#2ce090',
      accent: '#2ce090',
      badge: 'TAKEOVER DIGITAL · 8/8 SYNC',
      h1: 'EDICIÓN',
      h2: 'RESERVA',
      s1: 'Cosecha de altura · Solo esta temporada',
      s2: 'Circuito sincronizado en tiempo real',
      foot: 'ADMIRA DIGITAL SIGNAGE · SYNC 8/8 · CAMPAÑA',
    },
    tot: {
      bg: ['#131518', '#060809'],
      border: '#2ce090',
      accent: '#e8b85c',
      badge: 'TAKEOVER DIGITAL · SYNC 8/8',
      h1: 'Edición',
      h2: 'Reserva',
      items: [
        ['COSECHA DE ALTURA', 'Origen Etiopía & Colombia · Tueste ligero'],
        ['NOTAS CACAO & AVELLANA', 'Perfil sensorial · Solo esta temporada'],
        ['MARIDAJE DE TEMPORADA', 'Horno & cacao 70% · Selección reserva'],
        ['CIRCUITO ADMIRA 8/8', 'Escaparate + Tótem + 6 Menú Boards'],
      ],
      foot: 'ADMIRA DIGITAL SIGNAGE · SYNC 8/8 · CAMPAÑA',
    },
  },
};

export function normalizeStarbucksFranja(mode) {
  return STARBUCKS_FRANJA_KEYS.includes(mode) ? mode : 'manana';
}

function drawIcon(g, kind, cx, cy, s, col) {
  g.strokeStyle = col;
  g.lineWidth = 4;
  g.lineCap = 'round';
  g.beginPath();
  if (kind === 'cup' || kind === 'hero') {
    g.moveTo(cx - s, cy - s * 0.6); g.lineTo(cx - s * 0.8, cy + s * 0.7); g.lineTo(cx + s * 0.8, cy + s * 0.7); g.lineTo(cx + s, cy - s * 0.6); g.closePath();
    g.moveTo(cx + s, cy - s * 0.2); g.arc(cx + s * 1.1, cy, s * 0.3, -Math.PI / 2, Math.PI / 2);
    g.moveTo(cx - s * 0.3, cy - s); g.quadraticCurveTo(cx - s * 0.1, cy - s * 1.4, cx - s * 0.3, cy - s * 1.8);
    g.moveTo(cx + s * 0.3, cy - s); g.quadraticCurveTo(cx + s * 0.5, cy - s * 1.4, cx + s * 0.3, cy - s * 1.8);
  } else if (kind === 'ice') {
    g.rect(cx - s * 0.7, cy - s, s * 1.4, s * 1.9);
    g.moveTo(cx - s * 0.4, cy - s * 0.3); g.lineTo(cx, cy - s * 0.6);
    g.moveTo(cx + s * 0.1, cy + s * 0.2); g.lineTo(cx + s * 0.4, cy - s * 0.1);
    g.moveTo(cx + s * 0.2, cy - s); g.lineTo(cx + s * 0.5, cy - s * 1.6);
  } else if (kind === 'leaf') {
    g.moveTo(cx, cy + s); g.quadraticCurveTo(cx - s * 1.2, cy, cx, cy - s); g.quadraticCurveTo(cx + s * 1.2, cy, cx, cy + s); g.lineTo(cx, cy - s * 0.7);
  } else if (kind === 'croissant') {
    g.arc(cx, cy + s * 0.4, s, Math.PI * 1.1, Math.PI * 1.9);
    g.moveTo(cx - s * 0.3, cy - s * 0.55); g.lineTo(cx - s * 0.15, cy + s * 0.1);
    g.moveTo(cx + s * 0.3, cy - s * 0.55); g.lineTo(cx + s * 0.15, cy + s * 0.1);
  } else {
    g.rect(cx - s * 0.55, cy - s * 0.6, s * 1.1, s * 1.6);
    g.moveTo(cx - s * 0.55, cy - s * 0.1); g.lineTo(cx + s * 0.55, cy - s * 0.1);
    g.moveTo(cx + s * 0.2, cy - s * 0.6); g.lineTo(cx + s * 0.5, cy - s * 1.3);
  }
  g.stroke();
}

function fitText(g, text, maxW, size, weight, family) {
  let s = size;
  do {
    g.font = weight + ' ' + s + 'px ' + family;
    s -= 1;
  } while (g.measureText && g.measureText(text).width > maxW && s > 12);
}

export function paintMenuBoard(g, width, height, boardNumber, franjaKey = 'manana') {
  if (!g) return false;
  const key = normalizeStarbucksFranja(franjaKey);
  const b = MENU_BOARDS_BY_FRANJA[key]?.[boardNumber];
  if (!b) return false;
  const franjaShort = STARBUCKS_FRANJA_PRESETS[key].short;
  g.save();
  g.scale(width / 512, height / 896);

  const grd = g.createLinearGradient?.(0, 0, 0, 896);
  if (grd?.addColorStop) { grd.addColorStop(0, b.bg[0]); grd.addColorStop(1, b.bg[1]); g.fillStyle = grd; } else { g.fillStyle = b.bg[0]; }
  g.fillRect(0, 0, 512, 896);

  const ink = b.light ? '#2b1d12' : '#f4ead8';
  const gold = b.accent || (b.light ? '#9a6b2c' : '#d9b46a');
  const borderCol = b.border || gold;
  const soft = b.light ? '#6a5440' : '#b9ad98';

  g.strokeStyle = borderCol;
  g.globalAlpha = b.border ? 0.85 : 0.55;
  g.lineWidth = b.border ? 4 : 2;
  g.strokeRect(22, 22, 468, 852);
  g.globalAlpha = 1;

  g.textAlign = 'center';
  g.fillStyle = gold;
  g.font = '700 18px Helvetica, Arial, sans-serif';
  g.fillText(b.sub.toUpperCase(), 256, 72);

  if (b.hero) {
    const rg = g.createRadialGradient?.(256, 330, 20, 256, 330, 235);
    if (rg?.addColorStop) { rg.addColorStop(0, b.halo[0]); rg.addColorStop(0.55, b.halo[1]); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; }
    g.fillRect(0, 100, 512, 460);
    if (b.border) {
      g.strokeStyle = b.border;
      g.lineWidth = 3;
      g.beginPath();
      g.arc(256, 340, 130, 0, Math.PI * 2);
      g.stroke();
    }
    drawIcon(g, b.icon, 256, 340, 68, '#fff2d6');
    g.fillStyle = ink;
    fitText(g, b.heroLines[0], 430, 50, '700', 'Georgia, serif');
    g.fillText(b.heroLines[0], 256, 596);
    fitText(g, b.heroLines[1], 430, 50, '700', 'Georgia, serif');
    g.fillText(b.heroLines[1], 256, 652);
    g.fillStyle = gold;
    g.font = '600 24px Helvetica, Arial, sans-serif';
    g.fillText(b.heroSub[0], 256, 710);
    g.fillText(b.heroSub[1], 256, 744);
    g.fillStyle = soft;
    g.font = '600 17px Helvetica, Arial, sans-serif';
    g.fillText(b.heroFoot, 256, 800);
  } else {
    drawIcon(g, b.icon, 256, 165, 40, gold);
    g.fillStyle = ink;
    const parts = b.titulo.split(' & ');
    const lines = parts.length === 2 ? [parts[0] + ' &', parts[1]] : [b.titulo];
    lines.forEach((l, i) => {
      fitText(g, l, 430, 40, '700', 'Georgia, serif');
      g.fillText(l, 256, (lines.length === 2 ? 280 : 300) + i * 46);
    });
    g.fillStyle = gold;
    g.fillRect(206, 352, 100, 3);
    g.textAlign = 'left';
    b.items.forEach((t, i) => {
      const y = 420 + i * 66;
      g.fillStyle = gold;
      g.beginPath();
      g.arc(70, y - 9, 5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = ink;
      fitText(g, t, 370, 27, '500', 'Helvetica, Arial, sans-serif');
      g.fillText(t, 92, y);
      g.fillStyle = soft;
      g.globalAlpha = 0.25;
      g.fillRect(92, y + 20, 350, 1);
      g.globalAlpha = 1;
    });
    g.textAlign = 'center';
  }
  g.fillStyle = soft;
  g.font = '600 14px Helvetica, Arial, sans-serif';
  g.fillText('PANTALLA ' + boardNumber + '/6 · ' + franjaShort, 256, 858);
  g.restore();
  return true;
}

export function paintFacadeDisplay(g, width, height, kind, franjaKey = 'manana') {
  if (!g) return false;
  const key = normalizeStarbucksFranja(franjaKey);
  const f = FACADE_SCREENS_BY_FRANJA[key];
  if (!f) return false;
  g.save();
  g.scale(width / 512, height / 896);
  if (kind === 'window') {
    const w = f.win;
    const grd = g.createLinearGradient(0, 0, 0, 896);
    grd.addColorStop(0, w.bg[0]);
    grd.addColorStop(0.5, w.bg[1]);
    grd.addColorStop(1, w.bg[2]);
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 896);

    const rg = g.createRadialGradient(256, 360, 24, 256, 360, 240);
    rg.addColorStop(0, w.halo[0]);
    rg.addColorStop(0.45, w.halo[1]);
    rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    g.fillStyle = rg;
    g.fillRect(0, 110, 512, 480);

    g.strokeStyle = w.border;
    g.lineWidth = key === 'campana' ? 5 : 3;
    g.strokeRect(24, 24, 464, 848);

    if (key === 'campana') {
      g.strokeStyle = '#2ce090';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(256, 355, 138, 0, Math.PI * 2);
      g.stroke();
    }

    g.textAlign = 'center';
    g.fillStyle = w.accent;
    g.font = '700 20px Helvetica, Arial, sans-serif';
    g.fillText(w.badge, 256, 80);

    g.strokeStyle = '#fff1d6';
    g.lineWidth = 6;
    g.lineCap = 'round';
    g.beginPath();
    if (key === 'tarde') {
      g.rect(198, 280, 116, 165);
      g.moveTo(222, 330); g.lineTo(256, 305);
      g.moveTo(256, 378); g.lineTo(290, 352);
      g.moveTo(276, 280); g.lineTo(306, 212);
    } else {
      g.moveTo(176, 325); g.lineTo(192, 435); g.lineTo(320, 435); g.lineTo(336, 325); g.closePath();
      g.moveTo(334, 345); g.arc(342, 375, 28, -Math.PI / 2, Math.PI / 2);
      g.moveTo(158, 452); g.lineTo(354, 452);
      g.moveTo(222, 294); g.quadraticCurveTo(238, 256, 220, 224);
      g.moveTo(256, 284); g.quadraticCurveTo(272, 244, 254, 210);
      g.moveTo(290, 294); g.quadraticCurveTo(306, 256, 288, 224);
    }
    g.stroke();

    g.fillStyle = '#faf2e4';
    g.font = '700 50px Georgia, serif';
    g.fillText(w.h1, 256, 560);
    g.font = '700 46px Georgia, serif';
    g.fillText(w.h2, 256, 620);

    g.fillStyle = w.accent;
    g.fillRect(196, 650, 120, 3);

    g.fillStyle = '#e6dbc6';
    g.font = '500 22px Helvetica, Arial, sans-serif';
    g.fillText(w.s1, 256, 698);
    g.fillText(w.s2, 256, 732);

    g.fillStyle = key === 'campana' ? 'rgba(44, 224, 144, 0.18)' : 'rgba(229, 193, 123, 0.16)';
    g.fillRect(42, 782, 428, 48);
    g.fillStyle = key === 'campana' ? '#7ef7be' : '#f2d394';
    g.font = '700 15px Helvetica, Arial, sans-serif';
    g.fillText(w.foot, 256, 812);
  } else {
    const t = f.tot;
    const grd = g.createLinearGradient(0, 0, 0, 896);
    grd.addColorStop(0, t.bg[0]);
    grd.addColorStop(1, t.bg[1]);
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 896);

    g.strokeStyle = t.border;
    g.lineWidth = key === 'campana' ? 5 : 3;
    g.strokeRect(24, 24, 464, 848);

    g.textAlign = 'center';
    g.fillStyle = key === 'campana' ? '#2ce090' : t.accent;
    g.font = '700 20px Helvetica, Arial, sans-serif';
    g.fillText(t.badge, 256, 86);

    g.fillStyle = '#faf2e4';
    g.font = '700 48px Georgia, serif';
    g.fillText(t.h1, 256, 182);
    g.fillText(t.h2, 256, 240);

    g.fillStyle = t.accent;
    g.fillRect(186, 270, 140, 3);

    t.items.forEach(([title, sub], i) => {
      const y = 354 + i * 102;
      g.fillStyle = 'rgba(255, 245, 224, 0.08)';
      g.fillRect(50, y - 34, 412, 78);
      g.fillStyle = t.accent;
      g.font = '700 21px Helvetica, Arial, sans-serif';
      g.fillText(title, 256, y - 4);
      g.fillStyle = '#e4dac9';
      g.font = '400 18px Helvetica, Arial, sans-serif';
      g.fillText(sub, 256, y + 26);
    });

    g.fillStyle = key === 'campana' ? '#7ef7be' : '#d5c6ac';
    g.font = '600 14px Helvetica, Arial, sans-serif';
    g.fillText(t.foot, 256, 838);
  }
  g.restore();
  return true;
}

export function createStarbucksFranjaController({
  THREE,
  scene,
  lights,
  groundMaterial,
  getExterior = () => null,
  getDimensions = () => ({ cols: 14, rows: 8 }),
  canvasFactory = () => (typeof document !== 'undefined' ? document.createElement('canvas') : null),
}) {
  let franja = 'manana';
  let active = false;
  let wallScreensEnabled = false;
  let disposed = false;
  let lastStepMs = null;

  const ownedResources = new Set();
  const own = (res) => { if (res) ownedResources.add(res); return res; };
  const releaseOwned = () => {
    for (const res of ownedResources) { try { res.dispose?.(); } catch {} }
    ownedResources.clear();
  };

  let pendantMats = [];
  let signMats = [];
  let spotMats = [];
  let windowScreen = null; // { mat, canvas, ctx, tex }
  let totemScreen = null;  // { mat, canvas, ctx, tex }
  const paintedWallBoards = new Map(); // surfaceId -> franjaKey

  const bgColor = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.bg);
  const groundColor = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.ground);
  const targetSunColor = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.sunColor);
  const targetHemiSky = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.hemiSky);
  const targetHemiGround = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.hemiGround);
  const targetFillColor = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.fillColor);
  const targetRimColor = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.rimColor);
  const targetBgColor = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.bg);
  const targetGroundColor = new THREE.Color(STARBUCKS_FRANJA_PRESETS.manana.ground);
  const targetSunPos = new THREE.Vector3(4.2, 13, 12);

  let current = {
    exposure: STARBUCKS_FRANJA_PRESETS.manana.exposure,
    pendants: STARBUCKS_FRANJA_PRESETS.manana.pendants,
    sign: STARBUCKS_FRANJA_PRESETS.manana.sign,
    spotlights: STARBUCKS_FRANJA_PRESETS.manana.spotlights,
    emissiveWin: STARBUCKS_FRANJA_PRESETS.manana.emissiveWin,
    emissiveTot: STARBUCKS_FRANJA_PRESETS.manana.emissiveTot,
  };
  let target = { ...STARBUCKS_FRANJA_PRESETS.manana };

  function computeSunPos(mode) {
    const { cols = 14, rows = 8 } = getDimensions() || {};
    if (mode === 'tarde') return targetSunPos.set(cols + 7, 7.5, rows + 6);
    if (mode === 'campana') return targetSunPos.set(cols * 0.4, 9, rows + 5);
    return targetSunPos.set(cols * 0.3, 13, rows + 4);
  }

  function applyTargets(mode) {
    const p = STARBUCKS_FRANJA_PRESETS[mode];
    target = p;
    targetSunColor.set(p.sunColor);
    targetHemiSky.set(p.hemiSky);
    targetHemiGround.set(p.hemiGround);
    targetFillColor.set(p.fillColor);
    targetRimColor.set(p.rimColor);
    targetBgColor.set(p.bg);
    targetGroundColor.set(p.ground);
    computeSunPos(mode);
  }

  function applyMaterialEmissives() {
    for (const m of pendantMats) m.emissiveIntensity = current.pendants;
    for (const m of signMats) m.emissiveIntensity = current.sign;
    for (const m of spotMats) m.emissiveIntensity = current.spotlights;
    if (windowScreen?.mat) windowScreen.mat.emissiveIntensity = current.emissiveWin;
    if (totemScreen?.mat) totemScreen.mat.emissiveIntensity = current.emissiveTot;
  }

  function snapLights() {
    const p = target;
    lights.sun.color.copy(targetSunColor);
    lights.sun.intensity = p.sunIntensity;
    lights.sun.position.copy(targetSunPos);
    lights.hemisphere.color.copy(targetHemiSky);
    lights.hemisphere.groundColor.copy(targetHemiGround);
    lights.hemisphere.intensity = p.hemiIntensity;
    lights.fill.color.copy(targetFillColor);
    lights.fill.intensity = p.fillIntensity;
    lights.rim.color.copy(targetRimColor);
    lights.rim.intensity = p.rimIntensity;
    bgColor.copy(targetBgColor);
    groundColor.copy(targetGroundColor);
    scene.background = bgColor;
    if (groundMaterial) groundMaterial.color.copy(groundColor);
    current = {
      exposure: p.exposure,
      pendants: p.pendants,
      sign: p.sign,
      spotlights: p.spotlights,
      emissiveWin: p.emissiveWin,
      emissiveTot: p.emissiveTot,
    };
    applyMaterialEmissives();
  }

  function paintFacadeEntry(entry, kind) {
    if (!entry?.ctx) return;
    paintFacadeDisplay(entry.ctx, 512, 896, kind, franja);
    if (entry.tex) entry.tex.needsUpdate = true;
  }

  function bindFacadeScreen(node, kind) {
    if (!node) return null;
    let entry = null;
    node.traverse((o) => {
      if (entry || !o.isMesh || !o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const idx = mats.findIndex((m) => m && m.emissiveMap);
      if (idx === -1) return;
      const cloned = own(mats[idx].clone());
      if (Array.isArray(o.material)) {
        const next = [...mats];
        next[idx] = cloned;
        o.material = next;
      } else {
        o.material = cloned;
      }
      const canvas = canvasFactory();
      const ctx = canvas?.getContext?.('2d') || null;
      let tex = null;
      if (canvas && ctx) {
        canvas.width = 512;
        canvas.height = 896;
        tex = own(new THREE.CanvasTexture(canvas));
        if ('SRGBColorSpace' in THREE) tex.colorSpace = THREE.SRGBColorSpace;
        tex.flipY = true;
        cloned.map = tex;
        cloned.emissiveMap = tex;
        cloned.needsUpdate = true;
      }
      entry = { mat: cloned, canvas, ctx, tex };
    });
    if (entry) {
      paintFacadeEntry(entry, kind);
      entry.mat.emissiveIntensity = kind === 'window' ? current.emissiveWin : current.emissiveTot;
    }
    return entry;
  }

  function resetBindings() {
    pendantMats = [];
    signMats = [];
    spotMats = [];
    windowScreen = null;
    totemScreen = null;
    wallScreensEnabled = false;
    paintedWallBoards.clear();
    releaseOwned();
  }

  function bindSala(asset) {
    if (disposed || !asset) return;
    pendantMats = [];
    const group = asset.getObjectByName?.('SBX021-SAL-11') || asset;
    group.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m, idx) => {
        if (!m || !m.emissive) return;
        const isWarmBulb = m.emissiveIntensity > 1 || (m.emissive.r > 0.7 && m.emissive.g > 0.4);
        if (!isWarmBulb) return;
        const cloned = own(m.clone());
        if (Array.isArray(o.material)) {
          const next = [...mats];
          next[idx] = cloned;
          o.material = next;
        } else {
          o.material = cloned;
        }
        cloned.emissiveIntensity = current.pendants;
        pendantMats.push(cloned);
      });
    });
  }

  function bindFachada(asset) {
    if (disposed || !asset) return;
    signMats = [];
    spotMats = [];
    windowScreen = bindFacadeScreen(asset.getObjectByName?.('SBX021-FAC-01'), 'window');
    totemScreen = bindFacadeScreen(asset.getObjectByName?.('SBX021-FAC-02'), 'totem');
    if (windowScreen || totemScreen) wallScreensEnabled = true;

    const signNode = asset.getObjectByName?.('SBX021-FAC-03');
    signNode?.traverse?.((o) => {
      if (!o.isMesh || !o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m, idx) => {
        if (!m || !m.emissiveMap) return;
        const cloned = own(m.clone());
        if (Array.isArray(o.material)) {
          const next = [...mats];
          next[idx] = cloned;
          o.material = next;
        } else {
          o.material = cloned;
        }
        cloned.emissiveIntensity = current.sign;
        signMats.push(cloned);
      });
    });

    const spotNode = asset.getObjectByName?.('SBX021-FAC-04');
    spotNode?.traverse?.((o) => {
      if (!o.isMesh || !o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m, idx) => {
        if (!m || !m.emissive || m.emissiveMap) return;
        if (m.emissiveIntensity > 1 || (m.emissive.r > 0.7 && m.emissive.g > 0.4)) {
          const cloned = own(m.clone());
          if (Array.isArray(o.material)) {
            const next = [...mats];
            next[idx] = cloned;
            o.material = next;
          } else {
            o.material = cloned;
          }
          cloned.emissiveIntensity = current.spotlights;
          spotMats.push(cloned);
        }
      });
    });
  }

  function setActive(nextActive) {
    const next = Boolean(nextActive);
    if (active === next) return;
    active = next;
    lastStepMs = null;
    if (active) {
      applyTargets(franja);
      getExterior()?.setLighting?.(target.exteriorMode);
      snapLights();
    } else {
      resetBindings();
    }
  }

  function setFranja(mode, { instant = false } = {}) {
    if (disposed) return franja;
    const next = normalizeStarbucksFranja(mode);
    franja = next;
    if (!active) return franja;
    wallScreensEnabled = true;
    applyTargets(next);
    getExterior()?.setLighting?.(target.exteriorMode);
    paintFacadeEntry(windowScreen, 'window');
    paintFacadeEntry(totemScreen, 'totem');
    paintedWallBoards.clear();
    if (instant) snapLights();
    return franja;
  }

  function step(timeMs) {
    if (disposed || !active) return;
    const now = Number.isFinite(timeMs) ? timeMs : 0;
    const dt = lastStepMs === null ? 0.016 : Math.max(0, Math.min(0.1, (now - lastStepMs) / 1000));
    lastStepMs = now;
    const a = 1 - Math.exp(-dt / 0.38);

    lights.sun.color.lerp(targetSunColor, a);
    lights.sun.intensity += (target.sunIntensity - lights.sun.intensity) * a;
    lights.sun.position.lerp(targetSunPos, a);

    lights.hemisphere.color.lerp(targetHemiSky, a);
    lights.hemisphere.groundColor.lerp(targetHemiGround, a);
    lights.hemisphere.intensity += (target.hemiIntensity - lights.hemisphere.intensity) * a;

    lights.fill.color.lerp(targetFillColor, a);
    lights.fill.intensity += (target.fillIntensity - lights.fill.intensity) * a;

    lights.rim.color.lerp(targetRimColor, a);
    lights.rim.intensity += (target.rimIntensity - lights.rim.intensity) * a;

    bgColor.lerp(targetBgColor, a);
    groundColor.lerp(targetGroundColor, a);
    scene.background = bgColor;
    if (groundMaterial) groundMaterial.color.copy(groundColor);

    current.exposure += (target.exposure - current.exposure) * a;
    current.pendants += (target.pendants - current.pendants) * a;
    current.sign += (target.sign - current.sign) * a;
    current.spotlights += (target.spotlights - current.spotlights) * a;
    current.emissiveWin += (target.emissiveWin - current.emissiveWin) * a;
    current.emissiveTot += (target.emissiveTot - current.emissiveTot) * a;
    applyMaterialEmissives();
  }

  function paintWallScreen(ctx, width, height, surfaceId) {
    if (!active || !wallScreensEnabled) return null;
    const boardNumber = STARBUCKS_WALL_BOARD_MAP[surfaceId];
    if (!boardNumber) return null;
    if (paintedWallBoards.get(surfaceId) === franja) return 'cached';
    const ok = paintMenuBoard(ctx, width, height, boardNumber, franja);
    if (ok) paintedWallBoards.set(surfaceId, franja);
    return ok ? 'painted' : null;
  }

  function getState() {
    const wallIds = Object.keys(STARBUCKS_WALL_BOARD_MAP);
    const hasWin = Boolean(windowScreen);
    const hasTot = Boolean(totemScreen);
    return {
      active,
      franja,
      syncedScreens: wallIds.length + (hasWin ? 1 : 0) + (hasTot ? 1 : 0),
      screens: {
        wall: wallIds,
        window: hasWin,
        totem: hasTot,
      },
      pendantCount: pendantMats.length,
      signCount: signMats.length,
      spotlightCount: spotMats.length,
      lighting: {
        key: Number(lights.sun.intensity.toFixed(3)),
        hemi: Number(lights.hemisphere.intensity.toFixed(3)),
        fill: Number(lights.fill.intensity.toFixed(3)),
        rim: Number(lights.rim.intensity.toFixed(3)),
        exposure: Number(current.exposure.toFixed(3)),
        pendants: Number(current.pendants.toFixed(3)),
        sign: Number(current.sign.toFixed(3)),
        bg: '#' + bgColor.getHexString(),
      },
    };
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    active = false;
    resetBindings();
  }

  return {
    get active() { return active; },
    get franja() { return franja; },
    get exposure() { return current.exposure; },
    get bgHex() { return '#' + bgColor.getHexString(); },
    setActive,
    setFranja,
    step,
    bindSala,
    bindFachada,
    resetBindings,
    paintWallScreen,
    getState,
    dispose,
  };
}
