// Dietetika ZH – tételek és a kérdésbank váza.
// A kérdések a q-*.js fájlokban vannak: mindegyik egy DZH.add(tételszám, {...}) hívás.
//
// Egy kérdés azonosítója "<tétel>.<típus><sorszám>" (pl. "13.sc2"). A mentett haladás
// ehhez az azonosítóhoz kötődik, ezért új kérdést mindig a lista VÉGÉRE tegyél,
// és meglévőt ne törölj a lista közepéről.
//
// Típusok:
//   op – kifejtős tétel:      [kérdés, [kulcspontok]]
//   sc – egyszeres választás: [kérdés, [HELYES, rossz, rossz, rossz], magyarázat?]
//   mc – többszörös választás:[kérdés, ['*helyes', 'rossz', ...], magyarázat?]
//   tf – igaz–hamis:          [állítás, 1|0, magyarázat?]
//   fi – kiegészítés:         [szöveg ___ jellel, [elfogadott válaszok], magyarázat?]
//   nu – számolás:            [feladat, eredmény, tűrés, mértékegység, levezetés]
//   ma – párosítás:           [feladat, [[bal, jobb], ...]]
//   fc – villámkártya:        [előlap, hátlap]
window.DZH = (() => {
  const groups = [
    { id: 'A', name: 'Tápanyagok, biokémia' },
    { id: 'B', name: 'Energia, anyagcsere' },
    { id: 'C', name: 'Endokrin és vese' },
    { id: 'D', name: 'Emésztőrendszer' },
    { id: 'E', name: 'Mesterséges táplálás' },
    { id: 'F', name: 'Gyógyszer és táplálkozás' },
  ];

  const topics = [
    { id: 1, g: 'A', title: 'Struktúrfehérjék' },
    { id: 2, g: 'A', title: 'A zsírok biológiai szerepe' },
    { id: 3, g: 'B', title: 'Alapanyagcsere' },
    { id: 4, g: 'C', title: 'Hypothyreosis – mit fogyaszthat a beteg?' },
    { id: 5, g: 'D', title: 'Időskori félrenyelés' },
    { id: 6, g: 'C', title: 'Urátkő – diétás elvek' },
    { id: 7, g: 'C', title: 'Diabetes insipidus – folyadékterápia' },
    { id: 8, g: 'D', title: 'Colitis ulcerosa – felépítő diéta' },
    { id: 9, g: 'E', title: 'Vékonybélben történő táplálás' },
    { id: 10, g: 'E', title: 'Mit okoz a hideg tápszer?' },
    { id: 11, g: 'D', title: 'A gyomor pH-ja milyen ételekre nő?' },
    { id: 12, g: 'F', title: 'Kvantitatív éhezés és gyógyszer-metabolizmus' },
    { id: 13, g: 'B', title: 'Metabolikus szindróma' },
    { id: 14, g: 'A', title: 'Pektin' },
    { id: 15, g: 'C', title: 'Conn-szindróma és a nátrium' },
    { id: 16, g: 'A', title: 'Milyen fehérje az inzulin?' },
    { id: 17, g: 'A', title: 'Mi a hemoglobin?' },
    { id: 18, g: 'B', title: 'Menopauza és a testtömeg' },
    { id: 19, g: 'C', title: 'Conn-szindróma és a kálium' },
    { id: 20, g: 'E', title: 'Magas ozmolaritású oldat hatása' },
    { id: 21, g: 'F', title: 'Kumarinterápia és a K-vitamin' },
    { id: 22, g: 'F', title: 'Elhízás és gyógyszer-metabolizmus' },
    { id: 23, g: 'E', title: 'A jejunális táplálás elvei' },
    { id: 24, g: 'A', title: 'Trigliceridek' },
    { id: 25, g: 'C', title: 'Hypothyreosis – a diéta jellemzői' },
    { id: 26, g: 'E', title: 'A tápszer magas koncentrációjának hatása' },
    { id: 27, g: 'B', title: 'Szeptikus állapot és alapanyagcsere' },
    { id: 28, g: 'A', title: 'Transz zsírsavak és a HDL' },
    { id: 29, g: 'A', title: 'Esszenciális zsírsavak' },
    { id: 30, g: 'A', title: 'Nem esszenciális zsírsavak' },
  ];

  const items = [];

  const build = {
    op: (r) => ({ q: r[0], kp: r[1] }),
    sc: (r) => ({ q: r[0], o: r[1], x: r[2] || '' }),
    mc: (r) => ({
      q: r[0],
      o: r[1].map((s) => s.replace(/^\*/, '')),
      c: r[1].map((s) => s.startsWith('*')),
      x: r[2] || '',
    }),
    tf: (r) => ({ q: r[0], a: !!r[1], x: r[2] || '' }),
    fi: (r) => ({ q: r[0], a: r[1], x: r[2] || '' }),
    nu: (r) => ({ q: r[0], a: r[1], tol: r[2], unit: r[3], x: r[4] || '' }),
    ma: (r) => ({ q: r[0], p: r[1] }),
    fc: (r) => ({ f: r[0], b: r[1] }),
  };

  function add(t, data) {
    for (const k of Object.keys(data)) {
      if (!build[k]) throw new Error('Ismeretlen kérdéstípus: ' + k);
      const rows = k === 'op' ? [data[k]] : data[k];
      rows.forEach((r, i) => {
        items.push({ id: t + '.' + k + (i + 1), t, k, ...build[k](r) });
      });
    }
  }

  return { groups, topics, items, add };
})();
