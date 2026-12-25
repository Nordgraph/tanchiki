// Мелочёвка на танках игроков: инструмент, люки, поручни, болты, номера. Места ищет лучом по готовой модели, поэтому подходит любому танку.
import * as THREE from 'three';
import { B, C, S, merge, shade, INK, STEEL, CREAM } from './models.js';
const H = Math.PI / 2, ray = new THREE.Raycaster(), O = new THREE.Vector3(), D = new THREE.Vector3(), flat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
const WOOD = '#8a5a34', OLIVE = '#6f7048', sh = { sharp: 1 };
function probe(parts) {
  const g = merge(parts).p; if (!g) return null; g.computeBoundingBox(); const m = new THREE.Mesh(g, flat), b = g.boundingBox;
  const cast = (ox, oy, oz, dx, dy, dz) => { ray.set(O.set(ox, oy, oz), D.set(dx, dy, dz)); return ray.intersectObject(m)[0]?.point; };
  return { b, top: (x, z) => cast(x, 9, z, 0, -1, 0)?.y, side: (x, y, s) => { const q = cast(x, y, s * 9, 0, 0, -s); return q && Math.abs(q.z); }, end: (y, z, s) => cast(s * 9, y, z, -s, 0, 0)?.x };
}
// цифры номера: семь палочек на знак
const SEG = ['1110111', '0010010', '1011101', '1011011', '0111010', '1101011', '1101111', '1010010', '1111111', '1111011'];
const digit = (n, x, y, z, s, k) => [...SEG[n]].flatMap((on, i) => (on === '1' ? [B(...[[k, k * 0.24], [k * 0.24, k], [k * 0.24, k], [k, k * 0.24], [k * 0.24, k], [k * 0.24, k], [k, k * 0.24]][i], 0.03, CREAM, x + s * [0, -0.5, 0.5, 0, -0.5, 0.5, 0][i] * k, y + [1, 0.5, 0.5, 0, -0.5, -0.5, -1][i] * k, z, sh)] : []));

