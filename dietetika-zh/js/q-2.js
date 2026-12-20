// 6–10. tétel

DZH.add(6, {
  op: ['Ismertesd az urátkő (húgysavkő) diétás elveit!', [
    'A kő sok húgysav és savas vizelet (pH 5,5 alatt) mellett képződik',
    'A diéta célja a húgysavképződés csökkentése, a vizelet hígítása és lúgosítása',
    'Bőséges folyadék: 2,5–3 liter naponta (a vizelet legalább 2 liter), elosztva, este is',
    'Purinszegény étrend: belsőségek, húskivonat, erős húsleves, szardínia, hering, halikra, vadhús kerülése; hús és hüvelyes korlátozása',
    'A fehérjét főleg tejből, tejtermékből, tojásból fedezzük',
    'Lúgosító étrend (vizelet-pH 6,2–6,8): sok zöldség, gyümölcs, burgonya, tej; lúgos ásványvíz',
    'Az alkohol (főleg a sör) és a fruktózos, cukrozott üdítők kerülése',
    'Fokozatos testtömegcsökkentés; a koplalás tilos, mert a ketózis gátolja a húgysavürítést',
  ]],
  sc: [
    ['Milyen vizelet-pH kedvez a húgysavkő képződésének?', ['Savas, pH 5,5 alatt', 'Lúgos, pH 7,5 felett', 'Semleges, pH 7', 'A pH nem befolyásolja']],
    ['Mennyi a javasolt napi folyadékbevitel urátkő esetén?', ['2,5–3 liter', '1–1,5 liter', '0,5–1 liter', '5–6 liter']],
    ['Milyen pH-tartomány felé kell emelni a vizeletet?', ['6,2–6,8', '4,5–5,0', '5,0–5,5', '8,0–8,5']],
    ['Miből fedezzük főként a fehérjét purinszegény étrendben?', ['Tejből, tejtermékből, tojásból', 'Belsőségekből', 'Vadhúsokból', 'Heringből, szardíniából']],
    ['Miért tilos a koplalás urátkő esetén?', ['Mert a ketózis gátolja a húgysavürítést', 'Mert lúgosítja a vizeletet', 'Mert növeli a vizelet mennyiségét', 'Mert purinhiányt okoz'], 'A koplalás rohamot és kőképződést válthat ki.'],
    ['Melyik alkoholos ital a legkedvezőtlenebb urátkő esetén?', ['Sör', 'Száraz fehérbor', 'Vörösbor', 'Pálinka'], 'A sör purint tartalmaz, és az alkohol gátolja a húgysavürítést.'],
  ],
  mc: [
    ['Mely ételek purinban gazdagok?', ['*Máj, vese, velő', '*Húskivonat, erős húsleves', '*Szardínia, hering, halikra', '*Vadhúsok', 'Tej', 'Tojás']],
    ['Mely ételek lúgosítják a vizeletet?', ['*Zöldségek', '*Gyümölcsök', '*Burgonya', '*Tej', 'Hús', 'Gabonafélék'], 'A húst és a gabonát ezért csak mérsékelten adjuk.'],
    ['Mi a diéta célja?', ['*A húgysavképződés csökkentése', '*A vizelet hígítása', '*A vizelet lúgosítása', 'A vizelet savanyítása', 'A folyadékbevitel megszorítása']],
  ],
  tf: [
    ['Urátkő esetén a vizeletet savanyítani kell.', 0, 'Lúgosítani kell, pH 6,2–6,8 felé.'],
    ['A fruktózban gazdag, cukrozott üdítők fokozzák a húgysavképződést.', 1],
    ['A folyadékot a nap folyamán elosztva, este is fogyasztani kell.', 1],
    ['Túlsúlyos betegnél gyors, koplalással elért fogyás javasolt.', 0, 'A fogyás fokozatos legyen; a koplalás tilos.'],
    ['A tojás és a tej purinszegény fehérjeforrás.', 1],
    ['A hüvelyesek mennyisége urátkő esetén korlátozott.', 1],
  ],
  fi: [
    ['A húgysavkő diétájának alapja a ___szegény étrend.', ['purin']],
    ['A napi vizeletmennyiség legalább ___ liter legyen.', ['2']],
    ['A vizelet pH-ját ___ felé kell emelni (tartomány).', ['6,2–6,8', '6.2-6.8']],
  ],
  fc: [
    ['Urátkő: folyadék', '2,5–3 liter naponta, a vizelet legalább 2 liter; elosztva, este is.'],
    ['Urátkő: a vizelet pH-ja', 'A kő pH 5,5 alatt képződik; a cél 6,2–6,8 (lúgosítás).'],
    ['Purindús ételek', 'Belsőségek (máj, vese, velő), húskivonat, erős húsleves, szardínia, hering, szardella, halikra, vadhús.'],
  ],
});

