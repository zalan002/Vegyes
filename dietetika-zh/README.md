# Dietetika ZH-gyakorló

Gyakorlófelület a dietetika zárthelyi 30 kidolgozott tételéhez: 702 elem
(egyszeres és többszörös választás, igaz–hamis, kiegészítés, párosítás, számolás,
kifejtős tételek kulcspontokkal, villámkártyák).

- `index.html`, `css/app.css`, `js/app.js` – a felület (build nélkül, böngészőben megnyitható)
- `js/data.js` – a tételek listája és a kérdésformátum leírása
- `js/q-1.js` … `js/q-6.js` – a kérdésbank, tételenként egy `DZH.add(...)` hívás
- `Dietetika_proba-ZH_A-B-C.pdf` – három nyomtatható próba-ZH megoldókulccsal

A 11. és a 12. tétel kérdései a javított dokumentumot követik
(a gyomor pH-ját növelő ételek; a kvantitatív éhezés hatása a gyógyszer-metabolizmusra).

## Karbantartás

```bash
node tools/validate.mjs
```

ellenőrzi a kérdésbank szerkezetét, és kiírja a tételenkénti darabszámokat.

```bash
node tools/build-pdf.mjs
```

újragenerálja a nyomtatható próba-ZH-kat (Playwright + Chromium kell hozzá).

Új kérdést mindig a tétel adott típusú listájának a végére tegyél: a mentett haladás
a kérdés sorszámához kötődik.
