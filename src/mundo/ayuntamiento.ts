/** Ayuntamiento de Polaciones, en Lombraña (parcela 5031103UN8753S del Catastro) y los cinco metros que lo rodean.
 *  Planta del Catastro; huecos, imposta, alero y mástiles medidos cruzando dos fotos de noviembre de 2023 (Wikimedia Commons) y una de la web municipal de 2026.
 *  SIN CONFIRMAR: el costado oeste y la trasera no salen en ninguna foto; van lisos. */
import { MAT, type Malla, type V3 } from './malla';
import type { Segmento } from './edificios';
import { teja } from './carpinteria';
import { al, ARRIBA, cuadro, esfera, HIERRO, LABRADA, obra, type P2, Plano, tono, torno, tubo, voluta } from './obra';

type Suelo = (x: number, z: number) => number;
/** Altura de referencia: las medidas `h` se cuentan desde aquí. El umbral de la puerta queda a ras del pavimento. */
const Y0 = 0.556, FIRME = 0.13;
const A: P2 = [9, 19.2], B: P2 = [-0.2, 24.1], D: P2 = [9.4, 41.9], C: P2 = [18.6, 37];
const ARENISCA = ['#94826a', '#9c8a70', '#89775f', '#a19077', '#917c6b', '#98866f', '#837260'], OSCURA = ['#7a6b5c', '#806f61', '#71645a'], LABRA = ['#a08d70', '#97836a', '#a8957a', '#93806c'], MORTERO = '#c2b59c', REVOCO = '#b9ac94', GRIS = '#7d858b', NEGRO = '#1f2022', ALERO = '#392c23', TEJAS = ['#6b5048', '#75584c', '#5e4942', '#6f5347'], LADRI = '#8f4632';
const VUELO = 0.68, ALTO = 6.42, SUBE = 0.433;

/** Base de los mástiles, a lo largo de la fachada desde la esquina este. La tela va aparte, en AyuntamientoPanos.tsx. */
export const MASTILES = [4.55, 5.27, 5.97];
const F = new Plano(A, B, Y0, Y0 + 0.1);
export const mastil = (s: number): [V3, V3] => [F.en(s, 3.5, 0.03), F.en(s - 0.07, 5.62, 2.14)];

/** Letras de palo del rótulo, copiadas de la foto: trazos en una caja de 1 por 1. */
const LETRAS: Record<string, number[][]> = {
  A: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [0, 0.42, 1, 0.42]], Y: [[0, 1, 0, 0.5], [1, 1, 1, 0.5], [0, 0.5, 1, 0.5], [0.5, 0.5, 0.5, 0]], U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]], N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
  T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]], M: [[0, 0, 0, 1], [0, 1, 0.5, 0.5], [0.5, 0.5, 1, 1], [1, 1, 1, 0]], I: [[0.5, 0, 0.5, 1]], E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.85, 0.5], [0, 0, 1, 0]], O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
};

