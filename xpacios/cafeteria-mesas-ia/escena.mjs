// Escena 3D de la Cafetería · Mesas IA: reutiliza el GLB de la Cafebrería y el
// visor común de XpaceOS, y añade anillos, cámara, cono de escaneo y personas.
import * as T from '../../admira-xp/scripts/premium-three.mjs';
import { GLTFLoader } from '../../admira-xp/scripts/vendor/GLTFLoader.mjs';
import { createLifeRenderer } from '../../admira-xp/scripts/life-renderer.mjs?v=windows-menu-1';
import { createLifeScene } from '../../admira-xp/scripts/life-scene.mjs?v=actor-collision-20261004-1';
import { groundCafe } from '../cafebreria/grounding.mjs?v=cafe-grounding-1';
import { TABLES, COLORS, VENUE } from './guion.mjs?v=mesas-2';

const GLB = '/inventario/cafebreria/scene.glb', INV = '/inventario/cafebreria/scene.inventory.json';
export const CAM = Object.freeze({ x: 1.45, y: 2.85, z: 1.45 });

const box = o => new T.Box3().setFromObject(o);
const center = o => box(o).getCenter(new T.Vector3());

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255,255,255,.10)'); grad.addColorStop(.55, 'rgba(255,255,255,.16)');
  grad.addColorStop(.74, 'rgba(255,255,255,.55)'); grad.addColorStop(.80, 'rgba(255,255,255,1)');
  grad.addColorStop(.85, 'rgba(255,255,255,.6)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; return tex;
}
function coneTexture() {
  const c = document.createElement('canvas'); c.width = 4; c.height = 128;
  const g = c.getContext('2d'), grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(.5, 'rgba(255,255,255,.55)'); grad.addColorStop(1, 'rgba(255,255,255,.12)');
  g.fillStyle = grad; g.fillRect(0, 0, 4, 128);
  return new T.CanvasTexture(c);
}

// Personas sencillas en el estilo del visor común (mismas proporciones y pivotes).
const CLOTH = ['#d9644a', '#3f7fbf', '#e2b23c', '#7a5aa6', '#3f9c8a', '#e58aa8', '#f0efe8', '#56677a', '#c9772f'];
const SKIN = ['#f1c9a5', '#d9a27a', '#a86f4c', '#7a4b32', '#e8b892'];
const HAIR = ['#3c3028', '#69432c', '#b17e47', '#272e30'];
const PANTS = ['#344651', '#625649', '#66746b', '#333d3d'];
function hash(s) { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }

