// 21–25. tétel

DZH.add(21, {
  op: ['Mi az összefüggés a kumarinterápia és a K-vitamin között?', [
    'A kumarinszármazékok (acenokumarol – Syncumar, warfarin – Marfarin) K-vitamin-antagonista véralvadásgátlók',
    'A K-vitamin a májban a II., VII., IX. és X. véralvadási faktor aktív formájának előállításához kell',
    'A kumarin gátolja a K-vitamin újrahasznosítását (K-vitamin-epoxid-reduktáz), így kevesebb az aktív faktor, lassul a véralvadás',
    'A táplálékkal bevitt K-vitamin ellensúlyozza a gyógyszer hatását',
    'Hirtelen sok K-vitamin: gyengül a hatás, csökken az INR, trombózisveszély',
    'Hirtelen kevés K-vitamin (betegség, étvágytalanság, antibiotikum): erősödik a hatás, nő az INR, vérzésveszély',
    'A diéta lényege nem a K-vitamin elhagyása, hanem a napi bevitel egyenletessége; rendszeres INR-ellenőrzés (célérték általában 2–3)',
    'K-vitaminban gazdag: sötétzöld leveles zöldségek (spenót, sóska), káposztafélék, brokkoli, máj, szója, zöld tea',
    'Óvatosan: nagyobb mennyiségű alkohol, grépfrút, vörös áfonya, gyógyteák és étrend-kiegészítők (ginkgo, orbáncfű)',
  ]],
  sc: [
    ['Hogyan hatnak a kumarinszármazékok?', ['K-vitamin-antagonista véralvadásgátlók', 'A vérlemezkék összecsapódását gátolják', 'Feloldják a kialakult vérrögöt', 'A kalciumot kötik meg a vérben']],
    ['Mely véralvadási faktorok K-vitamin-függők?', ['II., VII., IX., X.', 'I., V., VIII., XIII.', 'III., IV., XI., XII.', 'Csak a VIII. faktor']],
    ['Mi a Syncumar hatóanyaga?', ['Acenokumarol', 'Warfarin', 'Heparin', 'Klopidogrél'], 'A warfarin a Marfarin hatóanyaga.'],
    ['Mi történik, ha a kumarint szedő beteg hirtelen sok K-vitamint fogyaszt?', ['Gyengül a gyógyszerhatás, csökken az INR: trombózisveszély', 'Erősödik a gyógyszerhatás, nő az INR: vérzésveszély', 'Nem történik semmi', 'Nő az INR: trombózisveszély']],
    ['Mi a kumarin melletti diéta lényege?', ['A napi K-vitamin-bevitel egyenletessége', 'A K-vitamin teljes elhagyása', 'Minél több K-vitamin fogyasztása', 'Zsírmentes étrend']],
    ['Mennyi az INR általános célértéke?', ['2–3', '0,5–1', '4–5', '6–8']],
    ['Miért erősítheti az antibiotikum a kumarin hatását?', ['Mert csökkenti a bélflóra K-vitamin-termelését', 'Mert K-vitamint tartalmaz', 'Mert gyorsítja a kumarin kiürülését', 'Mert fokozza a K-vitamin felszívódását']],
    ['Melyik enzimet gátolja a kumarin?', ['A K-vitamin-epoxid-reduktázt', 'A hasnyálmirigy lipázát', 'A pepszint', 'Az amilázt']],
  ],
  mc: [
    ['Mely élelmiszerek gazdagok K-vitaminban?', ['*Spenót, sóska', '*Kelkáposzta, brokkoli, kelbimbó', '*Máj', '*Szója, zöld tea', 'Burgonya', 'Főtt rizs']],
    ['Mit kell még kerülni vagy orvossal egyeztetni kumarin mellett?', ['*Nagyobb mennyiségű alkohol', '*Grépfrút', '*Vörös áfonya', '*Ginkgo, orbáncfű', 'Főtt rizs']],
    ['Mikor nő az INR, vagyis mikor fokozódik a vérzésveszély?', ['*Étvágytalanság, kevés K-vitamin bevitele esetén', '*Antibiotikum-kezelés alatt', '*Betegség miatti csökkent evéskor', 'Nagy adag spenót után', 'Sok káposzta fogyasztása után']],
  ],
  tf: [
    ['A kumarint szedő betegnek teljesen el kell hagynia a K-vitamin-tartalmú ételeket.', 0, 'Nem elhagyni kell: a napi bevitel legyen egyenletes.'],
    ['A táplálékkal bevitt K-vitamin ellensúlyozza a kumarin hatását.', 1],
    ['A gyógyszer adagját az egyenletes K-vitamin-bevitelhez igazítják.', 1],
    ['A warfarin (Marfarin) kumarinszármazék.', 1],
    ['A magas INR trombózisveszélyt, az alacsony INR vérzésveszélyt jelent.', 0, 'Fordítva: a magas INR vérzésveszély, az alacsony trombózisveszély.'],
    ['A K-vitamin a májban az alvadási faktorok aktív formájának előállításához kell.', 1],
  ],
  fi: [
    ['A kumarinterápia ellenőrzésére szolgáló laborérték: ___.', ['INR']],
    ['A K-vitamin-függő alvadási faktorok: II., VII., IX. és ___.', ['X', '10', 'tizedik']],
    ['A kumarin a ___-vitamin antagonistája.', ['K']],
  ],
  ma: [
    ['Párosítsd a helyzetet a következményével!', [
      ['Hirtelen sok K-vitamin', 'az INR csökken, trombózisveszély'],
      ['Hirtelen kevés K-vitamin', 'az INR nő, vérzésveszély'],
      ['Antibiotikum-kezelés', 'csökken a bélflóra K-vitamin-termelése'],
      ['Egyenletes K-vitamin-bevitel', 'stabil gyógyszerhatás, ez a diéta célja'],
    ]],
  ],
  fc: [
    ['K-vitamin-függő alvadási faktorok', 'II., VII., IX., X. (valamint a C- és az S-protein).'],
    ['Hirtelen sok K-vitamin kumarin mellett', 'Gyengül a gyógyszerhatás, az INR csökken → trombózisveszély.'],
    ['Hirtelen kevés K-vitamin kumarin mellett', 'Erősödik a hatás, az INR nő → vérzésveszély. Okai: étvágytalanság, betegség, antibiotikum.'],
    ['A kumarin melletti diéta lényege', 'Nem tiltás, hanem egyenletes napi K-vitamin-bevitel. INR-célérték általában 2–3.'],
  ],
});

