// 16–20. tétel

DZH.add(16, {
  op: ['Milyen fehérje (hormon) az inzulin?', [
    'Polipeptid (peptid) hormon',
    'A hasnyálmirigy Langerhans-szigeteinek béta-sejtjei termelik',
    '51 aminosavból áll, két láncból (A-lánc 21, B-lánc 30 aminosav), amelyeket két diszulfidhíd köt össze',
    'Előanyaga a proinzulin, amelyből a C-peptid lehasadásával keletkezik; a C-peptid a saját inzulintermelést jelzi',
    'Az egészséges hasnyálmirigy naponta 40–50 egységet termel; fele a májban, 25%-a a vesében bomlik le',
    'Anabolikus hatású, az egyetlen vércukorszint-csökkentő hormon: lehetővé teszi a glükóz sejtbe jutását',
    'Serkenti a glikogén-, a zsír- és a fehérjeszintézist; gátolja a lipolízist és a glükoneogenezist; antagonistája a glukagon',
    'Mivel fehérje, szájon át megemésztődne, ezért injekcióban (subcutan) adjuk',
  ]],
  sc: [
    ['Milyen típusú hormon az inzulin?', ['Polipeptid (peptid) hormon', 'Szteroidhormon', 'Aminosavszármazék, mint a tiroxin', 'Zsírsavszármazék, mint a prosztaglandinok']],
    ['Hol termelődik az inzulin?', ['A hasnyálmirigy Langerhans-szigeteinek béta-sejtjeiben', 'A Langerhans-szigetek alfa-sejtjeiben', 'A májban', 'A mellékvesekéregben']],
    ['Hány aminosavból áll az inzulin?', ['51', '21', '30', '84']],
    ['Hány aminosavból áll az A-lánc, illetve a B-lánc?', ['21, illetve 30', '30, illetve 21', '25, illetve 26', '51, illetve 51']],
    ['Mi köti össze az inzulin két láncát?', ['Két diszulfidhíd', 'Egy peptidkötés', 'Észterkötések', 'A C-peptid']],
    ['Mire utal a C-peptid szintje?', ['A saját inzulintermelésre', 'A beadott inzulin mennyiségére', 'A glukagon szintjére', 'Az elmúlt 3 hónap átlagos vércukrára'], 'Az elmúlt hónapok átlagos vércukrát a HbA1c mutatja.'],
    ['Miért kell az inzulint injekcióban adni?', ['Mert fehérje, szájon át megemésztődne', 'Mert rossz ízű', 'Mert zsírban oldódik', 'Mert a bélből túl gyorsan szívódna fel']],
    ['Mennyi inzulint termel naponta az egészséges hasnyálmirigy?', ['40–50 egységet', '5–10 egységet', '100–150 egységet', '400–500 egységet']],
  ],
  mc: [
    ['Mely folyamatokat serkenti az inzulin?', ['*Glikogénszintézis', '*Zsírszintézis', '*Fehérjeszintézis', '*A glükóz sejtbe jutása', 'Lipolízis', 'Glükoneogenezis'], 'A lipolízist és a glükoneogenezist gátolja.'],
    ['Mely állítások igazak az inzulin szerkezetére?', ['*51 aminosavból áll', '*Két láncát két diszulfidhíd köti össze', '*Proinzulinból keletkezik a C-peptid lehasadásával', 'Három láncból áll', 'Szteránvázas vegyület']],
  ],
  tf: [
    ['Az inzulin az egyetlen vércukorszint-csökkentő hormon.', 1],
    ['Az inzulin katabolikus hatású hormon.', 0, 'Anabolikus: a felépítő folyamatokat serkenti.'],
    ['Az inzulin fele a májban, 25%-a a vesében bomlik le.', 1],
    ['Az inzulint a Langerhans-szigetek alfa-sejtjei termelik.', 0, 'A béta-sejtek termelik.'],
    ['Az inzulin előanyaga a proinzulin.', 1],
    ['Az inzulin fokozza a lipolízist.', 0, 'Gátolja a lipolízist és a glükoneogenezist.'],
    ['Az inzulin antagonistája a glukagon.', 1],
  ],
  fi: [
    ['Az inzulin ___ aminosavból áll.', ['51']],
    ['A proinzulinból a ___ lehasadásával keletkezik az inzulin.', ['C-peptid', 'c peptid', 'cpeptid']],
    ['Az inzulin antagonistája a ___.', ['glukagon', 'glucagon']],
    ['Az inzulint a Langerhans-szigetek ___-sejtjei termelik.', ['béta', 'β', 'b']],
  ],
  ma: [
    ['Párosítsd az inzulin jellemzőjét a számmal!', [
      ['Az aminosavak száma összesen', '51'],
      ['Az A-lánc aminosavainak száma', '21'],
      ['A B-lánc aminosavainak száma', '30'],
      ['A diszulfidhidak száma', '2'],
      ['A napi termelés egységben', '40–50'],
    ]],
  ],
  fc: [
    ['Az inzulin szerkezete', '51 aminosav: A-lánc 21 + B-lánc 30, két diszulfidhíddal. Proinzulin → inzulin + C-peptid.'],
    ['Az inzulin hatásai', 'Anabolikus. Glükóz a sejtbe; glikogén-, zsír-, fehérjeszintézis nő; lipolízis és glükoneogenezis csökken. Antagonistája a glukagon.'],
    ['Az inzulin termelése és lebontása', 'Naponta 40–50 egység; 50%-a a májban, 25%-a a vesében bomlik le.'],
  ],
});

