"""Datos de los lugares de «Qué ver»: vaciado del Corral de los Lobos en el terreno y árboles vistos en foto.
Se puede repetir: parte de las cotas de terreno.bin, que no se tocan. Uso: python3 -I scripts/que-ver.py"""
import json, struct, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'data')
P = os.path.join(R, 'pueblo.json'); d = json.load(open(P)); c = d['terreno']['casco']; b = open(os.path.join(R, 'terreno.bin'), 'rb').read()
h = struct.unpack_from('<%dh' % (c['nx'] * c['nz']), b, c['offset'])
# Recinto según OpenStreetMap (way 1520530255), con el exterior a la derecha del trazo; el fondo queda a la cota de su esquina baja.
A = [[-173.3, -427.5], [-169.1, -436.3], [-174.6, -439.0], [-178.8, -430.2]]; FONDO = 483
# El camino de arriba, junto a la cerca, va llano en la foto: se rebajan los tres nodos que caen en él.
SENDA = {(-180, -435): 512, (-180, -430): 506, (-180, -440): 524}
nodos = []
for z in range(-445, -419, 5):
    for x in range(-185, -159, 5):
        k = (z - c['z0']) // c['paso'] * c['nx'] + (x - c['x0']) // c['paso']; nodos.append([k, SENDA.get((x, z), h[k]), FONDO])
d['terreno']['muro'] = {'p': [v for q in [*A, A[0]] for v in q], 'nodos': nodos}
# Árboles: el roble del corral, la conífera de la entrada de la iglesia y el saúco del rincón de la sacristía.
nuevos = [[-168, -441, 3.4, 1, 9], [-78.2, -74.9, 2.3, 8, 10.5], [-57.1, -72.4, 0.8, 5, 1.7]]
d['arboles'] = [a for a in d['arboles'] if not any(abs(a[0] - n[0]) < 1.5 and abs(a[1] - n[1]) < 1.5 for n in nuevos)] + nuevos
json.dump(d, open(P, 'w'), ensure_ascii=False, separators=(',', ':')); print('nodos', len(nodos), 'árboles', len(d['arboles']))