function peopleFactory() {
  const mats = new Map(), mat = c => { if (!mats.has(c)) mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: .9 })); return mats.get(c); };
  const G = { sph: new T.SphereGeometry(1, 14, 10), box: new T.BoxGeometry(1, 1, 1), cyl: new T.CylinderGeometry(1, 1, 1, 12), cap: new T.CapsuleGeometry(1, 1.4, 4, 10) };
  const add = (p, g, c, x, y, z, sx, sy, sz) => { const m = new T.Mesh(G[g], mat(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; p.add(m); return m; };
  const grp = (p, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
  function make(id, staff) {
    const h = hash(id), cloth = staff ? '#1f2a2e' : CLOTH[h % CLOTH.length], skin = SKIN[(h >> 3) % SKIN.length], hair = HAIR[(h >> 5) % 4], pants = staff ? '#22262a' : PANTS[(h >> 7) % 4];
    const root = new T.Group(), body = grp(root), legs = [], arms = [];
    for (const s of [-1, 1]) {
      const hip = grp(body, s * .108, .68, 0); add(hip, 'cap', pants, 0, -.15, 0, .075, .12, .078);
      const knee = grp(hip, 0, -.31, 0); add(knee, 'cap', pants, 0, -.14, 0, .064, .11, .066); add(knee, 'box', '#efe6d2', 0, -.32, .05, .14, .09, .25);
      hip.userData.knee = knee; legs.push(hip);
      const sh = grp(body, s * .25, 1.14, 0); add(sh, 'cap', cloth, 0, -.1, 0, .07, .085, .075);
      const el = grp(sh, 0, -.21, 0); add(el, 'cap', skin, 0, -.09, 0, .052, .075, .055); add(el, 'sph', skin, 0, -.21, 0, .06, .07, .055);
      sh.userData.elbow = el; sh.userData.side = s; arms.push(sh);
    }
    add(body, 'box', cloth, 0, .95, 0, .41, .48, .265); add(body, 'sph', pants, 0, .745, 0, .19, .107, .13);
    if (staff) add(body, 'box', '#c9a65d', 0, .78, .14, .32, .62, .03);
    add(body, 'cyl', skin, 0, 1.23, 0, .075, .16, .075);
    const head = grp(body, 0, 1.424, 0);
    add(head, 'sph', skin, 0, 0, 0, .179, .217, .163);
    for (const s of [-1, 1]) add(head, 'sph', '#1b1b1b', s * .06, .02, .155, .018, .024, .012);
    add(head, 'sph', hair, 0, .07, -.035, .19, .17, .165);
    if ((h >> 9) % 2) add(head, 'sph', hair, 0, -.08, -.12, .17, .22, .09);
    const tray = grp(body, 0, 1.0, .42); add(tray, 'cyl', '#b9bec2', 0, 0, 0, .24, .025, .24); add(tray, 'cyl', '#fff', .07, .06, 0, .05, .1, .05); add(tray, 'cyl', '#fff', -.08, .06, .03, .05, .1, .05);
    root.scale.setScalar(.93);
    return { root, body, legs, arms, head, tray, seed: (h % 100) / 10 };
  }
  return { make, G, mat };
}

function pose(p, a, time) {
  const k = time + p.seed;
  p.root.position.set(a.x, .025, a.z); p.root.rotation.y = a.face;
  p.body.position.set(0, 0, 0); p.body.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0);
  p.tray.visible = !!a.tray; p.arms[0].scale.setScalar(1);
  for (const l of p.legs) { l.rotation.set(0, 0, 0); l.userData.knee.rotation.set(0, 0, 0); }
  for (const r of p.arms) { r.rotation.set(0, 0, r.userData.side * .08); r.userData.elbow.rotation.set(0, 0, 0); }
  if (a.pose === 'sit') {
    p.body.position.y = (a.seat + .06) / .93 - .68; p.body.position.z = -.04;
    for (const l of p.legs) { l.rotation.x = -Math.PI / 2; l.userData.knee.rotation.x = Math.PI / 2; }
    p.arms.forEach((r, i) => { r.rotation.x = -.55 + Math.sin(k * 1.7 + i * 2) * .12; r.userData.elbow.rotation.x = -.95; });
    p.head.rotation.y = Math.sin(k * .9) * .25;
    p.arms[0].scale.setScalar(a.hand ? 1.25 : 1);
    if (a.hand) { const r = p.arms[0]; r.rotation.set(0, 0, -2.7 - Math.sin(time * 9) * .2); r.userData.elbow.rotation.set(0, 0, -.1); }
  } else if (a.pose === 'walk') {
    const s = Math.sin(k * 11);
    p.legs[0].rotation.x = s * .55; p.legs[1].rotation.x = -s * .55;
    p.legs[0].userData.knee.rotation.x = Math.max(0, -s) * .6; p.legs[1].userData.knee.rotation.x = Math.max(0, s) * .6;
    p.arms[0].rotation.x = -s * .45; p.arms[1].rotation.x = s * .45;
    p.body.position.y = Math.abs(s) * .03;
  } else if (a.pose === 'work' || a.pose === 'clean') {
    const f = a.pose === 'clean' ? 10 : 3;
    p.body.rotation.x = a.pose === 'clean' ? .22 : .04;
    p.arms.forEach((r, i) => { r.rotation.x = -.8 + Math.sin(k * f + i * 3) * .25; r.userData.elbow.rotation.x = -.5; });
  } else {
    p.head.rotation.y = Math.sin(k * .8) * .4; p.body.rotation.z = Math.sin(k * 1.3) * .02;
  }
  if (a.tray) { p.arms[1].rotation.x = -.3; p.arms[1].userData.elbow.rotation.x = -1.3; }
}

export async function createScene({ canvas, signal }) {
  const [r, m] = await Promise.all([fetch(GLB, { signal }), fetch(INV, { signal })]);
  if (!r.ok || !m.ok) throw Error('Escena no disponible');
  const [bytes, manifest] = await Promise.all([r.arrayBuffer(), m.json()]);
  const digest = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(n => n.toString(16).padStart(2, '0')).join('');
  if (!manifest.glbSha256.includes(digest)) throw Error('La escena no coincide con su inventario');
  const gltf = await new GLTFLoader().parseAsync(bytes, location.origin + GLB), root = gltf.scene, nodes = new Map();
  root.traverse(n => { const i = gltf.parser.associations.get(n)?.nodes; if (i !== undefined) nodes.set(i, n); if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; } });
  const grounding = groundCafe(root, nodes, manifest);
  const byId = new Map(manifest.items.map(it => [it.id, nodes.get(it.node)]));
  for (const it of manifest.items) if (it.presentationExcluded && byId.get(it.id)) byId.get(it.id).visible = false;
  // Sin sensores de techo: la propuesta usa solo la cámara de seguridad.
  for (const id of ['S1', 'S2', 'S3', 'W1', 'G1', 'A1', 'lampara-4']) { const o = byId.get(id); if (o) o.visible = false; }

  // Redistribución propia de este local (no toca la Cafebrería ni su distribución guardada).
  const layer = new T.Group(); layer.name = 'mesas-ia';
  const moves = [];
  for (const tb of TABLES) {
    if (tb.lounge) continue;
    const src = byId.get(tb.src), c = center(src);
    [tb.src, ...tb.chairs].forEach(id => {
      const o = byId.get(id); let target = o;
      if (tb.clone) { o.updateMatrixWorld(true); target = o.clone(true); o.matrixWorld.decompose(target.position, target.quaternion, target.scale); layer.add(target); }
      moves.push([target, tb.x - c.x, tb.z - c.z]);
    });
  }
  for (const [o, dx, dz] of moves) { if (o.parent !== layer) layer.attach(o); o.position.x += dx; o.position.z += dz; }
  const plant = byId.get('planta-2'); if (plant) { layer.attach(plant); plant.visible = false; }

  // Anillos
  const glow = glowTexture(), plane = new T.PlaneGeometry(2, 2), ringG = new T.RingGeometry(.95, 1, 72);
  const rings = new Map();
  for (const tb of TABLES) {
    const g = new T.Group(); g.position.set(tb.x, .05, tb.z); layer.add(g);
    const halo = new T.Mesh(plane, new T.MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false, toneMapped: false }));
    halo.rotation.x = -Math.PI / 2; halo.scale.setScalar(tb.r * 1.22); halo.renderOrder = 2;
    const core = new T.Mesh(ringG, new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }));
    core.rotation.x = -Math.PI / 2; core.scale.setScalar(tb.r); core.position.y = .005; core.renderOrder = 3;
    const pulse = new T.Mesh(ringG, new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }));
    pulse.rotation.x = -Math.PI / 2; pulse.renderOrder = 3;
    g.add(halo, core, pulse); rings.set(tb.n, { g, halo, core, pulse, r: tb.r });
  }

  // Vajilla
  const pf = peopleFactory(), dishes = new Map();
  for (const tb of TABLES) {
    const g = new T.Group(); g.position.set(tb.x, tb.top, tb.lounge ? 2.6 : tb.z); layer.add(g);
    const put = (c, x, y, z, rr, h) => { const mm = new T.Mesh(pf.G.cyl, pf.mat(c)); mm.position.set(x, y, z); mm.scale.set(rr, h, rr); g.add(mm); };
    for (const s of [-1, 1]) { put('#ffffff', s * .17, .012, .06 * s, .11, .02); put('#c98a3c', s * .17, .035, .06 * s, .055, .03); put('#f4f1ea', s * .08, .05, -.18 * s, .045, .09); put('#5a3420', s * .08, .097, -.18 * s, .036, .005); }
    dishes.set(tb.n, g);
  }

  // Cámara domo en la esquina del techo y cono de escaneo
  const cam = new T.Group(); cam.position.set(CAM.x, CAM.y, CAM.z); layer.add(cam);
  const white = new T.MeshStandardMaterial({ color: '#f2f2ee', roughness: .5 }), dark = new T.MeshStandardMaterial({ color: '#15181c', roughness: .25 });
  const arm = new T.Mesh(new T.BoxGeometry(.08, .08, .62), white); arm.position.set(-.2, .16, -.2); arm.rotation.y = Math.PI / 4;
  const base = new T.Mesh(new T.CylinderGeometry(.24, .26, .14, 24), white); base.position.y = .1;
  const dome = new T.Mesh(new T.SphereGeometry(.23, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), dark); dome.position.y = .04;
  const led = new T.Mesh(new T.SphereGeometry(.035, 10, 8), new T.MeshBasicMaterial({ color: '#ff3030', toneMapped: false })); led.position.set(.17, .1, .17);
  const lens = new T.Mesh(new T.SphereGeometry(.07, 12, 8), new T.MeshBasicMaterial({ color: '#4aa8ff', toneMapped: false })); lens.position.set(.11, -.07, .11);
  cam.add(arm, base, dome, led, lens); cam.scale.setScalar(1.2);
  const camHalo = new T.Mesh(ringG, new T.MeshBasicMaterial({ color: '#3aa0ff', transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: T.DoubleSide }));
  camHalo.rotation.x = -Math.PI / 2; camHalo.position.set(CAM.x, CAM.y, CAM.z); camHalo.renderOrder = 20; layer.add(camHalo);

  const L = 8.8, R = 3.3, coneG = new T.ConeGeometry(R, L, 48, 1, true); coneG.translate(0, -L / 2, 0);
  const cone = new T.Group(); cone.position.set(CAM.x, CAM.y - .1, CAM.z); layer.add(cone);
  const coneMat = new T.MeshBasicMaterial({ color: '#2f8cff', alphaMap: coneTexture(), transparent: true, opacity: .32, depthWrite: false, side: T.DoubleSide, toneMapped: false });
  const coneMesh = new T.Mesh(coneG, coneMat); coneMesh.renderOrder = 10; cone.add(coneMesh);
  const scan = new T.Mesh(new T.RingGeometry(.93, 1, 64), new T.MeshBasicMaterial({ color: '#7cc4ff', transparent: true, opacity: .7, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
  scan.rotation.x = -Math.PI / 2; scan.renderOrder = 11; cone.add(scan);
  const down = new T.Vector3(0, -1, 0), aim = new T.Vector3();

  const people = new Map(), crowd = new T.Group(); layer.add(crowd);

  const { size } = grounding;
  const snapshot = { roomId: VENUE.slug, cols: size.x, rows: size.z, active: true, imported: true, layout: [], colliders: [], hardness: { fixed: [] }, footprints: {}, wallHeight: size.y, actors: [], moving: true };
  const viewer = createLifeRenderer({ canvas, snapshot, stockCamera: true, sceneFactory: (snap, options) => {
    const s = createLifeScene({ ...snap, ...grounding.street, layout: [] }, { ...options, inventory: true, surroundings: true, exteriorY: .44 });
    grounding.placeStreet(s.scene); s.world.add(root); s.world.add(layer);
    return s;
  } });
  viewer.preset('home');

  function apply(st, time) {
    for (const tb of st.tables) {
      const rg = rings.get(tb.n), col = COLORS[tb.state];
      rg.halo.material.color.set(col); rg.core.material.color.set(col); rg.pulse.material.color.set(col);
      const urgent = tb.timer === 0 || tb.state === 'recoger' || tb.predict?.first;
      rg.halo.material.opacity = .8 + Math.sin(time * 2.4 + tb.n) * .12;
      rg.pulse.visible = !!urgent;
      if (urgent) { const k = (time * .9) % 1; rg.pulse.scale.setScalar(rg.r * (1 + k * .35)); rg.pulse.material.opacity = .9 * (1 - k); }
      dishes.get(tb.n).visible = tb.dishes;
    }
    const seen = new Set();
    for (const a of st.actors) {
      let p = people.get(a.id); if (!p) { p = pf.make(a.id, a.staff); people.set(a.id, p); crowd.add(p.root); }
      p.root.visible = true; seen.add(a.id); pose(p, a, time);
    }
    for (const [id, p] of people) if (!seen.has(id)) p.root.visible = false;
    const sweep = Math.sin(time * .7);
    aim.set(7.2 + sweep * 1.2 - CAM.x, -CAM.y + .5, 6.3 - sweep * .8 - CAM.z).normalize();
    cone.quaternion.setFromUnitVectors(down, aim);
    const strong = st.step === 'resumen' || st.cameraFocus;
    coneMat.opacity = strong ? .3 : .13;
    const k = (time * .45) % 1; scan.position.y = -L * (.1 + k * .85); scan.scale.setScalar(R * (.1 + k * .85)); scan.material.opacity = (strong ? .75 : .35) * (1 - k);
    led.visible = (time % 1.2) < .8;
    camHalo.visible = st.cameraFocus; const q = (time * .8) % 1; camHalo.scale.setScalar(.35 + q * .6); camHalo.material.opacity = 1 - q;
  }

  const home = instant => viewer.focusTarget({ box: [1, 0, 1, 12, 3.2, 8.5], angle: Math.PI / 4, elevation: .72, margin: 1.2, panYOffset: -.55 }, { instant, durationMs: 900 });
  return { viewer, apply, home, setCone: on => { cone.visible = on; } };
}
