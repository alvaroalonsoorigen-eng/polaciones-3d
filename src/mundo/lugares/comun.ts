/** Piezas que comparten los lugares del apartado «Qué ver»: sillares en hiladas, esquinas, ventanas, aguas de teja, muros de piedra y vallas. */
import { ShapeUtils, Vector2 } from 'three';
import { MAT, type Malla, type V3 } from '../malla';
import { teja } from '../carpinteria';
import { al, ARRIBA, HIERRO, LABRADA, obra, type P2, Plano, tono, tubo } from '../obra';

export type Suelo = (x: number, z: number) => number;
export type R4 = [number, number, number, number];
export const TEJAS = ['#a8553c', '#b5634a', '#994a35', '#ad6047', '#8c4633'];

export function lugar(m: Malla, d: Malla) {
  const O = obra(m, d);
  const xz = (P: Plano, s: number, v = 0): P2 => { const p = P.en(s, 0, v); return [p[0], p[2]]; };
  /** Piedra suelta puesta sobre el muro, con la junta alrededor. */
  const piedra = (P: Plano, s0: number, s1: number, h0: number, h1: number, c: string, sem: number, v = 0.014, junta = 0.008) => { const j = (k: number) => junta * (0.6 + 0.8 * al(sem * 3.7 + k * 5.1)); P.con(m, LABRADA, () => m.quad(P.en(s0 + j(1), h0 + j(2), v), P.en(s1 - j(3), h0 + j(4), v), P.en(s1 - j(5), h1 - j(6), v), P.en(s0 + j(7), h1 - j(8), v), tono(c, al(sem * 1.9), 0.13), P.n)); };
  /** Hiladas de sillares entre s0 y s1, recortadas alrededor de los rectángulos de `fuera`. */
  const hiladas = (P: Plano, s0: number, s1: number, h0: number, h1: number, fuera: R4[], color: (s: number, h: number, fila: number, k: number) => string, o: { alto?: P2; largo?: P2; v?: number; sem?: number } = {}) => {
    const [a0, a1] = o.alto ?? [0.28, 0.4], [l0, l1] = o.largo ?? [0.45, 1.05], sem = o.sem ?? 0; let h = h0;
    for (let i = 0; h < h1 - 0.02; i++) {
      let g = a0 + (a1 - a0) * al(i * 4.3 + sem); if (h1 - h - g < a0 * 0.7) g = h1 - h; const t = h + g;
      const cor = [...new Set([s0, s1, ...fuera.filter((q) => q[2] < t && q[3] > h).flatMap((q) => [q[0], q[1]]).filter((s) => s > s0 && s < s1)])].sort((a, b) => a - b), tr: R4[] = [];
      for (let k = 0; k + 1 < cor.length; k++) {
        const c = (cor[k] + cor[k + 1]) / 2; let lib: P2[] = [[h, t]];
        for (const q of fuera) if (c > q[0] && c < q[1]) lib = lib.flatMap(([a, b]): P2[] => (q[2] >= b || q[3] <= a ? [[a, b]] : [[a, Math.min(b, q[2])], [Math.max(a, q[3]), b]]));
        for (const [a, b] of lib) if (b - a > 0.035) { const u = tr.find((q) => q[1] === cor[k] && q[2] === a && q[3] === b); if (u) u[1] = cor[k + 1]; else tr.push([cor[k], cor[k + 1], a, b]); }
      }
      for (const [a, b, y0, y1] of tr) { let s = a, k = 0; while (s < b - 0.02) { let w = l0 + (l1 - l0) * al(i * 17.3 + k * 5.9 + a + sem); if (b - s - w < l0 * 0.6) w = b - s; piedra(P, s, s + w, y0, y1, color(s + w / 2, (y0 + y1) / 2, i, k), i * 31 + k + a + sem, o.v); s += w; k++; } }
      h = t;
    }
  };
  /** Cadena de sillares largos y cortos en una arista. `lado` 0: arranca en s y va hacia la derecha; 1: hacia la izquierda. */
  const cadena = (P: Plano, s: number, lado: 0 | 1, h0: number, h1: number, cs: string[], w: P2 = [0.4, 0.72], v = 0.02) => { let h = h0, k = 0; while (h < h1 - 0.05) { let g = 0.3 + 0.16 * al(k * 3.9 + s); if (h1 - h - g < 0.2) g = h1 - h; const l = w[k % 2] + 0.1 * al(k * 7.1 + s); piedra(P, lado ? s - l : s, lado ? s : s + l, h, h + g, cs[Math.floor(al(k * 5.7 + s) * cs.length)], k * 13 + s, v); h += g; k++; } };
  /** Recercado de piedra alrededor de un hueco. */
  const cerco = (P: Plano, [a, b, y0, y1]: R4, w: number, arr: number, aba: number, cs: string[], v = 0.02) => { const c = (k: number) => cs[k % cs.length], n = y1 - y0 > 1.2 ? 3 : 2; piedra(P, a - w, b + w, y1, y1 + arr, c(0), a * 7 + y1, v); if (aba > 0) piedra(P, a - w * 0.8, b + w * 0.8, y0 - aba, y0, c(1), a * 3 + y0, v); for (let k = 0; k < n; k++) { const e = (y1 - y0) / n, t = k % 2 ? 0.72 : 1; piedra(P, a - w * t, a, y0 + e * k, y0 + e * (k + 1), c(k + 1), k * 7 + a, v); piedra(P, b, b + w * (1.72 - t), y0 + e * k, y0 + e * (k + 1), c(k + 2), k * 9 + b, v); } P.con(m, LABRADA, () => P.derrame(m, [[a, y0], [b, y0], [b, y1], [a, y1]], v, -0.26, cs[0])); };
  /** Carpintería con vidrio metida en el hueco. */
  const ventana = (P: Plano, [s0, s1, h0, h1]: R4, v = -0.22, T = '#4a3022', hojas = 2, peto = 0) => {
    m.con(MAT.vidrio, () => P.rect(m, s0, s1, h0 + peto, h1, v, '#23292c')); const g = 0.055;
    m.con(MAT.madera, () => { const l: R4[] = [[s0, s0 + g, h0, h1], [s1 - g, s1, h0, h1], [s0, s1, h1 - g, h1], [s0, s1, h0 + peto, h0 + peto + g]]; if (peto) l.push([s0, s1, h0, h0 + peto]); for (let k = 1; k < hojas; k++) { const c = s0 + ((s1 - s0) * k) / hojas; l.push([c - 0.035, c + 0.035, h0, h1]); } if (h1 - h0 > 1.2) l.push([s0, s1, h1 - 0.5, h1 - 0.46]); for (const [a, b, e, f] of l) P.rect(m, a, b, e, f, v + 0.014, T); });
  };
  const barrotes = (P: Plano, [s0, s1, h0, h1]: R4, v: number, nv: number, nh: number) => m.con(MAT.metal, () => { for (let k = 1; k < nv; k++) { const s = s0 + ((s1 - s0) * k) / nv; tubo(m, [P.en(s, h0, v), P.en(s, h1, v)], 0.012, HIERRO, 4); } for (let k = 1; k < nh; k++) { const h = h0 + ((h1 - h0) * k) / nh; tubo(m, [P.en(s0, h, v - 0.006), P.en(s1, h, v - 0.006)], 0.011, HIERRO, 4); } });
  /** Paño de tejado: puntos en orden, los dos primeros son el alero. Lleva debajo la tabla. */
  const agua = (p: V3[], c = '#a35540', tabla = '#4a3527') => { const cara = (q: V3[], N: V3, col: string) => { if (q.length === 3) m.tri(q[0], q[1], q[2], col, N); else m.quad(q[0], q[1], q[2], q[3], col, N); }; m.con(MAT.teja, () => cara(p, ARRIBA, c)); m.con(MAT.madera, () => cara(p.map(([x, y, z]) => [x, y - 0.09, z]), [0, -1, 0], tabla)); };
  const mez = (a: V3, b: V3, t: number, y = 0): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + y, a[2] + (b[2] - a[2]) * t];
  const lejos = (a: V3, b: V3) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  /** Canto del alero con la boca de las tejas. `sube` es el vector que trepa por el faldón, un metro en planta. */
  const alero = (a: V3, b: V3, sube: V3, cs = TEJAS, canto = '#4a3527') => {
    const L = lejos(a, b), n = Math.round(L / 0.25), N: V3 = [-sube[0], 0, -sube[2]];
    m.con(MAT.madera, () => m.quad([a[0], a[1] - 0.1, a[2]], [b[0], b[1] - 0.1, b[2]], b, a, canto, N));
    d.con(MAT.barro, () => { for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, r = al(k * 3.1 + a[0]), q = mez(a, b, t, 0.01), l = Math.min(0.42, 0.1 + Math.min(t, 1 - t) * L), o = -0.05 - 0.02 * r; teja(d, [q[0] + sube[0] * o, q[1] + sube[1] * o, q[2] + sube[2] * o], [q[0] + sube[0] * l, q[1] + sube[1] * l, q[2] + sube[2] * l], 0.095, tono(cs[Math.floor(al(k * 5.7 + a[2]) * cs.length)], r, 0.18), 4); } });
  };
  const caballete = (a: V3, b: V3, cs = TEJAS, r = 0.13) => m.con(MAT.barro, () => { const L = lejos(a, b), n = Math.max(1, Math.round(L / 0.42)); for (let k = 0; k < n; k++) teja(m, mez(a, b, k / n, 0.035), mez(a, b, Math.min(1.02, (k + 1.1) / n), 0.01), r, tono(cs[k % cs.length], al(k * 2.7 + L), 0.18), 3, k === 0); });
  /** Losa de contorno cualquiera, con sus dos caras, sus cantos y sus huecos pasantes. */
  const losa = (P: Plano, tipo: number, borde: P2[], huecos: P2[][], v0: number, v1: number, c: string, cota = P.cota) => {
    if (ShapeUtils.area(borde.map(([a, b]) => new Vector2(a, b))) < 0) borde = [...borde].reverse();
    const A = new Plano(xz(P, 0, v1), xz(P, P.L, v1), P.y, cota), B = new Plano(xz(P, P.L, v0), xz(P, 0, v0), P.y, cota), gira = (q: P2[]) => q.map(([s, h]): P2 => [P.L - s, h]).reverse();
    A.con(m, tipo, () => A.pano(m, borde, huecos, 0, c)); B.con(m, tipo, () => B.pano(m, gira(borde), huecos.map(gira), 0, c));
    P.con(m, LABRADA, () => { borde.forEach((a, k) => { const b = borde[(k + 1) % borde.length]; m.quad(P.en(...a, v0), P.en(...b, v0), P.en(...b, v1), P.en(...a, v1), c, P.dir(b[1] - a[1], a[0] - b[0], 0)); }); for (const q of huecos) P.derrame(m, q, v1, v0, c); });
  };
  /** Muro de piedra con sus dos caras, sus testeros y la albardilla. Alturas absolutas. */
  const muro = (a: P2, b: P2, g: number, cima: (t: number) => number, pie: (t: number) => number, c = '#8f826e', cs = ['#59544a', '#635d51', '#4f4b41', '#575842', '#6b6558'], tapas = true) => {
    const E = new Plano(a, b, 0), L = E.L, n = Math.max(1, Math.round(L / 1.2));
    for (const f of [0, 1]) { const P = f ? new Plano(xz(E, L, -g / 2), xz(E, 0, -g / 2), 0, Math.min(pie(0), pie(1))) : new Plano(xz(E, 0, g / 2), xz(E, L, g / 2), 0, Math.min(pie(0), pie(1))), t = (k: number) => (f ? 1 - k / n : k / n), s = (k: number) => (L * k) / n;
      const borde: P2[] = [...Array.from({ length: n + 1 }, (_, k): P2 => [s(k), Math.min(pie(t(k)) - 0.45, cima(t(k)) - 0.3)]), ...Array.from({ length: n + 1 }, (_, k): P2 => [s(n - k), cima(t(n - k))])]; O.comun(P, 2, borde, [], c); }
    if (tapas) for (const s of [0, L]) { const q = s ? 1 : -1, P = new Plano(xz(E, s, (g / 2) * q), xz(E, s, (-g / 2) * q), 0, pie(s ? 1 : 0)); O.comun(P, 2, [[0, pie(s ? 1 : 0) - 0.45], [g, pie(s ? 1 : 0) - 0.45], [g, cima(s ? 1 : 0)], [0, cima(s ? 1 : 0)]], [], c); }
    // Albardilla de losas sueltas.
    let s = 0, k = 0; m.con(MAT.piedra, () => { while (s < L - 0.02) { let w = 0.32 + 0.5 * al(k * 3.3 + a[0]); if (L - s - w < 0.3) w = L - s; const y0 = cima(s / L), y1 = cima((s + w) / L), v = g / 2 + 0.03 + 0.04 * al(k * 5 + a[1]), h = 0.05 + 0.09 * al(k * 7 + L), col = tono(cs[k % cs.length], al(k * 2.9), 0.14), p = (x: number, z: number, u: number): V3 => E.en(s + x * w + (x ? -0.006 : 0.006), (x ? y1 : y0) + z, u);
      m.quad(p(0, h, v), p(1, h, v), p(1, h, -v), p(0, h, -v), col, ARRIBA); for (const q of [1, -1]) { m.quad(p(0, -0.02, v * q), p(1, -0.02, v * q), p(1, h, v * q), p(0, h, v * q), col, E.dir(0, 0, q)); m.quad(p(0, -0.02, g / 2 * q), p(1, -0.02, g / 2 * q), p(1, -0.02, v * q), p(0, -0.02, v * q), col, [0, -1, 0]); } for (const x of [0, 1]) m.quad(p(x, -0.02, v), p(x, -0.02, -v), p(x, h, -v), p(x, h, v), col, E.dir(x ? 1 : -1, 0, 0)); s += w; k++; } });
  };
  /** Palo escuadrado entre dos puntos. */
  const palo = (a: V3, b: V3, w: number, g: number, c: string, M = m) => { const l = lejos(a, b) || 1, u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l], h = Math.hypot(u[0], u[2]), n: V3 = h > 0.05 ? [-u[2] / h, 0, u[0] / h] : [1, 0, 0], r: V3 = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], p = (o: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => o[k] + n[k] * i * g * 0.5 + r[k] * j * w * 0.5) as V3;
    for (const [i, j, e, f] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) M.quad(p(a, i, j), p(a, e, f), p(b, e, f), p(b, i, j), c, [0, 1, 2].map((k) => n[k] * (i + e) + r[k] * (j + f)) as V3);
    for (const [o, q] of [[a, -1], [b, 1]] as [V3, number][]) M.quad(p(o, -1, -1), p(o, 1, -1), p(o, 1, 1), p(o, -1, 1), c, u.map((k) => k * q) as V3); };
  return { ...O, xz, piedra, hiladas, cadena, cerco, ventana, barrotes, agua, alero, caballete, losa, muro, palo, mez, lejos };
}
export { al, ARRIBA, arco, cuadro, esfera, HIERRO, LABRADA, type P2, Plano, SILLAR, tono, torno, tubo, vano, voluta } from '../obra';
