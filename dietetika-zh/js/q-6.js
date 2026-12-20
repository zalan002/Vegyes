// 26–30. tétel

DZH.add(26, {
  op: ['Mit okoz a tápszer magas koncentrációja?', [
    'A túl tömény (túl kevés vízzel kevert, nagy energiasűrűségű) tápszer hiperozmoláris',
    'A bélbe jutva ozmotikus úton vizet szív a bél üregébe a szövetekből és a keringésből',
    'Ozmotikus hasmenést okoz – ez a szondatáplálás leggyakoribb szövődménye',
    'Hasi görcs, puffadás, teltségérzet, hányinger, hányás (a gyomorürülés lassul, nő az aspiráció veszélye)',
    'Dumpingszerű tünetek: verejtékezés, szapora pulzus, gyengeség – főleg közvetlenül a vékonybélbe adva',
    'Kiszáradás, hypernatraemia, a vér hiperozmolaritása, hiperglikémia; vesebetegnél a fehérje- és elektrolitterhelés is káros',
    'A szonda könnyebben elzáródik',
    'Megelőzés: előírt hígítás, a koncentráció és a sebesség fokozatos emelése, izoozmoláris tápszer, kiegészítő vízbevitel',
  ]],
  sc: [
    ['Mit okoz leggyakrabban a túl tömény tápszer?', ['Ozmotikus hasmenést', 'Székrekedést', 'Vénagyulladást', 'Alacsony vércukorszintet']],
    ['Mi a tömény tápszer okozta hasmenés mechanizmusa?', ['A tápszer ozmotikus úton vizet szív a bél üregébe', 'A tápszer bénítja a bélmozgást', 'A tápszer fertőzést okoz', 'A tápszer savanyítja a béltartalmat']],
    ['Mi a szondatáplálás leggyakoribb szövődménye?', ['A hasmenés', 'A székrekedés', 'A láz', 'A magas vérnyomás']],
    ['Hogyan előzhető meg a tömény tápszer okozta panasz?', ['Előírt hígítással, fokozatos emeléssel, kiegészítő vízbevitellel', 'Még töményebb tápszerrel', 'Gyorsabb adagolással', 'Hűtött tápszerrel']],
    ['Miért nő az aspiráció veszélye tömény tápszernél?', ['Mert lassul a gyomorürülés, hányinger és hányás léphet fel', 'Mert a beteg többet köhög', 'Mert a szonda kicsúszik', 'Mert csökken a nyáltermelés']],
    ['Milyen nátriumeltérés alakulhat ki tömény tápszer mellett?', ['Hypernatraemia', 'Hyponatraemia', 'A nátriumszint nem változhat', 'Nátriumhiányos görcs']],
  ],
  mc: [
    ['Melyek a tömény tápszer következményei?', ['*Ozmotikus hasmenés', '*Hasi görcs, puffadás, hányinger', '*Kiszáradás, hypernatraemia', '*Hiperglikémia', 'Hyponatraemia', 'Székrekedés']],
    ['Melyek a dumpingszerű tünetek?', ['*Verejtékezés', '*Szapora pulzus', '*Gyengeség', 'Láz', 'Lassú pulzus']],
  ],
  tf: [
    ['A túl kevés vízzel kevert tápszer hiperozmoláris.', 1],
    ['A tömény tápszertől a beteg kiszáradhat.', 1, 'A tápszer vizet von el a szövetekből és a keringésből a bél üregébe.'],
    ['A dumpingszerű tünetek főleg akkor jelentkeznek, ha a tömény tápszert közvetlenül a vékonybélbe adjuk.', 1],
    ['Vesebetegnél a tömény tápszer a fehérje- és elektrolitterhelés miatt is káros.', 1],
    ['Tömény tápszer mellett nincs szükség kiegészítő vízbevitelre.', 0, 'Megfelelő kiegészítő vízbevitel kell.'],
    ['A tömény tápszertől a szonda ritkábban záródik el.', 0, 'Könnyebben elzáródik.'],
  ],
  fi: [
    ['A túl tömény tápszer ___ hasmenést okoz.', ['ozmotikus']],
    ['A kiszáradás szakszava: ___.', ['dehidráció', 'dehidratáció', 'dehydratio', 'exsiccosis', 'exszikkózis']],
    ['A magas szérum-nátriumszint szakszava: ___.', ['hypernatraemia', 'hipernatrémia', 'hypernatremia', 'hipernatraemia']],
  ],
  ma: [
    ['Párosítsd a szondatáplálás hibáját a következményével!', [
      ['Hideg tápszer', 'fokozott perisztaltika, hasi görcs'],
      ['Túl tömény tápszer', 'ozmotikus hasmenés, kiszáradás'],
      ['Bolus a jejunumba', 'dumpingszerű tünetek'],
      ['Elmaradt szondaöblítés', 'a szonda elzáródik'],
      ['Hanyag higiénia', 'fertőzés, mert nincs gyomorsavas védelem'],
    ]],
  ],
  fc: [
    ['A tömény tápszer hatása', 'Hiperozmoláris: vizet szív a bélbe → ozmotikus hasmenés, görcs, puffadás, hányás, dumpingszerű tünetek, kiszáradás, hypernatraemia, hiperglikémia.'],
    ['A tömény tápszer okozta panaszok megelőzése', 'Előírt hígítás; a koncentráció és a sebesség fokozatos emelése; izoozmoláris tápszer; kiegészítő vízbevitel.'],
  ],
});

