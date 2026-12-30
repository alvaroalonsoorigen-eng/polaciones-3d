# Ayuntamiento de Polaciones (Lombraña)

Parcela 5031103UN8753S del Catastro (2 plantas, 1922). Coincide con el edificio «Ayuntamiento de Polaciones» de OpenStreetMap y con las fotos.

## Qué he puesto y de dónde sale
Medidas: planta del Catastro y tres fotos calibradas entre sí contra ella (error de unos 15 a 20 cm).

| Pieza | Fuente |
|---|---|
| Fachada de la plaza: sillarejo, imposta, dintel con «AYUNTAMIENTO», puerta, ventana con reja volada y cruz, repisa, placa ovalada, papelera | Fotos de Wikimedia Commons del 16-11-2023 |
| Carteles de la puerta (uno a la izquierda y tres a la derecha), las dos farolas completas, plazas de aparcamiento, rejilla, zanja y arqueta | Foto de dron de la web municipal (carpeta de abril de 2026; no consta el día de la toma) |
| Fachada este: mampostería, recercados, seis ventanas con reja, dos balcones de hierro fundido, puerta tapiada con ventana, cables y cajas | Foto de Commons del 16-11-2023 |
| Tejado a cuatro aguas, alero con canecillos, canalón, bajantes, chimeneas y ventanuco | Las tres fotos y la ortofoto del PNOA |
| Caseta de chapa verde, tapia oeste, antena, murete este y verja | Las tres fotos |

Banderas, de izquierda a derecha mirando la fachada: Unión Europea, España y Cantabria. Mismo orden en 2023 y en 2026, y Street View de junio de 2026 (desde la carretera) confirma que siguen las tres. No hay bandera municipal y no he puesto ninguna.

## Estimado
- Reparto y tamaño de cada sillar: imito el aspecto de la foto, no están copiados uno a uno.
- Chimenea trasera: sitio por la ortofoto, altura estimada.
- Fondo de la caseta (2,9 m) y pliegues de las banderas.
- Sección de los balaustres, simplificada.
- El terreno del modelo sube más que el real junto a la fachada. He fijado la altura en la puerta: en la esquina este el muro baja unos 25 a 30 cm más que en la realidad.

## Falta y por qué
- Costado oeste y trasera: ninguna foto los enseña. Van con revoco liso, sin huecos inventados.
- Letra pequeña de los carteles y texto de la placa: no se leen en las fotos. Van renglones, sin texto falso.
- Omitidos a propósito: lona del Año Jubilar 2023-2024 (en 2026 solo queda el marco roto), coches, escombros y cables aéreos hasta los postes (el otro extremo cae fuera de la zona).

## Huecos revisados (huecos.jpg)
1. Verja con la casa vecina: quedaba un paso abierto. Cerrado con la tapia que se ve en la ortofoto y en la foto de 2026. Llega más allá de los 5 m.
2. Verja con los dos muretes: los postes tocan a ambos lados.
3. Albardilla de las tapias: le faltaba la cara trasera y se veía el interior. Cerrada.
4. Balcones: añadido el barrote pegado a la pared en los costados.
5. Pavimento: quedaba una lengua de tierra entre la plaza y la calle. Rellenada hasta la tapia y la casa vecina, según las fotos y la ortofoto. También sale de los 5 m.
6. Queda abierto: la tapia oeste termina en la esquina de la parcela (-7; 21,7). En la realidad gira y sigue hacia el norte, ya fuera de la zona.

## Peso
- Triángulos de la escena con la zona cargada, sin contar el doble pase de sombras: 388.118 antes, 398.848 después (+2,8 %).
- `dist`: 19,65 MB antes, 19,78 MB después (+0,6 %).

## Comprobado
- Compila sin errores y sin errores de página en las capturas.
- `scripts/revisar.mjs` da 22 avisos de piezas vacías, los mismos que la versión base. Ese revisor no mira los edificios hechos a mano: el Ayuntamiento lo he revisado con capturas.
- No probado: el archivo único de doble clic ni un móvil real.

## Al integrar
- Hay que volver a cocer el pueblo. `src/mundo/sello.json` y `public/cocido` se regeneran solos y no van en el parche.
- La fecha de última actualización la pone `scripts/fecha.py` al publicar; no la he tocado.
- El punto de vista actual (-10, 21) mira la fachada en escorzo desde detrás de la tapia. Propongo x 0,2, z 11,5, yaw -155, inclinación 9. No lo he cambiado.

## Licencias
- Bandera de la Unión Europea: «Flag of Europe.svg», Wikimedia Commons, dominio público (Verdy p, -xfi-, Paddu, Nightstallion, Funakoshi, Jeltz y otros).
- Bandera de España: «Flag of Spain.svg», Wikimedia Commons, dominio público (Pedro A. Gracia Fajardo, escudo de Manuel Strehl, y otros).
- Bandera de Cantabria: «Flag of Cantabria (Official).svg», de Miguillen, CC BY-SA 2.5. **Obliga a citar autor y licencia en los créditos de la web: está pendiente de añadir.**
- Fotos de referencia, no incluidas en la web: Uviein, «Ayuntamiento - Polaciones.jpg» (CC BY-SA 4.0) y «Ayuntamiento de Polaciones.jpg» (CC0); foto de dron © Ayuntamiento de Polaciones, solo para uso interno.
