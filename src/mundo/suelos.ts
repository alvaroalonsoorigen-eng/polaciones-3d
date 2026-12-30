/** Suelos dibujados a mano (explanadas, césped, parterres), vistos en foto. */
export const SUELOS: { p: number[]; c: string; mat: number; sobre: number }[] = [];
/** Explanadas pavimentadas que no cubre ningún eje de calle. */
export const RELLENOS: number[][] = [
  // Plaza del Ayuntamiento, entre el edificio, la calle, la tapia oeste y la casa vecina: así de pavimentada sale en las fotos de 2023 y 2026 y en la ortofoto.
  [23.8, 22.3, 18.4, 23.5, 15.4, 24.3, 13.6, 26.2, 12.4, 25.8, 9.4, 20.2, 0.2, 25, -1.4, 24.4, -6.9, 21.6, -9.1, 12.2, -8.8, 9.4, 0, 8.5, 13, 9, 19, 11, 22.5, 16],
];
