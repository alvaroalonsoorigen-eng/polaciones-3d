import type { Lugar } from './entrada';

type Acera = { ancho: number; alto: number; color: string; mat: 'hormigon' | 'adoquin' | 'baldosa'; firme: number };
type Firme = { color: string; mat: 'asfalto' | 'hormigon' | 'adoquin' | 'tierra'; sobre: number };
/** Todo lo que cambia de un pueblo a otro. El resto del motor es común. */
export const PUEBLO: {
  nombre: string; clave: string; sub: string; escudo: string; creditoEscudo: string; saltos: string;
  inicio: { x: number; z: number; yaw: number; pitch: number } | null; lugares: Lugar[];
  /** Calles o puntos que se cargan en 2K al acercarse. */
  fino: { calles: RegExp; puntos: [number, number][] };
  firmes: [RegExp, Firme][]; aceras: [RegExp, Acera][];
  /** Zonas donde la calle llega lisa a la pared aunque el resto lleve acera. */
  sinAcera?: (x: number, z: number) => boolean;
  /** Página de texto con lo que se puede visitar. */
  guia?: string;
} = {
  nombre: 'Polaciones', clave: 'polaciones', sub: 'Lombraña, Cantabria', escudo: 'Escudo de Polaciones', creditoEscudo: 'Escudo de Polaciones: Wikimedia Commons, CC BY-SA 4.0.',
  guia: './que-ver-en-polaciones/',
  saltos: 'el Ayuntamiento, la iglesia y las casas de Lombraña',
  inicio: { x: 0.2, z: 11.5, yaw: -155, pitch: 9 },
  lugares: [
    { nombre: 'Ayuntamiento', que: 'Lombraña, capital del valle', x: 0.2, z: 11.5, yaw: -155, pitch: 9 },
    { nombre: 'Iglesia de San Sebastián', que: 'Con una ventana románica', x: -46, z: -62, yaw: 48, pitch: 8 },
    { nombre: 'La Casona de Lombraña', que: 'En el centro del pueblo', x: 46.5, z: -17.5, yaw: -55, pitch: 12 },
    { nombre: 'Corral de los Lobos', que: 'Antigua trampa para lobos', x: -183.1, z: -429.3, yaw: -57, pitch: -8 },
    { nombre: 'El Corral de Lombraña', que: 'Restaurante', x: 57, z: 3, yaw: -42, pitch: 6 },
  ],
  fino: { calles: /^$/, puntos: [[-10, 21], [-46, -62], [46.5, -17.5], [57, 3], [-167, -423]] },
  firmes: [],
  aceras: [],
};