DZH.add(17, {
  op: ['Mi a hemoglobin?', [
    'A vörösvértestek vastartalmú, oxigénszállító fehérjéje; csökkenése az anaemia (vérszegénység)',
    'Négy alegységből áll (felnőttben 2 alfa- és 2 béta-globinlánc), mindegyikben egy hem csoport',
    'A hem közepén kétértékű vasion (Fe2+) köt meg egy O2-molekulát, így egy hemoglobin négy O2-t szállít',
    'Feladata: O2-szállítás a tüdőből a szövetekbe, a CO2 és a H+ részleges visszaszállítása, pufferhatás',
    'Normál értéke férfiaknál kb. 140–180 g/l, nőknél kb. 120–160 g/l',
    'Képzéséhez kell: vas, fehérje, B12-vitamin, folsav, B6-vitamin, réz',
    'Hiányukban vashiányos (hypochrom microcyter) vagy megaloblastos (hyperchrom macrocyter) anaemia alakul ki',
    'HbA1c (glikohemoglobin): a glükózzal tartósan kötött hemoglobin aránya, az elmúlt 2–3 hónap átlagos vércukrát mutatja',
  ]],
  sc: [
    ['Mi a hemoglobin?', ['A vörösvértestek vastartalmú, oxigénszállító fehérjéje', 'A vérplazma fő fehérjéje', 'Véralvadási faktor', 'A fehérvérsejtek enzime']],
    ['Hány alegységből áll a felnőtt hemoglobin?', ['Négyből: 2 alfa- és 2 béta-globinláncból', 'Kettőből: 1 alfa- és 1 béta-láncból', 'Háromból', 'Hatból']],
    ['Hány O2-molekulát szállít egy hemoglobin?', ['Négyet', 'Egyet', 'Kettőt', 'Nyolcat']],
    ['Milyen formában van a vas a hemben?', ['Kétértékű vasion (Fe2+)', 'Háromértékű vasion (Fe3+)', 'Fémes vas', 'Vas-oxid']],
    ['Mennyi a hemoglobin normál értéke férfiaknál?', ['Kb. 140–180 g/l', 'Kb. 120–160 g/l', 'Kb. 90–110 g/l', 'Kb. 200–240 g/l'], 'A 120–160 g/l a nők normál értéke.'],
    ['Mit mutat a HbA1c?', ['Az elmúlt 2–3 hónap átlagos vércukorszintjét', 'A pillanatnyi vércukorszintet', 'A szervezet vaskészletét', 'A saját inzulintermelést']],
    ['Milyen anaemiát okoz a vashiány?', ['Hypochrom microcyter anaemiát', 'Hyperchrom macrocyter anaemiát', 'Megaloblastos anaemiát', 'Mindig normocyter anaemiát']],
    ['Mely tápanyagok hiánya okoz megaloblastos anaemiát?', ['A B12-vitaminé és a folsavé', 'A vasé', 'A C-vitaminé', 'A K-vitaminé']],
  ],
  mc: [
    ['Mi szükséges a hemoglobin képzéséhez?', ['*Vas', '*B12-vitamin', '*Folsav', '*Fehérje', 'K-vitamin', 'Jód'], 'Szükséges még a B6-vitamin és a réz is.'],
    ['Melyek a hemoglobin feladatai?', ['*O2 szállítása a tüdőből a szövetekbe', '*A CO2 részleges visszaszállítása', '*Pufferhatás', 'Véralvadás', 'Immunvédekezés']],
  ],
  tf: [
    ['A hemoglobin csökkenése az anaemia (vérszegénység).', 1],
    ['A hemoglobin normál értéke nőknél magasabb, mint férfiaknál.', 0, 'Nők: kb. 120–160 g/l; férfiak: kb. 140–180 g/l.'],
    ['Minden globinlánc egy hem csoportot tartalmaz.', 1],
    ['A HbA1c a glükózzal tartósan kötött hemoglobin aránya.', 1],
    ['A hemoglobin a vérplazmában szabadon oldva található.', 0, 'A vörösvértestekben található.'],
    ['A megaloblastos anaemia hypochrom, microcyter.', 0, 'Hyperchrom, macrocyter. A hypochrom microcyter a vashiányos anaemia.'],
  ],
  fi: [
    ['A glükózzal tartósan kötött hemoglobin jelölése: ___.', ['HbA1c', 'hb a1c', 'glikohemoglobin']],
    ['A hemoglobin csökkenésének szakszava: ___.', ['anaemia', 'anémia', 'anemia', 'vérszegénység']],
    ['A hem közepén egy ___ion köt meg egy O2-molekulát.', ['vas', 'Fe2+', 'Fe', 'kétértékű vas']],
  ],
  ma: [
    ['Párosítsd a fogalmat a jellemzőjével!', [
      ['Normál érték, férfi', 'kb. 140–180 g/l'],
      ['Normál érték, nő', 'kb. 120–160 g/l'],
      ['Vashiány', 'hypochrom microcyter anaemia'],
      ['B12-vitamin- vagy folsavhiány', 'megaloblastos anaemia'],
      ['HbA1c', 'az elmúlt 2–3 hónap átlagos vércukra'],
    ]],
  ],
  fc: [
    ['A hemoglobin szerkezete', 'Négy alegység (2 alfa- + 2 béta-globin), négy hem, közepükön Fe2+ → négy O2.'],
    ['A hemoglobin normál értéke', 'Férfi: kb. 140–180 g/l. Nő: kb. 120–160 g/l.'],
    ['HbA1c', 'Glikohemoglobin: az elmúlt 2–3 hónap átlagos vércukrát mutatja.'],
    ['Anaemiatípusok a hiány szerint', 'Vashiány: hypochrom microcyter. B12- vagy folsavhiány: megaloblastos (hyperchrom macrocyter).'],
  ],
});