DZH.add(22, {
  op: ['Hogyan hat az elhízás a gyógyszer-metabolizmusra?', [
    'Elhízásban megváltozik a testösszetétel: sok a zsírszövet, viszonylag kevesebb a víz és az izom',
    'A zsíroldékony (lipofil) szerek (benzodiazepinek, egyes altatók, narkotikumok) felhalmozódnak a zsírszövetben',
    'Következmény: nagyobb megoszlási térfogat, megnyúlt felezési idő, elhúzódó hatás, lassú kiürülés',
    'A vízoldékony szerek (pl. aminoglikozid antibiotikumok) főleg a sovány testtömegben oszlanak meg, ezért az adagot az ideális vagy korrigált testtömeghez igazítjuk',
    'Máj: zsírmáj (NAFLD) esetén megváltozhat az enzimrendszer; egyes lebontó folyamatok gyorsulnak, mások lassulnak',
    'Vese: kezdetben fokozott a vesekeringés és a kiválasztás, később (hypertonia, diabetes miatti vesekárosodás) csökken',
    'Az adagolást testtömeg (ideális, korrigált vagy teljes – szertől függően) és vesefunkció szerint választjuk meg',
    'Fordítva is van összefüggés: egyes gyógyszerek hízást okoznak (kortikoszteroidok, inzulin, szulfanilureák, egyes antidepresszánsok és antipszichotikumok, béta-blokkolók)',
  ]],
  sc: [
    ['Mi történik a zsíroldékony (lipofil) gyógyszerekkel elhízásban?', ['Felhalmozódnak a zsírszövetben: nagyobb megoszlási térfogat, hosszabb felezési idő', 'Gyorsabban kiürülnek', 'Nem szívódnak fel', 'Csak a vérplazmában maradnak']],
    ['Mihez igazítjuk a vízoldékony szerek (pl. aminoglikozidok) adagját elhízott betegnél?', ['Az ideális vagy korrigált testtömeghez', 'A teljes, tényleges testtömeghez', 'A testmagassághoz', 'Az életkorhoz']],
    ['Melyik állítás igaz az aminoglikozid antibiotikumokra?', ['Vízoldékonyak, főleg a sovány testtömegben oszlanak meg', 'Zsíroldékonyak, a zsírszövetben halmozódnak fel', 'Hízást okoznak', 'Csak a zsírmájban bomlanak le']],
    ['Hogyan változik a vesén át történő kiválasztás elhízásban?', ['Kezdetben fokozott, később a vesekárosodás miatt csökken', 'Végig csökkent', 'Végig fokozott', 'Nem változik']],
    ['Mi módosíthatja a máj gyógyszerlebontását elhízásban?', ['A zsírmáj (NAFLD)', 'A túl sok izom', 'A túl sok testvíz', 'A csökkent zsírszövet']],
    ['Melyik gyógyszercsoport okozhat Cushing-szerű képpel járó hízást?', ['Kortikoszteroidok', 'Aminoglikozid antibiotikumok', 'Kumarinszármazékok', 'Vízhajtók']],
  ],
  mc: [
    ['Mely gyógyszerek okozhatnak hízást?', ['*Kortikoszteroidok', '*Inzulin', '*Szulfanilureák', '*Béta-blokkolók', 'Aminoglikozid antibiotikumok', 'Dezmopresszin'], 'Egyes antidepresszánsok és antipszichotikumok is hízást okozhatnak.'],
    ['Hogyan viselkednek a lipofil szerek elhízásban?', ['*Nagyobb a megoszlási térfogatuk', '*Megnyúlik a felezési idejük', '*Elhúzódik a hatásuk', '*Lassan ürülnek ki', 'Rövidebb ideig hatnak']],
  ],
  tf: [
    ['Elhízásban a szervezetben arányosan több a víz és az izom.', 0, 'Sok a zsírszövet, viszonylag kevesebb a víz és az izom.'],
    ['Ha a vízoldékony szert a teljes testtömegre adagoljuk, túladagolás jöhet létre.', 1],
    ['Zsírmájban egyes lebontó folyamatok gyorsulnak, mások lassulnak.', 1],
    ['A benzodiazepinek hatása elhízott betegben elhúzódhat.', 1],
    ['Az adagot minden gyógyszernél a teljes testtömeghez kell igazítani.', 0, 'Szertől függően az ideális, a korrigált vagy a teljes testtömeghez.'],
    ['Az inzulin és a szulfanilureák hízást okozhatnak.', 1],
  ],
  fi: [
    ['A zsíroldékony gyógyszereket szakszóval ___ szereknek nevezzük.', ['lipofil', 'lipophil']],
    ['A nem alkoholos zsírmáj rövidítése: ___.', ['NAFLD']],
    ['Az aminoglikozidok főleg a ___ testtömegben oszlanak meg.', ['sovány', 'zsírmentes']],
  ],
  ma: [
    ['Párosítsd a gyógyszert vagy állapotot azzal, ami elhízásban jellemző rá!', [
      ['Benzodiazepinek', 'a zsírszövetben felhalmozódnak, elhúzódó hatás'],
      ['Aminoglikozid antibiotikumok', 'a sovány testtömegben oszlanak meg'],
      ['Kortikoszteroidok', 'hízást okoznak, Cushing-szerű kép'],
      ['Zsírmáj (NAFLD)', 'megváltozik a máj enzimrendszere'],
    ]],
  ],
  fc: [
    ['Lipofil szerek elhízásban', 'A zsírszövetben felhalmozódnak: megoszlási térfogat és felezési idő nő, elhúzódó hatás (benzodiazepinek, egyes altatók, narkotikumok).'],
    ['Vízoldékony szerek elhízásban', 'A sovány testtömegben oszlanak meg (aminoglikozidok): az ideális vagy korrigált testtömegre adagolunk.'],
    ['Hízást okozó gyógyszerek', 'Kortikoszteroidok, inzulin, szulfanilureák, egyes antidepresszánsok és antipszichotikumok, béta-blokkolók.'],
  ],
});

