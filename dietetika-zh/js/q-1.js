// 1–5. tétel

DZH.add(1, {
  op: ['Mik a struktúrfehérjék? Sorold fel a legfontosabbakat és a táplálkozási vonatkozásukat!', [
    'A sejtek és szövetek mechanikai vázát, szilárdságát, rugalmasságát adják',
    'Többnyire fibrilláris (rost alakú), vízben rosszul oldódó fehérjék – szemben a gömb alakú (globuláris) funkcionális fehérjékkel',
    'Kollagén: a szervezet leggyakoribb fehérjéje (bőr, ín, porc, csont, érfal); képződéséhez C-vitamin kell, hiánya skorbut',
    'Elasztin: rugalmasságot ad (érfal, tüdő, bőr)',
    'Keratin: haj, köröm, a bőr szarurétege',
    'Aktin és miozin: az izomrostok fehérjéi; a sejtváz fehérjéi az aktin és a tubulin',
    'Táplálkozás: teljes értékű fehérje, felnőttnek 0,8–1 g/ttkg, az energia 12–15%-a',
    'Éhezésben, katabolikus állapotban az izomfehérjék lebomlanak (negatív nitrogénegyenleg)',
  ]],
  sc: [
    ['Melyik a szervezet leggyakoribb fehérjéje?', ['Kollagén', 'Elasztin', 'Keratin', 'Miozin'], 'A kollagén a bőr, az ín, a porc, a csont és az érfal fő fehérjéje.'],
    ['Melyik vitamin szükséges a kollagén képződéséhez?', ['C-vitamin', 'K-vitamin', 'D-vitamin', 'B12-vitamin'], 'C-vitamin hiányában skorbut alakul ki: rossz sebgyógyulás, ínyvérzés.'],
    ['Mi jellemző a struktúrfehérjék alakjára és oldhatóságára?', ['Rost alakúak (fibrillárisak), vízben rosszul oldódnak', 'Gömb alakúak (globulárisak), vízben jól oldódnak', 'Rost alakúak (fibrillárisak), vízben jól oldódnak', 'Gömb alakúak (globulárisak), vízben rosszul oldódnak'], 'A gömb alakú, jól oldódó fehérjék a funkcionális fehérjék: enzimek, hormonok, hemoglobin.'],
    ['Mennyi az egészséges felnőtt ajánlott napi fehérjebevitele?', ['0,8–1 g/ttkg', '0,3–0,5 g/ttkg', '1,3–1,5 g/ttkg', '2–2,5 g/ttkg'], 'Az 1,3–1,5 g/ttkg a colitis ulcerosa nyugalmi időszakára jellemző, emelt érték.'],
    ['Melyik fehérje adja az érfal, a tüdő és a bőr rugalmasságát?', ['Elasztin', 'Keratin', 'Tubulin', 'Kollagén']],
  ],
  mc: [
    ['Melyek struktúrfehérjék?', ['*Kollagén', '*Elasztin', '*Keratin', 'Hemoglobin', 'Inzulin'], 'A hemoglobin és az inzulin gömb alakú funkcionális fehérje.'],
    ['Mely párosítások helyesek?', ['*Keratin – haj, köröm, a bőr szarurétege', '*Aktin, miozin – izomrostok', '*Kollagén – ín, porc, csont', 'Elasztin – a köröm szilárdsága', 'Tubulin – a vér oxigénszállítása'], 'Az elasztin rugalmasságot ad, a tubulin a sejtváz fehérjéje.'],
  ],
  tf: [
    ['A struktúrfehérjék többnyire gömb alakú, vízben jól oldódó fehérjék.', 0, 'Rost alakúak (fibrillárisak) és vízben rosszul oldódnak.'],
    ['A skorbutban a C-vitamin hiánya miatt zavart a kollagénképzés.', 1, 'Tünetei: rossz sebgyógyulás, ínyvérzés.'],
    ['Éhezésben és katabolikus állapotban az izomfehérjék lebomlanak, a nitrogénegyenleg negatív.', 1],
    ['A felnőtt étrendben a fehérje az energia kb. 30%-át adja.', 0, 'A fehérje 12–15%-ot ad; a 30% a zsír aránya.'],
    ['A haj és a köröm fő fehérjéje az elasztin.', 0, 'A keratin. Az elasztin az érfal, a tüdő és a bőr rugalmasságát adja.'],
    ['A struktúrfehérjék felépítéséhez teljes értékű, esszenciális aminosavakat tartalmazó fehérje kell.', 1],
  ],
  fi: [
    ['A kollagén képződéséhez ___-vitamin szükséges.', ['C', 'c-vitamin', 'aszkorbinsav']],
    ['A haj, a köröm és a bőr szarurétegének fehérjéje a ___.', ['keratin']],
    ['Felnőttnél a fehérje az energiabevitel ___ %-át adja (tartomány).', ['12–15', '12-15']],
  ],
  nu: [
    ['Egy 75 kg-os egészséges felnőtt napi fehérjeszükséglete 0,8 g/ttkg-mal számolva hány gramm?', 60, 0.5, 'g', '75 kg × 0,8 g/ttkg = 60 g fehérje.'],
  ],
  ma: [
    ['Párosítsd a fehérjét a jellemző előfordulásával!', [
      ['Kollagén', 'bőr, ín, porc, csont, érfal'],
      ['Elasztin', 'az érfal és a tüdő rugalmassága'],
      ['Keratin', 'haj, köröm, szaruréteg'],
      ['Aktin, miozin', 'izomrostok'],
    ]],
  ],
  fc: [
    ['A négy fő struktúrfehérje', 'Kollagén, elasztin, keratin, aktin–miozin (a sejtvázban aktin és tubulin).'],
    ['Felnőtt fehérjeszükséglete', '0,8–1 g/ttkg naponta, az energia 12–15%-a, teljes értékű fehérjéből.'],
    ['Skorbut', 'C-vitamin-hiány → zavart kollagénképzés: rossz sebgyógyulás, ínyvérzés.'],
  ],
});