export function mallaAyuntamiento(m: Malla, d: Malla, suelo: Suelo): Segmento[] {
  const seg: Segmento[] = [], O = obra(m, d), W = new Plano(B, D, Y0, Y0), R = new Plano(D, C, Y0, Y0 - 1.6), E = new Plano(C, A, Y0, Y0 - 0.9), LE = E.L, LF = F.L;
  const xz = (P: Plano, s: number, v: number): P2 => { const p = P.en(s, 0, v); return [p[0], p[2]]; };
  /** Cota del pavimento o del terreno, contada desde Y0. */
  const pie = (P: Plano, s: number, v: number, firme = 0) => suelo(...xz(P, s, v)) + firme - Y0;
  const HONDO = Math.min(...[A, B, C, D].map((p) => suelo(...p))) - Y0 - 0.5;
  for (const P of [F, W, R, E]) seg.push([...xz(P, 0, 0), ...xz(P, P.L, 0)]);
  /** La fachada este se midió desde la esquina de la plaza hacia atrás: aquí se le da la vuelta. */
  const inv = (s0: number, s1: number): [number, number] => [LE - s1, LE - s0];
  const piedra = (P: Plano, s0: number, s1: number, h0: number, h1: number, c: string, sem: number, v = 0.014, junta = 0.009) => { const j = (k: number) => (junta > 0.01 ? 0.02 : 0.008) * (al(sem * 3.7 + k * 5.1) - 0.5) + junta; P.con(m, LABRADA, () => m.quad(P.en(s0 + j(1), h0 + j(2), v), P.en(s1 - j(3), h0 + j(4), v), P.en(s1 - j(5), h1 - j(6), v), P.en(s0 + j(7), h1 - j(8), v), tono(c, al(sem * 1.9), 0.16), P.n)); };

  // ---------- fachada de la plaza: hiladas de sillarejo con la junta clara ----------
  const VENTANA: [number, number, number, number] = [4.82, 5.68, 4.46, 5.53];
  O.comun(F, 3, cuadro(0, LF, HONDO, 6.74), [cuadro(4.6, 5.9, 0.02, 2.35), cuadro(...VENTANA)], MORTERO, [0.3, 0.26]);
  const VETA: number[][] = [[3.89, 6.72, -9, 2.34], [4.17, 6.42, 2.32, 2.97], [4.36, 6.3, 4.2, 6.5], [4.0, 6.3, 3.4, 4.2]];
  let h = -0.62; for (let i = 0; h < 6.68; i++) {
    let g = 0.17 + 0.15 * al(i * 4.3 + 1); if (h < 3.12 && h + g > 2.98) g = 3.12 - h; if (h >= 3.12 && h < 3.38) { h = 3.38; continue; } if (h + g > 6.55) g = 6.7 - h;
    const h1 = h + g, tr: P2[] = []; let x = 0;
    for (const [a, b] of VETA.filter((q) => q[2] < h1 - 0.03 && q[3] > h + 0.03).sort((p, q) => p[0] - q[0])) { if (a > x) tr.push([x, a]); x = Math.max(x, b); } tr.push([x, LF]);
    if (h1 > F.y - Y0 - 0.45) for (const [a, b] of tr) { let s = a, k = 0; while (s < b - 0.02) {
      const r = al(i * 17.3 + k * 5.9 + a), esq = s < 0.01 || s > LF - 1; let w = esq ? 0.5 + 0.45 * r : g * (0.9 + 1.7 * r); if (b - s - w < 0.24) w = b - s;
      const negra = al(i * 7.7 + s * 3.3) < (s > 6.7 && h < 3 ? 0.26 : 0.08), L = negra ? OSCURA : ARENISCA; piedra(F, s, s + w, h, h1, L[Math.floor(al(i * 3.1 + s * 9.7) * L.length)], i * 31 + k + a, 0.014, 0.013); s += w; k++;
    } }
    h = h1;
  }
  // Piezas grandes de la puerta y de la ventana.
  const labra = (P: Plano, l: number[][], v = 0.018) => l.forEach(([a, b, c, e], k) => piedra(P, a, b, c, e, LABRA[Math.floor(al(k * 5.3 + a * 2.1 + c) * 4)], k * 7 + a * 13 + c, v, 0.004));
  labra(F, [[4.17, 6.42, 2.35, 2.97], [3.89, 4.6, 1.5, 2.34], [4.02, 4.6, 0.72, 1.5], [3.89, 4.6, -0.5, 0.72], [5.9, 6.6, 1.62, 2.34], [5.9, 6.72, 0.78, 1.62], [5.9, 6.5, -0.4, 0.78], [4.36, 6.2, 5.53, 6.5], [4.4, 4.82, 4.98, 5.53], [4.36, 4.82, 4.42, 4.98], [5.68, 6.14, 5.0, 5.53], [5.68, 6.26, 4.42, 5.0], [4.0, 5.1, 3.4, 4.2], [5.1, 6.3, 3.4, 4.2]]);
  const imposta = (P: Plano, s0: number, s1: number) => { const n = Math.max(1, Math.round((s1 - s0) / 1.15)); P.con(m, LABRADA, () => { for (let k = 0; k < n; k++) P.caja(m, s0 + ((s1 - s0) * k) / n + 0.003, s0 + ((s1 - s0) * (k + 1)) / n - 0.003, 3.13, 3.38, 0, 0.075, tono(['#a8977b', '#b0a084'][k % 2], al(k * 3 + s0), 0.1), 0.012); }); };
  imposta(F, -0.075, LF);
  // Repisa moldurada bajo la reja.
  F.con(m, LABRADA, () => { F.caja(m, 4.58, 5.96, 4.27, 4.41, 0, 0.27, LABRA[1], 0.015); F.caja(m, 4.7, 5.84, 4.13, 4.27, 0, 0.13, LABRA[3], 0.02); });

  /** Ventana: carpintería de madera oscura con parteluz, metida en el muro. */
  const ventana = (P: Plano, s0: number, s1: number, h0: number, h1: number, v = -0.24, peto = 0) => {
    m.con(MAT.vidrio, () => P.rect(m, s0, s1, h0 + peto, h1, v, '#22282b')); const g = 0.06, c = (s0 + s1) / 2, T = '#46352a';
    m.con(MAT.madera, () => { for (const [a, b, e, f] of [[s0, s0 + g, h0, h1], [s1 - g, s1, h0, h1], [s0, s1, h1 - g, h1], [s0, s1, h0 + peto, h0 + peto + g], [c - 0.035, c + 0.035, h0, h1], ...(peto ? [[s0, s1, h0, h0 + peto]] : [[s0, s1, h0 + (h1 - h0) * 0.6, h0 + (h1 - h0) * 0.6 + 0.03]])]) P.rect(m, a, b, e, f, v + 0.015, T); });
  };
  const rejaLlana = (P: Plano, s0: number, s1: number, h0: number, h1: number) => d.con(MAT.metal, () => { for (let k = 1; k < 6; k++) { const s = s0 + ((s1 - s0) * k) / 6; tubo(d, [P.en(s, h0, -0.05), P.en(s, h1, -0.05)], 0.01, HIERRO, 4); } for (let k = 1; k < 9; k++) { const y = h0 + ((h1 - h0) * k) / 9; tubo(d, [P.en(s0, y, -0.055), P.en(s1, y, -0.055)], 0.01, HIERRO, 4); } });
  ventana(F, ...VENTANA);
  // Reja volada, con su cruz y sus dos remates.
  d.con(MAT.metal, () => {
    const s0 = 4.62, s1 = 5.9, V = 0.24; for (let k = 0; k <= 6; k++) { const s = s0 + ((s1 - s0) * k) / 6; tubo(d, [F.en(s, 4.41, V), F.en(s, 5.56, V)], 0.012, HIERRO, 4); }
    for (let k = 0; k < 9; k++) { const y = 4.45 + (k * 1.1) / 8; tubo(d, [F.en(s0, y, 0), F.en(s0, y, V), F.en(s1, y, V), F.en(s1, y, 0)], 0.011, HIERRO, 4); for (const [a, b] of [[s0, -0.07], [s1, 0.07]]) tubo(d, [F.en(a, y, V), F.en(a + b, y, V)], 0.011, HIERRO, 4); }
    const cr = (a: number, b: number): V3 => F.en(5.26 + a, 5.8 + b, V); tubo(d, [cr(0, -0.24), cr(0, 0.27)], 0.02, HIERRO, 4); tubo(d, [cr(-0.21, 0.04), cr(0.21, 0.04)], 0.02, HIERRO, 4);
    for (const [a, b] of [[-0.21, 0.04], [0.21, 0.04], [0, 0.27]]) for (const q of [-1, 1]) tubo(d, a ? [cr(a, b), cr(a * 0.78, b + q * 0.09)] : [cr(a, b), cr(q * 0.09, b - 0.05)], 0.011, HIERRO, 4);
    for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) tubo(d, [cr(0, 0.04), cr(a * 0.13, 0.04 + b * 0.13)], 0.009, HIERRO, 4);
    for (const s of [s0, s1]) { tubo(d, [F.en(s, 5.56, V), F.en(s, 5.84, V)], 0.012, HIERRO, 4, 0.004); for (const q of [-1, 1]) tubo(d, voluta(0, 0, 0.012, 0.045, 1, 0.9 * q, 5).map(([a, b]) => F.en(s + q * 0.05 + a, 5.74 + b, V)), 0.007, HIERRO, 4); }
  });

  // ---------- puerta, rótulo, placa y carteles ----------
  { const v = -0.3, T = '#5f3d27', hoja = (s0: number, s1: number, col: number) => { m.con(MAT.madera, () => F.caja(m, s0 + 0.005, s1 - 0.005, 0.1, 2.33, v, v + 0.035, T)); d.con(MAT.madera, () => { for (let i = 0; i < col; i++) for (let k = 0; k < 4; k++) { const w = (s1 - s0 - 0.1) / col, a = s0 + 0.05 + i * w + 0.045, y = 0.24 + k * 0.52; F.caja(d, a, a + w - 0.09, y, y + 0.42, v + 0.035, v + 0.05, tono(T, 0.75, 0.3), 0.02); } }); };
    hoja(4.6, 4.97, 1); hoja(4.97, 5.9, 2); m.con(MAT.metal, () => F.caja(m, 5.76, 5.82, 1.08, 1.2, v + 0.035, v + 0.06, '#c9b98c'));
    F.con(m, LABRADA, () => F.caja(m, 4.35, 6.15, pie(F, 5.25, 0.1, FIRME) - 0.4, Math.max(0.1, pie(F, 5.25, 0.1, FIRME) + 0.02), v, 0.2, '#a9a294', 0.012)); }
  const trazo = (a: P2, b: P2, r: number) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1, u = (x / l) * r, w = (y / l) * r, v = 0.024; m.quad(F.en(a[0] - u - w, a[1] - w + u, v), F.en(b[0] + u - w, b[1] + w + u, v), F.en(b[0] + u + w, b[1] + w - u, v), F.en(a[0] - u + w, a[1] - w - u, v), '#17171a', F.n); };
  m.con(MAT.liso, () => [...'AYUNTAMIENTO'].forEach((ch, i) => { for (const [a, b, c, e] of LETRAS[ch]) trazo([4.56 + i * 0.1135 + a * 0.077, 2.5 + b * 0.215], [4.56 + i * 0.1135 + c * 0.077, 2.5 + e * 0.215], 0.0085); }));
  const disco = (s: number, y: number, a: number, b: number, n: number, v: number, c: string, giro = 0) => { for (let k = 0; k < n; k++) { const p = (q: number): V3 => F.en(s + Math.cos(giro + (q * 6.28319) / n) * a, y + Math.sin(giro + (q * 6.28319) / n) * b, v); m.tri(F.en(s, y, v), p(k), p(k + 1), c, F.n); } };
  m.con(MAT.metal, () => { disco(3.85, 1.88, 0.235, 0.18, 18, 0.034, '#23221f'); disco(3.85, 1.88, 0.215, 0.16, 18, 0.037, '#35332d'); });
  // Carteles de 2026: composición y colores de la foto. La letra pequeña no se lee en ella y va como renglones.
  const cartel = (s0: number, s1: number, h0: number, h1: number, l: [number, number, number, number, string][]) => m.con(MAT.plastico, () => { F.caja(m, s0, s1, h0, h1, 0.01, 0.034, '#e6e7ea'); for (const [a, b, c, e, k] of l) F.rect(m, s0 + a * (s1 - s0), s0 + b * (s1 - s0), h0 + c * (h1 - h0), h0 + e * (h1 - h0), 0.036, k); });
  cartel(4.0, 4.41, 1.29, 1.63, [[0.66, 0.74, 0.84, 0.9, '#27407f'], [0.66, 0.9, 0.74, 0.8, '#d3b13c'], [0.12, 0.17, 0.1, 0.17, '#55585c'], [0.2, 0.34, 0.12, 0.15, '#8a8d92']]);
  m.con(MAT.plastico, () => { disco(4.155, 1.485, 0.1, 0.1, 6, 0.0375, '#3f9a45'); disco(4.175, 1.51, 0.075, 0.075, 6, 0.039, '#1f7a94'); disco(4.29, 1.39, 0.068, 0.068, 6, 0.0385, '#7fb23c'); });
  const qr = (x: number): [number, number, number, number, string][] => [[x, x + 0.15, 0.4, 0.64, '#3b4046'], [x + 0.04, x + 0.075, 0.46, 0.52, '#e6e7ea'], [x + 0.08, x + 0.12, 0.54, 0.6, '#e6e7ea'], [x, x + 0.15, 0.27, 0.34, x < 0.5 ? '#d08a3a' : '#c8566a']];
  cartel(5.96, 6.45, 2.09, 2.4, [[0, 1, 0.76, 1, '#1f7f95'], [0.14, 0.22, 0.82, 0.94, '#e9d9de'], [0.28, 0.88, 0.86, 0.9, '#9fd0da'], ...qr(0.3), ...qr(0.56), [0.2, 0.8, 0.1, 0.14, '#9aa0a8'], [0, 1, 0, 0.03, '#1f7f95']]);
  cartel(5.95, 6.47, 1.62, 2.06, [[0, 0.5, 0.84, 0.95, '#d6a72c'], [0.6, 0.94, 0.88, 0.91, '#a3a6ae'], [0.05, 0.96, 0.62, 0.67, '#3568a4'], [0.1, 0.5, 0.15, 0.45, '#3f5b64'], [0.54, 0.74, 0.18, 0.44, '#c6a9b4'], [0.8, 0.9, 0.18, 0.34, '#8f949c']]);
  cartel(5.98, 6.42, 1.27, 1.59, [[0.08, 0.16, 0.8, 0.88, '#27407f'], [0.84, 0.92, 0.8, 0.88, '#27407f'], [0.1, 0.9, 0.62, 0.65, '#a3a6ae'], [0.1, 0.9, 0.52, 0.55, '#a3a6ae'], [0.1, 0.7, 0.42, 0.45, '#a3a6ae'], [0.6, 0.85, 0.1, 0.16, '#d3b13c']]);
  // Papelera de listones con la bolsa verde.
  { const p = F.en(3.15, 0.5, 0.24); m.con(MAT.madera, () => torno(m, p, [[0.16, 0], [0.2, 0.58]], 11, '#75695a', 0, false)); m.con(MAT.metal, () => F.caja(m, 3.12, 3.18, 0.6, 1.0, 0, 0.06, NEGRO)); m.con(MAT.plastico, () => torno(m, p, [[0.205, 0.46], [0.235, 0.52], [0.21, 0.62], [0.15, 0.6], [0.1, 0.42], [0.001, 0.36]], 9, '#2f7a52', 0.2)); }

  // ---------- mástiles ----------
  for (const s of MASTILES) { const [a, b] = mastil(s); m.con(MAT.metal, () => { F.caja(m, s - 0.095, s + 0.095, 3.4, 3.62, 0.01, 0.03, '#b9bcbd'); tubo(m, [a, b], 0.019, '#8b8a86', 6); }); d.con(MAT.metal, () => tubo(d, [a, a.map((q, k) => q + (b[k] - q) * 0.06) as V3], 0.032, '#a3a5a5', 6)); m.con(MAT.plastico, () => esfera(m, b, 0.036, '#e9e9e6', 6)); }

  // ---------- fachada este: mampostería con recercados de sillería ----------
  const bajoTeja = 6.74, H = (s0: number, s1: number, h0: number, h1: number): P2[] => cuadro(...inv(s0, s1), h0, h1);
  const ALTAS: [number, number, number, number][] = [[1.65, 2.54, 4.4, 5.45], [9.42, 10.35, 4.52, 5.57], [17.45, 18.35, 4.43, 5.5]], BAJAS: [number, number, number, number][] = [[1.65, 2.48, 1.0, 2.03], [12.1, 13.05, 1.31, 2.37], [17.6, 18.4, 1.26, 2.33]], BALCON: [number, number, number, number][] = [[6.87, 7.7, 3.4, 5.5], [12.2, 12.95, 3.4, 5.56]], TAPIADA: [number, number, number, number] = [6.93, 7.88, 1.37, 2.38];
  O.comun(E, 2, cuadro(0, LE, HONDO, bajoTeja), [...ALTAS, ...BAJAS, ...BALCON, TAPIADA].map((q) => H(...q)), '#a8977b');
  // Derrames de piedra lisa: con la mampostería del muro la textura salía estirada.
  E.con(m, LABRADA, () => { for (const q of [...ALTAS, ...BAJAS, ...BALCON, TAPIADA]) E.derrame(m, H(...q), 0.016, -0.26, LABRA[1]); });
  /** Recercado de piezas grandes: [s0, s1, h0, h1] por fuera del hueco `q`. */
  const cerco = (q: [number, number, number, number], s0: number, s1: number, h0: number, h1: number) => { const [a, b, y0, y1] = q, n = y1 - y0 > 1.5 ? 4 : 2, l: number[][] = [[s0, s1, y1, h1]]; if (y0 - h0 > 0.05) l.push(...(y0 - h0 > 0.6 ? [[s0 + 0.35, s1 - 0.2, h0, y0]] : [[s0, s1, h0, y0]])); for (let k = 0; k < n; k++) { const t = 0.12 * (k % 2), e = (y1 - y0) / n; l.push([s0 + t, a, y0 + e * k, y0 + e * (k + 1)], [b, s1 - (k % 2 ? 0 : 0.12), y0 + e * k, y0 + e * (k + 1)]); } labra(E, l.map(([u, w, e, f]) => [...inv(u, w), e, f]), 0.016); };
  cerco(ALTAS[0], 1.05, 3.02, 4.09, 5.9); cerco(ALTAS[1], 9.02, 10.72, 4.2, 5.98); cerco(ALTAS[2], 17.1, 18.75, 4.12, 5.9); cerco(BAJAS[0], 1.04, 3.1, 0.17, 2.57); cerco(BAJAS[1], 11.75, 13.4, 0.98, 2.72); cerco(BAJAS[2], 17.25, 18.75, 0.95, 2.68); cerco(BALCON[0], 6.42, 8.12, 3.4, 5.98); cerco(BALCON[1], 11.82, 13.34, 3.4, 5.98); cerco(TAPIADA, 6.6, 8.23, 1.37, 2.68);
  labra(E, [[...inv(6.6, 8.23), 0.72, 1.37], [...inv(6.6, 7.2), -0.9, 0.72], [...inv(7.2, 8.23), -0.9, 0.72]], 0.016);
  for (const q of [...ALTAS, ...BAJAS]) { ventana(E, ...inv(q[0], q[1]), q[2], q[3]); rejaLlana(E, ...inv(q[0], q[1]), q[2], q[3]); } for (const q of BALCON) ventana(E, ...inv(q[0], q[1]), q[2], q[3], -0.24, 0.5); ventana(E, ...inv(TAPIADA[0], TAPIADA[1]), TAPIADA[2], TAPIADA[3], -0.16);
  // Esquinas de sillares, largas y cortas; las de atrás solo se ven en la cara este.
  for (const [cerca, P] of [[true, E], [false, E]] as [boolean, Plano][]) { let y = cerca ? -0.75 : HONDO + 0.1, k = 0; while (y < 6.68) { let g = 0.3 + 0.2 * al(k * 3.9 + (cerca ? 1 : 7)); if (y < 3.12 && y + g > 2.9) g = 3.12 - y; if (y >= 3.12 && y < 3.38) { y = 3.38; continue; } if (y + g > 6.45) g = 6.7 - y; const w = (k % 2 ? 0.55 : 0.95) + 0.12 * al(k * 7.1); labra(P, [[...(cerca ? inv(0, w) : inv(LE - w * 0.8, LE)), y, y + g]]); y += g; k++; } }
  for (const [a, b] of [[-0.075, 5.62], [8.42, 11.2], [13.82, LE]]) imposta(E, ...inv(a, b));

  // Balcones de hierro fundido sobre palomillas con aro.
  const balcon = (s0: number, s1: number, V: number, pal: number[]) => { const y = 3.36, T = 4.32, e = (s: number, h: number, v: number) => E.en(LE - s, h, v);
    m.con(MAT.hormigon, () => E.caja(m, ...inv(s0, s1), y - 0.05, y, 0, V, '#5f5046'));
    m.con(MAT.metal, () => { tubo(m, [e(s0 + 0.02, T, 0), e(s0 + 0.02, T, V - 0.02), e(s1 - 0.02, T, V - 0.02), e(s1 - 0.02, T, 0)], 0.018, NEGRO, 4); tubo(m, [e(s0 + 0.02, y + 0.02, 0), e(s0 + 0.02, y + 0.02, V - 0.02), e(s1 - 0.02, y + 0.02, V - 0.02), e(s1 - 0.02, y + 0.02, 0)], 0.012, NEGRO, 4); });
    d.con(MAT.metal, () => {
      const liso = (s: number, v: number) => tubo(d, [e(s, y - 0.02, v), e(s, T, v)], 0.008, NEGRO, 4), fundido = (s: number, v: number) => torno(d, e(s, y - 0.1, v), [[0.01, 0], [0.034, 0.1], [0.016, 0.2], [0.055, 0.33], [0.018, 0.46], [0.022, 0.7], [0.046, 0.84], [0.008, 0.99]], 5, '#2c2e2f', 0, false), n = Math.round((s1 - s0) / 0.4);
      for (let k = 0; k <= n; k++) { const s = s0 + 0.02 + ((s1 - s0 - 0.04) * k) / n; liso(s, V - 0.02); if (k < n) fundido(s + (s1 - s0) / n / 2, V - 0.02); } for (const s of [s0 + 0.02, s1 - 0.02]) { fundido(s, V / 2); liso(s, 0.04); }
      for (const s of pal) { tubo(d, [e(s, y - 0.06, V - 0.06), e(s, y - 0.7, 0.02), e(s, y - 0.06, 0.02)], 0.011, NEGRO, 4); tubo(d, Array.from({ length: 11 }, (_, k): V3 => e(s, y - 0.22 + 0.16 * Math.sin((k * 6.28319) / 10), 0.19 + 0.16 * Math.cos((k * 6.28319) / 10))), 0.008, NEGRO, 4); }
    }); };
  balcon(5.65, 8.4, 0.75, [5.76, 7.02, 8.28]); balcon(11.25, 13.8, 0.6, [11.4, 12.55, 13.7]);
  // Cuadro eléctrico con su cable por la imposta, caja blanca y foco de la esquina de atrás.
  m.con(MAT.plastico, () => { E.caja(m, ...inv(6.12, 6.5), 1.29, 1.66, 0.01, 0.13, '#b9b4a4', 0.01); E.caja(m, ...inv(0.08, 0.37), 3.48, 3.87, 0.01, 0.12, '#dcdcd6', 0.01); tubo(m, [[0.12, 3.46], [2, 3.43], [4, 3.45], [5.9, 3.43], [6.05, 3.32], [6.06, 1.66]].map(([s, y]) => E.en(LE - s, y, 0.075)), 0.02, NEGRO, 4); E.caja(m, ...inv(6.02, 6.12), 2.93, 3.05, 0.03, 0.12, '#d8d6c4'); });
  d.con(MAT.metal, () => { tubo(d, [E.en(0.12, 3.55, 0), E.en(0.12, 3.6, 0.35)], 0.012, '#8d9194', 4); E.caja(d, 0.02, 0.22, 3.58, 3.74, 0.33, 0.4, '#c9ccce'); });

  // ---------- costado oeste y trasera: sin foto, revoco liso ----------
  O.comun(W, 3, cuadro(0, W.L, HONDO, bajoTeja), [], REVOCO); O.comun(R, 3, cuadro(0, R.L, HONDO, bajoTeja), [], REVOCO);
  // Cañón exterior de la chimenea oeste: revocado hasta el alero y de ladrillo por encima.
  const chimenea = (P: Plano, s0: number, s1: number, v0: number, v1: number, h0: number, h1: number) => { const p = [[s0, v0], [s1, v0], [s1, v1], [s0, v1]].map(([s, v]) => xz(P, s, v)); for (let k = 0; k < 4; k++) { const Q = new Plano(p[(k + 1) % 4], p[k], Y0), S = Q.n[0] * (xz(P, (s0 + s1) / 2, (v0 + v1) / 2)[0] - p[k][0]) + Q.n[2] * (xz(P, (s0 + s1) / 2, (v0 + v1) / 2)[1] - p[k][1]) > 0 ? new Plano(p[k], p[(k + 1) % 4], Y0) : Q; S.con(m, 8, () => S.rect(m, 0, S.L, h0, h1, 0, LADRI)); }
    m.con(MAT.hormigon, () => P.caja(m, s0 - 0.03, s1 + 0.03, h1 - 0.07, h1, v0 - 0.03, v1 + 0.03, '#8b4a38')); m.con(MAT.liso, () => m.quad(P.en(s0 + 0.1, h1 + 0.004, v0 + 0.1), P.en(s1 - 0.1, h1 + 0.004, v0 + 0.1), P.en(s1 - 0.1, h1 + 0.004, v1 - 0.1), P.en(s0 + 0.1, h1 + 0.004, v1 - 0.1), '#161514', ARRIBA)); };
  m.con(MAT.enfoscado, () => W.caja(m, 3.18, 3.74, HONDO, 6.46, 0, 0.52, REVOCO)); chimenea(W, 3.2, 3.72, 0.0, 0.5, 6.3, 8.55);
  chimenea(E, LE - 4.98, LE - 4.42, -1.2, -0.66, 6.6, 8.86);
  // La tercera, atrás, solo se ve en la ortofoto: sitio medido y altura estimada.
  chimenea(E, LE - 18.45, LE - 17.95, -9.7, -9.2, 7.0, 8.2);
  // Antena parabólica en su brazo.
  { const c = W.en(1.04, 3.3, 0.68), a = W.dir(-0.75, 0.38, 0.55), q = Math.hypot(...a), n = a.map((v) => v / q) as V3, u = W.dir(0.6, 0, 0.8), w: V3 = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], p = (k: number, r: number, f: number): V3 => [0, 1, 2].map((i) => c[i] + u[i] * Math.cos(k * 0.5236) * r + w[i] * Math.sin(k * 0.5236) * r + n[i] * f) as V3;
    m.con(MAT.metal, () => { for (let k = 0; k < 12; k++) for (const s of [1, -1]) { const o = 0.004 * s, N = n.map((v) => v * s) as V3; m.tri(p(0, 0, o), p(k, 0.22, 0.03 + o), p(k + 1, 0.22, 0.03 + o), '#8f8b7e', N); m.quad(p(k, 0.22, 0.03 + o), p(k + 1, 0.22, 0.03 + o), p(k + 1, 0.4, 0.1 + o), p(k, 0.4, 0.1 + o), '#8f8b7e', N); } tubo(m, [W.en(1.04, 2.75, 0), W.en(1.04, 2.75, 0.5), W.en(1.04, 3.02, 0.64), c], 0.024, GRIS, 5); tubo(m, [p(9, 0.36, 0.09), p(9, 0.18, 0.46), p(0, 0, 0.5)], 0.011, GRIS, 4); }); }

  // ---------- tejado a cuatro aguas ----------
  const T = (s: number, l: number, h: number): V3 => { const p = E.en(LE - l, h, -s); return p; }, S0 = -VUELO, S1 = LF + VUELO, L1 = LE + VUELO, mitad = LF / 2, ALTA = ALTO + (mitad + VUELO) * SUBE + 0.09, bT = ALTO + 0.09;
  const e00 = T(S0, S0, bT), e10 = T(S1, S0, bT), e11 = T(S1, L1, bT), e01 = T(S0, L1, bT), c0 = T(mitad, mitad, ALTA), c1 = T(mitad, LE - mitad, ALTA), PARDO = '#5b4c49';
  m.con(MAT.teja, () => { m.tri(e00, e10, c0, PARDO, ARRIBA); m.tri(e11, e01, c1, PARDO, ARRIBA); m.quad(e00, c0, c1, e01, PARDO, ARRIBA); m.quad(e10, c0, c1, e11, PARDO, ARRIBA); });
  for (const P of [F, W, R, E]) {
    // Tabla del alero, canto y canecillos.
    m.con(MAT.madera, () => { m.quad(P.en(0, ALTO + VUELO * SUBE, 0), P.en(P.L, ALTO + VUELO * SUBE, 0), P.en(P.L + VUELO, ALTO, VUELO), P.en(-VUELO, ALTO, VUELO), ALERO, [0, -1, 0]); P.rect(m, -VUELO, P.L + VUELO, ALTO, bT, VUELO, '#4a3a30'); });
    const n = Math.round(P.L / 0.56); d.con(MAT.madera, () => { for (let k = 0; k <= n; k++) { const s = 0.06 + ((P.L - 0.12) * k) / n, w = 0.05, g = 0.13, V = VUELO - 0.05, y0 = ALTO + VUELO * SUBE, y1 = ALTO + 0.05 * SUBE, c = tono('#33271f', al(k * 3.3 + P.L), 0.2); d.quad(P.en(s - w, y0 - g, 0), P.en(s + w, y0 - g, 0), P.en(s + w, y1 - g * 0.55, V), P.en(s - w, y1 - g * 0.55, V), c, [0, -1, 0]); for (const q of [-1, 1]) d.quad(P.en(s + q * w, y0, 0), P.en(s + q * w, y0 - g, 0), P.en(s + q * w, y1 - g * 0.55, V), P.en(s + q * w, y1, V), c, P.dir(q, 0, 0)); d.quad(P.en(s - w, y1, V), P.en(s + w, y1, V), P.en(s + w, y1 - g * 0.55, V), P.en(s - w, y1 - g * 0.55, V), c, P.n); } });
    // Boca de las tejas en el alero.
    const N = Math.round((P.L + 2 * VUELO) / (P === F ? 0.27 : 0.33)), paso = (P.L + 2 * VUELO) / N; d.con(MAT.barro, () => { for (let k = 0; k < N; k++) { const s = -VUELO + (k + 0.5) * paso, r = al(k * 3.1 + P.a[0]), v = VUELO + 0.03 + 0.02 * r, lar = Math.min(0.42, 0.1 + Math.min(s + VUELO, P.L + VUELO - s)); teja(d, P.en(s, bT + 0.005, v), P.en(s, bT + 0.005 + lar * SUBE, v - lar), 0.1, tono(TEJAS[Math.floor(al(k * 5.7) * 4)], r, 0.2), P === F ? 4 : 3); } });
  }
  // Caballetes de limas y cumbrera.
  m.con(MAT.barro, () => { for (const [a, b] of [[e00, c0], [e10, c0], [e01, c1], [e11, c1], [c0, c1]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(L / 0.42), q = (t: number, y: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + y, a[2] + (b[2] - a[2]) * t]; for (let k = 0; k < n; k++) teja(m, q(k / n, 0.035), q((k + 1.1) / n, 0.01), 0.13, tono(TEJAS[k % 4], al(k * 2.7 + L), 0.2), 3, k === 0); } });
  // Ventanuco del faldón este.
  { const p = (s: number, l: number, h = 0.03): V3 => T(s, l, bT + (s + VUELO) * SUBE + h); m.con(MAT.metal, () => m.quad(p(2.6, 9.6), p(2.6, 10.3), p(3.05, 10.3), p(3.05, 9.6), '#4a4d50', ARRIBA)); m.con(MAT.vidrio, () => m.quad(p(2.67, 9.67, 0.036), p(2.67, 10.23, 0.036), p(2.98, 10.23, 0.036), p(2.98, 9.67, 0.036), '#7d8a94', ARRIBA)); }

  // ---------- canalón, bajantes, cables y farolas de la fachada ----------
  m.con(MAT.plastico, () => { const y = ALTO + 0.02, v = VUELO + 0.02; F.moldura(m, [[-VUELO, y], [LF + VUELO, y]], [[v, 0.05], [v, -0.02], [v + 0.035, -0.065], [v + 0.085, -0.065], [v + 0.12, -0.02], [v + 0.12, 0.055], [v + 0.105, 0.055], [v + 0.1, -0.01], [v + 0.02, -0.01]], GRIS, { tapas: true });
    for (const [s, q] of [[-0.075, -1], [LF + 0.075, 1]]) { const x = q < 0 ? -VUELO + 0.12 : LF + VUELO - 0.12, g = pie(F, s, 0.1, FIRME); tubo(m, [F.en(x, y - 0.05, v + 0.06), F.en(x, y - 0.2, v + 0.06), F.en(s, 5.3, 0.09), F.en(s, g + 0.14, 0.09), F.en(s, g + 0.05, 0.2)], 0.045, GRIS, 7); for (const h of [4.6, 3.0, 1.5]) if (h > g) F.caja(m, s - 0.058, s + 0.058, h, h + 0.035, -0.01, 0.145, '#8d959a'); }
    tubo(m, [[0.1, 6.02], [1.6, 5.98], [3.2, 6.1], [4.4, 6.06], [6.2, 6.14], [8, 6.03], [9.9, 6.08], [10.05, 5.98], [10.07, 3.5]].map(([s, h]) => F.en(s, h, 0.035)), 0.019, NEGRO, 4); tubo(m, [F.en(8.75, 3.42, 0.045), F.en(10.07, 3.42, 0.045)], 0.022, NEGRO, 4); F.caja(m, 9.82, 9.98, 3.66, 3.86, 0.01, 0.1, '#d6d5cd'); });
  O.farolPared(F, 0.24, 3.42, 1.2); O.farolPared(F, 9.72, 3.42, 1.2);

  // ---------- caseta y tapia del lado oeste ----------
  const TAPIA = ['#7b7064', '#8b7d6c', '#6a6157', '#94866f'], s0 = LF + 0.13, s1 = 11.62, gC = pie(F, 11, 0.1, FIRME), techo = (v: number) => 2.0 - 0.24 * v, FON = 2.9;
  { m.con(MAT.chapa, () => m.quad(F.en(s0, gC - 0.1, -0.06), F.en(s1, gC - 0.1, -0.06), F.en(s1, techo(s1 - LF) - 0.12, -0.06), F.en(s0, techo(s0 - LF) - 0.12, -0.06), '#2c4539', F.n));
    d.con(MAT.metal, () => { for (let k = 0; k < 15; k++) { const s = s0 + 0.05 + k * 0.074, h = techo(s - LF) - 0.13; d.quad(F.en(s, gC, -0.058), F.en(s + 0.012, gC, -0.045), F.en(s + 0.012, h, -0.045), F.en(s, h, -0.058), '#1f332a', F.dir(-1, 0, 0.6)); d.quad(F.en(s + 0.012, gC, -0.045), F.en(s + 0.03, gC, -0.058), F.en(s + 0.03, h, -0.058), F.en(s + 0.012, h, -0.045), '#3d5a4c', F.dir(1, 0, 0.6)); } });
    m.con(MAT.madera, () => { m.quad(F.en(LF + 0.02, techo(0) - 0.13, 0), F.en(s1, techo(s1 - LF) - 0.13, 0), F.en(s1, techo(s1 - LF) - 0.01, 0), F.en(LF + 0.02, techo(0) - 0.01, 0), '#4b4640', F.n); tubo(m, [F.en(s0 + 0.03, gC + 0.06, -0.03), F.en(s1 - 0.05, gC + 0.5, -0.03)], 0.035, '#6e6253', 4); });
    W.con(m, 2, () => { m.quad(W.en(0, HONDO, s1 - LF), W.en(FON, HONDO, s1 - LF), W.en(FON, techo(1.2), s1 - LF), W.en(0, techo(1.2), s1 - LF), TAPIA[1], W.n); }); R.con(m, 2, () => m.quad(W.en(FON, HONDO, 0), W.en(FON, HONDO, s1 - LF), W.en(FON, techo(1.2), s1 - LF), W.en(FON, techo(0), 0), TAPIA[1], W.dir(1, 0, 0)));
    m.con(MAT.teja, () => m.quad(W.en(-0.08, techo(0), 0), W.en(FON, techo(0), 0), W.en(FON, techo(1.28), 1.28), W.en(-0.08, techo(1.28), 1.28), '#a2543c', ARRIBA));
    O.faldon((s, q) => W.en(s, techo(1.3 - q), 1.3 - q), -0.08, FON, 1.24, ['#a55c45', '#94503e', '#ae6a51'], 0.22, 0.42);
    const p = xz(F, s1, 0), q = xz(W, FON, s1 - LF); seg.push([...xz(F, LF, 0), ...p], [...p, ...q], [...xz(W, FON, 0), ...q]); }
  /** Tapia de piedra en seco: paño por las dos caras y albardilla de piezas sueltas. */
  const tapia = (a: P2, b: P2, g: number, alto: (t: number) => number) => { for (const [p, q, f] of [[a, b, 0], [b, a, 1]] as [P2, P2, number][]) { const P0 = new Plano(p, q, Y0, Y0), P = new Plano(xz(P0, 0, g / 2), xz(P0, P0.L, g / 2), Y0, Y0), t = (k: number) => alto(f ? 1 - k : k); O.comun(P, 2, [[0, Math.min(pie(P, 0, 0), pie(P, P.L, 0)) - 0.4], [P.L, Math.min(pie(P, 0, 0), pie(P, P.L, 0)) - 0.4], [P.L, t(1)], [0, t(0)]], [], '#8c7f6d'); if (!f) { for (const s of [0, P0.L]) { const o = s ? -1 : 1, Q = new Plano(xz(P0, s, (g / 2) * -o), xz(P0, s, (g / 2) * o), Y0, Y0); O.comun(Q, 2, cuadro(0, g, -2.2, alto(s ? 1 : 0)), [], '#8c7f6d'); } let s = 0, k = 0; while (s < P0.L - 0.05) { const w = Math.min(P0.L - s, 0.32 + 0.4 * al(k * 3.7 + g)), y = alto((s + w / 2) / P0.L), c = tono(TAPIA[k % 4], al(k * 5.1), 0.2); P0.con(m, LABRADA, () => { const v0 = -g / 2 - 0.015 - 0.03 * al(k), y0 = y - 0.18, y1 = y + 0.07 + 0.035 * al(k * 2.3); P0.caja(m, s, s + w, y0, y1, v0, g / 2 + 0.035 + 0.03 * al(k * 1.3), c, 0.02); m.quad(P0.en(s, y0, v0), P0.en(s + w, y0, v0), P0.en(s + w, y1, v0), P0.en(s, y1, v0), c, P0.dir(0, 0, -1)); }); s += w; k++; } } }
    seg.push([...a, ...b]); };
  { const a = xz(F, s1 + 0.02, -0.24), b: P2 = [-7, 21.7]; tapia(a, b, 0.48, () => 1.62); }
  // Murete del lado este y verja de dos hojas.
  { const a = xz(E, LE - 8.34, 0), b: P2 = [15.4, 24.3], c: P2 = [18.4, 23.5]; tapia(a, b, 0.42, (t) => 0.22 - 0.02 * t);
    // Al otro lado de la verja la tapia sigue hasta la casa vecina: se ve en la ortofoto y en la foto de 2026.
    { const q: P2 = [23.95, 22.25], y0 = suelo(...c) + FIRME - Y0 + 1.05, y1 = suelo(...q) - Y0 + 1.05; tapia(c, q, 0.42, (t) => y0 + (y1 - y0) * t); }
    const G = new Plano(b, c, Y0), L = G.L, g = (s: number) => pie(G, s, 0, FIRME), cima = (t: number) => 1.36 + 0.3 * Math.sin((Math.PI / 2) * (1 - Math.abs(1 - 2 * t))) ** 2;
    m.con(MAT.metal, () => { for (const [s, h, r] of [[0.06, 1.68, 0.04], [L / 2, 1.86, 0.045], [L - 0.06, 1.68, 0.04]]) { tubo(m, [G.en(s, g(s) - 0.3, 0), G.en(s, g(s) + h, 0)], r, NEGRO, 4); }
      const n = 22; for (const t of [0, 1]) tubo(m, Array.from({ length: 13 }, (_, k): V3 => { const s = 0.06 + ((L - 0.12) * k) / 12; return G.en(s, g(s) + (t ? cima(k / 12) : 0.12), 0); }), 0.017, NEGRO, 4); tubo(m, [G.en(0.06, g(0) + 0.72, 0), G.en(L - 0.06, g(L) + 0.72, 0)], 0.012, NEGRO, 4);
      for (let k = 1; k < n; k++) { if (k === n / 2) continue; const s = 0.06 + ((L - 0.12) * k) / n; tubo(d, [G.en(s, g(s) + 0.12, 0), G.en(s, g(s) + cima(k / n) + 0.09, 0)], 0.008, NEGRO, 4, 0.005); } m.con(MAT.metal, () => G.caja(m, L / 2 + 0.05, L / 2 + 0.17, g(L / 2) + 0.84, g(L / 2) + 1.02, -0.03, 0.03, NEGRO)); });
    seg.push([...b, ...c]); }

  // ---------- pavimento de la plaza junto al edificio ----------
  const tira = (a: P2, b: P2, w: number, c: string, y = 0.032, mat: number = MAT.liso) => m.con(mat, () => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / 0.5)), nx = (-(b[1] - a[1]) / l) * w * 0.5, nz = ((b[0] - a[0]) / l) * w * 0.5, p = (k: number, q: number): V3 => { const x = a[0] + ((b[0] - a[0]) * k) / n + nx * q, z = a[1] + ((b[1] - a[1]) * k) / n + nz * q; return [x, suelo(x, z) + FIRME + y, z]; }; for (let k = 0; k < n; k++) m.quad(p(k, -1), p(k + 1, -1), p(k + 1, 1), p(k, 1), c, ARRIBA); }), BLANCO = '#d9d9d4';
  for (const l of [[[5.22, 13.43], [7.86, 18.55], [5.66, 19.4]], [[3.13, 14.04], [2.64, 14.19], [5.31, 19.47]], [[0.3, 15.06], [-0.17, 15.28], [2.72, 20.43], [0.23, 21.75], [-2.23, 16.15], [-1.72, 15.93]]] as P2[][]) for (let k = 0; k + 1 < l.length; k++) tira(l[k], l[k + 1], 0.1, BLANCO);
  tira([5.5, 19.35], [3.02, 13.53], 0.2, '#7a7263', 0.015);
  tira([8.85, 19.0], [7.18, 13.3], 0.24, '#2a2724', 0.03); for (let k = 0; k < 24; k++) { const t = (k + 0.5) / 24, x = 8.85 - 1.67 * t, z = 19 - 5.7 * t; tira([x - 0.1, z + 0.03], [x + 0.1, z - 0.03], 0.03, '#4a4038', 0.037); }
  tira([9.95, 18.65], [10.25, 19.15], 0.42, '#67625b', 0.02);
  return seg;
}