DZH.add(7, {
  op: ['Mi a folyadékterápia és a diéta lényege diabetes insipidusban?', [
    'Háttér: ADH- (vazopresszin-) hiány a centrális formában, vagy a vese ADH-érzéketlensége a renális formában',
    'Naponta 10–20 liter híg, cukormentes vizelet (polyuria), olthatatlan szomjúság (polydipsia), gyors kiszáradás',
    'A diéta célja a kiszáradás megakadályozása',
    'Folyadékbő étrend; a beteget szomjaztatni tilos',
    'A bevitt folyadék az ürített vizelet mennyiségéhez igazodik (folyadékmérleg)',
    'Ásványi anyagokban és vízben oldódó vitaminokban gazdag étrend, mert ezek fokozottan ürülnek',
    'Jellemző ételek: levesek, főzelékek, mártások, gyümölcs- és zöldséglevek, kompótok, tejes italok; normál konyhatechnológia',
    'Terápia: a kiváltó ok megszüntetése vagy hormonpótlás (dezmopresszin)',
  ]],
  sc: [
    ['Melyik hormon hiánya okozza a centrális diabetes insipidust?', ['ADH (vazopresszin)', 'Inzulin', 'Aldoszteron', 'Tiroxin']],
    ['Mennyi vizeletet üríthet naponta a diabetes insipidusos beteg?', ['10–20 litert', '2–3 litert', '4–5 litert', 'Kevesebb mint 0,5 litert']],
    ['Mi a diéta fő célja diabetes insipidusban?', ['A kiszáradás megakadályozása', 'A vércukorszint csökkentése', 'A testtömeg csökkentése', 'A vizelet lúgosítása']],
    ['Mihez igazodik a bevitt folyadék mennyisége?', ['Az ürített vizelet mennyiségéhez', 'A beteg testtömegéhez', 'Mindig napi 2 liter', 'A beteg étvágyához']],
    ['Milyen a vizelet diabetes insipidusban?', ['Híg, cukormentes', 'Híg, cukrot tartalmaz', 'Tömény, cukormentes', 'Tömény, cukrot tartalmaz']],
    ['Mi a renális forma lényege?', ['A vese érzéketlen az ADH-ra', 'Hiányzik az ADH', 'Inzulinrezisztencia áll fenn', 'Túl sok az aldoszteron']],
  ],
  mc: [
    ['Mely ételek és italok jellemzők a folyadékbő étrendre?', ['*Levesek, mártások, főzelékek', '*Gyümölcs- és zöldséglevek', '*Kompótok, zselék', '*Tejes italok', 'Kétszersült, száraz keksz']],
    ['Miben legyen gazdag az étrend diabetes insipidusban?', ['*Ásványi anyagokban (nátrium, kálium, magnézium, kalcium)', '*Vízben oldódó vitaminokban', '*Folyadékban', 'Telített zsírban', 'Purinban']],
  ],
  tf: [
    ['Diabetes insipidusban a vizelet csökkentésére a beteget szomjaztatni kell.', 0, 'Szomjaztatni tilos: a beteg gyorsan kiszárad.'],
    ['A nagy vizeletmennyiséggel fokozottan ürülnek az ásványi anyagok és a vízben oldódó vitaminok.', 1],
    ['A diabetes insipidus vizelete cukrot tartalmaz.', 0, 'Híg és cukormentes.'],
    ['Az étrend normál konyhatechnológiával készül.', 1],
    ['A hormonpótlás dezmopresszinnel történik.', 1],
  ],
  fi: [
    ['A nagy mennyiségű vizeletürítés szakszava: ___.', ['polyuria', 'poliuria', 'poliúria']],
    ['A kóros, olthatatlan szomjúság szakszava: ___.', ['polydipsia', 'polidipszia', 'polidipsia', 'polydipszia']],
    ['A hiányzó ADH pótlására adott gyógyszer: ___.', ['dezmopresszin', 'desmopressin', 'dezmopressin']],
  ],
  ma: [
    ['Párosítsd a kórképet a diétája kulcsával!', [
      ['Diabetes insipidus', 'folyadékbő étrend, szomjaztatni tilos'],
      ['Conn-szindróma', 'nátriumszegény, káliumban gazdag étrend'],
      ['Hypothyreosis', 'energiaszegény, rostdús, elegendő jód'],
      ['Urátkő', 'purinszegény, lúgosító étrend, bő folyadék'],
      ['Colitis ulcerosa, remisszió', 'energia- és fehérjebő, pektinben gazdag étrend'],
    ]],
  ],
  fc: [
    ['A diabetes insipidus két formája', 'Centrális: ADH-hiány. Renális: a vese érzéketlen az ADH-ra.'],
    ['A diabetes insipidus diétájának alapelve', 'Folyadékbő étrend, szomjaztatni tilos. A bevitel az ürített vizelethez igazodik (folyadékmérleg).'],
    ['A diabetes insipidus vizelete', 'Naponta 10–20 liter, híg, cukormentes.'],
  ],
});

