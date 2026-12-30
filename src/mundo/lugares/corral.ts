/** Corral de los Lobos, o Corral de Lombraña: recinto hundido con muros de piedra en seco, rehabilitado, en el monte al norte del pueblo.
 *  Planta de OpenStreetMap; muros, cerca, panel y mesa según fotos de noviembre de 2026. El hueco se vacía en el terreno (scripts/que-ver.py).
 *  SIN CONFIRMAR: la hondura exacta y si tiene entrada, que no sale en las fotos. */
import { MAT, type Malla, type V3 } from '../malla';
import type { Segmento } from '../edificios';
import { al, esfera, lugar, type P2, Plano, type Suelo, tono } from './comun';

const E: P2[] = [[-173.3, -427.5], [-169.1, -436.3], [-174.6, -439], [-178.8, -430.2]], FONDO = 48.3;
export function mallaCorral(m: Malla, d: Malla, suelo: Suelo): Segmento[] {
  const O = lugar(m, d), { xz, palo } = O, seg: Segmento[] = [], G = 0.6, PINO = ['#b08a5c', '#a57f52', '#ba9666', '#9c784e'], POSTE = '#33291f';
  const fuera = (P: Plano, s: number, v = 0.75) => suelo(...xz(P, Math.max(0.2, Math.min(P.L - 0.2, s)), v));
  E.forEach((a, k) => { const b = E[(k + 1) % 4], Q0 = new Plano(a, b, 0), sale = Q0.n[0] * (a[0] + b[0] + 347.9) / 2 + Q0.n[2] * (a[1] + b[1] + 866.5) / 2 > 0 ? 1 : -1, y = (t: number) => fuera(Q0, t * Q0.L, 0.75 * sale);
    // Coronación en línea recta entre esquinas: así casan los cuatro paños.
    const esq = (p: P2) => { const l = [0, 1, 2, 3].map((i) => suelo(p[0] + [0.9, -0.9, 0, 0][i], p[1] + [0, 0, 0.9, -0.9][i])); return Math.max(49.35, Math.max(...l) + 0.3); }, c0 = esq(a), c1 = esq(b), cima = (t: number) => Math.max(c0 + (c1 - c0) * t, 0), pie = (t: number) => Math.min(FONDO, y(t)) - 0.1;
    O.muro(a, b, G, cima, pie, '#8c8271', undefined, false); seg.push([...a, ...b]);
    const P = new Plano(a, b, 0), L = P.L, n = Math.round(L / 1.5); m.con(MAT.madera, () => { for (let i = 0; i <= n; i++) { const t = i / n; if (i < n || k === 3) palo(P.en(L * t, cima(t) - 0.1, 0), P.en(L * t, cima(t) + 1.22, 0), 0.09, 0.09, POSTE); if (i < n) for (let j = 0; j < 4; j++) { const t1 = (i + 1) / n, h = 0.2 + j * 0.28; palo(P.en(L * t, cima(t) + h, -0.06 * sale), P.en(L * t1, cima(t1) + h, -0.06 * sale), 0.17, 0.035, tono(PINO[(i + j) % 4], al(i * 3 + j * 7 + k), 0.12).getStyle()); } } });
    // Pilar de esquina: tapa el encuentro de los dos muros.
    { const y0 = Math.min(FONDO, suelo(a[0], a[1])) - 0.5, C = new Plano([a[0] - 0.36, a[1] + 0.36], [a[0] + 0.36, a[1] + 0.36], 0, y0), q: P2[] = [[a[0] - 0.36, a[1] + 0.36], [a[0] + 0.36, a[1] + 0.36], [a[0] + 0.36, a[1] - 0.36], [a[0] - 0.36, a[1] - 0.36]]; q.forEach((p, i) => { const R = new Plano(p, q[(i + 1) % 4], 0, y0); O.comun(R, 2, [[0, y0], [0.72, y0], [0.72, c0 + 0.02], [0, c0 + 0.02]], [], '#8c8271'); }); m.con(MAT.piedra, () => C.caja(m, -0.05, 0.77, c0 + 0.02, c0 + 0.15, -0.77, 0.05, '#9a9080', 0.03)); } });
  // Panel de interpretación, en el camino de arriba, mirando a quien llega.
  const W = new Plano(E[3], E[2], 0), o = W.n[0] < 0 ? 1 : -1, W2 = o > 0 ? W : new Plano(E[2], E[3], 0), en = (s: number, h: number, v: number): V3 => W2.en(s, h, v);
  { const s0 = 2.6, V = 0.95, y = Math.min(suelo(...xz(W2, s0, V)), suelo(...xz(W2, s0 + 1.62, V))), h = y + 1.05; m.con(MAT.madera, () => { for (const s of [s0, s0 + 1.62]) palo(en(s, y - 0.4, V), en(s, y + 2.45, V), 0.12, 0.12, '#3d2c22'); for (const e of [0.98, 2.18]) palo(en(s0 - 0.2, y + e, V - 0.02), en(s0 + 1.82, y + e, V - 0.02), 0.1, 0.05, '#3d2c22'); }); m.con(MAT.madera, () => { for (const s of [s0, s0 + 1.62]) esfera(m, en(s, y + 2.5, V), 0.07, '#3d2c22', 8); });
    m.con(MAT.plastico, () => { const B = new Plano(xz(W2, s0 + 0.14, V + 0.05), xz(W2, s0 + 1.48, V + 0.05), 0), r = (a: number, b: number, c: number, e: number, k: string, v = 0.004) => B.rect(m, a, b, h + c, h + e, v, k); B.caja(m, 0, B.L, h, h + 1.1, -0.04, 0, '#2a3f41'); r(0.05, B.L - 0.05, 0.05, 1.05, '#d9d2bd'); r(0.05, B.L - 0.05, 0.9, 1.05, '#c4bda6', 0.006); r(0.3, 1.02, 0.95, 0.985, '#4a4640', 0.008); r(0.26, 1.06, 0.82, 0.85, '#8d8a7e', 0.008);
      for (let i = 0; i < 9; i++) r(0.09, 0.66 - 0.05 * al(i), 0.75 - i * 0.035, 0.76 - i * 0.035, '#7c786c', 0.008); r(0.09, 0.66, 0.09, 0.4, '#8a3f2c', 0.008); r(0.3, 0.52, 0.12, 0.3, '#5f4a3c', 0.01); r(0.46, 0.6, 0.22, 0.33, '#6d5747', 0.01); r(0.71, 0.96, 0.3, 0.76, '#6f7f72', 0.008); r(0.71, 0.96, 0.3, 0.5, '#9a8f7c', 0.01); r(0.99, 1.26, 0.3, 0.76, '#93a3ad', 0.008); r(0.99, 1.26, 0.3, 0.46, '#8a6a4b', 0.01); for (let i = 0; i < 4; i++) r(0.71, 1.24, 0.22 - i * 0.035, 0.23 - i * 0.035, '#7c786c', 0.008); });
    seg.push([...xz(W2, s0, V), ...xz(W2, s0 + 1.62, V)]); }
  // Mesa con bancos.
  { const s = 7.6, v = 1.9, y = Math.max(...[-0.9, 0.9].flatMap((a) => [-0.7, 0.7].map((b) => suelo(...xz(W2, s + a, v + b))))), T = ['#a88f70', '#9c8464', '#b39a7a']; m.con(MAT.madera, () => { for (let k = 0; k < 5; k++) W2.caja(m, s - 0.9, s + 0.9, y + 0.72, y + 0.765, v - 0.36 + k * 0.145, v - 0.225 + k * 0.145, T[k % 3], 0.005); for (const q of [-1, 1]) { for (let k = 0; k < 2; k++) W2.caja(m, s - 0.9, s + 0.9, y + 0.42, y + 0.46, v + q * 0.68 - 0.14 + k * 0.145, v + q * 0.68 - 0.005 + k * 0.145, T[k], 0.005); for (const a of [-0.62, 0.62]) palo(en(s + a, y + 0.72, v + q * 0.22), en(s + a, y - 0.7, v + q * 0.74), 0.09, 0.045, T[1]); } for (const a of [-0.62, 0.62]) { palo(en(s + a + 0.045, y + 0.4, v - 0.82), en(s + a + 0.045, y + 0.4, v + 0.82), 0.09, 0.045, T[0]); palo(en(s + a + 0.045, y + 0.69, v - 0.34), en(s + a + 0.045, y + 0.69, v + 0.34), 0.08, 0.045, T[0]); } }); seg.push([...xz(W2, s - 0.9, v), ...xz(W2, s + 0.9, v)]); }
  return seg;
}