DZH.add(27, {
  op: ['Mi az összefüggés a szeptikus állapot és az alapanyagcsere között?', [
    'A szepszis hipermetabolikus és hiperkatabolikus állapot',
    'A stresszhormonok (kortizol, adrenalin, glukagon) és a gyulladásos citokinek hatására jelentősen nő az alapanyagcsere',
    'A kalóriaigény kb. 50%-kal nő; a Harris–Benedict-értéket 1,2–1,8-as korrekciós faktorral szorozzuk; a láz fokonként +13%',
    'Fokozott izomfehérje-lebontás, negatív nitrogénegyenleg, fokozott glükoneogenezis és lipolízis',
    'Stresszhiperglikémia és inzulinrezisztencia',
    'A katabolizmust a táplálás csak mérsékelni tudja, megállítani nem',
    'Következmény: gyors izom- és testtömegvesztés, malnutríció, rossz sebgyógyulás, gyengülő immunválasz',
    'Dietoterápia: energia- és fehérjedús táplálás (fehérje 1,2–2 g/ttkg), lehetőleg korai enterális úton, ha nem megy, parenterálisan',
    'Szoros vércukor-ellenőrzés, bőséges folyadék, vitaminok, nyomelemek; a túltáplálás is káros',
  ]],
  sc: [
    ['Milyen anyagcsere-állapot a szepszis?', ['Hipermetabolikus és hiperkatabolikus', 'Hipometabolikus', 'Anabolikus', 'Az anyagcsere nem változik']],
    ['Mekkora korrekciós faktorral szorozzuk az alapanyagcserét szepszisben?', ['1,2–1,8', '0,8–1,0', '1,0–1,1', '2,5–3,0']],
    ['A diasor szerint mennyivel nő a kalóriaigény súlyos szepszisben és politraumában?', ['Kb. 50%-kal', 'Kb. 5%-kal', 'Kb. 13%-kal', 'Kb. 200%-kal']],
    ['Mennyi fehérjét adunk a szeptikus betegnek?', ['1,2–2 g/ttkg', '0,5–0,6 g/ttkg', '0,8 g/ttkg', '3–4 g/ttkg']],
    ['Melyik táplálási út az elsődleges szepszisben?', ['A korai enterális táplálás', 'Az azonnali teljes parenterális táplálás', 'A koplaltatás infúzió mellett', 'Csak szájon át adott folyadék']],
    ['Meg tudja-e állítani a táplálás a katabolizmust szepszisben?', ['Nem, csak mérsékelni tudja', 'Igen, teljesen megállítja', 'Igen, ha fehérjementes', 'A táplálás fokozza a katabolizmust']],
  ],
  mc: [
    ['Mely anyagcsere-változások jellemzők szepszisben?', ['*Fokozott izomfehérje-lebontás', '*Negatív nitrogénegyenleg', '*Stresszhiperglikémia, inzulinrezisztencia', '*Fokozott lipolízis és glükoneogenezis', 'Csökkent energiafelhasználás', 'Pozitív nitrogénegyenleg']],
    ['Mi növeli az energiafelhasználást szepszisben?', ['*Kortizol', '*Adrenalin', '*Glukagon', '*Gyulladásos citokinek', 'Inzulin']],
  ],
  tf: [
    ['Szepszisben az alapanyagcsere csökken, mert a beteg fekszik.', 0, 'Jelentősen nő: hipermetabolikus állapot.'],
    ['A láz 37 °C felett fokonként 13%-kal növeli az energiaigényt.', 1],
    ['Szepszisben a túltáplálás is káros: hiperglikémiát és zsírmájat okozhat.', 1],
    ['A szeptikus beteg étrendje energia- és fehérjeszegény.', 0, 'Energia- és fehérjedús táplálás kell.'],
    ['Szepszisben a vércukrot szorosan ellenőrizni kell.', 1],
    ['Szepszisben a cink és a szelén pótlására is figyelni kell.', 1],
    ['Ha az enterális táplálás nem lehetséges, parenterálisan táplálunk.', 1],
  ],
  fi: [
    ['A szepszis hipermetabolikus és ___ állapot.', ['hiperkatabolikus', 'katabolikus']],
    ['Szepszisben a Harris–Benedict-értéket ___-as faktorral szorozzuk (tartomány).', ['1,2–1,8', '1.2-1.8']],
    ['A stressz okozta magas vércukor neve: ___.', ['stresszhiperglikémia', 'stressz-hiperglikémia', 'stressz hiperglikémia', 'hiperglikémia']],
  ],
  nu: [
    ['Egy szeptikus beteg Harris–Benedict-képlettel számolt alapanyagcseréje 1600 kcal. Mennyi az energiaszükséglete 1,5-ös korrekciós faktorral?', 2400, 5, 'kcal', '1600 kcal × 1,5 = 2400 kcal.'],
    ['Mennyi egy 70 kg-os szeptikus beteg napi fehérjeigénye 1,5 g/ttkg-mal számolva?', 105, 0.5, 'g', '70 kg × 1,5 g/ttkg = 105 g fehérje.'],
  ],
  fc: [
    ['Anyagcsere szepszisben', 'Hipermetabolikus és hiperkatabolikus: izomfehérje-bontás, negatív nitrogénegyenleg, fokozott glükoneogenezis és lipolízis, stresszhiperglikémia, inzulinrezisztencia.'],
    ['Szepszis: számok', 'Korrekciós faktor 1,2–1,8; kalóriaigény kb. +50%; láz +13%/fok; fehérje 1,2–2 g/ttkg.'],
    ['Dietoterápia szepszisben', 'Energia- és fehérjedús, korai enterális (ha nem megy, parenterális); szoros vércukor-ellenőrzés; folyadék, vitaminok, cink, szelén. A túltáplálás is káros.'],
  ],
});

