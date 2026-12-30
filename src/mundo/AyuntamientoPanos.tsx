/** Banderas del Ayuntamiento: Unión Europea, España y Cantabria. Una sola malla de tela con pliegues, vista por las dos caras. */
import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { BufferGeometry, DoubleSide, Float32BufferAttribute, MeshStandardMaterial, SRGBColorSpace, TextureLoader } from 'three';
import { MASTILES, mastil } from './ayuntamiento';
import lamina from './banderas-ayto.webp?inline';

/** Grímpola en el mástil (0,95 a 0,62 de su largo) y caída de la tela por su peso; `u` va del mástil al vuelo y `w`, de arriba abajo. */
function tela() {
  const p: number[] = [], uv: number[] = [], ix: number[] = [], U = 16, V = 11;
  MASTILES.forEach((s, n) => {
    const [a, b] = mastil(s), base = p.length / 3, fx = b[0] - a[0], fz = b[2] - a[2], f = Math.hypot(fx, fz), ax = fx / f, az = fz / f, lx = az, lz = -ax, VIENTO = [0.3, 0.42, 0.62][n];
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) {
      const u = i / U, w = j / V, t = 0.955 - 0.335 * w;
      // El vuelo se recoge hacia el centro del paño: arriba pesa más y cae más.
      const cae = u * (1.2 - 0.3 * w), junta = 0.36 * u * (w - 0.42) + 0.1 * Math.sin(u * 2.6 + n), o = Math.min(1, u * 2.2) * (0.085 * Math.sin(w * 11 + n * 1.9 + u * 1.7) + 0.04 * Math.sin(w * 23 + n + u * 3)) + VIENTO * u * (0.55 + 0.45 * u);
      p.push(a[0] + (b[0] - a[0]) * t + ax * junta + lx * o, a[1] + (b[1] - a[1]) * t - cae - 0.02, a[2] + fz * t + az * junta + lz * o); uv.push(u * 0.998 + 0.001, 1 - (n + 0.004 + w * 0.992) / 3);
    }
    for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const k = base + j * (U + 1) + i; ix.push(k, k + 1, k + U + 2, k, k + U + 2, k + U + 1); }
  });
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

export function AyuntamientoPanos() {
  const { gl, invalidate } = useThree(), geo = useMemo(tela, []), mat = useMemo(() => new MeshStandardMaterial({ side: DoubleSide, roughness: 0.85 }), []);
  useEffect(() => {
    const t = new TextureLoader().load(lamina, () => { mat.map = t; mat.needsUpdate = true; gl.shadowMap.needsUpdate = true; invalidate(); });
    t.colorSpace = SRGBColorSpace; t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    return () => { t.dispose(); mat.dispose(); geo.dispose(); };
  }, [gl, invalidate, mat, geo]);
  return <mesh name="banderas" geometry={geo} material={mat} castShadow receiveShadow />;
}