export function detail(kind, c, d, noNum) {
  const dark = shade(c, -0.14), num = [...kind].reduce((s, q) => s * 31 + q.charCodeAt(0), 7) % 90 + 10, H0 = probe(d.body), T = d.turret.length ? probe(d.turret) : null;
  if (H0) {
    const { b, top, end } = H0, L = b.max.x - b.min.x, W = b.max.z - b.min.z, X = (f) => b.min.x + L * f, put = (x, z, f) => { const y = top(x, z); if (y !== undefined && y < d.ty + 0.35) d.body.push(...f(y)); };
    const level = (x0, x1, z, f) => { const a = top(x0, z), q = top(x1, z); if (a !== undefined && q !== undefined && Math.abs(a - q) < 0.05) d.body.push(...f(Math.max(a, q))); };
    const zr = W * 0.42;
    level(X(0.34), X(0.62), zr, (y) => [C(0.028, 0.028, L * 0.2, WOOD, X(0.46), y + 0.05, zr, { rz: H, s: 6 }), B(0.2, 0.035, 0.15, STEEL, X(0.6), y + 0.05, zr, { r: 0.015 }), B(0.05, 0.07, 0.1, INK, X(0.42), y + 0.04, zr, sh)]);
    level(X(0.3), X(0.66), -zr, (y) => [C(0.026, 0.026, L * 0.34, '#4a4a52', X(0.48), y + 0.05, -zr - 0.03, { rz: H, s: 6 }), C(0.026, 0.026, L * 0.34, '#4a4a52', X(0.48), y + 0.05, -zr + 0.04, { rz: H, s: 6 }), ...[0.31, 0.65].map((f) => C(0.075, 0.075, 0.04, STEEL, X(f), y + 0.05, -zr, { s: 10 }))]);
    level(X(0.1), X(0.2), zr, (y) => [B(0.17, 0.24, 0.13, OLIVE, X(0.13), y + 0.12, zr, { r: 0.03 }), B(0.17, 0.24, 0.13, OLIVE, X(0.2), y + 0.12, zr, { r: 0.03 }), C(0.025, 0.025, 0.05, INK, X(0.16), y + 0.26, zr, { s: 6 })]);
    put(X(0.74), W * 0.14, (y) => [C(0.15, 0.16, 0.05, dark, X(0.74), y + 0.02, W * 0.14, { s: 14 }), B(0.06, 0.07, 0.16, INK, X(0.79), y + 0.05, W * 0.14, { r: 0.02 }), B(0.03, 0.045, 0.12, '#9fdcff', X(0.813), y + 0.055, W * 0.14, sh)]);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) put(X(0.09 + i * 0.045), s * W * 0.13, (y) => [B(0.045, 0.03, W * 0.17, INK, X(0.09 + i * 0.045), y + 0.01, s * W * 0.13, sh)]);
      for (let i = 0; i < 3; i++) put(X(0.86), s * W * (0.07 + i * 0.085), (y) => [C(0.028, 0.028, 0.03, STEEL, X(0.86), y + 0.01, s * W * (0.07 + i * 0.085), { s: 6 })]);
      const bx = end(b.max.y * 0.62, s * W * 0.27, -1), fx = end(b.max.y * 0.42, s * W * 0.17, 1);
      if (bx !== undefined) d.body.push(S(0.05, '#ff3a24', bx - 0.01, b.max.y * 0.62, s * W * 0.27, { glow: 1.7 }));
      if (fx !== undefined) d.body.push(B(0.13, 0.05, 0.05, INK, fx + 0.04, b.max.y * 0.42, s * W * 0.17, { r: 0.02 }), C(0.055, 0.055, 0.035, STEEL, fx + 0.1, b.max.y * 0.42, s * W * 0.17, { s: 8 }));
    }
  }
  if (T) {
    const { b, top, side, end } = T, L = b.max.x - b.min.x, W = b.max.z - b.min.z, Hh = b.max.y, cx = (b.max.x + b.min.x) / 2;
    for (const s of [-1, 1]) {
      const y = Hh * 0.38, z1 = side(cx - L * 0.18, y, s), z2 = side(cx + L * 0.12, y, s);
      if (z1 && z2 && Math.abs(z1 - z2) < 0.12) { const z = s * (Math.max(z1, z2) + 0.06), k = L * 0.32; if (s > 0) d.turret.push(C(0.02, 0.02, k, INK, cx - L * 0.03, y + 0.09, z, { rz: H, s: 6 }), ...[-0.45, 0.45].map((q) => B(0.03, 0.03, 0.12, INK, cx - L * 0.03 + q * k, y + 0.09, z - s * 0.05, sh))); else d.turret.push(...[0, 1, 2].map((i) => B(0.13, 0.2, 0.06, '#3a383e', cx - L * 0.15 + i * 0.15, y + 0.02, z + 0.02, { r: 0.02 }))); }
      const zn = side(cx - L * 0.3, y, s); if (zn && Hh > 0.36 && !noNum) { const k = Math.min(0.1, Hh * 0.17); d.turret.push(...digit(Math.floor(num / 10), cx - L * 0.3 - s * k * 0.85, y, s * (zn + 0.025), s, k), ...digit(num % 10, cx - L * 0.3 + s * k * 0.85, y, s * (zn + 0.025), s, k)); }
      const yp = top(cx + L * 0.2, s * W * 0.2); if (yp > Hh * 0.35) d.turret.push(B(0.08, 0.08, 0.12, INK, cx + L * 0.2, yp + 0.03, s * W * 0.2, { r: 0.02 }), B(0.02, 0.045, 0.09, '#9fdcff', cx + L * 0.2 + 0.042, yp + 0.04, s * W * 0.2, sh));
      for (let i = 0; i < 3; i++) { const x = cx - L * (0.02 + i * 0.13), y0 = top(x, s * W * 0.36); if (y0 > Hh * 0.3) d.turret.push(C(0.022, 0.022, 0.03, STEEL, x, y0 + 0.008, s * W * 0.36, { s: 6 })); }
    }
    const ya = top(cx - L * 0.34, -W * 0.26); if (ya > Hh * 0.3) d.turret.push(C(0.035, 0.045, 0.1, INK, cx - L * 0.34, ya + 0.04, -W * 0.26, { s: 8 }), C(0.009, 0.014, 0.95, INK, cx - L * 0.34, ya + 0.52, -W * 0.26, { s: 5 }));
    const xb = end(Hh * 0.4, 0, -1); if (xb !== undefined) d.turret.push(C(0.085, 0.085, W * 0.5, '#7a6a4a', xb - 0.07, Hh * 0.42, 0, { rx: H, s: 10 }), ...[-0.14, 0.14].map((q) => C(0.092, 0.092, 0.04, INK, xb - 0.07, Hh * 0.42, q * W, { rx: H, s: 10 })));
  }
  return d;
}
// чёрное жерло на каждом стволе: у всех, и у врагов тоже
export function bores(d) {
  const G = new Map(); for (const g of d.barrel) { if (g.userData.glow) return d; g.computeBoundingBox(); const b = g.boundingBox, y = (b.max.y + b.min.y) / 2, z = (b.max.z + b.min.z) / 2, k = y.toFixed(1) + z.toFixed(1), o = G.get(k); if (!o || b.max.x > o.x) G.set(k, { x: b.max.x, y, z, r: (b.max.y - b.min.y) / 2 }); }
  for (const o of G.values()) d.barrel.push(C(o.r * 0.62, o.r * 0.62, 0.03, '#0c0b0e', o.x + 0.004, o.y, o.z, { rz: H, s: 12 })); return d;
}
// краска: пятна, потёртости и пыль понизу. Считается в шейдере, поэтому бесплатно ложится на все танки
export function weather(m, camo) {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vH=(modelMatrix*vec4(position,1.)).y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying float vH;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat wn=n3(vP*3.3+9.)*.6+n3(vP*10.)*.4;diffuseColor.rgb*=mix(.84,1.08,wn);'+(camo?'{float ca=n3(vec3(vP.x*1.7,vP.y*.9,vP.z*1.7)+31.);diffuseColor.rgb*=1.-.4*smoothstep(.55,.575,ca);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.16+.02,smoothstep(.36,.335,ca));}':'diffuseColor.rgb*=1.-.13*smoothstep(.5,.56,n3(vP*1.9+31.));')+'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.45,.44),.14*smoothstep(.8,.88,n3(vec3(vP.x*7.,vP.y*19.,vP.z*7.))));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.25,.16),.45*smoothstep(.75,.05,vH)*(.4+wn));')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(wn-.4)*.5,.2,1.);');
  }; m.customProgramCacheKey = () => 'краска' + !!camo; return m;
}
