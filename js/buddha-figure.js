// The 3D figure of the laughing Buddha: mesh, skeleton, materials and light.
import * as THREE from '../lib/three.module.min.js';
import { PARTS, BONES, DATA } from './buddha-model.js';

// [colour, colour of the shaded folds, roughness, extra]
const GOLD = { metalness: 0.82, clearcoat: 0.5, clearcoatRoughness: 0.25 };
const LOOK = {
  skin: ['#f3bd92', '#a4452a', 0.5, { clearcoat: 0.18, clearcoatRoughness: 0.5, sheen: 0.6, sheenColor: '#ffb199', sheenRoughness: 0.6 }],
  robe: ['#f7a41c', '#8a3200', 0.72, { sheen: 1, sheenColor: '#ffe09a', sheenRoughness: 0.45, side: THREE.DoubleSide }],
  skirt: ['#f7a41c', '#8a3200', 0.72, { sheen: 1, sheenColor: '#ffe09a', sheenRoughness: 0.45, side: THREE.DoubleSide }],
  hem: ['#ffcf5c', '#a35a08', 0.34, GOLD],
  collar: ['#fff3dc', '#c08a5c', 0.7, { sheen: 0.6, sheenColor: '#ffffff', sheenRoughness: 0.5 }],
  mantle: ['#cf1420', '#4a0309', 0.56, { sheen: 1, sheenColor: '#ff8a78', sheenRoughness: 0.42 }],
  border: ['#ffcf5c', '#a35a08', 0.32, GOLD],
  crown: ['#ffd366', '#a8600c', 0.27, GOLD],
  crown2: ['#fff6ea', '#e8877a', 0.4, { clearcoat: 0.6, clearcoatRoughness: 0.3 }],
  cap: ['#c4121e', '#4a0309', 0.6, { sheen: 1, sheenColor: '#ff8a78', sheenRoughness: 0.45 }],
  gem: ['#e01526', '#7a0510', 0.08, { clearcoat: 1, clearcoatRoughness: 0.05 }],
  dark: ['#3a2016', '#3a2016', 0.7, {}],
  lips: ['#e39079', '#b85a48', 0.42, { clearcoat: 0.35, clearcoatRoughness: 0.4 }],
  brow: ['#4a2a1c', '#4a2a1c', 0.8, {}],
  mouth: ['#7a1a1e', '#4a0a10', 0.7, {}],
  tongue: ['#e0686a', '#a03038', 0.4, {}],
  urna: ['#ffd366', '#ffd366', 0.25, GOLD],
};

function unpack() {
  const s = atob(DATA), b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return b.buffer;
}

function studio(renderer) { // soft boxes around the figure, red light from the page below
  const room = new THREE.Scene();
  const add = (color, power, w, h, x, y, z) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  };
  room.background = new THREE.Color('#5b2420');
  add('#fff4e6', 7, 5, 5, -5, 6, 5);
  add('#ffffff', 2.6, 3, 7, 7, 2, 3);
  add('#ffd9c0', 3.2, 7, 2.4, 0, 8, -2);
  add('#ff5a48', 0.55, 12, 12, 0, -6, 0);
  add('#ffb48a', 2.2, 3, 6, -6, 1, -6);
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(room, 0.03).texture;
  pm.dispose();
  return t;
}