DZH.add(2, {
  op: ['Ismertesd a zsírok biológiai szerepét!', [
    'Energiaforrás: 1 g zsír kb. 9,3 kcal (39 kJ); az energiaszükséglet kb. 30%-át zsír fedezze',
    'Energiaraktár: trigliceridként a zsírszövetben (kb. 100 000 kcal, a glikogén csak 1500–1700 kcal)',
    'Hőszigetelés és a belső szervek mechanikai védelme (zsírpárna)',
    'A sejtmembránok építőkövei (foszfolipidek, koleszterin), az idegszövet mielinhüvelye',
    'A zsírban oldódó vitaminok (A, D, E, K) oldószere, felszívódásuk feltétele',
    'Az esszenciális zsírsavak (linolsav, alfa-linolénsav) forrása',
    'Hormonok, jelátvivők kiindulási anyaga: koleszterinből szteroidhormonok, D-vitamin, epesavak; esszenciális zsírsavakból eikozanoidok',
    'Teltségérzet, íz; a zsírszegény étrend csak rövid ideig alkalmazható (hiányállapotok)',
  ]],
  sc: [
    ['Mennyi energiát szolgáltat 1 g zsír?', ['Kb. 9,3 kcal (39 kJ)', 'Kb. 4,1 kcal (17 kJ)', 'Kb. 7 kcal (29 kJ)', 'Kb. 12 kcal (50 kJ)'], 'A szénhidrát és a fehérje grammonként 4,1 kcal-t ad.'],
    ['Az energiaszükséglet mekkora részét kell zsírból fedezni?', ['Kb. 30%-át', '10–15%-át', '50–55%-át', '60–70%-át']],
    ['Mekkora egy fiatal férfi zsírraktárának energiatartalma a tananyag szerint?', ['Kb. 100 000 kcal', '1500–1700 kcal', 'Kb. 10 000 kcal', 'Kb. 1 000 000 kcal'], 'Az 1500–1700 kcal a glikogénraktár.'],
    ['Miért alkalmazható a zsírszegény étrend csak rövid ideig?', ['Mert esszenciáliszsírsav- és zsíroldékonyvitamin-hiány alakul ki', 'Mert fehérjehiányt okoz', 'Mert túl sok energiát tartalmaz', 'Mert megemeli a koleszterinszintet']],
    ['Miből képződnek az eikozanoidok (prosztaglandinok)?', ['Esszenciális zsírsavakból', 'Koleszterinből', 'Glicerinből', 'Aminosavakból'], 'Koleszterinből a szteroidhormonok, a D-vitamin és az epesavak képződnek.'],
  ],
  mc: [
    ['Melyek zsírban oldódó vitaminok?', ['*A-vitamin', '*D-vitamin', '*E-vitamin', '*K-vitamin', 'C-vitamin', 'B12-vitamin']],
    ['Mi képződik koleszterinből?', ['*Szteroidhormonok', '*D-vitamin', '*Epesavak', 'Prosztaglandinok', 'Inzulin'], 'A prosztaglandinok esszenciális zsírsavakból képződnek, az inzulin peptidhormon.'],
  ],
  tf: [
    ['1 g szénhidrát és 1 g fehérje egyaránt kb. 4,1 kcal energiát ad.', 1],
    ['A glikogénraktár nagyobb energiatartalék, mint a zsírraktár.', 0, 'Glikogén: 1500–1700 kcal; zsírraktár: kb. 100 000 kcal.'],
    ['A zsírok szükségesek az A-, D-, E- és K-vitamin felszívódásához.', 1],
    ['A linolsavat és az alfa-linolénsavat a szervezet maga is elő tudja állítani.', 0, 'Ezek esszenciális zsírsavak, táplálékkal kell bevinni őket.'],
    ['A foszfolipidek és a koleszterin a sejtmembránok építőkövei.', 1],
    ['A zsírszövet hőszigetel és mechanikusan védi a belső szerveket.', 1],
  ],
  fi: [
    ['1 g zsír kb. ___ kcal energiát szolgáltat.', ['9,3', '9.3']],
    ['A szervezet glikogénraktára mindössze kb. ___ kcal (tartomány).', ['1500–1700', '1500-1700', '1500', '1600', '1700']],
    ['Az idegrostokat körülvevő, zsírban gazdag burok a ___.', ['mielinhüvely', 'mielin', 'myelinhüvely', 'myelin', 'velőshüvely']],
  ],
  nu: [
    ['Egy étel 20 g zsírt, 30 g szénhidrátot és 10 g fehérjét tartalmaz. Mennyi az energiatartalma kcal-ban? (zsír 9,3; szénhidrát és fehérje 4,1 kcal/g)', 350, 2, 'kcal', '20 × 9,3 = 186 kcal; (30 + 10) × 4,1 = 164 kcal; összesen 350 kcal.'],
    ['Egy 2000 kcal-os étrendben az energia 30%-a származik zsírból. Hány gramm zsírnak felel ez meg? (1 g zsír = 9,3 kcal)', 64.5, 1, 'g', '2000 × 0,30 = 600 kcal; 600 / 9,3 ≈ 64,5 g zsír.'],
  ],
  fc: [
    ['1 g zsír, szénhidrát, fehérje energiája', 'Zsír 9,3 kcal (39 kJ); szénhidrát és fehérje 4,1 kcal.'],
    ['Zsírraktár és glikogénraktár mérete', 'Zsír: kb. 100 000 kcal (fiatal férfi). Glikogén: csak 1500–1700 kcal.'],
    ['Mi képződik koleszterinből?', 'Szteroidhormonok, D-vitamin, epesavak.'],
  ],
});