DZH.add(8, {
  op: ['Ismertesd a colitis ulcerosa felépítő diétáját!', [
    'Fellángoláskor a cél a folyadék- és elektrolitháztartás rendezése és a gyulladt bél kímélése (súlyos esetben parenterális táplálás)',
    'Az étrendet fokozatosan építjük fel; 1. lépcső a szénhidrátok: kétszersült, főtt rizs, főtt burgonya, búzadara',
    '2. lépcső a zsírszegény fehérjék: natúr főtt csirkemell, kefir, natúr joghurt',
    '3. lépcső a zsírok: előbb ételkészítéshez, majd kenyérre kenve',
    'Napi 6–8 kis étkezés; csak szénhidrátot nagyon rövid ideig (1–2 étkezés) adunk',
    'Az oxálsavban gazdag ételeket (sóska, spenót, rebarbara, kakaó) csökkenteni kell a vesekő veszélye miatt; polimer tápszer kiegészítésként adható',
    'Remisszióban energia- és fehérjebő (40–50 kcal/ttkg, 1,3–1,5 g/ttkg fehérje), pektinben gazdag, zsiradékban, durva rostban és fűszerekben szegény étrend',
    'Egyéni tolerancia szerint, táplálkozási naplóval; rost 5 g-ról 15–20 g-ra, folyadék 2–2,5 liter naponta',
    'Pótlásra figyelni: folsav, vas, B6- és B12-vitamin, cink, kálium, szelén',
  ]],
  sc: [
    ['Milyen sorrendben építjük fel az étrendet fellángolás után?', ['Szénhidrátok → zsírszegény fehérjék → zsírok', 'Zsírok → fehérjék → szénhidrátok', 'Fehérjék → zsírok → szénhidrátok', 'Szénhidrátok → zsírok → fehérjék']],
    ['Hány étkezés javasolt naponta?', ['6–8 kis étkezés', '3 nagy étkezés', '1–2 étkezés', '4 étkezés']],
    ['Miért kell csökkenteni az oxálsavban gazdag ételeket?', ['Mert a gyulladt bélfal áteresztőbb, és nő a vesekő veszélye', 'Mert hasmenést okoznak', 'Mert gátolják a vas felszívódását', 'Mert allergiát okoznak']],
    ['Mennyi az energiaigény a nyugalmi időszakban?', ['40–50 kcal/ttkg/nap', '20–25 kcal/ttkg/nap', '25–30 kcal/ttkg/nap', '60–70 kcal/ttkg/nap']],
    ['Mennyi a fehérjeigény a nyugalmi időszakban?', ['1,3–1,5 g/ttkg/nap', '0,8–1 g/ttkg/nap', '0,5–0,6 g/ttkg/nap', '2,5–3 g/ttkg/nap']],
    ['Melyik rosttípus ajánlott a nyugalmi időszakban?', ['Vízoldékony rost (pektin)', 'Durva, vízben nem oldódó rost', 'Búzakorpa', 'Semmilyen rost nem adható']],
    ['Hogyan alakul a rostbevitel a nyugalmi időszakban?', ['Kezdetben 5 g, majd 15–20 g naponta', 'Kezdetben 30 g, majd 5 g naponta', 'Végig 40 g naponta', 'Végig rostmentes az étrend']],
  ],
  mc: [
    ['Mely ételek tartoznak a felépítés első, szénhidrátos lépcsőjéhez?', ['*Kétszersült', '*Főtt rizs', '*Főtt burgonya', '*Búzadara', 'Natúr joghurt', 'Vaj'], 'A joghurt a 2. (fehérje), a vaj a 3. (zsír) lépcső.'],
    ['Mely élelmiszerek gazdagok oxálsavban?', ['*Sóska', '*Spenót', '*Rebarbara', '*Kakaó', 'Főtt rizs', 'Csirkemell']],
    ['Mely tápanyagok pótlására kell figyelni?', ['*Folsav', '*Vas', '*B12-vitamin', '*Cink és kálium', 'Jód', 'Fluorid']],
    ['Milyen a remissziós étrend?', ['*Energia- és fehérjebő', '*Vízoldékony rostokban gazdag', '*Zsiradékban és durva rostokban szegény', '*Fűszerekben szegény', 'Energiaszegény']],
  ],
  tf: [
    ['Fellángoláskor súlyos esetben parenterális táplálásra lehet szükség.', 1],
    ['A felépítés során a zsírt először kenyérre kenve, csak utána ételkészítéshez adjuk.', 0, 'Fordítva: előbb ételkészítéshez, majd kenyérre kenve.'],
    ['A csak szénhidrátból álló étrendet hetekig kell tartani.', 0, 'Csak 1–2 étkezésig; valójában zsírszegény fehérjékkel együtt adjuk.'],
    ['Remisszióban az étrendet a lehető legkevesebb korlátozással, egyéni tolerancia szerint állítjuk össze.', 1],
    ['A folsav pótlására a gyógyszerek miatt kell figyelni.', 1],
    ['Remisszióban a zsír az energia 25–30%-a, a koleszterin legfeljebb 300 mg.', 1],
    ['A szénhidrátok közül remisszióban főleg kristálycukrot adunk.', 0, 'Főleg keményítőt, kevés kristálycukorral; szükség esetén laktózmentesen.'],
  ],
  fi: [
    ['A nyugalmi időszakban ajánlott vízoldékony rost a ___.', ['pektin']],
    ['A nyugalmi időszak folyadékigénye ___ liter naponta (tartomány).', ['2–2,5', '2-2.5']],
    ['Az egyéni tolerancia feltérképezésének eszköze a táplálkozási ___.', ['napló']],
  ],
  nu: [
    ['Mennyi egy 60 kg-os, remisszióban lévő colitis ulcerosás beteg napi energiaigénye 45 kcal/ttkg-mal számolva?', 2700, 5, 'kcal', '60 kg × 45 kcal/ttkg = 2700 kcal.'],
    ['Mennyi ugyanennek a 60 kg-os betegnek a napi fehérjeigénye 1,5 g/ttkg-mal számolva?', 90, 0.5, 'g', '60 kg × 1,5 g/ttkg = 90 g fehérje.'],
  ],
  ma: [
    ['Párosítsd a remissziós étrend jellemzőjét az értékével!', [
      ['Energia', '40–50 kcal/ttkg'],
      ['Fehérje', '1,3–1,5 g/ttkg'],
      ['Zsír', 'az energia 25–30%-a'],
      ['Szénhidrát', '6–8 g/ttkg'],
      ['Folyadék', '2–2,5 liter'],
    ]],
  ],
  fc: [
    ['A colitis ulcerosa felépítő diétájának lépcsői', '1. szénhidrát (kétszersült, főtt rizs, burgonya, búzadara) → 2. zsírszegény fehérje (főtt csirkemell, kefir, joghurt) → 3. zsír (előbb főzéshez, majd kenyérre).'],
    ['Colitis ulcerosa, remisszió: számok', 'Energia 40–50 kcal/ttkg; fehérje 1,3–1,5 g/ttkg; zsír 25–30 E%; szénhidrát 6–8 g/ttkg; rost 5 → 15–20 g; folyadék 2–2,5 liter.'],
    ['Oxálsavban gazdag ételek', 'Sóska, spenót, rebarbara, kakaó. A gyulladt bél áteresztőbb, ezért nő a vesekő veszélye.'],
  ],
});