DZH.add(28, {
  op: ['Mi a kapcsolat a transz zsírsavak és a HDL között?', [
    'A transz zsírsav olyan telítetlen zsírsav, amelyben a kettős kötés transz-helyzetű (a természetes növényi olajokban cisz-helyzetű)',
    'Főleg a növényi olajok részleges hidrogénezésekor (keményítésekor) keletkezik; kis mennyiségben a kérődzők húsában, tejében is van; ismételt, magas hőfokú olajsütéskor is képződik',
    'Források: régi típusú margarinok, sütőzsiradékok, kekszek, nápolyi, fánk, olajban sült gyorsételek, chips, popcorn',
    'Csökkentik a HDL-koleszterint, a „jó” koleszterint, amely a koleszterint az erekből a májba szállítja vissza',
    'Egyidejűleg emelik az LDL-koleszterint és a trigliceridszintet',
    'Ez kettős hatás: a telített zsírok csak az LDL-t emelik',
    'Kifejezetten növelik az érelmeszesedés, a szívinfarktus és a stroke kockázatát; fokozzák a gyulladást és az inzulinrezisztenciát',
    'Szabályozás: az EU-ban legfeljebb 2 g ipari transz zsírsav lehet 100 g zsírban; a bevitel maradjon az energia 1%-a alatt',
  ]],
  sc: [
    ['Hogyan hatnak a transz zsírsavak a HDL-koleszterinre?', ['Csökkentik', 'Emelik', 'Nem befolyásolják', 'Csak az LDL-t csökkentik']],
    ['Miben különbözik a transz zsírsavak hatása a telített zsírokétól?', ['A transz zsírsavak a HDL-t is csökkentik, a telített zsírok csak az LDL-t emelik', 'A transz zsírsavak csak az LDL-t emelik, a telített zsírok a HDL-t is csökkentik', 'Nincs különbség a hatásukban', 'A transz zsírsavak emelik a HDL-t']],
    ['Hogyan keletkeznek főként a transz zsírsavak?', ['A növényi olajok részleges hidrogénezésekor', 'Az állati zsírok kiolvasztásakor', 'A hidegen sajtoláskor', 'A tej erjedésekor']],
    ['Mennyi lehet az EU-ban az élelmiszerek ipari transzzsírsav-tartalma?', ['Legfeljebb 2 g / 100 g zsír', 'Legfeljebb 10 g / 100 g zsír', 'Legfeljebb 0,2 g / 100 g zsír', 'Legfeljebb 20 g / 100 g zsír']],
    ['Mennyi legyen legfeljebb a transz zsírsavak bevitele?', ['Az energia 1%-a alatt', 'Az energia 10%-a alatt', 'Az energia 5%-a', 'Az energia 30%-a']],
    ['Mi a HDL feladata?', ['A koleszterint az erekből a májba szállítja vissza', 'A koleszterint a májból az erek falába szállítja', 'A triglicerideket a bélből a nyirokba szállítja', 'A zsírsavakat az izmokba szállítja']],
    ['Hol fordulnak elő természetesen, kis mennyiségben transz zsírsavak?', ['A kérődzők húsában és tejében', 'A tengeri halakban', 'Az olívaolajban', 'A diófélékben']],
  ],
  mc: [
    ['Melyek a transz zsírsavak hatásai?', ['*A HDL csökken', '*Az LDL nő', '*A trigliceridszint nő', '*Fokozódik a gyulladás és az inzulinrezisztencia', 'A HDL nő', 'Az LDL csökken']],
    ['Melyek a transz zsírsavak forrásai?', ['*Régi típusú margarinok, sütőzsiradékok', '*Kekszek, nápolyi, fánk', '*Olajban sült gyorsételek, chips', 'Tengeri hal', 'Olívaolaj']],
    ['Mely betegségek kockázatát növelik?', ['*Érelmeszesedés', '*Szívinfarktus', '*Stroke', 'Vashiányos anaemia', 'Diabetes insipidus']],
  ],
  tf: [
    ['A transz zsírsavak telített zsírsavak.', 0, 'Telítetlen zsírsavak, transz-helyzetű kettős kötéssel.'],
    ['Magas hőmérsékletű, ismételt olajsütéskor transz zsírsavak képződnek.', 1],
    ['A transz zsírsavak a vérzsírok szempontjából a legkedvezőtlenebb zsírsavak.', 1],
    ['A HDL az úgynevezett „rossz” koleszterin.', 0, 'A HDL a „jó”, az LDL a „rossz” koleszterin.'],
    ['A transz zsírsavak a trigliceridszintet is emelik.', 1],
    ['A természetes növényi olajokban a kettős kötés transz-helyzetű.', 0, 'Cisz-helyzetű; a transz forma a hidrogénezéskor keletkezik.'],
  ],
  fi: [
    ['A transz zsírsavak főleg a növényi olajok részleges ___ során keletkeznek.', ['hidrogénezése', 'hidrogénezés', 'hidrogénezésekor', 'keményítése', 'keményítés']],
    ['Az EU-ban az ipari transzzsírsav-tartalom legfeljebb ___ g lehet 100 g zsírban.', ['2']],
    ['A természetes növényi olajokban a kettős kötés ___-helyzetű.', ['cisz', 'cis']],
  ],
  nu: [
    ['Egy 2000 kcal-os étrendben a transz zsírsavak az energia 1%-a alatt maradjanak. Ez kevesebb mint hány gramm? (1 g zsír = 9,3 kcal; egy tizedesre)', 2.2, 0.15, 'g', '2000 × 0,01 = 20 kcal; 20 / 9,3 ≈ 2,2 g.'],
  ],
  fc: [
    ['Transz zsírsavak és a vérzsírok', 'HDL csökken, LDL nő, triglicerid nő. Kettős hatás: a telített zsír csak az LDL-t emeli. Következmény: érelmeszesedés, infarktus, stroke.'],
    ['A transz zsírsavak keletkezése', 'A növényi olajok részleges hidrogénezése; természetesen a kérődzők húsában, tejében; ismételt, magas hőfokú olajsütés.'],
    ['A transz zsírsavak szabályozása', 'EU: legfeljebb 2 g / 100 g zsír. A bevitel az energia 1%-a alatt maradjon.'],
  ],
});

