// Бот: напарник в одиночной игре и игрок в проверках. Он целится в ближайшего, держит дистанцию, уворачивается, поднимает напарника.
const HH = 44, WW = 64, dt = 1 / 60;
let dflt = 0.7; export const setSkill = (v) => (dflt = v);
export function bot(w, S, skill = dflt) {
  const p = w.my, i = { mx: 0, my: 0, ax: p.x + 5, ay: p.y, fire: false, ability: false, dash: false };
  let e = null, d = 1e9; for (const q of w.enemies) { if (q.born || q.inv) continue; const x = Math.hypot(q.x - p.x, q.y - p.y) * (w.free(p.x, p.y, q.x, q.y) ? 0.5 : 1); const y = q.k === 'nest' || q.k === 'gen' ? x * 0.35 : x, z = q.id === S.tgt ? y * 0.45 : y; if (z < d) { d = z; e = q; } } S.tgt = e?.id;
  if (!w.flow || (S.ft = (S.ft || 0) - dt) < 0) { S.ft = 0.3; }
  let gx = 0, gy = 0; const want = p.tank === 'porcupine' ? 6 : 10;
  const goal = w.ally.active && w.ally.state === 'down' ? w.ally : w.node.obj === 'capture' ? w.point : w.node.obj === 'convoy' ? w.cart : mark(w, p); if (e && ['hunt', 'carrier', 'trucks'].includes(w.node.obj)) { const t = w.enemies.find((q) => !q.born && ['ace', 'carrier', 'runner'].includes(q.k)); if (t && Math.hypot(t.x - p.x, t.y - p.y) < 26 && Math.random() < 0.5) S.tgt = t.id; } i.gad = w.enemies.length > 2;
  if (goal && Math.hypot(goal.x - p.x, goal.y - p.y) > (w.cart ? 5 : w.node.obj === 'defend' ? 7 : w.node.obj === 'ball' || w.node.obj === 'crates' || w.node.obj === 'race' ? 0.4 : 2.5)) { const f = path(w, p, goal); gx = f[0] * 1.5; gy = f[1] * 1.5; }
  if (e) {
    const D = Math.hypot(e.x - p.x, e.y - p.y), a = Math.atan2(e.y - p.y, e.x - p.x), los = w.free(p.x, p.y, e.x, e.y);
    const tt = D / p.st.bspd, err = (1 - skill) * 0.25 * Math.sin(w.time * 3 + p.i); i.ax = p.x + Math.cos(a + err) * D + e.vx * tt; i.ay = p.y + Math.sin(a + err) * D + e.vy * tt; i.fire = los || d < 5; i.ability = los && D < 14;
    if (!goal) { if (!los || D > want * 1.5) { const f = path(w, p, e); gx += f[0]; gy += f[1]; } else if (D < want) { gx -= Math.cos(a); gy -= Math.sin(a); } const s = Math.sin(w.time * 0.7 + p.i * 2) > 0 ? 1 : -1; gx -= Math.sin(a) * s * 0.8; gy += Math.cos(a) * s * 0.8; }
  }
  for (const b of w.bullets) if (b.own === 2) { const dx = p.x - b.x, dy = p.y - b.y, D = Math.hypot(dx, dy); if (D > 7) continue; const v = Math.hypot(b.vx, b.vy) || 1, t = (dx * b.vx + dy * b.vy) / v; if (t < 0) continue; const cx = dx - (b.vx / v) * t, cy = dy - (b.vy / v) * t, c = Math.hypot(cx, cy); if (c < 1.8) { const s = (skill * 2.6) / (c + 0.3); gx += (cx / (c + 0.01)) * s; gy += (cy / (c + 0.01)) * s; if (D < 2.5 && Math.random() < skill * 0.2) i.dash = true; } }
  for (const z of w.zones) { const D = Math.hypot(p.x - z.x, p.y - z.y); if (D < z.r + 1.2) { gx += ((p.x - z.x) / (D + 0.1)) * 3 * skill; gy += ((p.y - z.y) / (D + 0.1)) * 3 * skill; } }
  for (const q of w.pud) if (q.own === 2) { const D = Math.hypot(p.x - q.x, p.y - q.y); if (D < q.r + 0.8) { gx += ((p.x - q.x) / (D + 0.1)) * 2 * skill; gy += ((p.y - q.y) / (D + 0.1)) * 2 * skill; } } for (const l of w.lanes) { const c = (l.v ? p.x : p.y) - l.c; if (Math.abs(c) < l.w + 1.5) { if (l.v) gx += Math.sign(c || 1) * 3; else gy += Math.sign(c || 1) * 3; } }
  if (p.x < 4) gx += 1; if (p.x > WW - 4) gx -= 1; if (p.y < 4) gy += 1; if (p.y > HH - 4) gy -= 1;
  S.still = Math.hypot(p.vx, p.vy) < 1 ? (S.still || 0) + dt : 0; if (S.still > 1 && !i.fire && (gx || gy)) { const k = 3 / Math.hypot(gx, gy); i.ax = p.x + gx * k; i.ay = p.y + gy * k; i.fire = true; } // упёрся в кирпич: ломает
  i.mx = gx; i.my = gy; return i;
}
function mark(w, p) { const M = w.marks.filter((m) => !m.d); if (!M.length) return null; if (w.node.obj === 'ball') { const b = w.ball, a = Math.atan2(22 - b.y, 62 - b.x), q = { x: b.x - Math.cos(a) * 2.6, y: b.y - Math.sin(a) * 2.6 }; return Math.hypot(q.x - p.x, q.y - p.y) < 1.6 ? { x: b.x + Math.cos(a) * 3, y: b.y + Math.sin(a) * 3 } : q; } if (w.node.obj === 'crates' || w.node.obj === 'bombs') return M.sort((a, b) => (a.t || 0) - (b.t || 0) || Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[w.ally.active && M.length > 1 ? p.i : 0]; return M[0]; }
export function path(w, p, t) { const q = Object.create(w); q.flow = null; q.actives = () => [{ x: t.x, y: t.y, state: 'ok' }]; q.calcFlow(); return q.flowDir(p); }
