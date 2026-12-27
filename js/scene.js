// 3D scene: every star is one repository.
// home: the stars form one big star on a waving flag
// projects: a globe, stack: 3D columns by language,
// experience: a staircase by year, contact: orbits around a large star
import * as THREE from '../lib/three.module.min.js';

const RED = 0xe0121f;
const TAU = Math.PI * 2;
const FLAG_W = 7.6, FLAG_H = 5;

function starShape(outer, inner) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + i * Math.PI / 5;
    const r = i % 2 ? inner : outer;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return s;
}

// Place the stars on nested star outlines: 50 + 40 + 20 + 10 + 1 = 121.
function starFill(n, R) {
  const rings = [[50, 1], [40, 0.78], [20, 0.5], [10, 0.24], [1, 0]];
  const out = [];
  for (const [count, k] of rings) {
    const per = count / 10;
    for (let j = 0; j < count; j++) {
      const edge = Math.floor(j / per), f = (j % per) / per;
      const at = (i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 0.42 : 1) * R * k; return [Math.cos(a) * r, Math.sin(a) * r]; };
      const [x0, y0] = at(edge), [x1, y1] = at(edge + 1);
      out.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f]);
    }
  }
  // repositories added later go around the star
  for (let i = out.length; i < n; i++) { const a = i * 2.4; out.push([Math.cos(a) * R * 1.15, Math.sin(a) * R * 1.02]); }
  return out.slice(0, n);
}

function wave(x, y, t, amp) {
  const u = (x + FLAG_W / 2) / FLAG_W;
  const a = amp * (0.12 + 0.88 * u);
  const p1 = x * 1.25 - t * 2.1 + y * 0.35, p2 = x * 2.3 - t * 3.1 - y * 0.6;
  const z = a * (0.42 * Math.sin(p1) + 0.13 * Math.sin(p2));
  const da = amp * 0.88 / FLAG_W;
  const dx = a * (0.42 * 1.25 * Math.cos(p1) + 0.13 * 2.3 * Math.cos(p2)) + da * (0.42 * Math.sin(p1) + 0.13 * Math.sin(p2));
  const dy = a * (0.42 * 0.35 * Math.cos(p1) - 0.13 * 0.6 * Math.cos(p2));
  return [z, dx, dy];
}

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x) => Math.max(0, Math.min(1, x));