// Prayer beads in the right hand: a loop of beads that swings on its own.
function createMala(THREE, body, bones) {
  const N = 21, R = 0.047, GAP = 0.084, GRIP = new THREE.Vector3(-0.150, -0.075, 0.03);
  const wood = new THREE.MeshPhysicalMaterial({ color: '#7d2a14', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.12 });
  const gold = new THREE.MeshPhysicalMaterial({ color: '#ffcf5c', roughness: 0.25, ...GOLD });
  const silk = new THREE.MeshPhysicalMaterial({ color: '#d3141f', roughness: 0.6, sheen: 1, sheenColor: '#ff8a78' });
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(R, 14, 10), wood, N);
  const guru = new THREE.Mesh(new THREE.SphereGeometry(R * 1.45, 16, 12), gold);
  const tassel = new THREE.Group();
  const knot = new THREE.Mesh(new THREE.SphereGeometry(R * 0.72, 12, 8), gold); knot.position.y = -0.085;
  const fringe = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.058, 0.20, 12), silk); fringe.position.y = -0.205;
  tassel.add(knot, fringe); body.add(beads, guru, tassel);
  for (const m of [beads, guru, knot, fringe]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; }

  const p = [], q = [], hand = new THREE.Vector3(), v = new THREE.Vector3(), m4 = new THREE.Matrix4(), low = Math.round(N / 2);
  for (let i = 0; i < N; i++) { p.push(new THREE.Vector3()); q.push(new THREE.Vector3()); }
  let ready = false;
  const grip = () => { body.updateMatrixWorld(true); hand.copy(GRIP); bones.handR.localToWorld(hand); return body.worldToLocal(hand); };
  function reset() { // hang straight down from the hand
    grip();
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, len = N * GAP / 2;
      p[i].set(hand.x + 0.13 * Math.sin(a), hand.y - len * (1 - Math.cos(a)) / 2 * 0.95, hand.z); q[i].copy(p[i]);
    }
    ready = true;
    for (let k = 0; k < 150; k++) { solve(0.009); for (let i = 1; i < N; i++) q[i].lerp(p[i], 0.4); }
  }
  function solve(h) {
    const belly = bones.belly.getWorldPosition(v); body.worldToLocal(belly);
    const bx = belly.x, by = belly.y + 0.05, bz = belly.z - 0.25;
    const head = bones.head.localToWorld(v.set(0, 0.40, 0.03)); body.worldToLocal(head);
    const hx = head.x, hy = head.y, hz = head.z;
    for (let i = 1; i < N; i++) {
      const a = p[i], b = q[i], x = a.x, y = a.y, z = a.z;
      a.x += (a.x - b.x) * 0.975; a.y += (a.y - b.y) * 0.975 - 7.5 * h * h; a.z += (a.z - b.z) * 0.975; b.set(x, y, z);
    }
    for (let k = 0; k < 14; k++) {
      p[0].copy(hand);
      for (let i = 0; i < N; i++) {
        const a = p[i], b = p[(i + 1) % N], dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.hypot(dx, dy, dz) || 1e-5;
        const wa = i === 0 ? 0 : 1, wb = (i + 1) % N === 0 ? 0 : 1, f = (d - GAP) / d / (wa + wb);
        a.x += dx * f * wa; a.y += dy * f * wa; a.z += dz * f * wa; b.x -= dx * f * wb; b.y -= dy * f * wb; b.z -= dz * f * wb;
      }
      for (let i = 1; i < N; i++) { // keep the beads outside the body and the skirt
        const a = p[i]; if (a.y < 0.05) a.y = 0.05;
        const ox = a.x - hx, oy = a.y - hy, oz = a.z - hz, away = Math.hypot(ox, oy, oz); // and off his face
        if (away < 0.70 && away > 1e-4) { a.x = hx + ox * 0.70 / away; a.y = hy + oy * 0.70 / away; a.z = hz + oz * 0.70 / away; }
        const ex = (a.x - bx) / 0.76, ey = (a.y - by) / 0.74, ez = (a.z - bz) / 0.70, e = Math.hypot(ex, ey, ez);
        if (e < 1 && e > 1e-4) { a.x = bx + (a.x - bx) / e; a.y = by + (a.y - by) / e; a.z = bz + (a.z - bz) / e; }
        else if (a.y < by && a.y > by - 0.85) { const r = Math.hypot(a.x - bx, a.z - bz); if (r < 0.79 && r > 1e-4) { a.x = bx + (a.x - bx) * 0.79 / r; a.z = bz + (a.z - bz) * 0.79 / r; } }
        const j = N - i; if (j > i) { const o = p[j], dx = o.x - a.x, dy = o.y - a.y, dz = o.z - a.z, d = Math.hypot(dx, dy, dz) || 1e-5; if (d < R * 2) { const f = (R * 2 - d) / d / 2; a.x -= dx * f; a.y -= dy * f; a.z -= dz * f; o.x += dx * f; o.y += dy * f; o.z += dz * f; } }
      }
    }
  }
  return {
    reset,
    push(x, y, z) { for (let i = 1; i < N; i++) { q[i].x += x; q[i].y += y; q[i].z += z; } }, // inertia when he starts, stops or lands
    update(dt) {
      if (!ready) reset();
      const old = hand.clone(), to = grip().clone(), n = Math.max(1, Math.ceil(dt / 0.009));
      if (old.distanceTo(to) > 1.6) return reset();
      for (let i = 1; i <= n; i++) { hand.lerpVectors(old, to, i / n); solve(dt / n); }
      for (let i = 0; i < N; i++) { m4.makeTranslation(p[i].x, p[i].y, p[i].z); if (i === low) m4.scale(v.set(0, 0, 0)); beads.setMatrixAt(i, m4); }
      beads.instanceMatrix.needsUpdate = true;
      guru.position.copy(p[low]); tassel.position.copy(p[low]);
      v.copy(p[low]).sub(q[low]).multiplyScalar(4); tassel.rotation.set(Math.max(-0.6, Math.min(0.6, -v.z)), 0, Math.max(-0.6, Math.min(0.6, -v.x)));
    },
  };
}