DZH.add(9, {
  op: ['Mit jelent és mikor alkalmazzuk a vékonybélben történő táplálást?', [
    'A tápszert a gyomor kikerülésével a duodenumba vagy a jejunumba juttatjuk (posztpylorikus szondatáplálás)',
    'Rövid távú eszköz: nasoduodenális vagy nasojejunális szonda (orron át)',
    'Hosszú távú eszköz: PEJ (perkután endoszkópos jejunostomia), sebészi jejunostomia, PEG-J',
    'Javallatok: nagy aspirációs kockázat, súlyos reflux, gyomorürülési zavar, gyomorműtét utáni állapot, szűkület vagy daganat, akut pancreatitis, kritikus állapot',
    'Előnye: kisebb a félrenyelés (aspiráció) és a reflux veszélye',
    'Működő bél esetén élettanibb és olcsóbb a parenterális táplálásnál, megőrzi a bélbolyhok épségét',
    'Elvek: folyamatos, pumpás adagolás, lassú felépítés, izoozmoláris, szobahőmérsékletű tápszer',
  ]],
  sc: [
    ['Mit jelent a posztpylorikus szondatáplálás?', ['A tápszert a gyomor kikerülésével a vékonybélbe juttatjuk', 'A tápszert a gyomorba juttatjuk', 'A tápoldatot vénába adjuk', 'A beteg szájon át tápszert iszik']],
    ['Melyik eszköz való rövid távú vékonybéltáplálásra?', ['Nasojejunális szonda', 'PEJ', 'Sebészi jejunostomia', 'PEG-J']],
    ['Mit jelent a PEJ rövidítés?', ['Perkután endoszkópos jejunostomia', 'Parenterális és enterális jejunális táplálás', 'Perifériás enterális junkció', 'Pumpás enterális jejunális szerelék']],
    ['Mi a vékonybéltáplálás előnye a gyomorba adott táplálással szemben?', ['Kisebb az aspiráció és a reflux veszélye', 'Bolusban is adható', 'Nem kell hozzá pumpa', 'Hideg tápszer is adható']],
    ['Miért előnyösebb az enterális táplálás a parenterálisnál, ha a bél működik?', ['Élettanibb, olcsóbb, megőrzi a bélbolyhok épségét', 'Gyorsabban emeli a vércukrot', 'Nem igényel higiéniát', 'Nagyobb ozmolaritású oldat adható']],
  ],
  mc: [
    ['Melyek a vékonybéltáplálás javallatai?', ['*Nagy aspirációs kockázat', '*Gyomorürülési zavar (gastroparesis)', '*Akut pancreatitis', '*Gyomorműtét utáni állapot', 'Enyhe étvágytalanság']],
    ['Melyek hosszú távú eszközök?', ['*PEJ', '*Sebészi jejunostomia', '*PEG-J', 'Nasojejunális szonda', 'Nasoduodenális szonda']],
    ['Melyek az adagolás elvei?', ['*Folyamatos, pumpás adagolás', '*Lassú felépítés', '*Izoozmoláris tápszer', '*Szobahőmérsékletű tápszer', 'Bolusban, egyszerre nagy adag']],
  ],
  tf: [
    ['A vékonybélbe a tápszert bolusban, egyszerre nagy adagban adjuk.', 0, 'Folyamatosan, pumpával adjuk.'],
    ['A nasojejunális szonda az orron át vezetett, rövid távra szánt eszköz.', 1],
    ['A súlyos gastrooesophagealis reflux a vékonybéltáplálás javallata.', 1],
    ['A vékonybéltáplálás drágább és kevésbé élettani, mint a parenterális táplálás.', 0, 'Működő bél esetén élettanibb és olcsóbb.'],
    ['A PEG-J a PEG-en átvezetett jejunális szárat jelenti.', 1],
  ],
  fi: [
    ['A gyomor kikerülésével végzett szondatáplálás neve: ___ szondatáplálás.', ['posztpylorikus', 'posztpilorikus', 'postpylorikus', 'postpyloricus', 'posztpyloricus']],
    ['A gyomorürülés zavarának szakszava: ___.', ['gastroparesis', 'gasztroparézis', 'gastroparezis']],
  ],
  ma: [
    ['Párosítsd az eszközt a jellemzőjével!', [
      ['Nasojejunális szonda', 'orron át vezetett, rövid távú'],
      ['PEJ', 'perkután endoszkópos jejunostomia'],
      ['PEG-J', 'PEG-en átvezetett jejunális szár'],
      ['Sebészi jejunostomia', 'műtéttel kialakított, hosszú távú'],
    ]],
  ],
  fc: [
    ['A vékonybéltáplálás eszközei', 'Rövid távra: nasoduodenális vagy nasojejunális szonda. Hosszú távra: PEJ, sebészi jejunostomia, PEG-J.'],
    ['A vékonybéltáplálás javallatai', 'Nagy aspirációs kockázat, súlyos reflux, gastroparesis, gyomorműtét utáni állapot, gyomor- és nyelőcsőszűkület, daganat, akut pancreatitis, kritikus állapot.'],
    ['A vékonybéltáplálás előnyei', 'Kisebb aspiráció- és refluxveszély; élettanibb és olcsóbb a parenterálisnál; megőrzi a bélbolyhokat.'],
  ],
});