DZH.add(3, {
  op: ['Mi az alapanyagcsere? Hogyan mérjük, számoljuk, és mi befolyásolja?', [
    'Definíció: a napi minimális energiaszükséglet (BMR), amely fizikai megterhelés nélkül az alapvető életfunkciók fenntartásához kell',
    'A napi kalóriaszükséglet 60–70%-át teszi ki',
    'Napi energiaszükséglet = alapanyagcsere + fizikai aktivitás (átlagosan 25–30 kcal/ttkg)',
    'A mérés feltételei: teljes nyugalom, fekvő helyzet, éber állapot, szobahőmérséklet, legalább 12 órás éhezés',
    'A mérés módja: direkt (hőtermelés) vagy indirekt kalorimetria (O2-fogyasztás, CO2-termelés, RQ)',
    'Számítás: Harris–Benedict-képlet (testtömeg, magasság, életkor, nem)',
    'Befolyásolja: nem, életkor, testtömeg és izomtömeg, alvás, sport, hormonok (tiroxin), láz, terhesség, stressz',
    'Betegségben korrekciós faktorok: láz fokonként +13%, műtét, politrauma, szepszis, égés',
  ]],
  sc: [
    ['A napi kalóriaszükséglet mekkora részét teszi ki az alapanyagcsere?', ['60–70%-át', '20–30%-át', '40–50%-át', '85–95%-át']],
    ['Legalább mennyi ideig kell éhezni az alapanyagcsere mérése előtt?', ['12 órát', '2 órát', '6 órát', '24 órát']],
    ['Melyik hormon térítheti el a legnagyobb mértékben (−40%-tól +80%-ig) az alapanyagcserét?', ['Tiroxin', 'Inzulin', 'Aldoszteron', 'ADH (vazopresszin)']],
    ['Mennyivel növeli a láz fokonként az energiaszükségletet?', ['13%-kal', '5%-kal', '25%-kal', '50%-kal']],
    ['Melyik állapothoz tartozik az 1,4–1,6-os korrekciós faktor?', ['Politrauma', 'Közepes műtét', 'Alvás', 'Sportolás'], 'Közepes műtét: 1,0–1,2; szepszis: 1,2–1,8; égés: 1,0–2,05.'],
    ['Mit mér az indirekt kalorimetria?', ['Az O2-fogyasztást és a CO2-termelést (RQ)', 'A test hőtermelését', 'A pulzust és a vérnyomást', 'A testzsír arányát'], 'A hőtermelést a direkt kalorimetria méri.'],
  ],
  mc: [
    ['Melyek az alapanyagcsere mérésének feltételei?', ['*Teljes nyugalom, fekvő helyzet', '*Éber állapot', '*Legalább 12 órás éhezés', '*Standard szobahőmérséklet', 'Alvó állapot', 'Közvetlenül étkezés után']],
    ['Mely állapotok növelik az alapanyagcserét?', ['*Láz', '*Szepszis', '*Pajzsmirigy-túlműködés (sok tiroxin)', 'Alvás', 'Előrehaladott életkor'], 'Alvás közben kb. 10%-kal csökken, és az életkorral is csökken.'],
  ],
  tf: [
    ['Az alapanyagcserét alvó állapotban kell mérni.', 0, 'Éber állapotban, teljes nyugalomban, fekve mérjük.'],
    ['A férfiak alapanyagcseréje 5–10%-kal magasabb, mint a nőké.', 1],
    ['Alvás közben az alapanyagcsere kb. 10%-kal alacsonyabb.', 1],
    ['A direkt kalorimetria az O2-fogyasztást és a CO2-termelést méri.', 0, 'A direkt a hőtermelést méri; az O2 és a CO2 mérése az indirekt kalorimetria.'],
    ['Az alacsonyabb alapanyagcsere hosszú távon növeli az elhízás esélyét.', 1],
    ['Az alapanyagcsere gyermekkorban a legnagyobb, 20 éves kor után csökken.', 1],
    ['A rendszeres sportolás kb. 5%-kal növeli az alapanyagcserét.', 1],
  ],
  fi: [
    ['Az átlagos napi energiaszükséglet ___ kcal/ttkg (tartomány).', ['25–30', '25-30']],
    ['A Harris–Benedict-képletben a nők állandója 655, a férfiaké ___.', ['66,5', '66.5']],
    ['Napi energiaszükséglet = alapanyagcsere + ___.', ['fizikai aktivitás', 'aktivitás', 'a fizikai aktivitás', 'testmozgás', 'mozgás']],
  ],
  nu: [
    ['Egy beteg alapanyagcseréje 1500 kcal. A testhőmérséklete 39 °C, vagyis 2 fokkal van 37 °C fölött. Mennyi a lázzal korrigált energiaszükséglete? (fokonként +13%)', 1890, 5, 'kcal', '2 fok × 13% = 26%; 1500 × 1,26 = 1890 kcal.'],
    ['Mennyi egy 70 kg-os felnőtt átlagos napi energiaszükséglete 30 kcal/ttkg-mal számolva?', 2100, 5, 'kcal', '70 kg × 30 kcal/ttkg = 2100 kcal.'],
  ],
  ma: [
    ['Párosítsd az állapotot a korrekciós faktorával!', [
      ['Láz', 'fokonként +13%'],
      ['Közepes műtét', '1,0–1,2'],
      ['Politrauma', '1,4–1,6'],
      ['Szepszis', '1,2–1,8'],
      ['Égés', '1,0–2,05'],
    ]],
    ['Párosítsd a tényezőt az alapanyagcserére gyakorolt hatásával!', [
      ['Alvás', 'kb. 10%-kal csökkenti'],
      ['Sportolás', 'kb. 5%-kal növeli'],
      ['Tiroxin', '−40%-tól +80%-ig eltolhatja'],
      ['Férfi nem', '5–10%-kal magasabb'],
    ]],
  ],
  fc: [
    ['Harris–Benedict-képlet, férfi', '66,5 + 13,8 × testtömeg (kg) + 5,0 × magasság (cm) − 6,8 × kor (év)'],
    ['Harris–Benedict-képlet, nő', '655 + 9,6 × testtömeg (kg) + 1,9 × magasság (cm) − 4,7 × kor (év)'],
    ['Korrekciós faktorok betegségben', 'Láz +13%/fok; közepes műtét 1,0–1,2; politrauma 1,4–1,6; szepszis 1,2–1,8; égés 1,0–2,05.'],
    ['Az alapanyagcsere mérésének feltételei', 'Teljes nyugalom, fekve, ébren, szobahőmérsékleten, egy réteg ruhában, legalább 12 órás éhezés után.'],
  ],
});

