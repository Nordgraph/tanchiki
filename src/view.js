// Картинка: сцена, камера, частицы, арена, оверлей с цифрами и полосками.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { T, W, H, WW, HH, EN, TANKS, PCOL, rng } from './data.js';
import { STEEL, BRICK, BARREL, DITCH, adiff } from './sim.js';
import { Tank, B, C, S, merge, glowMat } from './models.js';

const { sin, cos, min, max, hypot, random, PI, floor, abs } = Math, TAU = PI * 2;
const Q = new THREE.Quaternion(), V = new THREE.Vector3(), V2 = new THREE.Vector3(), M = new THREE.Matrix4(), E = new THREE.Euler(), K = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const LOOK = [
  { bg: '#e9b777', ground: '#dcae6c', ground2: '#c99656', line: '#b5824a', sun: '#fff0cf', sunI: 2.15, sky: '#ffe9c4', low: '#b06a3a', hemi: 0.75, steel: ['#a9a49a', '#8b867e'], brick: ['#a8764c', '#8f603b'], ditch: '#7b4a24', ditch2: '#925b2e', fog: [55, 120], track: '#8a5a2c' },
  { bg: '#b6d3e6', ground: '#e4eff6', ground2: '#cfe0ec', line: '#b3cbdc', sun: '#fff6ee', sunI: 1.75, sky: '#e8f5ff', low: '#8fb0cc', hemi: 0.8, steel: ['#7f94a8', '#66798c'], brick: ['#8fd0ec', '#6fb4d6'], ditch: '#3f86b4', ditch2: '#5fa8d2', fog: [55, 120], track: '#a9c1d2' },
  { bg: '#33222a', ground: '#5a4c55', ground2: '#4b3f49', line: '#d29a34', sun: '#ffd2b0', sunI: 1.9, sky: '#c9a6b8', low: '#5a2a2a', hemi: 0.8, steel: ['#6c6f7c', '#53555f'], brick: ['#b5663a', '#8e4c28'], ditch: '#ff5a14', ditch2: '#ffb03a', fog: [48, 105], track: '#352c33' },
  { bg: '#93c48c', ground: '#86b05c', ground2: '#6f9c4a', line: '#5a8a3c', sun: '#fff6d0', sunI: 1.95, sky: '#dcf5cc', low: '#41602c', hemi: 0.75, steel: ['#98a28e', '#76826e'], brick: ['#bd8a4c', '#976a3a'], ditch: '#2b8a96', ditch2: '#58bfc6', fog: [50, 110] },
  { bg: '#b4c0cc', ground: '#676e79', ground2: '#5a616c', line: '#f3e6c8', sun: '#fff4e0', sunI: 2.0, sky: '#e8f0fa', low: '#5a5f6a', hemi: 0.8, steel: ['#c4beb2', '#e0b23a'], brick: ['#d8463a', '#3f7dc8'], ditch: '#2f6f96', ditch2: '#4f98be', fog: [52, 115] },
  { bg: '#86bdd2', ground: '#b0aa9e', ground2: '#9e978a', line: '#e0b23a', sun: '#fff2d8', sunI: 2.0, sky: '#dff2fa', low: '#6a6f72', hemi: 0.8, steel: ['#ffffff', '#d8d8d8'], brick: ['#c08a50', '#9c6c3c'], ditch: '#1c6890', ditch2: '#3a96c0', fog: [52, 115] },
  { bg: '#10132a', ground: '#a4a7b6', ground2: '#8a8d9f', line: '#777a8e', sun: '#ffffff', sunI: 2.5, sky: '#8a94c8', low: '#34374f', hemi: 0.42, steel: ['#8d90a2', '#6f7286'], brick: ['#74dcff', '#4aa4ee'], ditch: '#14162a', ditch2: '#2c3052', fog: [55, 120] },
];