DZH.add(29, {
  op: ['Mit kell tudni az esszenciális zsírsavakról?', [
    'Többszörösen telítetlen zsírsavak, amelyeket a szervezet nem tud előállítani (hiányzik a megfelelő deszaturáz enzim), ezért táplálékkal kell bevinni őket',
    'Linolsav (omega-6): napraforgó-, kukoricacsíra-, szójaolaj, olajos magvak; az energia kb. 5%-a',
    'Alfa-linolénsav (omega-3): lenmag, lenmagolaj, repceolaj, dió, chiamag; az energia 1–2%-a',
    'Hosszú szénláncú származékaik: arachidonsav (omega-6), EPA és DHA (omega-3); az átalakulás lassú, ezért kell tengeri hal hetente 1–2 alkalommal',
    'A sejtmembránok építőkövei; nélkülözhetetlenek az agy, az idegrendszer és a szem ideghártyájának fejlődéséhez',
    'Az eikozanoidok (prosztaglandinok, leukotriének) kiindulási anyagai: gyulladás, véralvadás, érfal szabályozása',
    'Az omega-3 zsírsavak csökkentik a trigliceridszintet és a trombózishajlamot, gyulladáscsökkentők',
    'Hiányuk: száraz, hámló bőrgyulladás, hajhullás, rossz sebgyógyulás, növekedési zavar, csökkent immunitás',
    'Zsírszegény étrendben is a zsiradék fele esszenciális zsírsav legyen; az omega-6 : omega-3 arány ideálisan kb. 5:1',
  ]],
  sc: [
    ['Miért esszenciális a linolsav és az alfa-linolénsav?', ['Mert a szervezet nem tudja előállítani őket', 'Mert sok energiát adnak', 'Mert csak állati eredetű ételekben vannak', 'Mert a bélflóra termeli őket']],
    ['Melyik az omega-6 esszenciális zsírsav?', ['Linolsav', 'Alfa-linolénsav', 'Olajsav', 'Palmitinsav']],
    ['Melyik az omega-3 esszenciális zsírsav?', ['Alfa-linolénsav', 'Linolsav', 'Olajsav', 'Sztearinsav']],
    ['Mennyi a linolsav ajánlott bevitele?', ['Kb. az energia 5%-a', 'Kb. az energia 1–2%-a', 'Kb. az energia 15%-a', 'Kb. az energia 30%-a']],
    ['Mennyi az alfa-linolénsav ajánlott bevitele?', ['Az energia 1–2%-a', 'Az energia 5%-a', 'Az energia 10%-a', 'Az energia 20%-a']],
    ['Mi az ideális omega-6 : omega-3 arány?', ['Kb. 5:1', 'Kb. 1:5', 'Kb. 20:1', 'Kb. 1:1']],
    ['Mi az EPA és a DHA közvetlen forrása?', ['A tengeri halak', 'A napraforgóolaj', 'A sertészsír', 'A tej']],
    ['Melyik hosszú szénláncú származék képződik a linolsavból?', ['Arachidonsav', 'EPA', 'DHA', 'Olajsav']],
  ],
  mc: [
    ['Melyek az alfa-linolénsav forrásai?', ['*Lenmag, lenmagolaj', '*Repceolaj', '*Dió', '*Chiamag', 'Kókuszzsír', 'Vaj']],
    ['Melyek a linolsav forrásai?', ['*Napraforgóolaj', '*Kukoricacsíra-olaj', '*Szójaolaj', 'Kókuszzsír', 'Vaj']],
    ['Melyek az esszenciális zsírsavak hiányának tünetei?', ['*Száraz, hámló bőrgyulladás', '*Hajhullás', '*Rossz sebgyógyulás', '*Növekedési zavar', 'Magas vérnyomás']],
    ['Melyek az omega-3 zsírsavak hatásai?', ['*Csökkentik a trigliceridszintet', '*Csökkentik a trombózishajlamot', '*Gyulladáscsökkentők', '*Terhességben csökkentik a koraszülés kockázatát', 'Emelik a trigliceridszintet']],
  ],
  tf: [
    ['Az esszenciális zsírsavak többszörösen telítetlen zsírsavak.', 1],
    ['Az alfa-linolénsav gyorsan és hatékonyan alakul EPA-vá és DHA-vá.', 0, 'Az átalakulás lassú, ezért kell tengeri hal hetente 1–2 alkalommal.'],
    ['Az eikozanoidok (prosztaglandinok, leukotriének) esszenciális zsírsavakból képződnek.', 1],
    ['Zsírszegény étrendben is a bevitt zsiradék felének esszenciális zsírsavakat kell tartalmaznia.', 1],
    ['Az esszenciális zsírsavak nélkülözhetetlenek az agy és a szem ideghártyájának fejlődéséhez.', 1],
    ['A linolsav omega-3, az alfa-linolénsav omega-6 zsírsav.', 0, 'Fordítva: a linolsav omega-6, az alfa-linolénsav omega-3.'],
  ],
  fi: [
    ['Az omega-6 esszenciális zsírsav neve: ___.', ['linolsav', 'linol sav']],
    ['Az omega-3 esszenciális zsírsav neve: ___.', ['alfa-linolénsav', 'alfa linolénsav', 'α-linolénsav', 'alfalinolénsav', 'linolénsav']],
    ['Az esszenciális zsírsavakat a szervezet a hiányzó ___ enzim miatt nem tudja előállítani.', ['deszaturáz', 'desaturase']],
    ['Az ideális omega-6 : omega-3 arány kb. ___ : 1.', ['5']],
  ],
  ma: [
    ['Párosítsd a zsírsavat a típusával!', [
      ['Linolsav', 'omega-6, esszenciális'],
      ['Alfa-linolénsav', 'omega-3, esszenciális'],
      ['Olajsav', 'omega-9, egyszeresen telítetlen'],
      ['Palmitinsav', 'telített zsírsav'],
    ]],
  ],
  fc: [
    ['A két esszenciális zsírsav', 'Linolsav (omega-6, C18:2) és alfa-linolénsav (omega-3, C18:3).'],
    ['Az esszenciális zsírsavak hosszú láncú származékai', 'Linolsav → arachidonsav. Alfa-linolénsav → EPA, DHA. Az átalakulás lassú, ezért tengeri hal hetente 1–2 alkalommal.'],
    ['Az esszenciális zsírsavak ajánlott bevitele', 'Linolsav: az energia kb. 5%-a. Alfa-linolénsav: 1–2%. Omega-6 : omega-3 ≈ 5:1.'],
    ['Az esszenciális zsírsavak hiánytünetei', 'Száraz, hámló bőrgyulladás, hajhullás, rossz sebgyógyulás, növekedési zavar, csökkent immunitás.'],
  ],
});