export function createScene({ canvas, repos, columns, reduced, onHover, onLabels }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9a0a14, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.3);
  key.position.set(-4, 5, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xff8a80, 1.1);
  rim.position.set(6, -3, 3);
  scene.add(rim);

  const world = new THREE.Group();
  scene.add(world);

  // Flag
  const flagGeo = new THREE.PlaneGeometry(FLAG_W, FLAG_H, 84, 40);
  const flagMat = new THREE.MeshStandardMaterial({ color: RED, roughness: 0.62, metalness: 0.02, side: THREE.DoubleSide, transparent: true });
  const flag = new THREE.Mesh(flagGeo, flagMat);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, transparent: true });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 9.4, 20), poleMat);
  pole.position.set(-FLAG_W / 2 - 0.05, -1.6, 0);
  const finial = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape(0.34, 0.143), { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.03, bevelSegments: 2 }), poleMat);
  finial.position.set(-FLAG_W / 2 - 0.05, 3.06, -0.04);
  world.add(flag, pole, finial);
  const base = flagGeo.attributes.position.array.slice();

  // Large star of the contact page
  const bigGeo = new THREE.ExtrudeGeometry(starShape(1.75, 0.735), { depth: 0.42, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.14, bevelSegments: 5 });
  bigGeo.center();
  const big = new THREE.Mesh(bigGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.05, emissive: 0xffffff, emissiveIntensity: 0.16 }));
  big.scale.setScalar(0.001);
  world.add(big);

  // Small stars
  const n = repos.length;
  const geo = new THREE.ExtrudeGeometry(starShape(0.13, 0.055), { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.012, bevelSegments: 2 });
  geo.center();
  const stars = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.32, metalness: 0.05, emissive: 0xffffff, emissiveIntensity: 0.12 }), n);
  stars.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  stars.frustumCulled = false;
  world.add(stars);

  // ---- layouts: (i, t, pos, quat) => scale
  const Z = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
  const v = new THREE.Vector3(), e = new THREE.Euler(), m = new THREE.Matrix4();
  const fill = starFill(n, 2.2);
  const byYear = repos.map((r, i) => i).sort((a, b) => repos[a].t - repos[b].t);
  const rank = []; byYear.forEach((id, k) => { rank[id] = k; });

  const cols = columns.length, gap = 1.19;
  const inCol = columns.map(() => 0);
  const slot = repos.map((r) => { const c = r.c; return [c, inCol[c]++]; });
  const layers = Math.max(...inCol.map((x) => Math.ceil(x / 4)));
  const layerH = Math.min(0.3, 4.6 / layers);

  const layouts = {
    home(i, t, p, q) {
      const [x, y] = fill[i];
      const [z, dx, dy] = wave(x, y, t, 1);
      v.set(-dx, -dy, 1).normalize();
      p.set(x, y, z).addScaledVector(v, 0.045);
      q.setFromUnitVectors(Z, v);
      return 0.88;
    },
    projects(i, t, p, q) {
      const k = (i + 0.5) / n, ph = Math.acos(1 - 2 * k), th = TAU * i * 0.618034 + t * 0.18;
      p.set(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
      q.setFromUnitVectors(Z, p);
      p.multiplyScalar(2.45);
      return 1.25;
    },
    stack(i, t, p, q) {
      const [c, k] = slot[i], l = Math.floor(k / 4), a = k % 4;
      const sway = Math.sin(t * 0.35) * 0.22;
      const mid = (Math.min(4, inCol[c]) - 1) / 2;
      const x = (c - (cols - 1) / 2) * gap + (a - mid) * 0.25, z = 0;
      p.set(x * Math.cos(sway) + z * Math.sin(sway), -2.1 + l * layerH, -x * Math.sin(sway) + z * Math.cos(sway));
      q.setFromAxisAngle(Y, sway);
      return Math.min(1, layerH / 0.265);
    },
    experience(i, t, p, q) {
      const k = rank[i] / (n - 1), th = k * TAU * 2.6 + t * 0.16;
      p.set(Math.cos(th) * 2.15, -2.5 + k * 5, Math.sin(th) * 2.15);
      e.set(0, -th + Math.PI / 2, 0);
      q.setFromEuler(e);
      return 1.05 + 0.75 * k;
    },
    contact(i, t, p, q) {
      const ring = i % 3, k = Math.floor(i / 3) / Math.ceil(n / 3), th = k * TAU + t * (0.22 - ring * 0.05);
      const r = 2.5 + ring * 0.42, tilt = 0.42 + ring * 0.2;
      p.set(Math.cos(th) * r, Math.sin(th) * r * Math.sin(tilt), Math.sin(th) * r * Math.cos(tilt));
      e.set(0.2, t * 0.6 + i, 0);
      q.setFromEuler(e);
      return 0.95;
    },
  };

  // Where the group sits on screen: [x, y] as a share of the view, scale, tilt.
  const place = {
    home: { wide: [0.235, 0.02, 1], tall: [0.03, 0.2, 0.56], rx: -0.05, ry: -0.3 },
    projects: { wide: [0.27, 0, 0.98], tall: [0, 0.2, 0.72], rx: 0.25, ry: 0 },
    stack: { wide: [0, -0.02, 1], tall: [0, 0.17, 0.375], rx: 0.04, ry: 0 },
    experience: { wide: [0.26, 0, 0.98], tall: [0, 0.2, 0.68], rx: 0.18, ry: 0 },
    contact: { wide: [0.235, 0, 0.9], tall: [0, 0.2, 0.6], rx: 0.1, ry: 0 },
  };

  let from = 'home', to = 'home', started = -10, clock = 0, last = 0, running = false, raf = 0;
  let W = 1, H = 1, visW = 1, visH = 1, scroll = 0, hover = -1;
  const pointer = new THREE.Vector2(9, 9), look = new THREE.Vector2();
  const hot = new Float32Array(n);
  const pA = new THREE.Vector3(), pB = new THREE.Vector3(), qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), sc = new THREE.Vector3();
  const goal = { x: 0, y: 0, s: 1, rx: 0, ry: 0 }, at = { x: 0, y: 0, s: 1, rx: 0, ry: 0, set: false };

  function target() {
    const pl = place[to], wide = W / H > 1.02;
    const k = wide ? pl.wide : pl.tall;
    goal.x = k[0] * visW; goal.y = k[1] * visH;
    const fit = wide ? Math.min(1, visW / 12.2) : Math.min(1.35, visW / 4.3);
    pole.scale.y = wide ? 1 : 0.6; pole.position.y = wide ? -1.95 : -0.07;
    goal.s = k[2] * fit; goal.rx = pl.rx; goal.ry = pl.ry;
  }

  function resize() {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    visH = 2 * camera.position.z * Math.tan(camera.fov * Math.PI / 360); visW = visH * camera.aspect;
    target();
    if (!running) frame(performance.now(), true);
  }

  function update(t, dt) {
    const mixAll = clamp01((clock - started) / 1.9);
    const kf = reduced ? 1 : 1 - Math.exp(-dt * 3.2);
    if (!at.set) { Object.assign(at, goal, { set: true }); }
    for (const key of ['x', 'y', 's', 'rx', 'ry']) at[key] += (goal[key] - at[key]) * kf;
    look.x += ((Math.abs(pointer.x) > 1 ? 0 : pointer.x) - look.x) * kf * 0.6;
    look.y += ((Math.abs(pointer.y) > 1 ? 0 : pointer.y) - look.y) * kf * 0.6;
    world.position.set(at.x, at.y + scroll * visH, 0);
    world.scale.setScalar(at.s);
    world.rotation.set(at.rx - look.y * 0.12, at.ry + look.x * 0.2, 0);

    // flag
    const fv = (from === 'home' ? 1 - ease(clamp01(mixAll * 1.8)) : 0), tv = to === 'home' ? ease(clamp01(mixAll * 1.6 - 0.35)) : 0;
    const f = from === to ? (to === 'home' ? 1 : 0) : Math.max(fv, tv);
    flag.visible = pole.visible = finial.visible = f > 0.01;
    if (flag.visible) {
      flagMat.opacity = poleMat.opacity = f;
      const pos = flagGeo.attributes.position.array, nor = flagGeo.attributes.normal.array;
      for (let i = 0; i < pos.length; i += 3) {
        const [z, dx, dy] = wave(base[i], base[i + 1], t, 1);
        pos[i + 2] = z;
        const l = 1 / Math.hypot(dx, dy, 1);
        nor[i] = -dx * l; nor[i + 1] = -dy * l; nor[i + 2] = l;
      }
      flagGeo.attributes.position.needsUpdate = flagGeo.attributes.normal.needsUpdate = true;
    }
    // large star
    const b = from === to ? (to === 'contact' ? 1 : 0) : to === 'contact' ? ease(clamp01(mixAll * 1.5 - 0.3)) : from === 'contact' ? 1 - ease(clamp01(mixAll * 2)) : 0;
    big.visible = b > 0.002;
    big.scale.setScalar(Math.max(0.001, b));
    big.rotation.set(Math.sin(t * 0.5) * 0.12, Math.sin(t * 0.42) * 0.55 + (1 - b) * 3, 0);

    // small stars
    for (let i = 0; i < n; i++) {
      let s = layouts[to](i, t, pB, qB);
      if (from !== to && mixAll < 1) {
        const k = ease(clamp01((clock - started - (rank[i] / n) * 0.55) / 1.25));
        if (k < 1) {
          const s0 = layouts[from](i, t, pA, qA);
          const arc = Math.sin(k * Math.PI);
          pB.lerpVectors(pA, pB, k);
          pB.z += arc * (1.1 + (i % 5) * 0.22); pB.y += arc * ((i % 7) - 3) * 0.1;
          qB.slerpQuaternions(qA, qB, k);
          e.set(0, arc * 2.4, arc * 1.2); qA.setFromEuler(e); qB.multiply(qA);
          s = s0 + (s - s0) * k;
        }
      }
      hot[i] += ((i === hover ? 1 : 0) - hot[i]) * Math.min(1, dt * 12);
      s *= 1 + hot[i] * 0.9; if (hot[i] > 0.01) pB.z += hot[i] * 0.16;
      m.compose(pB, qB, sc.setScalar(s));
      stars.setMatrixAt(i, m);
    }
    stars.instanceMatrix.needsUpdate = true;
  }

  const ray = new THREE.Raycaster();
  function pick() {
    if (Math.abs(pointer.x) > 1) { if (hover !== -1) { hover = -1; onHover(null); } return; }
    // nearest star on screen, with a forgiving radius
    let best = -1, bd = 22;
    world.updateMatrixWorld();
    for (let i = 0; i < n; i++) {
      stars.getMatrixAt(i, m);
      v.setFromMatrixPosition(m).applyMatrix4(world.matrixWorld);
      const depth = v.z;
      v.project(camera);
      const d = Math.hypot((v.x - pointer.x) * W / 2, (v.y - pointer.y) * H / 2) - depth * 1.5;
      if (d < bd) { bd = d; best = i; }
    }
    if (best !== hover) { hover = best; }
    if (hover >= 0) {
      stars.getMatrixAt(hover, m);
      v.setFromMatrixPosition(m).applyMatrix4(world.matrixWorld).project(camera);
      onHover(repos[hover], (v.x + 1) * W / 2, (1 - v.y) * H / 2);
    } else onHover(null);
  }

  function labels() {
    if (to !== 'stack') { onLabels(null); return; }
    const show = from === to ? 1 : clamp01((clock - started - 1.1) / 0.6);
    const sway = Math.sin(clock * 0.35) * 0.22, out = [];
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * gap, top = -2.1 + (Math.ceil(inCol[c] / 4) - 1) * layerH + 0.17;
      const pt = (y) => { v.set(x * Math.cos(sway), y, -x * Math.sin(sway)).applyMatrix4(world.matrixWorld).project(camera); return [(v.x + 1) * W / 2, (1 - v.y) * H / 2]; };
      out.push({ low: pt(-2.42), high: pt(top), count: inCol[c], show });
    }
    onLabels(out);
  }

  function frame(now, once) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    clock += reduced ? 0 : dt;
    if (reduced && from !== to) from = to;
    if (from !== to && clock - started > 2) from = to;
    update(clock, reduced ? 1 : dt);
    world.updateMatrixWorld();
    pick(); labels();
    renderer.render(scene, camera);
    if (running && !once && !reduced) raf = requestAnimationFrame(frame);
  }

  function start() { if (running) return; running = true; last = performance.now(); if (reduced) frame(last, true); else raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  resize();

  return {
    go(page) {
      if (!layouts[page] || page === to) return;
      from = to; to = page; started = clock; hover = -1; target();
      if (reduced) frame(performance.now(), true);
    },
    point(x, y) { pointer.set(x, y); if (reduced) frame(performance.now(), true); },
    leave() { pointer.set(9, 9); if (reduced) frame(performance.now(), true); },
    scroll(share) { scroll = share; const hidden = share > 1.02; if (hidden) stop(); else if (!running) start(); else if (reduced) frame(performance.now(), true); },
    // used only to check the page: draw one moment without the loop
    at(seconds) { stop(); if (from !== to && seconds > 2) from = to; started = clock - seconds; Object.assign(at, goal); update(clock, 0.016); world.updateMatrixWorld(); labels(); renderer.render(scene, camera); },
    start, stop,
  };
}