DZH.add(18, {
  op: ['Hogyan függ össze a menopauza és a testtömeg? Mi a teendő?', [
    'A menopauzában az ösztrogénszint csökken',
    'Megváltozik a zsíreloszlás: a csípőtáji (gynoid) helyett hasi (android, viscerális) elhízás alakul ki',
    'Emiatt nő a metabolikus szindróma, a 2-es típusú diabetes és a szív-érrendszeri betegségek kockázata',
    'Csökken az izomtömeg és az alapanyagcsere, ezért változatlan energiabevitel mellett hízás következik be',
    'Romlik a lipidprofil: az LDL nő, a HDL csökken',
    'Fokozódik a csontvesztés: posztmenopauzális osteoporosis',
    'Teendő: az energiabevitel csökkentése a szükséglethez igazítva; elegendő jó minőségű fehérje; rostdús, telített zsírban szegény étrend',
    'Kalcium 1200–1500 mg és D-vitamin 1500–2000 NE naponta',
    'Rendszeres testmozgás, a dohányzás mellőzése',
  ]],
  sc: [
    ['Melyik hormon szintjének csökkenése áll a menopauza testtömegváltozásai mögött?', ['Az ösztrogéné', 'Az inzuliné', 'A tiroxiné', 'Az aldoszteroné']],
    ['Hogyan változik a zsíreloszlás menopauzában?', ['A csípőtáji (gynoid) helyett hasi (android) elhízás alakul ki', 'A hasi helyett csípőtáji elhízás alakul ki', 'A zsíreloszlás nem változik', 'A zsír a végtagokra kerül át']],
    ['Miért híznak a nők a menopauza idején változatlan étkezés mellett?', ['Csökken az izomtömeg és az alapanyagcsere, de az energiabevitel nem változik', 'Nő az alapanyagcsere', 'Több pajzsmirigyhormon termelődik', 'Megnő a folyadékigény']],
    ['Mennyi kalcium ajánlott naponta menopauzában?', ['1200–1500 mg', '300–500 mg', '800 mg', '3000 mg']],
    ['Mennyi D-vitamin pótlása ajánlott naponta?', ['1500–2000 NE', '100–200 NE', '400 NE', '10 000 NE']],
    ['A változókorú nők mekkora részét érinti súlyosan az osteoporosis?', ['15–20%-át', '1–2%-át', '50–60%-át', '80–90%-át']],
    ['Hogyan változik a lipidprofil menopauzában?', ['Az LDL nő, a HDL csökken', 'Az LDL csökken, a HDL nő', 'Mindkettő nő', 'Mindkettő csökken']],
  ],
  mc: [
    ['Minek a kockázata nő a hasi elhízás miatt?', ['*Metabolikus szindróma', '*2-es típusú diabetes', '*Szív- és érrendszeri betegségek', 'Hypothyreosis', 'Diabetes insipidus']],
    ['Mik a teendők menopauzában?', ['*Az energiabevitel csökkentése', '*Elegendő, jó minőségű fehérje', '*Kalcium és D-vitamin pótlása', '*Rendszeres testmozgás', 'A fehérjebevitel csökkentése', 'Több telített zsír']],
  ],
  tf: [
    ['Menopauzában az ösztrogénszint emelkedik.', 0, 'Csökken.'],
    ['A menopauza után fokozódik a csontvesztés.', 1],
    ['A korral nő az energiaigény, ezért több energiát kell bevinni.', 0, 'A korral csökken az energiaigény; a gond az, hogy a bevitel közben nem változik.'],
    ['A jó minőségű fehérje az izomtömeg megőrzését szolgálja.', 1],
    ['A gynoid elhízás a hasi, viscerális zsírfelhalmozódást jelenti.', 0, 'A gynoid a csípőtáji, az android a hasi (viscerális) elhízás.'],
    ['A séta, a testtartást javító torna és az erősítés egyaránt ajánlott.', 1],
  ],
  fi: [
    ['A hasi, viscerális elhízást ___ típusú elhízásnak is nevezik.', ['android']],
    ['A menopauza utáni csontritkulás neve: posztmenopauzális ___.', ['osteoporosis', 'oszteoporózis', 'osteoporozis', 'csontritkulás']],
    ['Menopauzában a napi kalciumbevitel ___ mg legyen (tartomány).', ['1200–1500', '1200-1500']],
  ],
  fc: [
    ['Négy változás menopauzában', 'Hasi (android) elhízás; izomtömeg és alapanyagcsere csökken → hízás; LDL nő, HDL csökken; csontvesztés → osteoporosis.'],
    ['Pótlás menopauzában', 'Kalcium 1200–1500 mg és D-vitamin 1500–2000 NE naponta.'],
    ['Gynoid és android elhízás', 'Gynoid: csípőtáji. Android: hasi, viscerális – ez jár nagyobb anyagcsere-kockázattal.'],
  ],
});