DZH.add(23, {
  op: ['Ismertesd a jejunális táplálás elveit!', [
    'A jejunumba juttatott tápszer kikerüli a gyomrot, ezért hiányzik a gyomor tároló-, hígító- és adagolófunkciója',
    'Folyamatos adagolás tápláló pumpával; bolusban nem adható, mert hasmenést, görcsöt, dumpingszerű tüneteket okoz',
    'Lassú, fokozatos felépítés: kezdetben 10–20 ml/óra, 12–24 óránként 10–20 ml/órával emelve a 80–120 ml/órás célig',
    'Izoozmoláris tápszer (kb. 300 mOsm/l); csökkent emésztés esetén oligomer, peptid alapú tápszer',
    'Szobahőmérsékletű tápszer, mert a hideg görcsöt, hasmenést okoz',
    'Szigorú higiénia, mert a gyomorsav baktériumölő hatása kiesik: zárt rendszer, a nyitott tápszer legfeljebb 4–8 óráig lóghat, a szereléket naponta cseréljük',
    'A szonda rendszeres átöblítése (4–6 óránként, gyógyszer előtt és után) 20–30 ml vízzel; a gyógyszer lehetőleg folyékony legyen',
    'A beteg félig ülő (30–45°) helyzetben legyen',
    'Monitorozás: hasi panaszok, széklet, folyadékmérleg, vércukor, elektrolitok, testtömeg, a szonda helyzete',
  ]],
  sc: [
    ['Hogyan adagoljuk a tápszert a jejunumba?', ['Folyamatosan, tápláló pumpával', 'Bolusban, fecskendővel', 'Naponta háromszor, nagy adagban', 'Gravitációsan, minél gyorsabban']],
    ['Miért nem adható bolusban a jejunális tápszer?', ['Mert hiányzik a gyomor tároló-, hígító- és adagolófunkciója', 'Mert a szonda túl vastag', 'Mert a jejunum nem szív fel tápanyagot', 'Mert a tápszer megalvadna']],
    ['Mekkora a kezdő adagolási sebesség?', ['10–20 ml/óra', '80–120 ml/óra', '200–250 ml/óra', '500 ml/óra']],
    ['Mekkora a célsebesség?', ['Kb. 80–120 ml/óra', 'Kb. 10–20 ml/óra', 'Kb. 300–400 ml/óra', 'Kb. 1000 ml/óra']],
    ['Milyen ozmolaritású tápszert adunk a jejunumba?', ['Izoozmolárist, kb. 300 mOsm/l', 'Hiperozmolárist, 800 mOsm/l felett', 'Hipoozmolárist, kb. 50 mOsm/l', 'Az ozmolaritás nem számít']],
    ['Miért kell szigorú higiénia jejunális táplálásnál?', ['Mert a gyomorsav baktériumölő hatása kiesik', 'Mert a tápszer gyorsan megalvad', 'Mert a jejunum steril', 'Mert a pumpa érzékeny a szennyeződésre']],
    ['Legfeljebb meddig lóghat a nyitott rendszerű tápszer?', ['4–8 óráig', '24 óráig', '48 óráig', '1 óráig']],
    ['Mivel öblítjük át a szondát?', ['20–30 ml vízzel', '200 ml teával', '5 ml alkohollal', 'Sűrű tápszerrel']],
    ['Milyen helyzetben legyen a beteg táplálás közben?', ['Félig ülő helyzetben, 30–45°-ban', 'Vízszintesen, háton fekve', 'Hason fekve', 'Fejjel lefelé döntve']],
    ['Milyen tápszert adunk, ha az emésztés csökkent?', ['Oligomer, peptid alapú tápszert', 'Hiperozmoláris tápszert', 'Hűtött polimer tápszert', 'Turmixolt házi kosztot']],
  ],
  mc: [
    ['Mit okoz a bolusban adott tápszer a jejunumban?', ['*Hasmenést', '*Görcsöt', '*Dumpingszerű tüneteket', 'Székrekedést', 'Vénagyulladást']],
    ['Mit monitorozunk jejunális táplálás alatt?', ['*Hasi panaszokat, székletet', '*Folyadékmérleget', '*Vércukrot, elektrolitokat', '*Testtömeget, a szonda helyzetét', 'A haskörfogat heti növekedését']],
    ['Mikor kell a szondát átöblíteni?', ['*4–6 óránként', '*Gyógyszerbeadás előtt', '*Gyógyszerbeadás után', 'Csak hetente egyszer', 'Soha, mert felhígítja a tápszert']],
  ],
  tf: [
    ['A jejunális tápszer sebességét 12–24 óránként 10–20 ml/órával emeljük a célmennyiségig.', 1],
    ['A hiperozmoláris tápszer a jejunumban hasmenést okoz.', 1],
    ['A szereléket elég hetente cserélni.', 0, 'Naponta kell cserélni.'],
    ['A gyógyszereket lehetőleg folyékony formában adjuk a szondába.', 1],
    ['A vékony jejunális szonda könnyen elzáródik.', 1],
    ['A jejunális tápszert hűtve adjuk, hogy ne szaporodjanak benne a baktériumok.', 0, 'Szobahőmérsékleten adjuk; a hideg tápszer görcsöt, hasmenést okoz.'],
  ],
  fi: [
    ['A jejunális táplálás kezdő sebessége ___ ml/óra (tartomány).', ['10–20', '10-20']],
    ['Az izoozmoláris tápszer ozmolaritása kb. ___ mOsm/l.', ['300']],
    ['A beteg félig ülő, ___ fokos helyzetben legyen (tartomány).', ['30–45', '30-45']],
  ],
  nu: [
    ['A jejunális táplálást 20 ml/órával kezdjük, és 12 óránként 20 ml/órával emeljük. Hány óra múlva érjük el a 100 ml/órás célsebességet?', 48, 0.5, 'óra', '20-ról 100-ra négy emelés kell (40, 60, 80, 100); 4 × 12 óra = 48 óra.'],
  ],
  fc: [
    ['A jejunális táplálás sebessége', 'Kezdés 10–20 ml/óra; 12–24 óránként +10–20 ml/óra; cél 80–120 ml/óra.'],
    ['A jejunális táplálás elvei', 'Folyamatos pumpás adagolás; lassú felépítés; izoozmoláris, szobahőmérsékletű tápszer; szigorú higiénia; szondaöblítés; félig ülő helyzet; monitorozás.'],
    ['Higiénia jejunális táplálásnál', 'Zárt rendszer; a nyitott tápszer legfeljebb 4–8 óráig lóghat; a szereléket naponta cseréljük.'],
    ['Szondaöblítés', '4–6 óránként, valamint gyógyszer előtt és után, 20–30 ml vízzel.'],
  ],
});

