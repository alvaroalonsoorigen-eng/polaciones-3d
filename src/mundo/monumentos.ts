/** Edificios singulares hechos a mano; un archivo por edificio. */
import type { Malla } from './malla';
import type { Segmento } from './edificios';
import { mallaAyuntamiento } from './ayuntamiento';
import { mallaCorral } from './lugares/corral';
import { mallaIglesia } from './lugares/iglesia';
import { mallaCasona } from './lugares/casona';

/** Parcelas del Catastro que se sustituyen por el modelo hecho a mano. */
const SUSTITUIDAS = new Set<string>(['5031103UN8753S', '5031906UN8753S', '4932908UN8743S']);
export const esMonumento = (id: string) => SUSTITUIDAS.has(id.split('_')[0]) || SUSTITUIDAS.has(id);
type Hace = (m: Malla, d: Malla, suelo: (x: number, z: number) => number) => Segmento[];
const HECHOS: Hace[] = [mallaAyuntamiento, mallaCasona, mallaIglesia, mallaCorral];
export function mallaMonumentos(m: Malla, d: Malla, suelo: (x: number, z: number) => number, fino?: Malla): Segmento[] { return HECHOS.flatMap((hace) => hace(m, fino ?? d, suelo)); }