DZH.add(19, {
  op: ['Mi az összefüggés a Conn-szindróma és a kálium között?', [
    'A fokozott aldoszteronelválasztás a vesében fokozza a kálium ürítését',
    'Hypokalaemia (alacsony szérum-káliumszint) és metabolikus alkalózis alakul ki',
    'A hypokalaemia következményei: nagyfokú izomgyengeség, fáradékonyság, izomgörcs',
    'EKG-eltérések, szívritmuszavar; székrekedés, polyuria',
    'A diéta káliumban gazdag étrend',
    'Káliumforrások: szója, száraz hüvelyesek, szárított gomba, aszalt gyümölcs, nem sózott olajos magvak, tőkehús, tej, tojás, zöldségek, banán, sárgabarack, burgonya',
    'Kivétel: káliumspóroló vízhajtó vagy aldoszteronantagonista (Verospiron) mellett hiba a káliumdús étrend, mert hyperkalaemia alakulhat ki',
    'Hasonló eltérés van Cushing-szindrómában: ott is nátriumszegény, káliumban gazdag (3000 mg/nap) a diéta',
  ]],
  sc: [
    ['Hogyan hat az aldoszteron a káliumra?', ['Fokozza a kálium ürítését a vesében', 'Fokozza a kálium visszaszívását a vesében', 'Nincs hatása a káliumra', 'Fokozza a kálium felszívódását a bélből']],
    ['Milyen a szérum káliumszintje Conn-szindrómában?', ['Alacsony (hypokalaemia)', 'Magas (hyperkalaemia)', 'Normális', 'Napszakonként ingadozó']],
    ['Milyen étrend kell a kálium szempontjából Conn-szindrómában?', ['Káliumban gazdag', 'Káliumszegény', 'Káliummentes', 'A kálium mennyisége nem számít']],
    ['Mikor hiba a magas káliumtartalmú étrend?', ['Ha a beteg káliumspóroló vízhajtót vagy aldoszteronantagonistát szed', 'Ha a beteg magas vérnyomású', 'Ha a beteg székrekedéses', 'Ha a beteg sokat mozog']],
    ['Melyik másik kórképben kell nátriumszegény, káliumban gazdag (3000 mg/nap) diéta?', ['Cushing-szindróma', 'Diabetes insipidus', 'Hypothyreosis', 'Urátkő']],
    ['Mi a hypokalaemia egyik vezető tünete?', ['Nagyfokú izomgyengeség', 'Magas láz', 'Hasmenés', 'Bőrkiütés']],
  ],
  mc: [
    ['Melyek a hypokalaemia következményei?', ['*Izomgyengeség, izomgörcs', '*EKG-eltérések, szívritmuszavar', '*Székrekedés', '*Polyuria', 'Hasmenés', 'Magas láz']],
    ['Melyek bőséges káliumforrások?', ['*Száraz hüvelyesek, szója', '*Aszalt gyümölcsök', '*Burgonya', '*Banán, sárgabarack', 'Kristálycukor', 'Étolaj']],
  ],
  tf: [
    ['Conn-szindrómában hyperkalaemia és acidózis alakul ki.', 0, 'Hypokalaemia és metabolikus alkalózis alakul ki.'],
    ['A nem sózott olajos magvak jó káliumforrások.', 1],
    ['Verospiron szedése mellett a káliumdús étrend hyperkalaemiát okozhat.', 1],
    ['A tej, a tejtermékek és a tojás is káliumforrás.', 1],
    ['A hypokalaemia EKG-eltéréseket és szívritmuszavart okozhat.', 1],
    ['A sózott olajos magvak ugyanúgy ajánlottak, mint a sótlanok.', 0, 'A nátriumszegény étrend miatt csak a nem sózott magvak ajánlottak.'],
  ],
  fi: [
    ['Az alacsony szérum-káliumszint szakszava: ___.', ['hypokalaemia', 'hipokalémia', 'hypokalemia', 'hipokalaemia']],
    ['Cushing-szindrómában a káliumban gazdag diéta kb. ___ mg káliumot tartalmaz naponta.', ['3000']],
  ],
  fc: [
    ['Conn-szindróma és a kálium', 'Az aldoszteron fokozza a káliumürítést → hypokalaemia, metabolikus alkalózis: izomgyengeség, EKG-eltérés, székrekedés, polyuria.'],
    ['Káliumforrások', 'Szója, száraz hüvelyesek, szárított gomba, aszalt gyümölcs, nem sózott olajos magvak, tőkehús, tej, tojás, zöldségek, banán, sárgabarack, burgonya.'],
    ['Mikor tilos a káliumdús étrend?', 'Káliumspóroló vízhajtó vagy aldoszteronantagonista (Verospiron, Aldactone) szedésekor: hyperkalaemia veszélye.'],
  ],
});