DZH.add(4, {
  op: ['Mit fogyaszthat és mit kerüljön a hypothyreosisos beteg?', [
    'A beteg lassult anyagcseréjű: hajlamos túlsúlyra, székrekedésre, magas koleszterinszintre',
    'Jódban gazdag ételek: tengeri halak, kagylók, jódozott konyhasó, jódozott ivóvíz',
    'Rostdús ételek a székrekedés ellen: zöldségek, főzelékek, gyümölcsök, teljes kiőrlésű gabonák',
    'Sovány húsok, sovány tej és tejtermékek, növényi olajok – telített zsírban szegényen',
    'Energiaszegény, vitaminokban gazdag ételek',
    'Kerülendők a goitrogén anyagot tartalmazó zöldségek: fejes és kelkáposzta, kelbimbó, retek, repce, szójabab',
    'Főzve, párolva a goitrogén anyagok nagy része elillan, így kis mennyiségben fogyaszthatók',
    'Kerülendők a jódantagonisták (fluorid, nitrát) és a zsíros, energiadús ételek',
  ]],
  sc: [
    ['Melyik élelmiszer jó jódforrás hypothyreosisban?', ['Tengeri hal', 'Alma', 'Fehér kenyér', 'Sertészsír']],
    ['Melyik zöldségcsoport tartalmaz goitrogén (golyvakeltő) anyagot?', ['Káposztafélék: fejes káposzta, kelkáposzta, kelbimbó', 'Sárgarépa, sütőtök', 'Paradicsom, paprika', 'Uborka, cukkini']],
    ['Hogyan csökkenthető a káposztafélék goitrogén hatása?', ['Főzéssel, párolással', 'Nyersen, salátaként fogyasztva', 'Fagyasztással', 'Sózással'], 'Hő hatására a goitrogén anyagok nagy része elillan.'],
    ['Melyik élelmiszercsoport tartalmazza a legkevesebb jódot?', ['Gyümölcsök', 'Tengeri halak', 'Kagylók', 'Jódozott sóval készült ételek']],
    ['Miért kell rostdús étrend hypothyreosisban?', ['A székrekedés ellen', 'A hasmenés megszüntetésére', 'A jód felszívódásának gátlására', 'A vércukor emelésére']],
  ],
  mc: [
    ['Melyek tartalmaznak goitrogén anyagot?', ['*Kelbimbó', '*Retek', '*Szójabab', '*Repce', 'Sárgarépa', 'Burgonya']],
    ['Mit ajánlunk a hypothyreosisos betegnek?', ['*Rostdús zöldségek, teljes kiőrlésű gabonák', '*Sovány húsok és tejtermékek', '*Jódozott konyhasó', 'Zsíros, energiadús ételek', 'Nagy adag nyers káposztasaláta']],
    ['Melyek jódantagonisták?', ['*Fluorid', '*Nitrát', 'Kalcium', 'C-vitamin', 'Kálium']],
  ],
  tf: [
    ['A hypothyreosisos beteg hajlamos a hasmenésre és a fogyásra.', 0, 'Lassult az anyagcseréje: túlsúlyra, székrekedésre, magas koleszterinszintre hajlamos.'],
    ['Főzve, kis mennyiségben a káposztafélék hypothyreosisban is fogyaszthatók.', 1],
    ['A fluorid és a nitrát jódantagonista.', 1],
    ['Hypothyreosisban telített zsírban gazdag, energiadús étrend ajánlott.', 0, 'Energiaszegény, telített zsírban szegény étrend kell.'],
    ['A növényi olajok a telített zsírban szegény étrend részei hypothyreosisban.', 1],
  ],
  fi: [
    ['A jód hasznosulását gátló, golyvakeltő anyagok neve: ___ anyagok.', ['goitrogén', 'strumigén']],
    ['A hypothyreosisos beteg hajlamos a túlsúlyra, a magas koleszterinszintre és a ___.', ['székrekedésre', 'székrekedés', 'obstipációra', 'obstipáció']],
  ],
  fc: [
    ['Goitrogén zöldségek', 'Fejes és kelkáposzta, kelbimbó, retek, repce, szójabab. Főzve a hatás nagyrészt megszűnik.'],
    ['Jódantagonisták', 'Fluorid és nitrát.'],
    ['Jódforrások', 'Tengeri hal, kagyló, jódozott konyhasó, jódozott ivóvíz. A gyümölcsökben van a legkevesebb jód.'],
  ],
});

