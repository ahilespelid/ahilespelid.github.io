// A small kind Buddha in 3D, in a lotus cap and with prayer beads in his hand. He
// hops along the bottom of the window, jumps onto blocks of the page and dances.
// A click makes him put his palms together and greet the visitor.
import { createFigure } from './buddha-figure.js';

const { sin, cos, abs, max, min, PI, hypot } = Math;
const rad = (d) => d * PI / 180;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const up = (x) => max(0, x);
const smooth = (x) => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); };

// A pose is a set of angles in degrees. Arms: "lift" 0 is sideways, 90 straight up,
// -70 hanging down; "swing" moves the arm to the front. Legs: "kick" to the front,
// "side" outwards, "knee" bends. Everything not named stays at rest.
const REST = {
  hop: 0, x: 0, sink: 0, squash: 0, yaw: 0, lean: 0, roll: 0, twist: 0, nod: 0, tip: 0, turn: 0,
  liftL: -62, swingL: 0, reachL: 0, bendL: 25, curlL: 0, liftR: -62, swingR: 0, reachR: 0, bendR: 25, curlR: 0, palmL: 0, palmR: 0,
  kickL: 0, sideL: 3, kneeL: 4, kickR: 0, sideR: 3, kneeR: 4,
};

// One hop: "k" goes from 0 to 1. The first part is the crouch on the ground, the
// rest is the flight; "side" says which leg goes first.
const GROUND = 0.30;
const hopping = (k, side) => {
  const g = min(1, k / GROUND), a = max(0, (k - GROUND) / (1 - GROUND)), low = k < GROUND ? sin(PI * g) : 0, air = sin(PI * a), open = sin(PI * min(1, a * 1.15));
  const f = 58 * open, b = 34 * open, up1 = smooth(a * 3) * (1 - smooth((a - 0.62) / 0.38));
  return {
    sink: 0.17 * low, squash: 0.10 * low - 0.045 * smooth(a * 5) * (1 - smooth(a * 2.4 - 0.4)), lean: 7 + 9 * low - 9 * up1, nod: -7 - 6 * up1 + 6 * low, tip: 5 * side * air, roll: 3 * side * air, twist: 9 * side * air,
    kickL: 30 * low + (side > 0 ? f : -0.5 * b), kneeL: 62 * low + (side > 0 ? 62 : 74) * open, kickR: 30 * low + (side > 0 ? -0.5 * b : f), kneeR: 62 * low + (side > 0 ? 74 : 62) * open, sideL: 7, sideR: 7,
    liftL: -48 + 78 * up1, reachL: 26 + 10 * low, bendL: 42 - 14 * up1, curlL: 14 * up1, liftR: -40 + 74 * up1, reachR: 30 - 24 * up1, bendR: 46 - 22 * up1, curlR: 16 * up1,
  };
};

const PALMS = { palmL: 1, liftL: -15, reachL: 89, bendL: 45, curlL: 10, palmR: 1, liftR: -2, reachR: 82, bendR: 59, curlR: 5 };

