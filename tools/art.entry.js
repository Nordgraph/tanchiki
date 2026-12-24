// Рисует танк или босса на прозрачном фоне. Собирается и зовётся из tools/art.mjs
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Tank } from '../src/models.js';
import { TANKS, ZONES, EN } from '../src/data.js';

const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.12; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.setClearColor(0, 0); document.body.append(r.domElement);
const sc = new THREE.Scene(); sc.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.5;
const sun = new THREE.DirectionalLight('#fff3dc', 3.2); sun.position.set(-6, 12, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 }); sun.shadow.normalBias = 0.03;
const rim = new THREE.DirectionalLight('#7fb4ff', 2.2); rim.position.set(7, 5, -9); sc.add(sun, rim, new THREE.HemisphereLight('#dfeaff', '#6a5a48', 1.1));
const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 200), box = new THREE.Box3(), v = new THREE.Vector3();

window.keys = { t: Object.keys(TANKS), b: Object.keys(ZONES).map((i) => 'boss' + i).filter((k) => EN[k]) };
window.shot = (k, color, w, h, a = 0.62, ta = 0.42, top = false) => {
  r.setPixelRatio(1); r.setSize(w * 2, h * 2, false);
  const t = new Tank(k, color, 1); t.pose(0, 0, a, ta); if (top) t.hull.removeFromParent(); sc.add(t.root); t.root.updateMatrixWorld(true); box.setFromObject(t.root);
  const c = box.getCenter(new THREE.Vector3());
  cam.aspect = w / h; cam.position.copy(c).add(v.set(0, 0.42, 1).normalize().multiplyScalar(40)); cam.lookAt(c); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  // кадр подгоняется по настоящим вершинам, чтобы танк занимал всю картинку
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
  t.root.traverse((m) => { if (!m.isMesh) return; const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } });
  const z = Math.max(x1 - x0, y1 - y0) / 1.92;
  cam.setViewOffset(w, h, ((x0 + x1) / 4 + 0.5 - z / 2) * w, (0.5 - (y0 + y1) / 4 - z / 2) * h, z * w, z * h); r.render(sc, cam); cam.clearViewOffset(); t.dispose();
  const o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(r.domElement, 0, 0, w, h);
  return o.toDataURL('image/webp', 0.86).split(',')[1];
};