DZH.add(24, {
  op: ['Mit kell tudni a trigliceridekről?', [
    'Szerkezet: egy glicerin molekulához három zsírsav kapcsolódik észterkötéssel (triacil-glicerin); az étkezési zsírok és olajok kb. 95%-a',
    'A zsírsavak lánchossza szerint: hosszú szénláncú (LCT, a leggyakoribb) és közepes szénláncú (MCT, 6–12 szénatom)',
    'Az MCT epesav és lipáz nélkül is felszívódik, közvetlenül a vena portaeba jut – zsírfelszívódási zavarban, cisztás fibrózisban, daganatos betegeknél alkalmazzák',
    'Szerep: a szervezet fő energiaraktára (9,3 kcal/g); lipolíziskor szabad zsírsav és glicerin szabadul fel, a glicerin a glükoneogenezis alapanyaga',
    'Emésztés: epesavas emulgeálás után a hasnyálmirigy lipáza bontja; kilomikronokban a nyirokkeringésbe jutnak',
    'A májban termelt triglicerideket a VLDL szállítja',
    'A szérumérték normálisan 1,7 mmol/l alatt van',
    'Emeli: elhízás, sok kristálycukor és fruktóz, alkohol, telített zsír, diabetes, hypothyreosis; a magas érték atherosclerosis- és pancreatitis-kockázat',
    'Csökkenti: testtömegcsökkentés, a cukor és az alkohol kerülése, rostdús étrend, omega-3 zsírsavak, mozgás',
  ]],
  sc: [
    ['Miből épül fel egy triglicerid?', ['Egy glicerinből és három zsírsavból', 'Három glicerinből és egy zsírsavból', 'Glicerinből, két zsírsavból és foszfátból', 'Koleszterinből és egy zsírsavból']],
    ['Az étkezési zsírok és olajok mekkora részét adják a trigliceridek?', ['Kb. 95%-át', 'Kb. 50%-át', 'Kb. 25%-át', 'Kb. 5%-át']],
    ['Hány szénatomosak az MCT zsírsavai?', ['6–12', '2–4', '14–18', '20–24']],
    ['Mi az MCT különlegessége?', ['Epesav és lipáz nélkül is felszívódik, közvetlenül a vena portaeba jut', 'Csak epével szívódik fel', 'Kilomikronokban jut a nyirokba', 'Nem ad energiát']],
    ['Mi szállítja a bélből felszívódott triglicerideket?', ['Kilomikron', 'VLDL', 'LDL', 'HDL']],
    ['Mi szállítja a májban termelt triglicerideket?', ['VLDL', 'Kilomikron', 'HDL', 'Albumin']],
    ['Mennyi a szérum trigliceridszintjének normálértéke?', ['1,7 mmol/l alatt', '5,6 mmol/l alatt', '3,5 mmol/l alatt', '0,5 mmol/l alatt']],
    ['Melyik enzim bontja a triglicerideket a vékonybélben?', ['A hasnyálmirigy lipáza', 'A pepszin', 'Az amiláz', 'A tripszin']],
    ['Mire használja a szervezet a lipolíziskor felszabaduló glicerint?', ['A glükoneogenezis alapanyaga', 'Ketontest képződik belőle', 'Változatlanul kiürül a vizelettel', 'Fehérje épül belőle']],
    ['Mely akut betegség kockázatát növeli a magas trigliceridszint?', ['A pancreatitisét', 'A diabetes insipidusét', 'A hypothyreosisét', 'A vashiányos anaemiáét']],
  ],
  mc: [
    ['Mi emeli a szérum trigliceridszintjét?', ['*Elhízás', '*Sok kristálycukor és fruktóz', '*Alkohol', '*Diabetes, hypothyreosis', 'Omega-3 zsírsavak', 'Rostdús étrend']],
    ['Mivel csökkenthető a trigliceridszint?', ['*Testtömegcsökkentéssel', '*A cukor és az alkohol kerülésével', '*Omega-3 zsírsavakkal (tengeri hal)', '*Mozgással, rostdús étrenddel', 'Több fruktózzal', 'Több telített zsírral']],
    ['Mikor alkalmaznak MCT-t?', ['*Zsírfelszívódási zavarban', '*Cisztás fibrózisban', '*Daganatos betegek parenterális táplálásában', 'Magas vérnyomásban', 'Urátkő esetén']],
  ],
  tf: [
    ['A trigliceridek a szervezet fő energiaraktárai.', 1],
    ['A trigliceridek emésztéséhez előbb epesavas emulgeálás kell.', 1],
    ['A felszívódott zsírsavak a bélhámsejtben újra trigliceriddé alakulnak, és kilomikronokban a nyirokkeringésbe jutnak.', 1],
    ['A magas trigliceridszint a metabolikus szindróma egyik eleme.', 1],
    ['Az MCT felszívódásához epesav és hasnyálmirigy-lipáz nélkülözhetetlen.', 0, 'Az MCT ezek nélkül is felszívódik, közvetlenül a vena portaeba.'],
    ['Az omega-3 zsírsavak emelik a trigliceridszintet.', 0, 'Csökkentik.'],
    ['Egy trigliceridben a glicerinhez két zsírsav kapcsolódik.', 0, 'Három zsírsav kapcsolódik, észterkötéssel.'],
  ],
  fi: [
    ['A triglicerid egy glicerinből és ___ zsírsavból áll.', ['három', '3']],
    ['A közepes szénláncú trigliceridek rövidítése: ___.', ['MCT']],
    ['A bélből a trigliceridek ___ jutnak a nyirokkeringésbe.', ['kilomikronokban', 'kilomikronban', 'kilomikronok', 'kilomikron', 'chylomikronokban']],
    ['A májban termelt triglicerideket a ___ szállítja.', ['VLDL']],
  ],
  ma: [
    ['Párosítsd a lipoproteint a feladatával!', [
      ['Kilomikron', 'a bélből szállítja a triglicerideket a nyirokba'],
      ['VLDL', 'a májban termelt triglicerideket szállítja'],
      ['HDL', 'a koleszterint az erekből a májba viszi vissza'],
      ['LDL', 'emelkedése érelmeszesedéshez vezet'],
    ]],
  ],
  fc: [
    ['A triglicerid szerkezete', 'Glicerin + három zsírsav, észterkötéssel (triacil-glicerin). Az étkezési zsírok kb. 95%-a.'],
    ['MCT', 'Közepes szénláncú triglicerid (6–12 szénatom): epesav és lipáz nélkül felszívódik, közvetlenül a vena portaeba. Zsírfelszívódási zavarban, cisztás fibrózisban, daganatos betegeknél.'],
    ['A trigliceridek szállítása', 'A bélből kilomikron (nyirok), a májból VLDL.'],
    ['A trigliceridszint normálértéke és emelői', '1,7 mmol/l alatt. Emeli: elhízás, cukor, fruktóz, alkohol, telített zsír, diabetes, hypothyreosis.'],
  ],
});