export class View {
  constructor(canvas, overlay) {
    this.canvas = canvas; this.ov = overlay; this.g = overlay.getContext('2d');
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.02;
    const sc = (this.scene = new THREE.Scene()); sc.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.45;
    this.cam = new THREE.PerspectiveCamera(40, 1, 1, 220);
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); const s = this.sun.shadow.camera; s.left = -34; s.right = 34; s.top = 30; s.bottom = -30; s.near = 5; s.far = 110; this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.03;
    this.hemi = new THREE.HemisphereLight('#fff', '#888', 1); sc.add(this.sun, this.sun.target, this.hemi);
    this.boomL = [...Array(3)].map(() => { const l = new THREE.PointLight('#ff9a4a', 0, 18, 1.6); sc.add(l); return l; }); this.boomI = 0;
    this.heads = [0, 1].map(() => { const l = new THREE.SpotLight('#fff0cc', 0, 34, 0.62, 0.6, 1.1); sc.add(l, l.target); return l; });
    this.comp = new EffectComposer(r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); this.comp.addPass(new RenderPass(sc, this.cam)); this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.45, 0.45, 1.25); this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass());
    this.world = new THREE.Group(); this.arena = new THREE.Group(); this.lobby = new THREE.Group(); sc.add(this.world, this.arena, this.lobby);
    this.solid = this.pool(900, new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.6 }), true); this.puff = this.pool(520, new THREE.IcosahedronGeometry(0.5, 1), new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), true); this.hot = this.pool(900, new THREE.IcosahedronGeometry(0.5, 1), new THREE.MeshBasicMaterial(), false);
    const bg = new THREE.IcosahedronGeometry(1, 2); this.bCore = this.inst(500, bg, new THREE.MeshBasicMaterial()); this.bRim = this.inst(500, bg, new THREE.MeshBasicMaterial({ side: THREE.BackSide }));
    this.gearG = merge([C(0.26, 0.26, 0.14, '#ffcf4a', 0, 0, 0, { rx: PI / 2, s: 8 }), ...[...Array(6)].map((_, i) => B(0.16, 0.14, 0.14, '#ffcf4a', cos(i * 1.047) * 0.3, sin(i * 1.047) * 0.3, 0, { rz: i * 1.047, sharp: 1 })), C(0.11, 0.11, 0.16, '#8a5a10', 0, 0, 0, { rx: PI / 2, s: 8 })]).p;
    this.gears = this.inst(260, this.gearG, new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.3, emissive: '#7a4a00', emissiveIntensity: 0.6 }), true);
    this.hearts = this.inst(40, merge([B(0.8, 0.5, 0.6, '#e8e4da', 0, 0, 0), B(0.42, 0.06, 0.14, '#e33b3b', 0, 0.27, 0, { sharp: 1 }), B(0.14, 0.06, 0.42, '#e33b3b', 0, 0.27, 0, { sharp: 1 }), B(0.42, 0.14, 0.04, '#e33b3b', 0, 0, 0.31, { sharp: 1 }), B(0.14, 0.42, 0.04, '#e33b3b', 0, 0, 0.31, { sharp: 1 })]).p, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, emissive: '#fff', emissiveIntensity: 0.12 }), true);
    this.mineM = this.inst(70, merge([C(0.42, 0.55, 0.2, '#2b2a30', 0, 0.1, 0, { s: 10 }), C(0.2, 0.24, 0.1, '#8d929c', 0, 0.24, 0, { s: 8 })]).p, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), true);
    this.tr = this.decals(1600, this.trackTex()); this.sc = this.decals(120, this.scorchTex());
    this.rings = [...Array(26)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })); m.visible = false; m.position.y = 0.2; this.world.add(m); return m; });
    this.zoneM = [...Array(60)].map(() => { const g = new THREE.Group(), a = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#ff2038', transparent: true, opacity: 0.3, depthWrite: false })), b = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 48).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#ff2038', transparent: true, opacity: 0.95, depthWrite: false })); g.add(a, b); g.visible = false; g.position.y = 0.09; this.world.add(g); return g; });
    this.shells = [...Array(24)].map(() => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.6, 4, 10), new THREE.MeshStandardMaterial({ color: '#2b2a30' })); m.castShadow = true; m.visible = false; this.world.add(m); return m; });
    this.beamM = [...Array(12)].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0, 0), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })); m.visible = false; this.world.add(m); return m; });
    this.domeM = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), new THREE.MeshBasicMaterial({ color: '#8fe8ff', transparent: true, opacity: 0.16, depthWrite: false })), w = new THREE.Mesh(new THREE.IcosahedronGeometry(1.002, 2), new THREE.MeshBasicMaterial({ color: '#dffaff', wireframe: true, transparent: true, opacity: 0.35 })); m.add(w); m.visible = false; this.world.add(m); return m; });
    this.point = new THREE.Group(); { const a = new THREE.Mesh(new THREE.RingGeometry(0.955, 1, 64).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd84a', transparent: true, depthWrite: false })), b = new THREE.Mesh(new THREE.CircleGeometry(0.955, 64).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd84a', transparent: true, opacity: 0.16, depthWrite: false })); this.point.add(a, b); this.point.position.y = 0.07; this.world.add(this.point); }
    this.under = [0, 1].map((i) => { const m = new THREE.Mesh(new THREE.RingGeometry(1.42, 1.62, 40).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: PCOL[i], transparent: true, opacity: 0.85, depthWrite: false })); m.position.y = 0.06; this.world.add(m); return m; });
    this.blobs = this.inst(80, new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ color: '#e4e2dc', transparent: true, opacity: 0.42, depthWrite: false, roughness: 1 }));
    this.pudM = [...Array(16)].map(() => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#ff6a14', transparent: true, opacity: 0.26, depthWrite: false })); m.visible = false; m.position.y = 0.06; this.world.add(m); return m; });
    this.fzM = [...Array(16)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 40).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#ffe05a', transparent: true, opacity: 0.8, depthWrite: false })), s = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.7, 4, 10), new THREE.MeshStandardMaterial({ color: '#3a5a4a' })); m.visible = s.visible = false; m.position.y = 0.1; this.world.add(m, s); m.s = s; return m; });
    this.lasM = [0, 1].map((i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(PCOL[i]).multiplyScalar(2.6) })); m.visible = false; this.world.add(m); return m; });
    this.saws = [...Array(4)].map(() => { const t = new Tank('saw'); t.root.visible = false; this.world.add(t.root); return t; }); this.decM = new Map(); this.cartM = new Tank('truck', '', 1.25); this.cartM.root.visible = false; this.world.add(this.cartM.root);
    this.tanks = new Map(); this.pt = [null, null]; this.drones = []; this.gt = new Map(); this.nums = []; this.pings = []; this.arcs = []; this.shake = 0; this.kick = new THREE.Vector2(); this.look = new THREE.Vector3(WW / 2, 0, HH / 2); this.zoom = 1; this.time = 0; this.gridV = -1; this.ray = new THREE.Raycaster(); this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.95); this.quality = 2; this.hurtT = 0; this.shakeK = 0.3;
    this.buildLobby(); addEventListener('resize', () => { this.resize(); setTimeout(() => this.resize(), 350); }); this.resize();
  }
  resize() { const w = innerWidth, h = innerHeight, pr = min(devicePixelRatio || 1, (this.phone ? [1, 1.5, 2] : [0.75, 1, 1.5])[this.quality]); this.r.setPixelRatio(pr); this.r.setSize(w, h, false); this.comp.setPixelRatio(pr); this.comp.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); const d = min(devicePixelRatio || 1, 2); this.ov.width = w * d; this.ov.height = h * d; this.g.setTransform(d, 0, 0, d, 0, 0); this.w = w; this.h = h; }
  setQuality(q) { this.quality = q; this.sun.shadow.mapSize.setScalar(q > (this.phone ? 1 : 0) ? 2048 : 1024); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.bloom.enabled = q > 0; this.resize(); }

  // ---------- пулы ----------
  inst(n, g, m, sh = false) { const i = new THREE.InstancedMesh(g, m, n); i.frustumCulled = false; i.castShadow = sh; i.count = 0; i.setColorAt(0, K.set('#fff')); this.world.add(i); return i; }
  pool(n, g, m, sh) { const i = this.inst(n, g, m, sh); return { i, n, l: [] }; }
  add(p, o) { if (p.l.length >= p.n) p.l.shift(); o.t = 0; o.c0 = new THREE.Color(o.c).multiplyScalar(o.glow || 1); if (o.c1) o.c1 = new THREE.Color(o.c1).multiplyScalar(o.glow1 ?? 1); o.rx = random() * 6; o.ry = random() * 6; p.l.push(o); }
  runPool(p, dt) {
    const l = p.l; let n = 0;
    for (let k = 0; k < l.length; k++) {
      const o = l[k]; o.t += dt; if (o.t >= o.life) continue; l[n] = o; const f = o.t / o.life;
      o.vy -= (o.g || 0) * dt; const d = 1 - min(0.9, (o.drag || 0) * dt); o.vx *= d; o.vz *= d; if (o.drag && !o.g) o.vy *= d; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const s = o.s0 + (o.s1 - o.s0) * f;
      if (o.g && o.y < s / 2) { o.y = s / 2; if (o.vy < -2) o.vy *= -0.35; else o.vy = 0; o.vx *= 0.8; o.vz *= 0.8; }
      if (o.st) { V.set(o.vx, o.vy, o.vz); const v = V.length(); Q.setFromUnitVectors(X, v > 0.001 ? V.multiplyScalar(1 / v) : X); M.compose(V2.set(o.x, o.y, o.z), Q, V.set(s * o.st, s, s)); } else if (o.len) { Q.setFromAxisAngle(UP, -o.a); M.compose(V2.set(o.x, o.y, o.z), Q, V.set(o.len, s, s)); } else { const sp = o.g ? 5 * (1 - f) : 0; o.rx += sp * dt; o.ry += sp * dt; Q.setFromEuler(E.set(o.rx, o.ry, 0)); M.compose(V2.set(o.x, o.y, o.z), Q, V.set(s, s, s)); }
      p.i.setMatrixAt(n, M); p.i.setColorAt(n, o.c1 ? K.copy(o.c0).lerp(o.c1, f) : o.c0); n++;
    }
    l.length = n; p.i.count = n; p.i.instanceMatrix.needsUpdate = true; p.i.instanceColor.needsUpdate = true;
  }
  decals(n, tex) { const g = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), i = new THREE.InstancedMesh(g, m, n); i.frustumCulled = false; for (let k = 0; k < n; k++) i.setMatrixAt(k, ZERO); this.world.add(i); return { i, n, k: 0 }; }
  decal(d, x, y, a, sx, sy) { M.compose(V.set(x, 0.03, y), Q.setFromAxisAngle(UP, -a), V2.set(sx, 1, sy)); d.i.setMatrixAt(d.k, M); d.i.instanceMatrix.needsUpdate = true; d.k = (d.k + 1) % d.n; }
  clearDecals() { for (const d of [this.tr, this.sc]) { for (let k = 0; k < d.n; k++) d.i.setMatrixAt(k, ZERO); d.i.instanceMatrix.needsUpdate = true; } }
  tex(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
  trackTex() { return this.tex(32, 64, (g) => { g.fillStyle = 'rgba(30,20,14,.34)'; for (const z of [2, 47]) for (let i = 0; i < 2; i++) g.fillRect(3 + i * 16, z, 9, 15); }); }
  scorchTex() { return this.tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(15,10,10,.75)'); r.addColorStop(0.5, 'rgba(20,14,12,.45)'); r.addColorStop(1, 'rgba(20,14,12,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }); }

  // ---------- лобби ----------
  buildLobby() {
    const l = this.lobby, wood = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 });
    const g = merge([C(9.5, 10, 0.8, '#d98c4a', 0, -0.4, 0, { s: 48 }), C(9.2, 9.2, 0.06, '#e8b077', 0, 0.02, 0, { s: 48 }), ...[-1, 1].flatMap((s) => [C(2.3, 2.6, 0.5, '#f3e6c8', s * 3.3, 0.25, 0, { s: 36 }), C(2.1, 2.1, 0.08, s < 0 ? PCOL[0] : PCOL[1], s * 3.3, 0.52, 0, { s: 36 })]), ...[...Array(26)].map((_, i) => { const a = i / 26 * TAU; return B(0.5, 0.5, 0.5, i % 2 ? '#f3e6c8' : '#2b2a30', cos(a) * 9, 0.28, sin(a) * 9, { ry: -a }); })]);
    const m = new THREE.Mesh(g.p, wood); m.receiveShadow = m.castShadow = true; l.add(m); this.lt = [null, null];
  }
  showLobby(on, tanks) { // tanks: [ключ|null, ключ|null]
    this.lobby.visible = on; this.arena.visible = this.world.visible = !on; this.inLobby = on; if (!on) return;
    this.applyLook({ ...LOOK[0], bg: '#f0a35e' }); this.scene.fog = null;
    tanks.forEach((k, i) => { if (this.lt[i]?.k === k) return; this.lt[i]?.dispose(); this.lt[i] = null; if (k) { const t = (this.lt[i] = new Tank(k, PCOL[i], 1.45 * (TANKS[k].size || 1))); t.k = k; t.spin = 0.8; this.lobby.add(t.root); } });
  }
  applyLook(L, night, fog) { this.L = L; const bg = night ? '#0b0f1c' : L.bg; this.scene.background = new THREE.Color(bg); this.scene.fog = new THREE.Fog(bg, ...(fog ? [27, 43] : L.fog)); this.sun.color.set(night ? '#8fa8ff' : L.sun); this.sun.intensity = night ? 0.35 : L.sunI; this.hemi.color.set(night ? '#6f86c8' : L.sky); this.hemi.groundColor.set(L.low); this.hemi.intensity = night ? 0.3 : L.hemi; this.scene.environmentIntensity = night ? 0.08 : 0.34; this.heads.forEach((h) => (h.intensity = night ? 420 : 0)); }

  // ---------- арена ----------
  build(w) {
    this.gridV = w.gridV; const z = w.run.zi, L = LOOK[z], A = this.arena, r = rng(w.node.seed + 3); this.zoneI = z;
    A.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); A.clear(); this.clearDecals(); for (const p of [this.solid, this.puff, this.hot]) p.l.length = 0;
    this.applyLook(L, w.node.mut === 'night', w.node.mut === 'fog'); this.showLobby(false);
    // пол с запечёнными тенями от стен
    const px = 32, gw = W * px, gh = H * px, map = this.tex(gw, gh, (g) => {
      g.fillStyle = L.ground; g.fillRect(0, 0, gw, gh);
      for (let i = 0; i < 260; i++) { const x = r() * gw, y = r() * gh, s = 20 + r() * 110; const q = g.createRadialGradient(x, y, 0, x, y, s); const c = r() < 0.5 ? L.ground2 : L.ground; q.addColorStop(0, c + '99'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(x - s, y - s, s * 2, s * 2); }
      const seg = (x0, y0, x1, y1, c, lw, dash = []) => { g.strokeStyle = c; g.lineWidth = lw; g.setLineDash(dash); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); };
      if (z === 4) { g.globalAlpha = 0.75; for (const y of [0.25, 0.75]) seg(0, gh * y, gw, gh * y, L.line, 5, [44, 40]); for (const x of [0.3, 0.7]) seg(gw * x, 0, gw * x, gh, L.line, 5, [44, 40]); for (const x of [0.3, 0.7]) for (let i = -4; i <= 4; i++) seg(gw * x + 70, gh / 2 + i * 17, gw * x + 130, gh / 2 + i * 17, L.line, 9); g.globalAlpha = 1; }
      if (z === 5) { g.globalAlpha = 0.65; for (let i = 0; i < 9; i++) { const x = 60 + r() * (gw - 260), y = 60 + r() * (gh - 200); g.strokeStyle = L.line; g.lineWidth = 6; g.strokeRect(x, y, 200, 96); } g.globalAlpha = 1; }
      if (z === 6) for (let i = 0; i < 34; i++) { const x = r() * gw, y = r() * gh, s = 12 + r() * r() * 90; g.fillStyle = 'rgba(70,72,95,.38)'; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); g.strokeStyle = 'rgba(225,228,245,.5)'; g.lineWidth = 3 + s * 0.06; g.beginPath(); g.arc(x, y + 2, s, 0.2, PI - 0.2); g.stroke(); }
      if (z === 3) for (let i = 0; i < 420; i++) { const x = r() * gw, y = r() * gh; g.strokeStyle = r() < 0.5 ? '#9cc46c' : '#557f38'; g.lineWidth = 2; for (const k of [-4, 0, 4]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + k, y - 9); g.stroke(); } }
      if (w.path) { g.globalAlpha = 0.8; g.strokeStyle = '#f3e6c8'; g.lineWidth = 9; g.setLineDash([20, 18]); g.lineJoin = 'round'; g.beginPath(); w.path.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * px / T, y * px / T)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      g.globalAlpha = z === 2 ? 0.5 : z > 3 ? 0 : 0.28; g.strokeStyle = z === 2 ? '#2d242b' : L.line; g.lineWidth = z === 2 ? 2 : 1.5; if (z === 2) { for (let i = 0; i <= W; i += 2) { g.beginPath(); g.moveTo(i * px, 0); g.lineTo(i * px, gh); g.stroke(); } for (let i = 0; i <= H; i += 2) { g.beginPath(); g.moveTo(0, i * px); g.lineTo(gw, i * px); g.stroke(); } } else for (let i = 0; i < 46; i++) { let x = r() * gw, y = r() * gh; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += 14 + r() * 26; y += (r() - 0.5) * 16; g.lineTo(x, y); } g.stroke(); }
      g.globalAlpha = 1; for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? L.ground2 : L.line; g.globalAlpha = 0.35; const s = 1 + r() * 3; g.fillRect(r() * gw, r() * gh, s, s); } g.globalAlpha = 1;
      if (w.node.mut === 'ice') { g.fillStyle = 'rgba(190,232,255,.45)'; g.fillRect(0, 0, gw, gh); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = r() * gw, y = r() * gh; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + r() * 60, y - 20 - r() * 30); g.stroke(); } }
      g.filter = 'blur(9px)'; g.fillStyle = 'rgba(30,14,10,.55)'; for (let i = 0; i < W * H; i++) if (w.grid[i] && w.grid[i] !== DITCH) g.fillRect((i % W) * px - 5, floor(i / W) * px - 5, px + 10, px + 12); g.strokeStyle = 'rgba(30,14,10,.6)'; g.lineWidth = 22; g.strokeRect(0, 0, gw, gh); g.filter = 'none';
    });
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(WW, HH).rotateX(-PI / 2), new THREE.MeshStandardMaterial({ map, roughness: w.node.mut === 'ice' ? 0.18 : 0.88, metalness: 0 })); fl.position.set(WW / 2, 0, HH / 2); fl.receiveShadow = true; A.add(fl);
    const out = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-PI / 2), new THREE.MeshStandardMaterial({ color: K.set(L.ground2).clone().multiplyScalar(0.92), roughness: 1 })); out.position.set(WW / 2, -0.35, HH / 2); out.receiveShadow = true; A.add(out);
    const mat = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: z === 1 ? 0.3 : 0.7, metalness: 0.02 });
    const mk = (geo, list, o = {}) => { if (!list.length && !o.pad) return null; const m = new THREE.InstancedMesh(geo, o.mat || mat(), list.length + (o.pad || 0)); for (let i = 0; i < (o.pad || 0); i++) m.setMatrixAt(list.length + i, ZERO); m.castShadow = o.sh !== false; m.receiveShadow = true; m.frustumCulled = false; list.forEach((q, i) => { M.compose(V.set(q[0], q[1] || 0, q[2]), Q.setFromAxisAngle(UP, q[3] || 0), V2.setScalar(q[4] || 1)); m.setMatrixAt(i, M); }); A.add(m); return m; };
    // блоки
    const [s1, s2] = L.steel, [b1, b2] = L.brick;
    let steel = merge([B(1.98, 1.5, 1.98, s1, 0, 0.75, 0, { r: 0.12 }), B(1.5, 0.12, 1.5, s2, 0, 1.52, 0, { r: 0.05 }), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => C(0.1, 0.1, 0.08, s2, a * 0.82, 1.52, b * 0.82, { s: 8 })), B(2.0, 0.2, 2.0, s2, 0, 0.3, 0, { r: 0.04 })]).p;
    const br = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) { const o = j % 2; br.push(B(o ? 0.94 : 0.94, 0.4, o ? 0.94 : 0.94, (i + j + k) % 2 ? b1 : b2, (i - 0.5) * 0.98, 0.22 + j * 0.42, (k - 0.5) * 0.98, { r: 0.07 })); }
    let brick = merge(br).p, tint = null;
    if (z === 0 || z === 1 || z === 2) {} else if (z === 3) { brick = merge([B(1.8, 1.3, 1.8, b1, 0, 0.66, 0, { r: 0.06 }), ...[-0.62, 0, 0.62].map((x) => B(0.1, 1.34, 1.84, b2, x, 0.67, 0, { sharp: 1 })), ...[0.12, 1.2].map((y) => B(1.88, 0.16, 1.88, b2, 0, y, 0, { r: 0.03 }))]).p; steel = merge([B(1.98, 1.6, 1.98, s1, 0, 0.8, 0, { r: 0.35 }), B(1.5, 0.3, 1.4, '#6f9c4a', 0.1, 1.55, 0.1, { r: 0.12 }), B(0.5, 0.9, 0.12, '#6f9c4a', -0.4, 1.1, 0.98, { r: 0.05 }), B(0.36, 0.6, 0.12, '#7fb055', 0.5, 1.2, 0.98, { r: 0.05 }), B(1.4, 0.12, 2.0, s2, 0, 0.7, 0, { sharp: 1 })]).p; }
    if (z === 4) { brick = merge([B(1.9, 0.5, 1.1, '#ffffff', 0, 0.5, 0, { r: 0.14 }), B(1.1, 0.5, 0.96, '#ffffff', -0.1, 0.92, 0, { r: 0.18 }), B(1.12, 0.3, 0.84, '#2b2a30', -0.1, 0.92, 0, { r: 0.05 }), B(0.84, 0.3, 0.99, '#2b2a30', -0.1, 0.92, 0, { r: 0.05 }), ...[-0.6, 0.6].flatMap((x) => [-0.5, 0.5].map((q) => C(0.24, 0.24, 0.16, '#1f1e24', x, 0.25, q, { rx: PI / 2 }))), ...[-0.36, 0.36].map((q) => B(0.05, 0.12, 0.2, '#ffe9a8', 0.95, 0.55, q, { sharp: 1 }))]).p; tint = ['#d8463a', '#3f7dc8', '#f0c330', '#f3e6c8', '#4faa6a', '#e07a2a']; steel = merge([B(1.98, 1.3, 1.98, s1, 0, 0.65, 0, { r: 0.1 }), ...[-0.6, 0, 0.6].map((x) => B(0.28, 0.3, 2.0, s2, x, 0.95, 0, { sharp: 1 })), B(1.6, 0.1, 1.6, '#a8a297', 0, 1.32, 0)]).p; }
    if (z === 5) { steel = merge([B(1.98, 1.7, 1.98, '#ffffff', 0, 0.85, 0, { r: 0.04 }), ...[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].flatMap((x) => [B(0.12, 1.5, 2.03, '#d4d4d4', x, 0.85, 0, { sharp: 1 }), B(0.12, 0.05, 1.8, '#d4d4d4', x, 1.7, 0, { sharp: 1 })]), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => B(0.2, 1.76, 0.2, '#8a8a8a', a * 0.92, 0.86, b * 0.92, { sharp: 1 }))]).p; brick = merge([B(0.94, 0.9, 1.86, b1, -0.48, 0.46, 0, { r: 0.05 }), B(0.94, 0.9, 1.86, b2, 0.48, 0.46, 0, { r: 0.05 }), B(1.3, 0.7, 1.2, b1, 0, 1.24, 0, { r: 0.05 }), B(1.34, 0.12, 1.24, '#f3e6c8', 0, 1.24, 0, { sharp: 1 })]).p; }
    if (z === 6) { steel = merge([fin2(1.24, s1, 0, 0.72, 0), fin2(0.7, s2, 0.55, 1.2, 0.3), B(1.96, 0.7, 1.96, s2, 0, 0.35, 0, { r: 0.2 })]).p; brick = merge([...[[0, 0, 1.9, 0.42], [0.5, 0.4, 1.3, 0.34], [-0.5, 0.35, 1.2, 0.34], [0.35, -0.5, 1.1, 0.3], [-0.45, -0.45, 1.4, 0.34]].map(([x, y, h, R], i) => C(0.03, R, h, i % 2 ? b1 : b2, x, h / 2, y, { s: 6, rx: y * 0.3, rz: -x * 0.3 })), B(1.7, 0.24, 1.7, s2, 0, 0.12, 0, { r: 0.08 })]).p; }
    const cont = ['#c8503a', '#3a78b8', '#4a9a6a', '#e0a83a', '#8a8f98']; const barrel = merge([C(0.72, 0.72, 1.5, '#d8342b', 0, 0.75, 0, { s: 20 }), C(0.76, 0.76, 0.1, '#8f1d17', 0, 0.42, 0, { s: 20 }), C(0.76, 0.76, 0.1, '#8f1d17', 0, 1.08, 0, { s: 20 }), C(0.66, 0.66, 0.06, '#f3e6c8', 0, 1.51, 0, { s: 20 }), B(0.1, 0.5, 0.5, '#ffd23b', 0.7, 0.75, 0, { rx: PI / 4, sharp: 1 }), B(0.5, 0.5, 0.1, '#ffd23b', 0, 0.75, 0.7, { rz: PI / 4, sharp: 1 }), B(0.44, 0.03, 0.44, '#ffd23b', 0, 1.545, 0, { ry: PI / 4, sharp: 1 })]).p;
    this.tileRef = new Map(); const by = { [STEEL]: [], [BRICK]: [], [BARREL]: [], [DITCH]: [] }; for (let i = 0; i < W * H; i++) if (w.grid[i]) by[w.grid[i]].push([((i % W) + 0.5) * T, 0, (floor(i / W) + 0.5) * T, 0, 1, i]);
    for (const [g, k] of [[steel, STEEL], [brick, BRICK], [barrel, BARREL]]) { const turned = z === 4 && k === BRICK ? by[k].map((q) => [q[0], 0, q[2], (r.int(2) * PI) / 2 + (r() - 0.5) * 0.3, 1, q[5]]) : by[k]; const m = mk(g, turned, k === BRICK ? { pad: 60 } : {}); if (!m) continue; if (k === BRICK) { this.brM = m; this.brN = by[k].length; for (let j = 0; j < 60; j++) m.setColorAt(this.brN + j, K.set(tint ? tint[j % 6] : '#fff')); } by[k].forEach((q, j) => { const c = k === BRICK && tint ? r.pick(tint) : k === STEEL && z === 5 ? cont[(floor((q[5] % W) / 3) * 7 + floor(q[5] / W / 2) * 3) % 5] : '#ffffff'; this.tileRef.set(q[5], { m, j, x: q[0], z: q[2], k, s: 0, c }); m.setColorAt(j, K.set(c)); }); }
    if (by[DITCH].length) { const m = mk(new THREE.PlaneGeometry(2, 2).rotateX(-PI / 2), by[DITCH].map((q) => [q[0], 0.05, q[2]]), { sh: false, mat: this.ditchMat(L, z === 2) }); m.receiveShadow = false; }
    // борт арены
    const bl = [], bw = merge([B(2.0, 1.1, 1.3, z === 5 ? '#8f959c' : s1, 0, 0.45, 0, { r: 0.2 }), B(1.2, 0.2, 1.34, z === 2 ? '#d29a34' : s2, 0, 0.72, 0, { r: 0.05 })]).p; for (let i = 0; i < W; i++) { bl.push([i * T + 1, 0, -0.7], [i * T + 1, 0, HH + 0.7]); } for (let j = -1; j <= H; j++) { bl.push([-0.7, 0, j * T + 1, PI / 2], [WW + 0.7, 0, j * T + 1, PI / 2]); } mk(bw, bl);
    // декорации снаружи
    const spots = (n, a, b) => [...Array(n)].map(() => { const an = r() * TAU, d = a + r() * (b - a); let x = WW / 2 + cos(an) * (WW / 2 + d), y = HH / 2 + sin(an) * (HH / 2 + d); return [x, -0.35, y, r() * TAU, 0.7 + r() * 0.9]; }).filter((q) => q[0] < -3.5 || q[0] > WW + 3.5 || q[2] < -3.5 || q[2] > HH + 3.5);
    const far = (l) => l.filter((q) => q[2] < HH); // высокое не ставим между камерой и ареной
    const rock = (c, c2) => merge([fin2(1.5, c, 0, 0.6, 0), fin2(0.9, c2, 1.3, 0.35, 0.5), fin2(0.6, c, -1.1, 0.2, 0.9)]).p;
    if (z === 0) { mk(rock('#c08650', '#a56c3b'), spots(46, 4, 34)); mk(merge([C(0.42, 0.5, 3.2, '#4f8f4a', 0, 1.6, 0, { s: 10 }), S(0.42, '#4f8f4a', 0, 3.2, 0), C(0.26, 0.26, 1.0, '#4f8f4a', 0.7, 1.7, 0, { rz: PI / 2, s: 8 }), C(0.26, 0.26, 1.1, '#5da356', 1.15, 2.2, 0, { s: 8 }), S(0.26, '#5da356', 1.15, 2.75, 0), C(0.24, 0.24, 0.8, '#5da356', -0.6, 1.2, 0, { rz: PI / 2, s: 8 }), C(0.24, 0.24, 0.8, '#5da356', -0.95, 1.55, 0, { s: 8 }), S(0.24, '#5da356', -0.95, 1.95, 0), S(0.18, '#ff7aa8', 0, 3.65, 0)]).p, spots(44, 3.5, 24)); }
    if (z === 1) { mk(rock('#dcebf5', '#b9d3e4'), spots(36, 4, 34)); mk(merge([C(0.3, 0.36, 1.2, '#7a5638', 0, 0.6, 0, { s: 8 }), C(0.2, 1.7, 1.7, '#2f6b5c', 0, 1.7, 0, { s: 9 }), C(0.1, 1.35, 1.5, '#3a7f6c', 0, 2.7, 0, { s: 9 }), C(0, 1.0, 1.4, '#e9f4fb', 0, 3.6, 0, { s: 9 })]).p, spots(80, 3.5, 34)); }
    if (z === 2) { mk(merge([B(5, 2.4, 2.4, '#a5482f', 0, 1.2, 0), ...[-2, -1.2, -0.4, 0.4, 1.2, 2].map((x) => B(0.14, 2.2, 2.5, '#7d3321', x, 1.2, 0, { sharp: 1 }))]).p, spots(34, 5, 26)); mk(merge([C(0.9, 1.3, 9, '#6c6f7c', 0, 4.5, 0, { s: 14 }), C(1.05, 1.05, 0.6, '#d8463a', 0, 8, 0, { s: 14 }), C(0.7, 0.7, 0.1, '#30262c', 0, 9.05, 0, { s: 14 })]).p, far(spots(22, 7, 34))); mk(merge([C(1.7, 1.7, 2.6, '#c98a2e', 0, 1.3, 0, { s: 20 }), C(1.75, 1.75, 0.2, '#8f5c14', 0, 2.2, 0, { s: 20 })]).p, spots(24, 4, 22)); }
    if (z === 3) { mk(merge([C(0.22, 0.34, 4.4, '#8a6238', 0, 2.2, 0, { s: 8, rz: 0.08 }), ...[0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.047; return B(2.3, 0.1, 0.62, i % 2 ? '#3f8a3a' : '#54a348', -0.18 + cos(a) * 1.05, 4.3, sin(a) * 1.05, { ry: -a, rz: -0.32, r: 0.04 }); }), S(0.2, '#8a5a30', 0, 4.05, 0.25), S(0.2, '#8a5a30', -0.3, 4.05, -0.1)]).p, far(spots(70, 3.5, 30))); mk(merge([S(0.9, '#4f9440', 0, 0.4, 0), S(0.7, '#62a84e', 0.8, 0.3, 0.3), S(0.6, '#3f7f36', -0.7, 0.25, 0.4), S(0.12, '#ff7aa8', 0.3, 1.15, 0.5), S(0.12, '#ffe05a', -0.4, 0.95, 0.75)]).p, spots(90, 3, 26)); mk(rock('#8a9480', '#6f7a68'), spots(18, 4, 30)); }
    if (z === 4) { const win = []; for (let y = 0; y < 5; y++) for (const q of [-1.6, 0, 1.6]) win.push(B(0.9, 0.8, 0.1, '#ffe9a8', q, 1.6 + y * 1.7, 2.71, { sharp: 1 }), B(0.1, 0.8, 0.9, '#bfe0f0', 2.71, 1.6 + y * 1.7, q, { sharp: 1 })); const bd = (c, c2, h) => merge([B(5.4, h, 5.4, c, 0, h / 2, 0, { r: 0.1 }), B(5.7, 0.4, 5.7, c2, 0, h, 0, { r: 0.05 }), B(1.4, 0.8, 1.4, '#8a8f98', 1, h + 0.5, -1), ...win.slice(0, Math.floor((h - 1) / 1.7) * 6)]).p; const flat = (l) => l.map((q) => [q[0], q[1], q[2], 0, 0.9 + (q[4] - 0.7) * 0.3]); mk(bd('#c98a6a', '#8a5a42', 9.6), far(flat(spots(16, 7, 34)))); mk(bd('#d8cdb8', '#a89a80', 6.4), far(flat(spots(16, 6, 30)))); mk(bd('#7a94a8', '#566a7a', 8.2), far(flat(spots(12, 7, 34)))); mk(merge([C(0.08, 0.12, 4, INK, 0, 2, 0, { s: 8 }), B(1.2, 0.1, 0.14, INK, 0.5, 4, 0), B(0.5, 0.12, 0.26, '#ffe9a8', 1.0, 3.92, 0)]).p, spots(26, 2.6, 6)); }
    if (z === 5) { for (const c of ['#c8503a', '#3a78b8', '#4a9a6a', '#e0a83a']) mk(merge([B(6, 2.5, 2.4, c, 0, 1.25, 0, { r: 0.05 }), ...[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => B(0.2, 2.3, 2.46, c, x, 1.25, 0, { sharp: 1 })), B(6, 2.5, 2.4, shadeOf(c), 0.5, 3.75, 0.1, { r: 0.05 })]).p, far(spots(12, 5.5, 26)).map((q) => [q[0], q[1], q[2], r.int(2) * PI / 2, 1])); mk(merge([...[-2, 2].flatMap((x) => [-1.6, 1.6].map((q) => B(0.4, 9, 0.4, '#e0a83a', x, 4.5, q, { sharp: 1 }))), B(4.6, 0.6, 3.8, '#e0a83a', 0, 9, 0), B(1, 0.7, 13, '#d8903a', 0, 9.7, 3.5), B(1.4, 1.4, 1.6, '#f3e6c8', 0, 8.3, 1), C(0.05, 0.05, 4, INK, 0, 7.5, 8, { s: 5 })]).p, far(spots(7, 9, 26))); }
    if (z === 6) { mk(rock('#8a8d9f', '#6f7286'), spots(60, 4, 34)); mk(merge([C(1.9, 2.4, 0.7, '#8d90a2', 0, 0.3, 0, { s: 18 }), C(1.5, 1.5, 0.72, '#3a3d55', 0, 0.34, 0, { s: 18 })]).p, spots(26, 5, 30)); mk(merge([C(1.1, 1.5, 1.4, '#e0b23a', 0, 2, 0, { s: 8 }), C(0.6, 0.9, 1.1, '#e8e4da', 0, 3.2, 0, { s: 8 }), ...[0, 1, 2, 3].map((i) => B(0.14, 2.2, 0.14, STEELC, cos(i * 1.57 + 0.78) * 1.6, 0.9, sin(i * 1.57 + 0.78) * 1.6, { rz: -cos(i * 1.57 + 0.78) * 0.35, rx: sin(i * 1.57 + 0.78) * 0.35 })), C(0.04, 0.04, 2.4, INK, 3, 1.2, 0, { s: 5 }), B(1.1, 0.7, 0.05, PCOL[0], 3.55, 2.0, 0, { sharp: 1 })]).p, spots(6, 6, 18)); }
    if (w.path) { const [gx, gy] = w.path.at(-1); mk(merge([...[-1, 1].flatMap((s) => [B(0.6, 3.4, 0.6, '#f3e6c8', 0, 1.7, s * 2.2), B(0.64, 0.5, 0.64, '#e33b3b', 0, 2.2, s * 2.2, { sharp: 1 })]), B(0.5, 0.8, 5, '#e33b3b', 0, 3.6, 0)]).p, [[gx + 0.6, 0, gy]]); }
    this.look.set(5, 0, HH / 2);
  }
  ditchMat(L, lava) { this.dU = { t: { value: 0 }, a: { value: new THREE.Color(L.ditch) }, b: { value: new THREE.Color(L.ditch2) }, k: { value: lava ? 1.7 : 1 } }; const u = this.dU; return new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec3 p;void main(){p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'varying vec3 p;uniform float t,k;uniform vec3 a,b;vec2 h(vec2 q){return fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5);}void main(){vec2 q=p.xz*.55,i=floor(q),f=fract(q);float m=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h(i+g);o=.5+.5*sin(t*.7+6.28*o);m=min(m,length(g+o-f));}float c=smoothstep(.35,.75,m);gl_FragColor=vec4(mix(a*.75,b,c)*k,1.);}' }); }
  buildTiles(l, w) { if (!this.brM) return; for (const i of l) { const j = this.brN++; if (j >= this.brM.count) return; const x = ((i % W) + 0.5) * T, y = (floor(i / W) + 0.5) * T; M.makeTranslation(x, 0, y); this.brM.setMatrixAt(j, M); this.brM.instanceMatrix.needsUpdate = true; this.tileRef.set(i, { m: this.brM, j, x, z: y, k: BRICK, s: 0, c: '#ffffff' }); this.smoke(x, y, 0.4, 3, 0.7, this.L.ground2, 1); } }
  flashTile(i) { const q = this.tileRef.get(i); if (!q || !q.m) return; q.s = 1; (this.hotTiles ||= new Set()).add(q); }
  killTile(i) { const q = this.tileRef.get(i); if (!q) return; q.m.setMatrixAt(q.j, ZERO); q.m.instanceMatrix.needsUpdate = true; this.tileRef.delete(i); this.hotTiles?.delete(q); }

  // ---------- эффекты ----------
  debris(x, y, h, n, c, sp = 8, s = 0.35) { for (let i = 0; i < n; i++) { const a = random() * TAU, v = sp * (0.3 + random()); this.add(this.solid, { x: x + cos(a) * 0.4, y: h, z: y + sin(a) * 0.4, vx: cos(a) * v, vy: 4 + random() * sp, vz: sin(a) * v, g: 26, s0: s * (0.5 + random()), s1: 0, life: 0.8 + random() * 0.8, c: Array.isArray(c) ? c[floor(random() * c.length)] : c }); } }
  sparks(x, y, h, n, a, spread, c = '#ffd27a', sp = 16, glow = 3) { for (let i = 0; i < n; i++) { const b = a + (random() - 0.5) * spread, v = sp * (0.4 + random() * 0.8); this.add(this.hot, { x, y: h, z: y, vx: cos(b) * v, vy: (random() - 0.2) * sp * 0.5, vz: sin(b) * v, drag: 5, s0: 0.17, s1: 0.02, st: 4, life: 0.16 + random() * 0.2, c, glow }); } }
  smoke(x, y, h, n, r, c = '#6f6660', up = 2.5) { for (let i = 0; i < n; i++) { const a = random() * TAU, d = random() * r; this.add(this.puff, { x: x + cos(a) * d, y: h + random() * 0.6, z: y + sin(a) * d, vx: cos(a) * r * 1.4, vy: up * (0.5 + random()), vz: sin(a) * r * 1.4, drag: 2.5, s0: r * (0.5 + random() * 0.5), s1: 0, life: 0.5 + random() * 0.7, c }); } }
  ring(x, y, r, c, life = 0.35, op = 0.9) { const m = this.rings.find((q) => !q.visible) || this.rings[0]; m.visible = true; m.position.x = x; m.position.z = y; m.material.color.set(c).multiplyScalar(1.6); m.u = { t: 0, r, life, op }; }
  boom(x, y, r, k) {
    const big = r > 3.2, cols = k === 'salute' ? ['#ff5a8a', '#ffe05a', '#6af0ff', '#9aff7a'] : null;
    for (let i = 0; i < 6 + r * 4; i++) { const a = random() * TAU, d = random() * r * 0.55; this.add(this.hot, { x: x + cos(a) * d, y: 0.5 + random() * r * 0.4, z: y + sin(a) * d, vx: cos(a) * r * 2, vy: 1 + random() * r * 1.6, vz: sin(a) * r * 2, drag: 4, s0: r * (0.35 + random() * 0.4), s1: 0, life: 0.18 + random() * 0.26, c: cols ? cols[i % 4] : i % 3 ? '#ffb13b' : '#fff0b8', glow: 1.9, c1: cols ? cols[i % 4] : '#ff4a14', glow1: 1.1 }); }
    this.smoke(x, y, 0.6, 4 + r * 2, r * 0.55, this.zoneI === 1 ? '#8b98a6' : '#5b4c48'); this.sparks(x, y, 0.8, 6 + r * 3, 0, TAU, cols ? cols[floor(random() * 4)] : '#ffc05a', 10 + r * 4); this.ring(x, y, r * 1.15, '#fff2c8', 0.28); this.decal(this.sc, x, y, random() * 6, r * 1.7, r * 1.7);
    const l = this.boomL[this.boomI++ % 3]; l.position.set(x, 2.2, y); l.u = r * 55; if (big) this.quake(0.4, x, y);
  }
  quake(k, x, y) { const d = x === undefined ? 0 : hypot(x - this.look.x, y - this.look.z); this.shake = max(this.shake, min(0.8, k) * max(0, 1 - d / 30)); } // толчки не складываются: берём самый сильный
  num(x, y, v, o = {}) { if (this.nums.length > 60) this.nums.shift(); this.nums.push({ x: x + (random() - 0.5) * (o.w || 1.2), y: y + (random() - 0.5) * (o.w || 0), h: 2, v, t: 0, ...o }); }

  fx(t, d, w) {
    switch (t) {
      case 'text': this.num(d.x, d.y, d.s, { c: '#8fe8ff' }); break;
      case 'ring': this.ring(d.x, d.y, d.r, d.c, 0.5); break;
      case 'emp': this.ring(d.x, d.y, d.r, '#8fd8ff', 0.5); this.ring(d.x, d.y, d.r * 0.6, '#ffffff', 0.35); for (let i = 0; i < 9; i++) { const a = random() * TAU; this.bolt([d.x, d.y], [d.x + cos(a) * d.r * 0.9, d.y + sin(a) * d.r * 0.9], '#8fd8ff'); } break;
      case 'laser': { const p = this.pt[d.i]; if (p) p.lz = d.t; break; }
      case 'blink': this.ring(d.x, d.y, 3, PCOL[d.i], 0.4); this.sparks(d.x, d.y, 1, 22, 0, TAU, PCOL[d.i], 18); break;
      case 'rally': for (const p of w.players) if (p.active) { this.ring(p.x, p.y, 4, '#ff5a4a', 0.5); this.sparks(p.x, p.y, 1, 14, 0, TAU, '#ffcf4a', 14); } break;
      case 'smoke': this.ring(d.x, d.y, d.r, '#ffffff', 0.5); break;
      case 'decoy': this.ring(d.x, d.y, 2.4, '#ff9ad0', 0.4); break;
      case 'build': this.buildTiles(d, w); break;
      case 'jump': { const t = this.tanks.get(d.id); if (t) t.j = { t: 0, T: d.t }; this.smoke(d.x, d.y, 0.4, 10, 2.2, this.L.ground2, 2); break; }
      case 'shot': { const c = PCOL[d.i], p = this.pt[d.i]; if (p) p.recoil = 1; this.add(this.hot, { x: d.x, y: 1.05, z: d.y, vx: 0, vy: 0, vz: 0, s0: d.k === 'hammer' ? 1.5 : 0.8, s1: 0, life: 0.07, c: '#fff0b8', glow: 2.6 }); this.sparks(d.x, d.y, 1.05, d.k === 'hammer' || d.k === 'porcupine' ? 8 : 2, d.a, 0.7, c, 18); if (d.k === 'hammer' || d.k === 'porcupine') { this.smoke(d.x, d.y, 0.9, 3, 0.5, '#b9aea2', 1); if (d.i === w.me) { this.kick.set(-cos(d.a) * 0.5, -sin(d.a) * 0.5); } } else if (d.i === w.me) this.kick.set(-cos(d.a) * 0.1, -sin(d.a) * 0.1); break; }
      case 'eshot': this.add(this.hot, { x: d.x, y: 1, z: d.y, vx: 0, vy: 0, vz: 0, s0: d.k === 'boss' ? 3 : 1, s1: 0, life: 0.1, c: '#ff5a7a', glow: 2 }); break;
      case 'spark': this.sparks(d.x, d.y, 0.95, d.crit ? 9 : 4, d.a + PI, 2.2, d.crit ? '#ff6a3a' : '#ffe08a', d.crit ? 20 : 13); break;
      case 'ric': this.sparks(d.x, d.y, 0.95, 5, 0, TAU, d.s ? '#8fe0ff' : '#ffffff', 12); break;
      case 'wall': this.sparks(d.x, d.y, 0.95, 3, 0, TAU, d.own === 2 ? '#ff4a6a' : '#ffe08a', 8); if (d.g === BRICK) this.debris(d.x, d.y, 1, 2, this.L.brick, 5, 0.2); break;
      case 'absorb': this.sparks(d.x, d.y, 1, 3, 0, TAU, '#8fe8ff', 8); break;
      case 'boom': this.boom(d.x, d.y, d.r, d.k); break;
      case 'tile': this.flashTile(d.i); break;
      case 'tiledie': this.killTile(d.i); if (d.g === BRICK) { this.debris(d.x, d.y, 0.9, 14, this.L.brick, 7, 0.45); this.smoke(d.x, d.y, 0.5, 3, 0.8, this.L.brick[1], 1.5); } else if (d.g === STEEL) this.debris(d.x, d.y, 0.9, 16, this.L.steel, 9, 0.5); break;
      case 'die': { const s = EN[d.k], big = s.boss || d.k === 'nest' || d.k === 'gen'; this.boom(d.x, d.y, d.r * (big ? 2.4 : 1.5)); const t = this.tanks.get(d.id); if (t) { this.wrecks ||= []; this.wrecks.push({ t, v: 7 + random() * 4, y: 0, s: (random() - 0.5) * 8, x: (random() - 0.5) * 5, z: (random() - 0.5) * 5, l: 0 }); this.tanks.delete(d.id); } this.debris(d.x, d.y, 1, big ? 40 : 10, ['#37363d', '#8d929c', '#c9402f'], big ? 14 : 8, big ? 0.7 : 0.35); if (s.boss) { this.quake(1.3); this.late ||= []; for (let i = 0; i < 9; i++) this.late.push({ t: i * 0.16, f: () => this.boom(d.x + (random() - 0.5) * 7, d.y + (random() - 0.5) * 7, 2 + random() * 2.4) }); } break; }
      case 'hurt': { const p = this.pt[d.i]; if (p) p.fl = 1; this.sparks(d.x, d.y, 1, 8, 0, TAU, '#ff6a4a', 12); if (d.i === w.me) { this.quake(0.32); this.hurtT = 1; } break; }
      case 'heal': this.num(d.x, d.y, '+' + Math.round(d.v), { c: '#6dff9a' }); break;
      case 'num': this.num(d.x, d.y, d.v ? Math.round(d.v) : 'щит', { crit: d.crit, cross: d.cross, q: d.q, w: d.w, c: d.v ? 0 : '#8fe8ff' }); break;
      case 'dash': for (let i = 0; i < 9; i++) this.add(this.puff, { x: d.x + (random() - 0.5), y: 0.4, z: d.y + (random() - 0.5), vx: -cos(d.a) * (3 + random() * 8), vy: 1 + random() * 2, vz: -sin(d.a) * (3 + random() * 8), drag: 3, s0: 0.9, s1: 0, life: 0.45, c: this.L.ground2 }); this.sparks(d.x, d.y, 0.5, 8, d.a + PI, 0.8, PCOL[d.i], 20); break;
      case 'wave2': this.ring(d.x, d.y, d.r, '#8fe8ff', 0.35); this.quake(0.2, d.x, d.y); break;
      case 'ability': this.ring(d.x, d.y, 4, PCOL[d.i], 0.4); break;
      case 'arc': for (let i = 1; i < d.length; i++) this.bolt(d[i - 1], d[i], '#8fd8ff'); break;
      case 'bolt': for (let i = 0; i < 6; i++) this.add(this.hot, { x: d.x + (random() - 0.5) * 0.7, y: 1 + i * 1.6, z: d.y + (random() - 0.5) * 0.7, vx: 0, vy: 0, vz: 0, s0: 0.9, s1: 0, life: 0.2, c: '#bfe6ff', glow: 3 }); this.ring(d.x, d.y, 2.2, '#8fd8ff', 0.3); this.sparks(d.x, d.y, 0.5, 10, 0, TAU, '#8fd8ff', 16); break;
      case 'spawn': this.ring(d.x, d.y, EN[d.k].r * 2, '#ff4a5a', 0.8, 0.7); break;
      case 'land': this.smoke(d.x, d.y, 0.3, 5, EN[d.k].r, this.L.ground2, 1); this.quake(EN[d.k].boss ? 0.9 : 0.05, d.x, d.y); break;
      case 'down': this.boom(d.x, d.y, 2.4); this.quake(0.5); break;
      case 'revive': this.ring(d.x, d.y, 5, '#6dff9a', 0.6); this.sparks(d.x, d.y, 0.6, 24, 0, TAU, '#6dff9a', 16); break;
      case 'pick': this.sparks(d.x, d.y, 1, 3, 0, TAU, d.k === 'scrap' ? '#ffcf4a' : '#6dff9a', 6); break;
      case 'mortar': this.smoke(d.x, d.y, 1.6, 4, 0.6, '#b9aea2', 3); break;
      case 'roar': case 'warn': this.quake(0.25); break;
      case 'shieldup': this.ring(d.x, d.y, 9, '#8fe8ff', 0.7); break;
      case 'shielddown': this.ring(d.x, d.y, 9, '#ffcf4a', 0.7); this.quake(0.6); break;
      case 'ping': this.pings.push({ ...d, t: 0 }); this.ring(d.x, d.y, 2.6, PCOL[d.i], 0.8); break;
    }
  }
  bolt(a, b, c) { const n = max(2, Math.ceil(hypot(b[0] - a[0], b[1] - a[1]) / 1.1)); let px = a[0], py = a[1]; for (let i = 1; i <= n; i++) { const f = i / n, j = i === n ? 0 : 0.7, x = a[0] + (b[0] - a[0]) * f + (random() - 0.5) * j, y = a[1] + (b[1] - a[1]) * f + (random() - 0.5) * j, l = hypot(x - px, y - py); this.add(this.hot, { x: (x + px) / 2, y: 1.1, z: (y + py) / 2, vx: 0, vy: 0, vz: 0, s0: 0.2, s1: 0.04, len: l * 1.15, a: Math.atan2(y - py, x - px), life: 0.16, c, glow: 3 }); px = x; py = y; } }

  aim(mx, my) { V.set((mx / this.w) * 2 - 1, -(my / this.h) * 2 + 1, 0); this.ray.setFromCamera(V, this.cam); const o = this.ray.ray.intersectPlane(this.plane, V2); return o ? [o.x, o.z] : null; }
  scr(x, y, h = 0) { V.set(x, h, y).project(this.cam); return [(V.x * 0.5 + 0.5) * this.w, (-V.y * 0.5 + 0.5) * this.h, V.z]; }

  // ---------- кадр ----------
  frame(w, dt, ui) {
    this.time += dt; this.g.clearRect(0, 0, this.w, this.h);
    if (this.inLobby) return this.frameLobby(dt);
    const me = w.my, tm = this.time, dead = me.state === 'dead', fo = dead && w.ally.active ? w.ally : me;
    if (this.late) { for (const l of this.late) { l.t -= dt; if (l.t <= 0) l.f(); } this.late = this.late.filter((l) => l.t > 0); }
    this.zoom += ((w.node?.obj === 'boss' ? 1.16 : 1) - this.zoom) * min(1, 2 * dt);
    // камера
    const ax = (ui.ax - fo.x) * 0.2, ay = (ui.ay - fo.y) * 0.2, al = hypot(ax, ay), am = al > 4 ? 4 / al : 1, k = min(1, 7 * dt);
    this.look.x += (min(WW - 8, max(8, fo.x + ax * am)) - this.look.x) * k; this.look.z += (min(HH - 5, max(6, fo.y + ay * am)) - this.look.z) * k;
    this.shake = max(0, this.shake - dt * 2.4); this.kick.multiplyScalar(1 - min(1, 12 * dt)); const sh = this.shake * this.shakeK * 0.55, zz = this.zoom * (this.cam.aspect < 1.5 ? 1.15 : this.h < 520 ? 0.86 : 1);
    const cx = this.look.x + sin(tm * 38) * sh + this.kick.x * this.shakeK, cz = this.look.z + cos(tm * 33) * sh + this.kick.y * this.shakeK;
    this.cam.position.set(cx, 27 * zz, cz + 17.5 * zz); this.cam.lookAt(cx, 0, cz + 0.8);
    this.sun.target.position.set(this.look.x, 0, this.look.z); this.sun.position.set(this.look.x - 18, 40, this.look.z + 16);
    if (this.dU) this.dU.t.value = tm;
    // игроки
    w.players.forEach((p, i) => {
      const un = this.under[i]; un.visible = p.active && p.state !== 'dead'; un.position.x = p.x; un.position.z = p.y;
      let t = this.pt[i]; const key = p.tank; if (t && (t.k !== key || !p.active)) { t.dispose(); t = this.pt[i] = null; } if (!p.active) return;
      const zs = TANKS[key].size || 1; un.scale.set(zs, 1, zs);
      if (!t) { t = this.pt[i] = new Tank(key, PCOL[i], zs); t.k = key; t.lx = p.x; t.ly = p.y; t.fl = 0; this.world.add(t.root); }
      t.root.visible = p.state !== 'dead'; t.recoil = max(0, t.recoil - dt * 8); t.fl = max(0, t.fl - dt * 6); const down = p.state === 'down';
      t.pose(p.x, p.y, p.a, p.t, 0); t.tur.rotation.z = down ? 0.35 : 0; t.tur.position.x = down ? -0.3 : 0;
      const v = hypot(p.vx, p.vy); t.hull.rotation.x = 0; t.hull.position.y = v > 1 ? abs(sin(tm * 22)) * 0.04 : 0;
      const inv = p.tank === 'renault' && p.abT > 0; if (inv !== !!t.inv) { t.inv = inv; t.mat.transparent = inv; t.mat.opacity = inv ? 0.32 : 1; t.mat.needsUpdate = true; }
      const lm = this.lasM[i]; t.lz = max(0, (t.lz || 0) - dt); lm.visible = t.lz > 0 && p.state === 'ok'; if (lm.visible) { const L = w.castSteel(p.x, p.y, p.t, 28), s = 0.34 + 0.12 * sin(tm * 50); lm.position.set(p.x + cos(p.t) * 1.6, 1.1, p.y + sin(p.t) * 1.6); lm.rotation.y = -p.t; lm.scale.set(max(0.1, L - 1.6), s, s); this.sparks(p.x + cos(p.t) * L, p.y + sin(p.t) * L, 1, 2, p.t + PI, 2, '#fff0b8', 14); }
      for (let k = 0; k < 2; k++) { const sw = this.saws[i * 2 + k]; sw.root.visible = !!p.b.saw && p.state === 'ok'; if (sw.root.visible) { const a = tm * 3.4 + k * PI; sw.root.position.set(p.x + cos(a) * 2.8, 0.7, p.y + sin(a) * 2.8); sw.root.rotation.y = tm * 20; } }
      if (p.tank === 'maus' && p.abT > 0 && t.fl <= 0) t.tint('#5ad7ff', 0.4 + 0.15 * sin(tm * 8)); else if (p.i === w.me && p.rally > 0 && t.fl <= 0) t.tint('#ff3a1f', 0.3); else if (t.fl > 0) t.tint('#ff4a3a', t.fl); else if (p.inv > 0.3 && i === w.me) t.tint('#ffffff', 0.25 + 0.25 * sin(tm * 30)); else if (p.abT > 0 && p.tank === 'scout') t.tint(PCOL[i], 0.5); else t.tint('#000', 0);
      const d = hypot(p.x - t.lx, p.y - t.ly); if (d > 0.62) { if (d < 4) this.decal(this.tr, p.x, p.y, Math.atan2(p.y - t.ly, p.x - t.lx), 0.72, 1.75); t.lx = p.x; t.ly = p.y; if (random() < 0.35 && v > 5) this.add(this.puff, { x: p.x - cos(p.a), y: 0.25, z: p.y - sin(p.a), vx: 0, vy: 1, vz: 0, drag: 1, s0: 0.45, s1: 0, life: 0.5, c: this.L.ground2 }); }
      if ((down || p.hp < p.st.maxHp * 0.3) && random() < dt * 9) this.add(this.puff, { x: p.x, y: 1.3, z: p.y, vx: (random() - 0.5), vy: 3, vz: (random() - 0.5), drag: 0.6, s0: 0.6, s1: 0, life: 0.9, c: '#3a3436' });
      const h = this.heads[i]; if (h.intensity) { h.position.set(p.x + cos(p.t) * 0.8, 2.1, p.y + sin(p.t) * 0.8); h.target.position.set(p.x + cos(p.t) * 13, 0, p.y + sin(p.t) * 13); }
    });
    if (w.node?.mut === 'night') { this.boomL[2].position.set(me.x, 4, me.y); if (!this.boomL[2].u) this.boomL[2].intensity = 26; }
    // дроны
    let dn = 0; w.players.forEach((p, i) => { const n = p.active && p.state === 'ok' ? p.b.drone || 0 : 0; for (let k = 0; k < n; k++) { let t = this.drones[dn]; if (!t || t.i !== i) { t?.dispose(); t = this.drones[dn] = new Tank('drone', PCOL[i]); t.i = i; this.world.add(t.root); } const q = w.dronePos(p, k); t.root.visible = true; t.pose(q.x, q.y, p.t, 0, 2 + sin(tm * 4 + k) * 0.15); dn++; } }); for (let k = dn; k < this.drones.length; k++) this.drones[k].root.visible = false;
    // турели
    for (const t of w.turrets) { let m = this.gt.get(t.id); if (!m) { m = new Tank('gturret', PCOL[t.own]); this.gt.set(t.id, m); this.world.add(m.root); } m.pose(t.x, t.y, 0, t.a, 0); m.root.scale.setScalar(min(1, (t.max - t.t) * 5, t.t * 4)); } for (const [id, m] of this.gt) if (!w.turrets.some((t) => t.id === id)) { m.dispose(); this.gt.delete(id); }
    // враги
    const seen = new Set();
    for (const e of w.enemies) {
      seen.add(e.id); let t = this.tanks.get(e.id); const s = EN[e.k];
      if (!t) { t = new Tank('e_' + e.k, '', e.aff ? 1.32 : 1); t.lx = e.x; t.ly = e.y; this.tanks.set(e.id, t); this.world.add(t.root); }
      const b = e.born || 0, drop = min(1, b / (s.boss ? 0.6 : 0.45)); t.root.visible = b < (s.boss ? 0.6 : 0.45); t.recoil = max(0, t.recoil - dt * 6); let up = drop * drop * 16; if (t.j) { t.j.t += dt; const f = t.j.t / t.j.T; if (f >= 1) t.j = null; else up = sin(f * PI) * 9; } t.pose(e.x, e.y, s.fly ? e.t : e.a, e.t, up); if (t.rot) { t.rot.rotation.y = tm * 26; t.hull.rotation.z = -min(0.25, hypot(e.vx, e.vy) * 0.03); t.hull.position.y = sin(tm * 3 + e.id) * 0.15; }
      e.flash = max(0, (e.flash || 0) - dt * 9);
      if (e.k === 'bomber') { const f = e.aim ? 24 : 8; t.tint('#ff3a14', 0.35 + 0.35 * sin(tm * f)); } else if (e.flash > 0) t.tint('#ffffff', e.flash * (s.boss ? 0.28 : 0.9)); else if (e.stun > 0) { t.tint('#8fd8ff', 0.5 + 0.3 * sin(tm * 40)); if (random() < dt * 8) this.sparks(e.x, e.y, 1.4, 3, 0, TAU, '#8fd8ff', 7); } else if (e.inv) t.tint('#5ad7ff', 0.5 + 0.2 * sin(tm * 6)); else if (e.burn > 0) t.tint('#ff5a14', 0.45); else if (e.frost > 0) t.tint('#6ac8ff', 0.45); else if (e.aff) t.tint('#ffb000', 0.22 + 0.1 * sin(tm * 5)); else t.tint('#000', 0); if (e.k === 'bomber' && e.flash > 0) t.tint('#fff', 0.9);
      if (e.burn > 0 && random() < dt * 14) this.add(this.hot, { x: e.x + (random() - 0.5) * e.r, y: 1, z: e.y + (random() - 0.5) * e.r, vx: 0, vy: 3, vz: 0, s0: 0.5, s1: 0, life: 0.35, c: '#ffb13b', glow: 1.8, c1: '#ff3a14' });
      if (e.healed > 0 && random() < dt * 9) this.add(this.hot, { x: e.x + (random() - 0.5) * e.r * 2, y: 0.6, z: e.y + (random() - 0.5) * e.r * 2, vx: 0, vy: 3, vz: 0, s0: 0.25, s1: 0, life: 0.6, c: '#5aff8a', glow: 1.6 });
      const d = hypot(e.x - t.lx, e.y - t.ly); if (d > (s.boss ? 1.1 : 0.7)) { if (d < 5 && !b && !s.fly && e.k !== 'boss3' && !e.air) this.decal(this.tr, e.x, e.y, Math.atan2(e.y - t.ly, e.x - t.lx), s.boss ? 1.2 : 0.75, s.boss ? 4.6 : e.r * 1.9); t.lx = e.x; t.ly = e.y; }
    }
    for (const [id, t] of this.tanks) if (!seen.has(id)) { t.dispose(); this.tanks.delete(id); }
    if (this.wrecks) { for (const q of this.wrecks) { q.l += dt; q.v -= 26 * dt; q.y += q.v * dt; if (q.y < 0) { q.y = 0; q.v *= -0.3; q.x *= 0.5; q.z *= 0.5; q.s *= 0.3; } const o = q.t; o.tint('#000', 0); o.mat.color.setScalar(max(0.18, 1 - q.l * 3)); o.tur.position.y += q.v * dt * 0.8; if (o.tur.position.y < 0.3) o.tur.position.y = 0.3; o.tur.position.x += q.x * dt; o.tur.position.z += q.z * dt; o.tur.rotation.z += q.s * dt; o.tur.rotation.x += q.s * dt; if (q.l > 1.3) o.root.position.y -= dt * 1.6; if (q.l > 2.2) o.dispose(); } this.wrecks = this.wrecks.filter((q) => q.l <= 2.2); }
    this.runBullets(w, dt); this.runThings(w, dt, tm);
    this.runPool(this.solid, dt); this.runPool(this.puff, dt); this.runPool(this.hot, dt);
    for (const m of this.rings) if (m.visible) { const u = m.u; u.t += dt; const f = u.t / u.life; if (f >= 1) { m.visible = false; continue; } const s = u.r * (0.25 + 0.75 * (1 - (1 - f) * (1 - f))); m.scale.set(s, 1, s); m.material.opacity = u.op * (1 - f); }
    for (const l of this.boomL) { if (l.u) { l.intensity = l.u; l.u = l.u > 4 ? l.u * (1 - min(1, 9 * dt)) : 0; } else if (!(w.node?.mut === 'night' && l === this.boomL[2])) l.intensity = 0; }
    this.comp.render(); this.overlay(w, dt, ui);
  }
  frameLobby(dt) {
    const t = this.time, wide = this.cam.aspect > 1.15; this.cam.position.set(wide ? -2.2 : 0, wide ? 7.2 : 10, wide ? 19.5 : 24); this.cam.lookAt(wide ? -2.2 : 0, wide ? 0.9 : -3.5, 0); this.cam.setViewOffset(this.w, this.h, wide ? -this.w * (this.h < 520 ? 0.3 : 0.12) : 0, wide && this.h < 520 ? this.h * 0.2 : 0, this.w, this.h);
    this.sun.target.position.set(0, 0, 0); this.sun.position.set(-14, 26, 16);
    this.lt.forEach((q, i) => { if (!q) return; const x = i ? 3.3 : -3.3; q.pose(x, 0, (i ? 2.3 : 0.9) + sin(t * 0.5 + i) * 0.35, (i ? 2.1 : 1.1) + sin(t * 0.9 + i * 2) * 0.6, 0.56 + (q.spin > 0 ? q.spin * q.spin * 5 : 0)); q.spin = max(0, q.spin - dt * 2.4); });
    this.comp.render(); this.cam.clearViewOffset();
  }
  runBullets(w, dt) {
    let n = 0; const C0 = this.bCore, R = this.bRim; const pc = this.pc || (this.pc = PCOL.map((c) => new THREE.Color(c)));
    for (const b of w.bullets) {
      if (n >= 500) break; const e = b.own === 2, r = b.r * (e ? 1 : 0.95), a = Math.atan2(b.vy, b.vx); const st = e ? (b.k === 2 ? 5 : b.k === 4 ? 2.2 : 1) : b.k === 6 ? 1 : b.k === 5 ? 6 : b.k === 1 ? 1.7 : b.k === 2 ? 2 : 2.8;
      Q.setFromAxisAngle(UP, -a); M.compose(V.set(b.x, 0.98, b.y), Q, V2.set(r * st, r, r)); C0.setMatrixAt(n, M); V2.set(r * st + 0.11, r + 0.11, r + 0.11); M.compose(V, Q, V2); R.setMatrixAt(n, M);
      if (e && b.k === 3) { C0.setColorAt(n, K.setRGB(3, 1.2, 0.2)); R.setColorAt(n, K.setRGB(0.6, 0.1, 0)); } else if (e) { C0.setColorAt(n, K.setRGB(2.6, 0.75, 1.0)); R.setColorAt(n, K.setRGB(0.5, 0, 0.08)); } else { if (b.k === 4) K.setRGB(3, 2.1, 0.4); else if (b.k === 6) { K.setRGB(0.8, 1.7, 3); if (random() < dt * 20) { const a = random() * TAU; this.bolt([b.x, b.y], [b.x + cos(a) * 2.4, b.y + sin(a) * 2.4], '#8fd8ff'); } } else { if (b.own) K.setRGB(0.35, 2.1, 2.3); else K.setRGB(2.5, 1.65, 0.3); if (b.pow) K.multiplyScalar(1.5).addScalar(0.7); } C0.setColorAt(n, K); R.setColorAt(n, K.copy(pc[b.own]).multiplyScalar(b.own ? 0.35 : 0.5)); }
      if (((b.k === 2 && !e) || (b.k === 4 && e)) && random() < dt * 60) this.add(this.puff, { x: b.x, y: 1, z: b.y, vx: 0, vy: 0.6, vz: 0, s0: 0.42, s1: 0, life: 0.4, c: '#d8cfc6' }); n++;
    }
    for (const m of [C0, R]) { m.count = n; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
  }
  runThings(w, dt, tm) {
    let g = 0, h = 0, m = 0; for (const p of w.pickups) { const y = 0.6 + sin(tm * 4 + p.x) * 0.12 + max(0, 0.4 - p.age) * 3; Q.setFromAxisAngle(UP, tm * 2.5 + p.y); if (p.k === 'scrap') { if (g < 260) { const s = p.v > 4 ? 1.7 : p.v > 1 ? 1.35 : 1.1; Q.setFromEuler(E.set(-0.95, 0, tm * 2.5 + p.y)); M.compose(V.set(p.x, y, p.y), Q, V2.setScalar(s)); this.gears.setMatrixAt(g++, M); } } else if (h < 40) { M.compose(V.set(p.x, y, p.y), Q, V2.setScalar(1)); this.hearts.setMatrixAt(h++, M); } } this.gears.count = g; this.hearts.count = h; this.gears.instanceMatrix.needsUpdate = this.hearts.instanceMatrix.needsUpdate = true;
    for (const q of w.mines) { if (m >= 70) break; const bl = q.age > 0.7 && sin(tm * 9 + q.id) > 0.3; M.compose(V.set(q.x, 0, q.y), Q.identity(), V2.setScalar(1.15)); this.mineM.setMatrixAt(m, M); this.mineM.setColorAt(m, q.own >= 2 ? K.set(bl ? '#ff5a6a' : '#ffffff').multiplyScalar(bl ? 4 : 1) : K.set(PCOL[q.own]).multiplyScalar(bl ? 4 : 1.6)); m++; } this.mineM.count = m; this.mineM.instanceMatrix.needsUpdate = true; this.mineM.instanceColor.needsUpdate = true;
    this.zoneM.forEach((o, i) => { const z = w.zones[i]; o.visible = !!z; if (!z) return; const f = 1 - z.t / z.max; o.position.x = z.x; o.position.z = z.y; o.scale.set(z.r, 1, z.r); o.children[0].scale.setScalar(max(0.02, f)); o.children[0].material.opacity = 0.25 + 0.3 * f; });
    this.shells.forEach((o, i) => { const z = w.zones.filter((q) => q.k === 'mortar' || q.k === 'rain')[i]; o.visible = !!z && z.t < 0.8; if (o.visible) { o.position.set(z.x, 0.5 + z.t * 34, z.y); } });
    this.beamM.forEach((o, i) => { const b = w.beams[i]; o.visible = !!b && b.len !== undefined; if (!o.visible) return; const on = b.t >= b.warn; o.position.set(b.x, b.vis ? 0.12 : 1.05, b.y); o.rotation.y = -b.a; if (b.vis) { o.scale.set(b.len * min(1, b.t * 6), 0.02, b.w * 2); o.material.color.set('#ff2038'); o.material.opacity = 0.28 + 0.14 * sin(tm * 26); } else if (!on) { o.scale.set(b.len, 0.05, 0.1); o.material.color.set('#ff3a5a'); o.material.opacity = 0.5 + 0.4 * sin(tm * 24); } else { const s = b.w * 2 * (0.9 + 0.15 * sin(tm * 40)); o.scale.set(b.len, s, s); o.material.color.setRGB(3.2, 0.9, 1.2); o.material.opacity = 0.95; if (random() < 0.7) this.sparks(b.x + cos(b.a) * b.len, b.y + sin(b.a) * b.len, 1, 2, b.a + PI, 2, '#ff6a8a', 12); } });
    let sn = 0; for (const e of w.enemies) if (e.k === 'sniper' && e.aim > 0) { const o = this.beamM[11 - sn++ % 6]; if (o.visible) continue; o.visible = true; o.position.set(e.x, 1, e.y); o.rotation.y = -e.t; const l = w.cast(e.x, e.y, e.t, 40), hot = e.aim > 0.72; o.scale.set(l, 0.04, hot ? 0.16 : 0.07); o.material.color.set(hot ? '#ffffff' : '#ff2f6a').multiplyScalar(hot ? 2.2 : 1.5); o.material.opacity = 0.35 + e.aim * 0.6; }
    this.domeM.forEach((o, i) => { const d = w.domes[i]; o.visible = !!d; if (!d) return; const s = d.r * min(1, (d.max - d.t) * 6, d.t * 6); o.position.set(d.x, 0, d.y); o.scale.setScalar(max(0.01, s)); o.rotation.y = tm * 0.3; });
    let bn = 0; for (const s of w.smokes) { const f = min(1, (s.max - s.t) * 3, s.t); for (let i = 0; i < 18 && bn < 80; i++) { const a = i * 2.4 + tm * 0.15, d = s.r * Math.sqrt((i + 0.5) / 18) * 0.92, q = s.r * 0.34 * f; M.compose(V.set(s.x + cos(a) * d, 0.7 + (i % 3) * 0.5 + sin(tm + i) * 0.2, s.y + sin(a) * d), Q.identity(), V2.setScalar(max(0.01, q))); this.blobs.setMatrixAt(bn++, M); } } this.blobs.count = bn; this.blobs.instanceMatrix.needsUpdate = true;
    this.pudM.forEach((o, i) => { const q = w.pud[i]; o.visible = !!q; if (!q) return; o.position.x = q.x; o.position.z = q.y; const s = q.r * min(1, (q.max - q.t) * 5, q.t * 2); o.scale.set(s, 1, s); if (random() < dt * 14) { const a = random() * TAU, d = random() * s; this.add(this.hot, { x: q.x + cos(a) * d, y: 0.3, z: q.y + sin(a) * d, vx: 0, vy: 3, vz: 0, s0: 0.55, s1: 0, life: 0.4, c: '#ffb13b', glow: 1.7, c1: '#ff3a14' }); } });
    this.fzM.forEach((o, i) => { const z = w.fz[i]; o.visible = !!z; o.s.visible = !!z && z.t < 0.7; if (!z) return; o.position.x = z.x; o.position.z = z.y; o.scale.set(z.r, 1, z.r); const f = 1 - z.t / z.max; if (z.k === 'nade') { o.s.position.set(z.fx + (z.x - z.fx) * f, 0.8 + sin(f * PI) * 5, z.fy + (z.y - z.fy) * f); o.s.rotation.z = tm * 12; } else { o.s.position.set(z.x, 0.5 + z.t * 40, z.y); o.s.rotation.z = 0; } });
    for (const d of w.decoys) { let m = this.decM.get(d.id); if (!m) { m = new Tank('sherman', '#ff9ad0', 1.15); this.decM.set(d.id, m); this.world.add(m.root); } m.pose(d.x, d.y, d.a || 0, d.a || 0, 0); const s = 1.15 * min(1, (d.max - d.t) * 5) * (1 + (d.t < 1 ? 0.18 : 0.03) * sin(tm * (d.t < 1 ? 30 : 6))); m.root.scale.setScalar(s); } for (const [id, m] of this.decM) if (!w.decoys.some((d) => d.id === id)) { m.dispose(); this.decM.delete(id); }
    const ct = w.cart; this.cartM.root.visible = !!ct; if (ct) { this.cartM.pose(ct.x, ct.y, ct.a, 0, 0); this.cartM.tur.position.x = 0; this.point.position.x = ct.x; this.point.position.z = ct.y; this.point.scale.set(7.5, 1, 7.5); this.point.children[1].scale.set(0.01, 1, 0.01); }
    if (w.node?.mut === 'wind' && w.phase === 'fight') { const [wx, wy] = w.wind(), a = Math.atan2(wy, wx); if (random() < dt * 70) this.add(this.hot, { x: this.look.x + (random() - 0.5) * 50, y: 0.5 + random() * 2.5, z: this.look.z + (random() - 0.5) * 34, vx: wx * 26, vy: 0, vz: wy * 26, s0: 0.09, s1: 0.03, st: 12, life: 0.6, c: '#ffffff', glow: 0.9 }); }
    this.point.visible = (!!w.point || !!ct) && w.phase === 'fight'; if (w.point) { this.point.position.x = w.point.x; this.point.position.z = w.point.y; this.point.scale.set(w.point.r, 1, w.point.r); const s = max(0.01, w.prog / 100); this.point.children[1].scale.set(s, 1, s); this.point.children[1].material.opacity = 0.32; }
    const [a, b] = w.players; if (a.active && b.active && a.state === 'ok' && b.state === 'ok' && (a.b.r_wire || b.b.r_wire) && hypot(a.x - b.x, a.y - b.y) < 20 && (this.wt = (this.wt || 0) - dt) < 0) { this.wt = 0.07; this.bolt([a.x, a.y], [b.x, b.y], '#ffe05a'); }
    if (this.hotTiles) for (const q of this.hotTiles) { q.s = max(0, q.s - dt * 7); q.m.setColorAt(q.j, K.set(q.c || '#ffffff').multiplyScalar(1 + q.s * 1.4)); q.m.instanceColor.needsUpdate = true; if (!q.s) this.hotTiles.delete(q); }
    for (const p of w.players) if (p.active && p.b.r_uran && p.state === 'ok' && random() < dt * 16) { const an = random() * TAU, d = random() * 6; this.add(this.hot, { x: p.x + cos(an) * d, y: 0.3, z: p.y + sin(an) * d, vx: 0, vy: 1.5, vz: 0, s0: 0.2, s1: 0, life: 0.7, c: '#8aff4a', glow: 1.7 }); }
  }

  // ---------- 2D поверх сцены ----------
  overlay(w, dt, ui) {
    const g = this.g, F = "'Golos Text Variable',sans-serif", D = "'Dela Gothic One',sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const bar = (x, y, wd, h, f, c, back = 'rgba(28,22,24,.8)') => { g.fillStyle = back; g.fillRect(x - wd / 2 - 2, y - 2, wd + 4, h + 4); g.fillStyle = c; g.fillRect(x - wd / 2, y, wd * max(0, min(1, f)), h); };
    for (const e of w.enemies) { const s = EN[e.k]; if (s.boss || e.born || (e.hp >= e.max && !e.aff)) continue; const [x, y] = this.scr(e.x, e.y - 0.2, 2.6 + (s.r > 1.5 ? 1 : 0)); bar(x, y, e.aff ? 54 : 34, e.aff ? 6 : 4, e.hp / e.max, e.aff ? '#ffb21f' : '#ff5148'); }
    w.players.forEach((p, i) => {
      if (!p.active || p.state === 'dead') return; const [x, y] = this.scr(p.x, p.y, 2.5);
      if (i !== w.me) { bar(x, y - 6, 52, 6, p.hp / p.st.maxHp, PCOL[i]); g.font = `700 13px ${F}`; g.strokeStyle = 'rgba(28,22,24,.85)'; g.lineWidth = 4; g.strokeText(p.name, x, y - 18); g.fillStyle = '#fff'; g.fillText(p.name, x, y - 18); }
      if (p.state === 'down') { const [a, b] = this.scr(p.x, p.y, 0.6); g.lineWidth = 7; g.strokeStyle = 'rgba(28,22,24,.75)'; g.beginPath(); g.arc(a, b, 44, 0, TAU); g.stroke(); g.strokeStyle = '#6dff9a'; g.beginPath(); g.arc(a, b, 44, -PI / 2, -PI / 2 + TAU * min(1, p.rev)); g.stroke(); const solo = !w.ally.active; const tx = i === w.me ? (solo ? 'Экипаж чинит танк' : 'Жди напарника') : 'Подъедь и почини'; g.font = `700 14px ${F}`; g.lineWidth = 4; g.strokeStyle = 'rgba(28,22,24,.85)'; const t2 = solo ? tx : `${tx} · ${Math.ceil(p.bleed)}`; g.strokeText(t2, a, b + 62); g.fillStyle = '#fff'; g.fillText(t2, a, b + 62); }
    });
    for (const n of this.nums) { n.t += dt; const L = n.q ? 0.4 : 0.75, f = n.t / L; if (f > 1) continue; const [x, y] = this.scr(n.x, n.y, n.h + f * 1.6), big = n.crit ? 1.45 : n.cross ? 1.15 : 1; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 1; g.font = `${(n.q ? 11 : 16) * big * (1 + max(0, 0.25 - f) * 1.6)}px ${D}`; g.lineWidth = 5; g.strokeStyle = 'rgba(28,22,24,.9)'; g.strokeText(n.v, x, y); g.fillStyle = n.c || (n.crit ? '#ff7a3a' : n.cross ? '#ffe05a' : '#fff'); g.fillText(n.v, x, y); } g.globalAlpha = 1; this.nums = this.nums.filter((n) => n.t < 0.75);
    // стрелки за край экрана
    const arrow = (wx, wy, c, label) => { let [x, y] = this.scr(wx, wy, 1); const m = 46; if (x > m && x < this.w - m && y > m && y < this.h - m) return false; const cx = this.w / 2, cy = this.h / 2, dx = x - cx, dy = y - cy, k = min((cx - m) / abs(dx || 1), (cy - m) / abs(dy || 1)); x = cx + dx * k; y = cy + dy * k; g.save(); g.translate(x, y); g.save(); g.rotate(Math.atan2(dy, dx)); g.fillStyle = c; g.strokeStyle = 'rgba(28,22,24,.9)'; g.lineWidth = 4; g.beginPath(); g.moveTo(16, 0); g.lineTo(-9, -12); g.lineTo(-4, 0); g.lineTo(-9, 12); g.closePath(); g.stroke(); g.fill(); g.restore(); if (label) { g.font = `700 12px ${F}`; g.lineWidth = 4; g.strokeText(label, 0, 24); g.fillStyle = '#fff'; g.fillText(label, 0, 24); } g.restore(); return true; };
    if (w.phase === 'fight') { if (w.enemies.length < 7) for (const e of w.enemies) if (!e.born) arrow(e.x, e.y, '#ff5148'); for (const e of w.enemies) if (e.k === 'nest' || e.k === 'gen' || EN[e.k].boss) arrow(e.x, e.y, '#ffb21f'); if (w.point) arrow(w.point.x, w.point.y, '#ffd84a', 'Точка'); if (w.cart) arrow(w.cart.x, w.cart.y, '#ffd84a', 'Грузовик'); }
    if (w.ally.active && w.ally.state !== 'dead') arrow(w.ally.x, w.ally.y, PCOL[1 - w.me], w.ally.state === 'down' ? 'Подними!' : w.ally.name);
    for (const p of this.pings) { p.t += dt; if (!arrow(p.x, p.y, PCOL[p.i], 'Сюда')) { const [x, y] = this.scr(p.x, p.y, 1.6 + abs(sin(p.t * 5)) * 0.8); g.fillStyle = PCOL[p.i]; g.strokeStyle = 'rgba(28,22,24,.9)'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 13, y - 26); g.lineTo(x + 13, y - 26); g.closePath(); g.stroke(); g.fill(); } } this.pings = this.pings.filter((p) => p.t < 3.5);
    // урон по краям экрана
    this.hurtT = max(0, this.hurtT - dt * 2.4); const low = w.my.state === 'ok' && w.my.hp < w.my.st.maxHp * 0.3 ? 0.25 + 0.12 * sin(this.time * 6) : 0, v = max(this.hurtT * 0.6, low); if (v > 0.01) { const r = g.createRadialGradient(this.w / 2, this.h / 2, this.h * 0.42, this.w / 2, this.h / 2, this.w * 0.62); r.addColorStop(0, 'rgba(220,20,30,0)'); r.addColorStop(1, `rgba(220,20,30,${v})`); g.fillStyle = r; g.fillRect(0, 0, this.w, this.h); }
    // прицел
    if (ui.mouse && (w.phase === 'fight' || w.phase === 'clear') && !ui.menu) { const { mx: x, my: y } = ui, r = 11 + (this.pt[w.me]?.recoil || 0) * 5; g.lineCap = 'round'; for (const [c, l] of [['rgba(28,22,24,.9)', 6], ['#fff', 2.5]]) { g.strokeStyle = c; g.lineWidth = l; for (let i = 0; i < 4; i++) { const a = (i * PI) / 2; g.beginPath(); g.moveTo(x + cos(a) * r, y + sin(a) * r); g.lineTo(x + cos(a) * (r + 7), y + sin(a) * (r + 7)); g.stroke(); } } g.fillStyle = PCOL[w.me]; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); g.lineCap = 'butt'; }
  }
}
const INK = '#2b2a30', STEELC = '#c9ced6', shadeOf = (c) => '#' + new THREE.Color(c).offsetHSL(0.03, 0, -0.06).getHexString();
const fin2 = (r, c, x, y, z) => { let g = new THREE.IcosahedronGeometry(r, 0); g.deleteAttribute('uv'); g.translate(x, y, z); const n = g.attributes.position.count, a = new Float32Array(n * 3); K.set(c); for (let i = 0; i < n; i++) { const k = 0.92 + ((i / 3) | 0) % 3 * 0.07; a[i * 3] = K.r * k; a[i * 3 + 1] = K.g * k; a[i * 3 + 2] = K.b * k; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
