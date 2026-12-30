"""Datos de los lugares de «Qué ver»: vaciado del Corral de los Lobos en el terreno y árboles vistos en foto.
Se puede repetir: parte de las cotas de terreno.bin, que no se tocan. Uso: python3 -I scripts/que-ver.py"""
import json, struct, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'data')
P = os.path.join(R, 'pueblo.json'); d = json.load(open(P)); c = d['terreno']['casco']; b = open(os.path.join(R, 'terreno.bin'), 'rb').read()
h = struct.unpack_from('<%dh' % (c['nx'] * c['nz']), b, c['offset'])
# Sitio y rumbo del recinto, de OpenStreetMap (way 1520530255); tamaño de 22 x 9 m estimado en las fotos del Ayuntamiento, con la mesa y el panel como medida.
PT = lambda s, v: (-176.7 + .431 * s + .897 * v, -434.6 - .902 * s + .44 * v)
A = [[round(q, 2) for q in PT(*p)] for p in ((-11, 9), (11, 9), (11, 0), (-11, 0))]
# Explanada llana arriba, fondo casi llano dentro y el terraplén de la obra por debajo; lo demás conserva su cota.
nodos = []
for z in range(-460, -404, 5):
    for x in range(-195, -149, 5):
        k = (z - c['z0']) // c['paso'] * c['nx'] + (x - c['x0']) // c['paso']; dx, dz = x + 176.7, z + 434.6; s = .431 * dx - .902 * dz; v = .897 * dx + .44 * dz
        fuera = h[k]
        if abs(s) < 14.5 and -5.6 < v < 11.8: fuera = round(506 - 26 * min(1, max(0, v / 9)))
        nodos.append([k, fuera, round(485 - 4 * min(1.3, max(-.3, v / 9)))])
d['terreno']['muro'] = {'p': [v for q in [*A, A[0]] for v in q], 'nodos': nodos}
# Árboles: el roble del corral, la conífera de la entrada de la iglesia y el saúco del rincón de la sacristía.
ro = PT(4.6, -.55); nuevos = [[round(ro[0], 1), round(ro[1], 1), 4.6, 1, 12], [-78.2, -74.9, 2.3, 8, 10.5], [-57.1, -72.4, 0.8, 5, 1.7]]
d['arboles'] = [a for a in d['arboles'] if not any(abs(a[0] - n[0]) < 1.5 and abs(a[1] - n[1]) < 1.5 for n in nuevos)] + nuevos
# Bosque alrededor del corral: en la ortofoto y en las fotos es monte cerrado. Pies repartidos a ojo (no se distinguen uno a uno).
import random
random.seed(7); d['arboles'] = [a for a in d['arboles'] if a[:2] != [-168, -441] and not (len(a) > 5 and a[5] == 'corral')]
bosque = []
for i in range(-60, 61, 5):
    for j in range(-48, 56, 5):
        s, v = i + random.uniform(-1.9, 1.9), j + random.uniform(-1.9, 1.9)
        if (abs(s) < 17.5 and -8.5 < v < 24) or (v >= 24 and abs(s + 6) < 14 and random.random() < .75) or random.random() < .12: continue
        x, z = PT(s, v)
        if any((x - a[0]) ** 2 + (z - a[1]) ** 2 < 9 for a in d['arboles'] if abs(a[0] - x) < 3): continue
        r = random.uniform(2.1, 3.4); bosque.append([round(x, 1), round(z, 1), round(r, 1), random.choice([0, 1, 1]), round(r * 2.9 + random.uniform(0, 2), 1), 'corral'])
d['arboles'] += bosque
json.dump(d, open(P, 'w'), ensure_ascii=False, separators=(',', ':')); print('nodos', len(nodos), 'árboles', len(d['arboles']))
