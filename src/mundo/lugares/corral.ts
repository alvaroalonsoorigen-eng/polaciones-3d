/** Corral de los Lobos, o Corral de Lombraña: trampa para lobos rehabilitada, en el monte al norte del pueblo.
 *  Según las fotos del Ayuntamiento (junio de 2026): muro alto de piedra contra la ladera, muretes en los dos costados, cerca alta de tablas por dentro y por abajo,
 *  barandilla de tres tablas arriba, roble junto al muro, explanada de tierra con panel y mesa, y bosque alrededor. El terreno lo prepara scripts/que-ver.py.
 *  Sitio y rumbo, de OpenStreetMap. ESTIMADO: 22 x 9 m, sacados comparando con la mesa y el panel; las cotas, y que no tiene puerta (no se ve en ninguna foto). */
import { ShapeUtils, Vector2 } from 'three';
import { MAT, type Malla, type V3 } from '../malla';
import type { Segmento } from '../edificios';
import { hojas } from '../piezas';
import { al, esfera, lugar, type P2, Plano, type Suelo, tono } from './comun';

/** s a lo largo del muro de arriba (de -11, al sur, a 11), v ladera abajo (de 0 a 9). */
const pt = (s: number, v: number): P2 => [-176.7 + 0.431 * s + 0.897 * v, -434.6 - 0.902 * s + 0.44 * v];
export function mallaCorral(m: Malla, d: Malla, suelo: Suelo): Segmento[] {
  const O = lugar(m, d), { xz, palo } = O, seg: Segmento[] = [], PINO = ['#c2a067', '#b8955c', '#cbaa73', '#b08d57'], POSTE = '#33291f', GRIS = ['#9a958a', '#8b867b', '#a8a296', '#7f7b70', '#918a7a'];
  const S = (s: number, v: number) => suelo(...pt(s, v)), W = (s: number, v: number, y: number): V3 => { const p = pt(s, v); return [p[0], y, p[1]]; };
  // Muro de arriba y los dos costados, de piedra clara con mortero.
  const alto = Math.max(S(-9, -1.2), S(0, -1.2), S(9, -1.2)) + 0.12, bajo = (s: number) => S(s * 0.93, 8.4) + 0.75;
  O.muro(pt(-11.25, 0), pt(11.25, 0), 0.55, () => alto, (t) => S(-10.5 + 21 * t, 0.6) - 0.1, '#9d9687', GRIS); seg.push([...pt(-11.25, 0), ...pt(11.25, 0)]);
  for (const q of [-1, 1]) { const y0 = alto - 0.02, y1 = bajo(q * 11); O.muro(pt(q * 11, 0.27), pt(q * 11, 9), 0.55, (t) => y0 + (y1 - y0) * Math.min(1, t * 1.25), (t) => Math.min(S(q * 10.5, 0.4 + 8.3 * t), S(q * 11.6, 0.4 + 8.3 * t)) - 0.1, '#989182', GRIS); seg.push([...pt(q * 11, 0), ...pt(q * 11, 9)]); }
  // Cerca de tablas: postes oscuros y tablas tumbadas con su rendija.
  const cerca = (a: P2, b: P2, n: number, tablas: number, h0: number, paso: number, ancho: number, y: (t: number) => number, cara: number) => {
    const e = (t: number, h: number, w = 0): V3 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), s = a[0] + (b[0] - a[0]) * t - ((b[1] - a[1]) / l) * w, v = a[1] + (b[1] - a[1]) * t + ((b[0] - a[0]) / l) * w; return W(s, v, y(t) + h); }, cimaP = h0 + (tablas - 1) * paso + ancho / 2 + 0.05;
    m.con(MAT.madera, () => { for (let i = 0; i <= n; i++) { palo(e(i / n, -0.6), e(i / n, cimaP), 0.1, 0.1, POSTE); if (i < n) for (let j = 0; j < tablas; j++) { const h = h0 + j * paso, x = al(i * 3 + j * 7 + a[0]); palo(e(i / n + 0.002, h + 0.008 * (x - 0.5), 0.07 * cara), e((i + 1) / n - 0.002, h, 0.07 * cara), ancho, 0.035, tono(PINO[(i * 3 + j) % 4], x, 0.12).getStyle()); } } });
    seg.push([...pt(...a), ...pt(...b)]);
  };
  const lin = (y0: number, y1: number) => (t: number) => y0 + (y1 - y0) * t, F = (s: number, v: number) => S(s, v);
  cerca([-11.3, 9.1], [11.3, 9.1], 9, 8, 0.14, 0.215, 0.19, lin(F(-10, 8.6), F(10, 8.6)), -1);
  for (const q of [-1, 1]) cerca([q * 10.55, 0.4], [q * 10.55, 9], 4, 8, 0.14, 0.215, 0.19, lin(F(q * 10, 0.8), F(q * 10, 8.6)), q);
  cerca([-12, -1.1], [12, -1.1], 10, 3, 0.4, 0.3, 0.2, lin(S(-11, -1.2), S(11, -1.2)), 1);
  // Pie de la cerca de abajo: tierra apretada hasta el terraplén, para que no quede rendija.
  m.con(MAT.tierra, () => { for (let k = 0; k < 24; k++) { const a = -11.5 + k * 0.96, b = a + 0.96, y = (s: number) => S(s * 0.95, 8.6) + 0.12, g = (s: number) => Math.min(S(s, 10), y(s) - 0.05) - 0.06, c = tono('#97836b', al(k), 0.07); m.quad(W(a, 9.2, y(a)), W(b, 9.2, y(b)), W(b, 10, g(b)), W(a, 10, g(a)), c, [0.3, 0.9, 0.15]); m.quad(W(a, 8.9, y(a)), W(b, 8.9, y(b)), W(b, 9.2, y(b)), W(a, 9.2, y(a)), c, [0, 1, 0]); } });
  // Suelo pisado: tierra con grava dentro y en la explanada, y el montón de grava de la entrada.
  const manto = (l: P2[], mat: number, c: string, k: number) => { const p = (q: P2): V3 => W(q[0], q[1], S(...q) + k), md = (a: P2, b: P2): P2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const parte = (a: P2, b: P2, e: P2) => { const [i, j, g] = [L(a, b), L(b, e), L(e, a)], M = Math.max(i, j, g); if (M < 1) { m.tri(p(a), p(b), p(e), tono(c, al(Math.round(a[0]) * 3.1 + Math.round(a[1]) * 7.7), 0.07), [0, 1, 0]); return; } if (M === i) { const q = md(a, b); parte(a, q, e); parte(q, b, e); } else if (M === j) { const q = md(b, e); parte(a, b, q); parte(a, q, e); } else { const q = md(e, a); parte(a, b, q); parte(q, b, e); } };
    m.con(mat, () => { for (const [a, b, e] of ShapeUtils.triangulateShape(l.map((q) => new Vector2(...q)), [])) parte(l[a], l[b], l[e]); }); };
  manto([[-10.9, 0.25], [10.9, 0.25], [10.9, 9], [-10.9, 9]], MAT.tierra, '#a08a72', 0.05);
  manto([[-12.6, -0.3], [12.4, -0.3], [15.5, 1.5], [16.5, 6], [13.8, 9.5], [12, 9], [11.8, 1], [11.4, -0.29], [-11.4, -0.28], [-12, -0.29], [-13.5, -2.2], [-9, -4.9], [2, -5.3], [9, -5], [14, -3.4], [14.6, -0.6]].slice(9).concat([[12.4, -0.3]]) as P2[], MAT.tierra, '#a68d73', 0.05);
  manto([[12.1, 0], [14.6, -0.4], [16.6, 3], [16, 7.5], [13.6, 9.6], [12.1, 8.8]], MAT.tierra, '#a68d73', 0.055);
  manto([[12.5, 5.6], [15.2, 5], [15.6, 7.6], [12.8, 8.4]], MAT.tierra, '#c9c6bf', 0.09);
  // Helechos: una franja tupida bajo la cerca y matas sueltas dentro y junto al roble.
  const VERDE = ['#4c7a2c', '#5d8c36', '#3f6825', '#6f9a44'], mata = (s: number, v: number, R: number, H: number, n: number, k: number) => { const c = pt(s, v), y = S(s, v); m.con(MAT.hoja, () => hojas(m, n, k * 17.3, 0.075, VERDE, (a, b) => { const N = 11, f = Math.floor(a * N), g = (f / N) * 6.283 + al(f + k) * 0.5, L = R * (0.75 + 0.45 * al(f * 3 + k)), t = 0.08 + 0.92 * b, w = (al(a * 9973 + k) - 0.5) * 0.42 * L * (1.05 - t), x = Math.cos(g) * L * t - Math.sin(g) * w, z = Math.sin(g) * L * t + Math.cos(g) * w; return { p: [c[0] + x, suelo(c[0] + x, c[1] + z) * 0.5 + y * 0.5 + H * Math.sin(0.35 + t * 2.1) * 0.85 - Math.abs(w) * 0.25, c[1] + z], n: [Math.cos(g) * t * 0.6, 0.8, Math.sin(g) * t * 0.6] }; })); };
  for (let i = 0; i < 64; i++) mata(-12.5 + 25 * al(i * 3.7), 10 + 4.2 * al(i * 5.3 + 1), 0.75 + 0.45 * al(i * 7.1), 0.6 + 0.35 * al(i * 2.9), 420, i + 1);
  for (const [i, [s, v, r]] of ([[8.6, 4.6, 0.9], [7.4, 6, 0.8], [9.3, 6.6, 0.7], [-3.5, 7.6, 0.6], [-1.8, 8, 0.7], [0.6, 7.7, 0.5], [2.6, 3.4, 0.4], [5.6, -0.6, 0.6], [3.6, -0.5, 0.5], [-3, -6.4, 0.9], [-1, -6.8, 1], [1.4, -6.5, 0.8], [13, 1.6, 0.8], [13.4, 3, 0.7]] as const).entries()) mata(s, v, r, 0.3 + r * 0.35, 320, i + 60);
  // Panel de interpretación, en el camino de arriba, mirando a quien llega.
  const W0 = new Plano(pt(-12, 0), pt(12, 0), 0), W2 = W0.n[0] < 0 ? W0 : new Plano(pt(12, 0), pt(-12, 0), 0), del = W0.n[0] < 0 ? 1 : -1, en = (s: number, h: number, v: number): V3 => W2.en(s, h, v);
  { const s0 = 12 + 0.4 * del - 0.81, V = 1.5, y = Math.min(suelo(...xz(W2, s0, V)), suelo(...xz(W2, s0 + 1.62, V))), h = y + 1.05; m.con(MAT.madera, () => { for (const s of [s0, s0 + 1.62]) palo(en(s, y - 0.4, V), en(s, y + 2.45, V), 0.12, 0.12, '#3d2c22'); for (const e of [0.98, 2.18]) palo(en(s0 - 0.2, y + e, V - 0.02), en(s0 + 1.82, y + e, V - 0.02), 0.1, 0.05, '#3d2c22'); }); m.con(MAT.madera, () => { for (const s of [s0, s0 + 1.62]) esfera(m, en(s, y + 2.5, V), 0.07, '#3d2c22', 8); });
    m.con(MAT.plastico, () => { const B = new Plano(xz(W2, s0 + 0.14, V + 0.05), xz(W2, s0 + 1.48, V + 0.05), 0), r = (a: number, b: number, c: number, e: number, k: string, v = 0.004) => B.rect(m, a, b, h + c, h + e, v, k); B.caja(m, 0, B.L, h, h + 1.1, -0.04, 0, '#2a3f41'); r(0.05, B.L - 0.05, 0.05, 1.05, '#d9d2bd'); r(0.05, B.L - 0.05, 0.9, 1.05, '#c4bda6', 0.006); r(0.3, 1.02, 0.95, 0.985, '#4a4640', 0.008); r(0.26, 1.06, 0.82, 0.85, '#8d8a7e', 0.008);
      for (let i = 0; i < 9; i++) r(0.09, 0.66 - 0.05 * al(i), 0.75 - i * 0.035, 0.76 - i * 0.035, '#7c786c', 0.008); r(0.09, 0.66, 0.09, 0.4, '#8a3f2c', 0.008); r(0.3, 0.52, 0.12, 0.3, '#5f4a3c', 0.01); r(0.46, 0.6, 0.22, 0.33, '#6d5747', 0.01); r(0.71, 0.96, 0.3, 0.76, '#6f7f72', 0.008); r(0.71, 0.96, 0.3, 0.5, '#9a8f7c', 0.01); r(0.99, 1.26, 0.3, 0.76, '#93a3ad', 0.008); r(0.99, 1.26, 0.3, 0.46, '#8a6a4b', 0.01); for (let i = 0; i < 4; i++) r(0.71, 1.24, 0.22 - i * 0.035, 0.23 - i * 0.035, '#7c786c', 0.008); });
    seg.push([...xz(W2, s0, V), ...xz(W2, s0 + 1.62, V)]); }
  // Mesa con bancos.
  { const s = 12 - 5 * del, v = 3.6, y = Math.max(...[-0.9, 0.9].flatMap((a) => [-0.7, 0.7].map((b) => suelo(...xz(W2, s + a, v + b))))), T = ['#a88f70', '#9c8464', '#b39a7a']; m.con(MAT.madera, () => { for (let k = 0; k < 5; k++) W2.caja(m, s - 0.9, s + 0.9, y + 0.72, y + 0.765, v - 0.36 + k * 0.145, v - 0.225 + k * 0.145, T[k % 3], 0.005); for (const q of [-1, 1]) { for (let k = 0; k < 2; k++) W2.caja(m, s - 0.9, s + 0.9, y + 0.42, y + 0.46, v + q * 0.68 - 0.14 + k * 0.145, v + q * 0.68 - 0.005 + k * 0.145, T[k], 0.005); for (const a of [-0.62, 0.62]) palo(en(s + a, y + 0.72, v + q * 0.22), en(s + a, y - 0.7, v + q * 0.74), 0.09, 0.045, T[1]); } for (const a of [-0.62, 0.62]) { palo(en(s + a + 0.045, y + 0.4, v - 0.82), en(s + a + 0.045, y + 0.4, v + 0.82), 0.09, 0.045, T[0]); palo(en(s + a + 0.045, y + 0.69, v - 0.34), en(s + a + 0.045, y + 0.69, v + 0.34), 0.08, 0.045, T[0]); } }); seg.push([...xz(W2, s - 0.9, v), ...xz(W2, s + 0.9, v)]); }
  { const p = pt(4.6, -0.55); seg.push([p[0] - 0.3, p[1], p[0] + 0.3, p[1]]); }
  return seg;
}