DZH.add(5, {
  op: ['Mi a teendő időskori félrenyelés (dysphagia, aspiráció) esetén?', [
    'Lényege a nyelési zavar; okai: neurológiai betegségek (stroke, Parkinson-kór, demencia), daganat, foghiány, csökkent nyálelválasztás',
    'Csendes aspiráció: az étel a gégébe jut, de hiányzik a köhögési reflex',
    'Tünetek: evés közbeni köhögés, nedves, rekedt hang, nyálcsorgás, ételmaradék a szájban',
    'Szövődmények: aspirációs tüdőgyulladás, malnutríció, kiszáradás',
    'Csapatmunka (orvos, ápoló, logopédus, dietetikus, gyógytornász), nyelésvizsgálat a biztonságos állag meghatározására',
    'Testhelyzet: stabil ülő helyzet, enyhén előrehajtott fej; evés után maradjon ülve',
    'Állag: pépes vagy csúszós étel; a híg folyadékot sűríteni kell (szirup, méz vagy puding állagra)',
    'Kerülendők: széteső, morzsálódó, tapadós, kevert állagú ételek és a fagylalt',
    'Kis falatok, lassú etetés, műfogsor a helyén, szájápolás; a hideg és a savanykás íz serkenti a nyelést',
    'Ha a nyelés nem biztonságos: enterális (szondás) táplálás',
  ]],
  sc: [
    ['Melyik állag a legveszélyesebb dysphagiában?', ['A híg folyadék', 'A pépes étel', 'A puding állagú étel', 'A sűrített leves'], 'A híg folyadékot ezért sűríteni kell.'],
    ['Mit jelent a csendes aspiráció?', ['Az étel a gégébe jut, de hiányzik a köhögési reflex', 'A beteg evés közben erősen köhög', 'A beteg nem tud rágni', 'Az étel visszafolyik a gyomorból a nyelőcsőbe']],
    ['Milyen testhelyzetben etessük a nyelészavaros beteget?', ['Stabil ülő helyzetben, enyhén előrehajtott fejjel', 'Háton fekve', 'Ülve, hátrahajtott fejjel', 'Oldalfekvésben']],
    ['Miért kerülendő a fagylalt és a jégkrém dysphagiában?', ['Mert a szájban híg folyadékká olvad', 'Mert hideg', 'Mert édes', 'Mert tapad a szájpadláshoz']],
    ['Mi serkenti a nyelési reflexet?', ['A hideg és a savanykás íz', 'A meleg és az édes íz', 'A langyos és a sós íz', 'A forró és a keserű íz']],
    ['Milyen ételt adunk, ha a rágás, vagyis a szájüregi fázis sérült?', ['Pépes ételt', 'Darabos ételt', 'Morzsálódó ételt', 'Kevert állagú ételt'], 'Ha a továbbítás sérült, csúszós, szét nem eső ételeket adunk.'],
  ],
  mc: [
    ['Melyek a dysphagia szövődményei?', ['*Aspirációs tüdőgyulladás', '*Malnutríció', '*Kiszáradás', 'Magas vérnyomás', 'Elhízás']],
    ['Mely ételek kerülendők dysphagiában?', ['*Kétszersült, chips, pattogatott kukorica', '*Apró magvak, gyümölcshéj', '*Kevert állagú ételek', '*Fagylalt', 'Puding állagúra sűrített folyadék', 'Homogén püré']],
    ['Mely tünetek utalnak nyelészavarra?', ['*Köhögés, torokköszörülés evés közben', '*Nedves, rekedt hang', '*Nyálcsorgás', '*Ételmaradék a szájban', 'Fokozott étvágy']],
  ],
  tf: [
    ['A híg folyadékot dysphagiában sűríteni kell.', 1, 'Tejporral, keményítővel, pürével, zselatinnal vagy sűrítőporral szirup, méz vagy puding állagra.'],
    ['Evés után a beteget azonnal le kell fektetni.', 0, 'Evés után is maradjon ülve.'],
    ['A műfogsort étkezéshez ki kell venni.', 0, 'A műfogsor legyen a helyén.'],
    ['Ha a nyelés nem biztonságos, szondatáplálásra van szükség, amíg a nyelési funkció helyre nem áll.', 1],
    ['Szájnyálkahártya-sérülés esetén is savanyú ételekkel serkentjük a nyelést.', 0, 'Ilyenkor a savanyút kerülni kell.'],
    ['A nyelészavar ellátásában logopédus és gyógytornász is részt vesz.', 1],
  ],
  fi: [
    ['A nyelési zavar szakkifejezése: ___.', ['dysphagia', 'diszfágia', 'dysfagia', 'disphagia']],
    ['A dysphagia legsúlyosabb légúti szövődménye az ___ tüdőgyulladás.', ['aspirációs']],
    ['Ha az étel továbbítása sérült, ___, darabokra szét nem eső ételeket adunk.', ['csúszós']],
  ],
  ma: [
    ['Párosítsd a problémát a megoldással!', [
      ['A rágás, a szájüregi fázis sérült', 'pépes étel'],
      ['Az étel továbbítása sérült', 'csúszós, szét nem eső étel'],
      ['Híg folyadék', 'sűrítés szirup, méz vagy puding állagra'],
      ['A nyelés nem biztonságos', 'szondatáplálás'],
    ]],
  ],
  fc: [
    ['A dysphagia okai időskorban', 'Stroke, Parkinson-kór, demencia, ALS; fej-nyak daganat, műtét vagy sugárkezelés; nyelőcsőbetegség, foghiány, kevés nyál.'],
    ['A folyadéksűrítés fokozatai', 'Szirup → méz → puding állag. Sűrítők: tejpor, keményítő, püré, zselatin, sűrítőpor (pl. Nutilis).'],
    ['Csendes aspiráció', 'Az étel a gégébe jut, de nincs köhögési reflex.'],
  ],
});