DZH.add(25, {
  op: ['Jellemezd a hypothyreosis diétáját!', [
    'A diéta célja a testtömeg és az emelkedett koleszterinszint csökkentése, a székrekedés rendezése, a jódhiány megelőzése (az alapterápia a hormonpótlás)',
    'Energiaszegény: 20–25 kcal/ttkg – a lassult anyagcseréhez igazodik',
    'Telített zsírsavakban szegény, normál koleszterintartalmú (300 mg/nap)',
    'Koleszterinszegény diéta csak akkor kell, ha a hormonpótlás nem normalizálja a koleszterinszintet',
    'Vitaminokban gazdag és rostdús (a székrekedés ellen)',
    'Elegendő jódot tartalmaz: jódozott só, tengeri hal, kagyló',
    'Kerülendők a goitrogén zöldségek nyersen (káposzta, kelkáposzta, kelbimbó, retek, repce, szója), valamint a fluorid és a nitrát',
    'Főzéssel a goitrogén anyagok nagy része elillan',
  ]],
  sc: [
    ['Mennyi a hypothyreosis diétájának energiatartalma?', ['20–25 kcal/ttkg', '25–30 kcal/ttkg', '35–40 kcal/ttkg', '40–50 kcal/ttkg']],
    ['Mennyi koleszterint tartalmaz naponta a hypothyreosis étrendje?', ['300 mg-ot, vagyis normál mennyiséget', 'Legfeljebb 100 mg-ot', '600 mg-ot', 'Semennyit, koleszterinmentes']],
    ['Mikor kell koleszterinszegény diéta hypothyreosisban?', ['Ha a hormonpótlás nem normalizálja a koleszterinszintet', 'Minden betegnél, azonnal', 'Soha', 'Csak túlsúlyos betegnél']],
    ['Mi a hypothyreosis alapterápiája?', ['A hormonpótlás; a diéta ezt egészíti ki', 'Kizárólag a diéta', 'A folyadékmegszorítás', 'A jódmentes étrend']],
    ['Mihez igazodik a hypothyreosis étrendje?', ['A lassult anyagcseréhez', 'A felgyorsult anyagcseréhez', 'A fokozott folyadékvesztéshez', 'A fokozott fehérjebontáshoz']],
  ],
  mc: [
    ['Mi a hypothyreosis diétájának célja?', ['*A testtömeg csökkentése', '*Az emelkedett koleszterinszint csökkentése', '*A székrekedés rendezése', '*A jódhiány megelőzése', 'A vércukorszint emelése']],
    ['Mely jellemzők igazak az étrendre?', ['*Energiaszegény', '*Telített zsírsavakban szegény', '*Rostdús', '*Vitaminokban gazdag', 'Jódmentes', 'Rostszegény']],
  ],
  tf: [
    ['A hypothyreosis étrendje energiadús, mert a beteg fogy.', 0, 'Energiaszegény (20–25 kcal/ttkg), mert a beteg hajlamos a hízásra.'],
    ['Az étrend koleszterintartalma normál, napi 300 mg.', 1],
    ['A diéta mellett az alapterápia a hormonpótlás.', 1],
    ['A goitrogén zöldségeket főleg nyersen kell kerülni.', 1],
    ['A hypothyreosis étrendje jódszegény.', 0, 'Elegendő jódot kell tartalmaznia: jódozott só, tengeri hal, kagyló.'],
  ],
  fi: [
    ['A hypothyreosis étrendjének energiatartalma ___ kcal/ttkg (tartomány).', ['20–25', '20-25']],
    ['Az étrend napi koleszterintartalma ___ mg.', ['300']],
  ],
  nu: [
    ['Mennyi egy 80 kg-os hypothyreosisos beteg napi energiaszükséglete 25 kcal/ttkg-mal számolva?', 2000, 5, 'kcal', '80 kg × 25 kcal/ttkg = 2000 kcal.'],
  ],
  fc: [
    ['A hypothyreosis diétájának energiatartalma', '20–25 kcal/ttkg, vagyis energiaszegény.'],
    ['Koleszterin a hypothyreosis étrendjében', 'Normál, 300 mg/nap. Koleszterinszegény diéta csak akkor, ha a hormonpótlás nem normalizálja a koleszterinszintet.'],
    ['Jódszükséglet a diasor szerint', 'Felnőttnek kb. 50–75 µg naponta. Források: jódozott só, tengeri hal, kagyló.'],
  ],
});
