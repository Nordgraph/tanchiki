// мелкая математика, общая для мира и вида
export const TAU = Math.PI * 2;
export const adiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const r2 = (v) => Math.round(v * 100) / 100;
export function segDist(px, py, x0, y0, x1, y1) { const dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy || 1, t = clamp(((px - x0) * dx + (py - y0) * dy) / l, 0, 1); return Math.hypot(px - x0 - dx * t, py - y0 - dy * t); }