DZH.add(30, {
  op: ['Mit kell tudni a nem esszenciális zsírsavakról?', [
    'A szervezet maga is elő tudja állítani őket (szénhidrátból, fehérjéből – főleg a májban és a zsírszövetben), ezért a bevitelük nem létfontosságú',
    'Telített zsírsavak (nincs bennük kettős kötés): palmitinsav, sztearinsav, mirisztinsav, laurinsav',
    'A telített zsírsavak forrásai: állati zsírok (zsír, szalonna, vaj, tejszín, zsíros húsok, sajtok), kókusz- és pálmaolaj; szobahőmérsékleten többnyire szilárdak',
    'Túlzott bevitelük emeli az LDL-koleszterint, érelmeszesedéshez vezet; ajánlás: az energia 10%-a alatt',
    'Egyszeresen telítetlen zsírsav az olajsav (omega-9): olívaolaj, repceolaj, avokádó, mogyoró, mandula',
    'Az olajsav csökkenti az LDL-t, a HDL-t nem – a mediterrán étrend alapja; ajánlás: az energia 10–15%-a',
    'Ide tartoznak a közepes szénláncú zsírsavak (MCT) is',
    'Lipogenezis: a felesleges energiát (pl. sok szénhidrátot) a szervezet zsírsavvá alakítja, és trigliceridként raktározza',
  ]],
  sc: [
    ['Mit jelent, hogy egy zsírsav nem esszenciális?', ['A szervezet maga is elő tudja állítani', 'A szervezetnek nincs rá szüksége', 'Csak növényekben fordul elő', 'Nem ad energiát']],
    ['Melyik egyszeresen telítetlen (omega-9) zsírsav?', ['Olajsav', 'Linolsav', 'Palmitinsav', 'Alfa-linolénsav']],
    ['Mennyi lehet legfeljebb a telített zsírsavak bevitele?', ['Az energia 10%-a alatt', 'Az energia 30%-a', 'Az energia 1%-a alatt', 'Az energia 20–25%-a']],
    ['Mennyi az egyszeresen telítetlen zsírsavak ajánlott bevitele?', ['Az energia 10–15%-a', 'Az energia 1–2%-a', 'Az energia 5%-a', 'Az energia 30%-a']],
    ['Hogyan hat az olajsav a vérzsírokra?', ['Csökkenti az LDL-t, a HDL-t nem csökkenti', 'Emeli az LDL-t', 'Csökkenti a HDL-t', 'Nincs hatása a vérzsírokra']],
    ['Mit okoz a telített zsírsavak túlzott bevitele?', ['Emeli az LDL-koleszterint, érelmeszesedéshez vezet', 'Csökkenti az LDL-koleszterint', 'Emeli a HDL-koleszterint', 'Csökkenti a trigliceridszintet']],
    ['Mi a lipogenezis?', ['A felesleges energia zsírsavvá alakítása és trigliceridként való raktározása', 'A zsírok lebontása energiává', 'Glükóz képzése aminosavakból', 'Ketontestek képzése a májban']],
    ['Melyik növényi zsiradék gazdag telített zsírsavakban?', ['Kókusz- és pálmaolaj', 'Olívaolaj', 'Repceolaj', 'Lenmagolaj']],
  ],
  mc: [
    ['Melyek telített zsírsavak?', ['*Palmitinsav', '*Sztearinsav', '*Mirisztinsav', '*Laurinsav', 'Olajsav', 'Linolsav']],
    ['Melyek az olajsav forrásai?', ['*Olívaolaj', '*Repceolaj', '*Avokádó', '*Mogyoró, mandula', 'Szalonna', 'Kókuszzsír']],
    ['Melyek a telített zsírsavak forrásai?', ['*Vaj, tejszín', '*Szalonna, zsír', '*Zsíros húsok, sajtok', '*Kókusz- és pálmaolaj', 'Olívaolaj', 'Lenmag']],
  ],
  tf: [
    ['A telített zsírsavakban nincs kettős kötés.', 1],
    ['A telített zsírok szobahőmérsékleten többnyire folyékonyak.', 0, 'Többnyire szilárdak.'],
    ['Az olajsav a mediterrán étrend alapja.', 1],
    ['A nem esszenciális zsírsavakat a szervezet csak táplálékból tudja fedezni.', 0, 'Maga is elő tudja állítani őket szénhidrátból és fehérjéből.'],
    ['A közepes szénláncú zsírsavak (MCT) a nem esszenciális zsírsavak közé tartoznak.', 1],
    ['Egészséges étrendben a telített zsírok bevitelét csökkenteni, a telítetlenekét növelni kell.', 1],
  ],
  fi: [
    ['Az olajsav omega-___ zsírsav.', ['9']],
    ['A felesleges energia zsírsavvá alakítását és raktározását ___ nevezzük.', ['lipogenezisnek', 'lipogenezis', 'lipogenesis']],
    ['A telített zsírsavak bevitele az energia ___ %-a alatt maradjon.', ['10']],
  ],
  nu: [
    ['Egy 2000 kcal-os étrendben a telített zsírsavak legfeljebb az energia 10%-át adhatják. Ez legfeljebb hány gramm? (1 g zsír = 9,3 kcal; egy tizedesre)', 21.5, 0.6, 'g', '2000 × 0,10 = 200 kcal; 200 / 9,3 ≈ 21,5 g.'],
  ],
  ma: [
    ['Párosítsd a zsírsavat a jellemző forrásával!', [
      ['Linolsav', 'napraforgóolaj, kukoricacsíra-olaj'],
      ['Alfa-linolénsav', 'lenmag, dió, chiamag'],
      ['Olajsav', 'olívaolaj, avokádó'],
      ['EPA, DHA', 'lazac, makréla, hering'],
      ['Telített zsírsavak', 'vaj, szalonna, kókuszolaj'],
    ]],
  ],
  fc: [
    ['Nem esszenciális zsírsavak', 'A szervezet maga előállítja őket (szénhidrátból, fehérjéből; máj, zsírszövet): telített zsírsavak, egyszeresen telítetlen olajsav, MCT.'],
    ['Telített zsírsavak', 'Palmitin-, sztearin-, mirisztin-, laurinsav. Állati zsírok, kókusz- és pálmaolaj. Emelik az LDL-t; az energia 10%-a alatt.'],
    ['Olajsav', 'Omega-9, egyszeresen telítetlen. Olívaolaj, repceolaj, avokádó, mogyoró, mandula. Csökkenti az LDL-t, a HDL-t nem; az energia 10–15%-a.'],
  ],
});