const DANCES = [
  // hands up, hips from side to side
  (b) => { const s = sin(b * PI), q = sin(b * PI * 2); return { x: 0.13 * s, hop: 0.05 * abs(s), roll: 9 * s, tip: -10 * s, twist: 14 * s, nod: -7, liftL: 62 + 12 * s, reachL: 16, bendL: 26 + 18 * q, curlL: 34 + 16 * q, liftR: 62 - 12 * s, reachR: 16, bendR: 26 - 18 * q, curlR: 34 - 16 * q, kickL: 24 * up(-s), kneeL: 6 + 52 * up(-s), kickR: 24 * up(s), kneeR: 6 + 52 * up(s), sideL: 8, sideR: 8 }; },
  // high kicks
  (b) => { const s = sin(b * PI), l = smooth(up(s) * 1.4), r = smooth(up(-s) * 1.4); return { hop: 0.13 * abs(s), lean: -6, roll: 5 * (r - l), twist: 16 * (l - r), nod: -4, kickL: 66 * l, sideL: 4 + 18 * l, kneeL: 6 + 14 * (1 - l), kickR: 66 * r, sideR: 4 + 18 * r, kneeR: 6 + 14 * (1 - r), liftL: 4 + 26 * r, bendL: 34, reachL: 24, liftR: 4 + 26 * l, bendR: 34, reachR: 24 }; },
  // belly laugh with both hands on the belly
  (b) => { const h = sin(b * PI * 5); return { lean: -11 + 1.6 * h, hop: 0.012 * abs(h), nod: -16 + 3 * h, tip: 6 * sin(b * PI * 0.5), liftL: -18, reachL: 69, bendL: 43 + 2 * h, curlL: 0, liftR: -18, reachR: 69, bendR: 43 + 2 * h, curlR: 0, sideL: 9, sideR: 9, kneeL: 8, kneeR: 8, kickL: 4, kickR: 4 }; },
  // a full turn on one leg
  (b) => { const k = b % 2, t = smooth(k / 1.6); return { yaw: 360 * t, hop: 0.16 * sin(PI * min(1, k / 1.6)), liftL: 12 + 46 * sin(PI * t), bendL: 16, liftR: 12 + 46 * sin(PI * t), bendR: 16, nod: -6, kickR: 52 * sin(PI * t), kneeR: 6 + 84 * sin(PI * t), sideR: 24 * sin(PI * t), kneeL: 6 }; },
  // squat dance, arms folded on the chest
  (b) => { const s = sin(b * PI), l = smooth(up(s) * 1.6), r = smooth(up(-s) * 1.6), d = 0.40 - 0.10 * abs(s); return { sink: d, hop: 0.03 * abs(s), lean: 5, nod: -8, twist: 10 * (l - r), liftL: -16, reachL: 52, bendL: 88, liftR: -22, reachR: 52, bendR: 92, kickL: 74 + 8 * l, kneeL: 104 - 88 * l, sideL: 22, kickR: 74 + 8 * r, kneeR: 104 - 88 * r, sideR: 22 }; },
  // palms together, a slow bow
  (b) => { const d = smooth((b - 0.9) / 0.9) * (1 - smooth((b - 3.4) / 0.9)); return { ...PALMS, lean: 2 + 22 * d, nod: 4 + 16 * d, hop: 0, tip: 2 * sin(b * PI * 0.5), sideL: 4, sideR: 4 }; },
  // counts the beads and rocks from foot to foot
  (b) => { const s = sin(b * PI * 0.75), q = sin(b * PI * 3); return { x: 0.07 * s, roll: 5 * s, tip: -9 * s, turn: -10 - 6 * s, nod: 5, twist: 5 * s, hop: 0.02 * abs(s), palmR: 0.5, liftR: -10, reachR: 66, bendR: 61 + 2 * q, curlR: 24 + 5 * q, palmL: 1, liftL: -13, reachL: 74, bendL: 40, curlL: 0, kneeL: 4 + 16 * up(-s), kickL: 8 * up(-s), kneeR: 4 + 16 * up(s), kickR: 8 * up(s), sideL: 6, sideR: 6 }; },
];
const fly = (k) => ({ lean: 8 - 16 * k, nod: -12, liftL: 52 + 10 * sin(k * 9), bendL: 18, reachL: 20, liftR: 52 - 10 * sin(k * 9), bendR: 18, reachR: 20, kickL: 58 - 44 * k, kneeL: 66 - 48 * k, kickR: -18 + 26 * k, kneeR: 58 - 40 * k, sideL: 8, sideR: 8 });

