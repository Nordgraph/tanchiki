// Телефон: два плавающих стика под большими пальцами. Левый едет, правый целится и стреляет.
// Башня сама доводит на врага рядом с направлением, а без правого пальца смотрит на ближайшего.
const { hypot, atan2, cos, sin, abs, min, PI } = Math, R = 54;
export const T = { on: matchMedia('(hover: none) and (pointer: coarse)').matches, L: null, R: null, ab: false, tap: false, tgt: 0, has: false };
export const reset = () => { T.L = T.R = null; T.ab = T.tap = false; };

export function init({ playing, ping, menu, inp }) {
  const mode = (on) => { if (T.on === on) return; T.on = on; reset(); document.body.classList.toggle('touch', on); };
  document.body.classList.toggle('touch', T.on);
  addEventListener('pointerdown', (e) => {
    mode(e.pointerType === 'touch'); if (!T.on || !playing()) return; e.preventDefault();
    const id = e.target.closest?.('#ab,#da,#ga,#pb,#mb')?.id;
    if (id === 'ab') { T.ab = e.pointerId; T.tap = true; } else if (id === 'da') inp.dash = true; else if (id === 'ga') inp.gad = true; else if (id === 'pb') ping(); else if (id === 'mb') menu(); else { const k = e.clientX < innerWidth * 0.45 ? 'L' : 'R'; T[k] ||= { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; }
    if (id) navigator.vibrate?.(8);
  });
  addEventListener('pointermove', (e) => {
    for (const s of [T.L, T.R]) if (s?.id === e.pointerId) { let dx = e.clientX - s.x, dy = e.clientY - s.y; const l = hypot(dx, dy); if (l > R) { s.x += dx * (1 - R / l); s.y += dy * (1 - R / l); dx *= R / l; dy *= R / l; } s.dx = dx / R; s.dy = dy / R; }
  });
  const up = (e) => { if (T.L?.id === e.pointerId) T.L = null; if (T.R?.id === e.pointerId) T.R = null; if (T.ab === e.pointerId) T.ab = false; };
  addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('blur', reset);
  // Safari: без этого экран ездит, масштабируется и выделяет текст
  document.addEventListener('touchmove', (e) => { if (playing()) e.preventDefault(); }, { passive: false }); document.addEventListener('gesturestart', (e) => e.preventDefault());
}
// куда едем и куда целимся; возвращает точку прицела в мире
export function read(w, inp) {
  const p = w.my, L = T.L, S = T.R; const l = L ? hypot(L.dx, L.dy) : 0; inp.mx = l > 0.18 ? L.dx : 0; inp.my = l > 0.18 ? L.dy : 0;
  const held = S && hypot(S.dx, S.dy) > 0.28, a = held ? atan2(S.dy, S.dx) : 0; let e = null, best = 1e9;
  for (const q of w.enemies) {
    if (q.born || q.air) continue; const d = hypot(q.x - p.x, q.y - p.y); if (d > 30) continue;
    let c = d; if (held) { let da = abs(atan2(q.y - p.y, q.x - p.x) - a) % (2 * PI); if (da > PI) da = 2 * PI - da; if (da > 0.24 + atan2(1.2, d)) continue; c = da * 30 + d * 0.25; }
    if (!w.free(p.x, p.y, q.x, q.y, held)) continue; if (q.id === T.tgt) c *= 0.7; if (c < best) { best = c; e = q; }
  }
  T.tgt = e?.id || 0; T.has = !!(e || held); inp.fire = !!S; inp.ability = T.ab !== false || T.tap; T.tap = false;
  if (e) { const t = min(0.7, hypot(e.x - p.x, e.y - p.y) / p.st.bspd); return [e.x + (e.vx || 0) * t * 0.8, e.y + (e.vy || 0) * t * 0.8]; }
  const b = held ? a : p.a, d = held ? 5 + 9 * hypot(S.dx, S.dy) : 9; return [p.x + cos(b) * d, p.y + sin(b) * d];
}
export function draw(g, w, h, c) {
  const one = (s, x, y) => {
    g.globalAlpha = s ? 0.9 : 0.4; g.lineWidth = 3; g.strokeStyle = '#f6ead0'; g.fillStyle = 'rgba(31,24,27,.35)'; g.beginPath(); g.arc(s ? s.x : x, s ? s.y : y, R, 0, 2 * PI); g.fill(); g.stroke();
    g.fillStyle = s ? c : '#f6ead0'; g.beginPath(); g.arc((s ? s.x + s.dx * R : x), (s ? s.y + s.dy * R : y), 23, 0, 2 * PI); g.fill(); g.globalAlpha = 1;
  };
  one(T.L, 100, h - 92); one(T.R, w - 96, h - 92);
}