export function createFigure(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  scene.environmentIntensity = 0.8;
  const key = new THREE.DirectionalLight('#fff1df', 2.6);
  key.position.set(-2.4, 4.6, 4.2); key.target.position.set(0, 1.4, 0);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.022;
  Object.assign(key.shadow.camera, { left: -2.4, right: 2.4, top: 2.6, bottom: -2.4, near: 0.5, far: 12 });
  const rim = new THREE.DirectionalLight('#ffe0b8', 2.6);
  rim.position.set(3.2, 2.6, -3.6);
  scene.add(key, key.target, rim);

  // skeleton
  const bones = {}, list = BONES.map(([name, parent, at]) => {
    const b = new THREE.Bone(); b.name = name;
    const from = parent < 0 ? [0, 0, 0] : BONES[parent][2];
    b.position.set(at[0] - from[0], at[1] - from[1], at[2] - from[2]);
    b.userData.rest = b.position.clone();
    bones[name] = b; return b;
  });
  BONES.forEach(([, parent], i) => { if (parent >= 0) list[parent].add(list[i]); });
  const body = new THREE.Group();
  body.add(list[0]); scene.add(body); body.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(list);

  const buf = unpack();
  let o = 0;
  for (const [name, nv, ni] of PARTS) {
    const pos = new Int16Array(buf.slice(o, o + nv * 8)); o += nv * 8;
    const nor = new Int8Array(buf.slice(o, o + nv * 4)); o += nv * 4;
    const idx = new Uint8Array(buf.slice(o, o + nv * 4)); o += nv * 4;
    const wei = new Uint8Array(buf.slice(o, o + nv * 4)); o += nv * 4;
    const tri = new Uint16Array(buf.slice(o, o + ni * 2)); o += ni * 2; o += (4 - o % 4) % 4;
    const [color, deep, roughness, extra] = LOOK[name];
    const a = new THREE.Color(color), d = new THREE.Color(deep), c = new THREE.Color();
    const warm = new THREE.Color('#d2452e');
    const xyz = new Float32Array(nv * 3), n3 = new Int8Array(nv * 3), rgb = new Float32Array(nv * 3);
    for (let i = 0; i < nv; i++) {
      for (let k = 0; k < 3; k++) { xyz[i * 3 + k] = pos[i * 4 + k] / 8000; n3[i * 3 + k] = nor[i * 4 + k]; }
      c.copy(d).lerp(a, Math.min(1, Math.pow(nor[i * 4 + 3] / 127, 0.85) * 1.08)).lerp(warm, pos[i * 4 + 3] / 1000 * 0.5).toArray(rgb, i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(xyz, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(n3, 3, true));
    g.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(idx, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(wei, 4, true));
    g.setIndex(new THREE.BufferAttribute(tri, 1));
    const mesh = new THREE.SkinnedMesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness, metalness: 0, ...extra }));
    mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
    body.add(mesh); mesh.bind(skeleton, new THREE.Matrix4());
  }

  const mala = createMala(THREE, body, bones);

  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 40);
  const VIEW = 4.3; // units of height shown
  return {
    THREE, scene, camera, renderer, body, bones, mala,
    resize(w, h, dpr) {
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      const dist = VIEW / 2 / Math.tan(camera.fov * Math.PI / 360);
      camera.position.set(0, 2.15, dist); camera.lookAt(0, 1.86, 0);
    },
    render() { renderer.render(scene, camera); },
  };
}