DZH.add(10, {
  op: ['Mit okoz a hideg tápszer?', [
    'Szondán át adva (főleg közvetlenül a vékonybélbe) fokozza a bélmozgást, a perisztaltikát',
    'Hasi görcsöt és puffadást okoz',
    'Hasmenést okoz',
    'Hányingert, rossz közérzetet okozhat, és a beteg kihűlhet',
    'Ezért a tápszert szobahőmérsékleten kell adni; a hűtött tápszert előtte hagyni kell felmelegedni',
    'Mikrohullámú sütőben melegíteni nem szabad',
    'Szájon át viszont előnyös lehet a hideg étel: dysphagiában segíti a nyelési reflexet, daganatos betegnél kisebb az illata',
  ]],
  sc: [
    ['Mit okoz a hideg tápszer szondán át adva?', ['Fokozza a perisztaltikát: hasi görcs, puffadás, hasmenés', 'Lassítja a bélmozgást, székrekedést okoz', 'Megemeli a vércukorszintet', 'Nincs hatása a bélre']],
    ['Milyen hőmérsékleten kell adni a tápszert?', ['Szobahőmérsékleten', 'Hűtve, 4 °C-on', '45 °C-ra melegítve', 'Forrón']],
    ['Hogyan melegítjük fel a hűtött, felbontott tápszert?', ['Hagyjuk szobahőmérsékletre melegedni', 'Mikrohullámú sütőben', 'Felforraljuk', 'Forró vízzel hígítjuk']],
    ['Miért tolerálja jobban a hányingeres daganatos beteg a hideg ételt?', ['Mert kisebb az illata', 'Mert több benne az energia', 'Mert gyorsabban ürül a gyomorból', 'Mert steril']],
  ],
  mc: [
    ['Melyek a hideg tápszer lehetséges következményei?', ['*Hasi görcs, puffadás', '*Hasmenés', '*Hányinger, rossz közérzet', '*A beteg kihűlhet', 'Székrekedés', 'Láz']],
    ['Mikor előnyös szájon át a hideg étel vagy ital?', ['*Dysphagiában, mert segíti a nyelési reflex kiváltását', '*Hányingeres daganatos betegnél, mert kisebb az illata', 'Jejunális szondatáplálásnál', 'Hasmenéses betegnél']],
  ],
  tf: [
    ['A hideg tápszer hatása főleg akkor kifejezett, ha közvetlenül a vékonybélbe adjuk.', 1],
    ['A tápszert mikrohullámú sütőben szabad melegíteni.', 0, 'Nem szabad: a hűtött tápszert hagyni kell szobahőmérsékletre melegedni.'],
    ['Dysphagiában a hideg étel szájon át előnyös, mert segíti a nyelési reflex kiváltását.', 1, 'A fagylalt viszont kerülendő, mert folyadékká olvad.'],
    ['A hideg tápszer lassítja a perisztaltikát, ezért székrekedést okoz.', 0, 'Fokozza a perisztaltikát: görcsöt, hasmenést okoz.'],
    ['A felbontott, hűtött tápszert beadás előtt szobahőmérsékletre kell hagyni melegedni.', 1],
  ],
  fi: [
    ['A hideg tápszer fokozza a bélmozgást, szakszóval a ___.', ['perisztaltikát', 'perisztaltika', 'peristaltikát', 'peristaltika']],
    ['A tápszert ___ kell adni (milyen hőmérsékleten?).', ['szobahőmérsékleten', 'szobahőmérséklet', 'szobahőmérsékletűen', 'szobahőn']],
  ],
  fc: [
    ['A hideg tápszer hatása', 'Fokozza a perisztaltikát: hasi görcs, puffadás, hasmenés, hányinger, kihűlés. Ezért szobahőmérsékleten adjuk; mikróban melegíteni tilos.'],
    ['Mikor előnyös a hideg étel?', 'Szájon át: dysphagiában (segíti a nyelési reflexet) és hányingeres daganatos betegnél (kisebb az illata).'],
  ],
});