DZH.add(20, {
  op: ['Mi a magas ozmolaritású oldat hatása a parenterális táplálásban?', [
    'A vérplazma ozmolaritása kb. 290 mOsm/l; a parenterális tápoldatoké ennél jóval magasabb lehet (1000–1800 mOsm/l)',
    'Perifériás vénába legfeljebb kb. 800–900 mOsm/l ozmolaritású oldat adható',
    'A töményebb oldat károsítja a vékony perifériás véna endotheljét: thrombophlebitis (vénagyulladás, fájdalom, bőrpír, trombusképződés), vénaelzáródás',
    'Paravénás bejutáskor szövetelhalás alakulhat ki',
    'Ezért a hiperozmoláris oldatot (teljes parenterális táplálás) centrális vénán át adjuk, ahol a nagy véráramlás gyorsan felhígítja',
    'Centrális hozzáférés: centrális vénás kanül (v. subclavia, v. jugularis), port vagy PICC',
    'Szisztémás hatások túl gyors adagoláskor: hiperglikémia, ozmotikus diurézis, kiszáradás, elektrolitzavarok; a sejtekből vizet von el',
    'A beadás egyenletes sebességgel, infúziós pumpával történjen',
  ]],
  sc: [
    ['Mennyi a vérplazma ozmolaritása?', ['Kb. 290 mOsm/l', 'Kb. 100 mOsm/l', 'Kb. 600 mOsm/l', 'Kb. 1200 mOsm/l']],
    ['Legfeljebb milyen ozmolaritású oldat adható perifériás vénába?', ['Kb. 800–900 mOsm/l', 'Kb. 290 mOsm/l', 'Kb. 1500 mOsm/l', 'Kb. 2500 mOsm/l']],
    ['Mit okoz a túl tömény oldat a perifériás vénában?', ['Thrombophlebitist: vénagyulladást, trombusképződést', 'Légembóliát', 'Vérszegénységet', 'Alacsony vércukorszintet']],
    ['Hová kell adni a hiperozmoláris tápoldatot (teljes parenterális táplálás)?', ['Centrális vénába', 'Perifériás vénába', 'Izomba', 'Bőr alá']],
    ['Miért adható centrális vénába tömény oldat?', ['Mert a nagy véráramlás gyorsan felhígítja', 'Mert ott nincs endothel', 'Mert ott lassabb a véráramlás', 'Mert a centrális véna fala vastagabb']],
    ['Mi történik, ha a tömény oldat a véna mellé (paravénásan) jut?', ['Szövetelhalás alakulhat ki', 'Felszívódik, nincs következménye', 'Gyorsabban hat', 'Lázat okoz']],
  ],
  mc: [
    ['Melyek a túl gyorsan adott hiperozmoláris oldat szisztémás hatásai?', ['*Hiperglikémia', '*Ozmotikus diurézis', '*Kiszáradás', '*Elektrolitzavarok', 'Alacsony vércukorszint', 'Csökkent vizeletmennyiség']],
    ['Melyek centrális vénás hozzáférések?', ['*Centrális vénás kanül a v. subclaviában', '*Centrális vénás kanül a v. jugularisban', '*Port', '*PICC', 'Branül az alkar vénájában']],
  ],
  tf: [
    ['A parenterális tápoldatok ozmolaritása 1000–1800 mOsm/l is lehet.', 1],
    ['A hiperozmoláris oldat vizet von el a sejtekből.', 1],
    ['A teljes parenterális táplálás oldatát perifériás vénába adjuk.', 0, 'Centrális vénába adjuk; perifériásan thrombophlebitist okozna.'],
    ['A tömény oldat a véna belhártyáját, az endothelt károsítja.', 1],
    ['A parenterális tápoldatot gyorsan, bolusban adjuk be.', 0, 'Egyenletes sebességgel, infúziós pumpával adjuk.'],
    ['A thrombophlebitis jelei: fájdalom, bőrpír, trombusképződés.', 1],
  ],
  fi: [
    ['A vérplazma ozmolaritása kb. ___ mOsm/l.', ['290']],
    ['A tömény oldat okozta vénagyulladás szakszava: ___.', ['thrombophlebitis', 'tromboflebitisz', 'tromboflebitis', 'thrombophlebitisz', 'phlebitis', 'flebitisz']],
    ['A hiperozmoláris tápoldatot ___ vénán keresztül kell adni.', ['centrális']],
  ],
  ma: [
    ['Párosítsd az oldatot az ozmolaritásával!', [
      ['Vérplazma', 'kb. 290 mOsm/l'],
      ['Perifériás vénába adható maximum', 'kb. 800–900 mOsm/l'],
      ['Parenterális tápoldat', '1000–1800 mOsm/l'],
    ]],
  ],
  fc: [
    ['Ozmolaritás: három szám', 'Plazma kb. 290; perifériás vénába legfeljebb 800–900; parenterális tápoldat 1000–1800 mOsm/l → centrális véna.'],
    ['A hiperozmoláris oldat helyi hatása', 'Endothelkárosodás → thrombophlebitis, vénaelzáródás; paravénásan szövetelhalás.'],
    ['A hiperozmoláris oldat szisztémás hatása', 'Hiperglikémia, ozmotikus diurézis, kiszáradás, hiperozmoláris állapot, elektrolitzavar; vizet von el a sejtekből.'],
  ],
});