export function createBuddha({ greeting }) {
  const box = document.createElement('div');
  box.className = 'buddha';
  box.innerHTML = '<i class="shade"></i><canvas aria-hidden="true"></canvas><button type="button" tabindex="-1" aria-hidden="true"></button><p class="say" aria-hidden="true"></p>';
  const [shade, canvas, body, say] = box.children;
  const fig = createFigure(canvas), { bones } = fig;
  document.body.append(box);

  // ---- size: H is his height on screen, the canvas leaves room for the arms
  const VIEW = 4.3, TALL = 3.02, FOOT = 0.29;
  let H = 0, CW = 0, CH = 0;
  function measure() {
    H = innerWidth < 900 ? 94 : 164;
    CH = Math.round(H / TALL * VIEW); CW = Math.round(CH * 0.94);
    Object.assign(canvas.style, { width: `${CW}px`, height: `${CH}px` });
    Object.assign(box.style, { width: `${CW}px`, height: `${CH}px` });
    fig.resize(CW, CH, min(devicePixelRatio || 1, 2));
  }
  measure();

  // ---- apply a pose; every joint follows softly, so moves flow into each other
  const now = { ...REST }, belly = { y: 0, v: 0, last: 0 };
  let yawBase = 0;
  // "palm" turns a hand so that the fingers look up and the palm looks inwards
  const { Quaternion, Vector3 } = fig.THREE, q1 = new Quaternion(), q2 = new Quaternion();
  const UP = { L: new Quaternion().setFromAxisAngle(new Vector3(1, 1, 0).normalize(), PI), R: new Quaternion().setFromAxisAngle(new Vector3(1, -1, 0).normalize(), PI) };
  function palm(side, k) {
    const arm = bones[`arm${side}`], at = arm.userData.rest;
    arm.position.set(at.x * (1 - 0.2 * k), at.y - 0.03 * k, at.z + 0.11 * k); // the shoulder comes forward
    if (k < 0.01) return;
    q1.copy(bones.chest.quaternion).multiply(bones[`arm${side}`].quaternion).multiply(bones[`fore${side}`].quaternion).invert();
    q2.copy(q1).multiply(bones.chest.quaternion).multiply(UP[side]);
    bones[`hand${side}`].quaternion.slerp(q2, k);
  }
  bones.head.scale.setScalar(1.13); bones.handL.scale.setScalar(1.12); bones.handR.scale.setScalar(1.12);
  function apply(pose, face, dt, snap) {
    const k = snap ? 1 : 1 - Math.exp(-dt * 15);
    for (const n in REST) if (n !== 'yaw') now[n] += ((pose[n] ?? REST[n]) - now[n]) * k;
    yawBase += (face - yawBase) * (snap ? 1 : 1 - Math.exp(-dt * 9));
    const p = now, set = (n, x, y, z, order = 'XYZ') => bones[n].rotation.set(rad(x), rad(y), rad(z), order);
    fig.body.rotation.y = rad(yawBase + (pose.yaw || 0));
    fig.body.position.y = p.hop;
    fig.body.scale.set(1 + p.squash * 0.55, 1 - p.squash, 1 + p.squash * 0.55);
    const hips = bones.hips, r = hips.userData.rest;
    hips.position.set(r.x + p.x, r.y - p.sink, r.z - p.sink * 0.25);
    set('hips', p.lean * 0.45, 0, p.roll * 0.6);
    set('spine', p.lean * 0.3, p.twist * 0.45, -p.roll * 0.5);
    set('chest', p.lean * 0.25, p.twist * 0.55, -p.roll * 0.5);
    set('head', p.nod - p.lean * 0.55, p.turn - p.twist * 0.5, p.tip);
    set('armL', -p.swingL, -p.reachL, p.liftL); set('armR', -p.swingR, p.reachR, -p.liftR);
    set('foreL', 0, -p.bendL, p.curlL); set('foreR', 0, p.bendR, -p.curlR);
    set('handL', 0, -6, 6); set('handR', 0, 6, -6);
    palm('L', p.palmL); palm('R', p.palmR);
    const hl = p.lean * 0.45, hr = p.roll * 0.6;
    set('thighL', -p.kickL - hl, 0, p.sideL - hr); set('thighR', -p.kickR - hl, 0, -p.sideR - hr);
    set('shinL', p.kneeL, 0, 0); set('shinR', p.kneeR, 0, 0);
    set('footL', p.kickL * 0.55 - p.kneeL * 0.55, 0, -p.sideL * 0.6); set('footR', p.kickR * 0.55 - p.kneeR * 0.55, 0, p.sideR * 0.6);
    // the belly lags behind the body
    const h = p.hop - p.sink, vel = (h - belly.last) / max(dt, 0.001); belly.last = h;
    belly.v += (-belly.y * 190 - belly.v * 9 - vel * 7) * dt; belly.y = min(0.05, max(-0.05, belly.y + belly.v * dt));
    const rb = bones.belly.userData.rest; bones.belly.position.set(rb.x, rb.y + belly.y, rb.z);
    bones.belly.scale.set(1 - belly.y * 0.5, 1 + belly.y * 0.9, 1 - belly.y * 0.5);
  }

  // ---- where he can stand
  const floor = () => { const r = document.querySelector('.nav')?.getBoundingClientRect(); return r && r.top > innerHeight / 2 ? r.top : innerHeight - 6; };
  const spot = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top }; };
  const usable = (el) => { if (!el.isConnected || !el.offsetParent) return false; const s = spot(el); return s.top > H + 74 && s.top < floor() - 30 && s.right - s.left > 26; };
  const places = () => [...document.querySelectorAll('.page.on :is(.facts,.next,.card,.years i,.time > li,.qr img)')].filter(usable);

  // ---- behaviour
  const swing = { x: -80, y: 0, vx: 0, vy: 0 };
  const me = { x: -80, y: floor(), dir: 1, on: null, mode: 'run', t: 0, goal: innerWidth * 0.35, dance: 0, len: 0, from: null, air: 0, hops: 1, start: 0, side: 1, spin: 0 };
  const half = () => H * 0.3;
  const range = () => { const s = me.on ? spot(me.on) : { left: 0, right: innerWidth }; const pad = min(H * 0.24, (s.right - s.left) / 2); return [max(half(), s.left + pad), min(innerWidth - half(), s.right - pad)]; };
  // the same, but on the floor he stops short of the WeChat code, so that it can always be scanned
  const clear = () => {
    const [a, b] = range(), el = !me.on && document.querySelector('.page.on .qr img'); if (!el) return [a, b];
    const q = el.getBoundingClientRect(), pad = half() + 12; if (q.top > floor() || q.bottom < floor() - H * 1.4) return [a, b];
    return q.left > innerWidth - q.right ? [a, max(a, min(b, q.left - pad))] : [min(b, max(a, q.right + pad)), b];
  };
  const ground = () => (me.on ? spot(me.on).top + 2 : floor());
  const set = (mode, len = 0) => { me.mode = mode; me.t = 0; me.len = len; me.air = 0; };
  const HOP = 0.62; // seconds for one hop
  function runOn() { // he hops at least a third of the way
    const [a, b] = clear(), w = max(0, b - a), right = me.x < a + w * rnd(0.3, 0.7);
    me.goal = right ? min(b, me.x + w * rnd(0.33, 0.95)) : max(a, me.x - w * rnd(0.33, 0.95));
    travel();
  }
  function travel() { me.start = me.x; me.dir = me.goal >= me.x ? 1 : -1; me.hops = max(1, Math.round(abs(me.goal - me.x) / (H * 0.92))); me.side = Math.random() < 0.5 ? 1 : -1; set('run', me.hops * HOP); }
  function dance(k = Math.floor(rnd(0, DANCES.length)), len = rnd(2.4, 4)) { me.dance = k; set('dance', k === 3 ? 2 * 0.95 : k === 5 ? 2.3 : len); }
  function jump(el) {
    me.from = { x: me.x, y: me.y }; me.on = el;
    const [a, b] = clear(); me.goal = b < a ? (a + b) / 2 : min(b, max(a, me.x + rnd(-140, 140)));
    me.dir = me.goal >= me.x ? 1 : -1; me.spin = Math.random() < 0.3 ? 360 * me.dir : 0;
    set('jump', min(1.1, 0.55 + hypot(me.goal - me.x, ground() - me.y) / 1100));
  }
  function next() {
    const r = Math.random();
    if (me.mode === 'run' && r < 0.48) return dance();
    if (me.mode === 'jump' && r < 0.45) return dance();
    const near = places().filter((el) => el !== me.on), q = Math.random();
    if (near.length && q < 0.42) return jump(pick(near));
    if (me.on && q < 0.62) return jump(null);
    return runOn();
  }

  function burst() {
    for (let i = 0; i < 9; i++) {
      const s = document.createElement('i');
      s.className = 'spark'; s.style.left = `${me.x}px`; s.style.top = `${me.y - H * 0.6}px`;
      document.body.append(s);
      const a = -PI / 2 + (i - 4) * 0.36, d = rnd(80, 150);
      s.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(${cos(a) * d}px,${sin(a) * d}px) rotate(${rnd(-200, 200)}deg) scale(1)`, opacity: 1, offset: 0.6 }, { transform: `translate(${cos(a) * d * 1.2}px,${sin(a) * d + 46}px) rotate(300deg) scale(.5)`, opacity: 0 }], { duration: rnd(800, 1200), easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => s.remove();
    }
  }
  let sayTimer = 0;
  body.addEventListener('click', () => {
    if (me.mode === 'jump') return;
    burst(); dance(5);
    say.textContent = greeting();
    say.classList.add('on');
    clearTimeout(sayTimer); sayTimer = setTimeout(() => say.classList.remove('on'), 2300);
  });

  // ---- one frame
  function step(dt) {
    me.t += dt;
    if (me.on && !usable(me.on) && me.mode !== 'jump') jump(null);
    if (me.mode === 'jump') {
      if (me.on && !me.on.isConnected) me.on = null;
      const k = min(1, me.t / me.len), y1 = ground();
      me.x = me.from.x + (me.goal - me.from.x) * k;
      me.y = me.from.y + (y1 - me.from.y) * k - 4 * k * (1 - k) * max(60, abs(y1 - me.from.y) * 0.22 + 64);
      apply({ ...fly(k), yaw: me.spin * smooth((k - 0.12) / 0.7) }, me.dir * 48, dt);
      if (k >= 1) { me.x = me.goal; me.y = y1; now.sink = 0.17; now.squash = 0.11; next(); }
    } else {
      const [a, b] = range();
      me.y = ground();
      if (me.mode === 'run') {
        me.goal = min(max(a, b), max(a, me.goal));
        const n = min(me.hops, me.t / HOP), i = min(me.hops - 1, Math.floor(n)), k = min(1, n - i);
        const fl = max(0, (k - GROUND) / (1 - GROUND)), far = abs(me.goal - me.start) / me.hops;
        me.x = me.start + (me.goal - me.start) * (i + fl) / me.hops;
        me.air = 4 * fl * (1 - fl) * H * (0.20 + 0.10 * min(1, far / H)) * (i % 3 === 2 ? 1.35 : 1);
        apply(hopping(k, i % 2 ? -me.side : me.side), me.dir * 50, dt);
        if (me.t >= me.len) { me.x = me.goal; next(); }
      } else {
        me.air = 0; me.x = b >= a ? min(b, max(a, me.x)) : (a + b) / 2;
        apply(DANCES[me.dance](me.t * 2.1), 0, dt);
        if (me.t > me.len) next();
      }
    }
    // the beads feel how he moves over the page
    const y = me.y - me.air, u = TALL / H / max(dt, 0.004), vx = (me.x - swing.x) * u, vy = -(y - swing.y) * u, cap = (v) => min(1.6, max(-1.6, v)), turn = fig.body.rotation.y;
    const fx = (cap(vx - swing.vx) + 0.05 * cap(vx)) * 0.008, fy = cap(vy - swing.vy) * 0.005;
    Object.assign(swing, { x: me.x, y, vx, vy });
    fig.mala.push(fx * cos(turn), fy, fx * sin(turn)); fig.mala.update(dt);
    box.style.transform = `translate3d(${(me.x - CW / 2).toFixed(1)}px,${(y - CH * (1 - FOOT / VIEW)).toFixed(1)}px,0)`;
    const lift = me.mode === 'jump' ? 0 : 1 - min(0.5, now.hop * 2.4 + me.air / H * 1.3);
    shade.style.transform = `translate(-50%,${me.air.toFixed(1)}px) scale(${lift.toFixed(3)})`;
  }

  let last = 0, raf = 0, wait = 0;
  const loop = (t) => { const dt = min(0.05, max(0, (t - last) / 1000)); last = t; step(dt); if ((wait = !wait) || dt > 0.012) fig.render(); raf = requestAnimationFrame(loop); };
  const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop); };
  const stop = () => cancelAnimationFrame(raf);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  addEventListener('resize', measure);
  start();

  return { leave() { if (me.on) jump(null); }, me, step, start, stop, jump, dance, places, fig, apply, hopping, fly, DANCES };
}
