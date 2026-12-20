// 11–15. tétel
// A 11. és 12. tétel a javított kidolgozás (Dietetika-11_12) szerint készült.

DZH.add(11, {
  op: ['A gyomor pH-ja milyen ételekre nő?', [
    'A hatás mindig átmeneti: a gyomor hamar visszatér az alacsony, savas tartományba',
    'Fehérjedús ételek: hús, hal, tojás, hüvelyesek, tejtermékek',
    'A mechanizmus: a fehérjék megkötik a hidrogénionokat, pufferként működnek',
    'Ezt követően a gyomor több sósavat és pepszint termel',
    'Magasabb pH-jú növényi ételek és a víz: zöldségek, banán, dinnye, sima ivóvíz – hígítják a gyomornedvet, és önmagukban kevésbé savasak',
    'Lúgosító vagy savlekötő anyagok: szódabikarbóna, lúgos vizek – gyorsan emelik a pH-t',
  ]],
  sc: [
    ['Miért emelik átmenetileg a gyomor pH-ját a fehérjedús ételek?', ['Mert a fehérjék megkötik a hidrogénionokat, pufferként működnek', 'Mert lúgot tartalmaznak', 'Mert leállítják a sósavtermelést', 'Mert felgyorsítják a gyomor ürülését']],
    ['Mi történik a fehérjedús étkezés okozta átmeneti pH-emelkedés után?', ['A gyomor több sósavat és pepszint termel', 'A pH tartósan magas marad', 'Leáll a savtermelés', 'A gyomortartalom lúgossá válik']],
    ['Hogyan növelik a gyomor pH-ját a zöldségek, a banán, a dinnye és az ivóvíz?', ['Hígítják a gyomornedvet, és önmagukban kevésbé savasak', 'Megkötik a pepszint', 'Serkentik a sósavtermelést', 'Közömbösítik az epét']],
    ['Melyik anyag emeli gyorsan, de csak rövid időre a gyomor pH-ját?', ['Szódabikarbóna', 'Citromlé', 'Ecet', 'Kristálycukor']],
    ['Meddig tart a lúgos víz pH-emelő hatása a gyomorban?', ['Rövid ideig: a gyomor hamar visszaáll a savas tartományba', 'Egész nap', 'Néhány napig', 'A hatás végleges']],
  ],
  mc: [
    ['Mely fehérjedús ételek emelik átmenetileg a gyomor pH-ját?', ['*Hús, hal', '*Tojás', '*Hüvelyesek', '*Tejtermékek', 'Citromlé', 'Ecetes savanyúság']],
    ['Mely csoportok növelik átmenetileg a gyomor pH-ját?', ['*Fehérjedús ételek', '*Magasabb pH-jú növényi ételek és a víz', '*Lúgosító, savlekötő anyagok', 'Ecetes, savanyú ételek', 'Citrusfélék leve']],
  ],
  tf: [
    ['A fehérjedús étkezés tartósan lúgossá teszi a gyomortartalmat.', 0, 'Csak rövid időre emeli a pH-t; utána a gyomor több sósavat és pepszint termel.'],
    ['A szódabikarbóna gyorsan emeli a gyomor pH-ját, de a gyomor hamar visszaállítja a savas tartományt.', 1],
    ['A sima ivóvíz hígítja a gyomornedvet, így átmenetileg növeli a pH-t.', 1],
    ['A banán és a dinnye a magasabb pH-jú növényi ételek közé tartozik.', 1],
    ['A fehérjék a hidrogénionok megkötésével csökkentik a gyomor pH-ját.', 0, 'Kevesebb szabad hidrogénion marad, tehát a pH nő.'],
    ['A tejtermékek fehérjetartalmuk miatt átmenetileg emelik a gyomor pH-ját.', 1],
  ],
  fi: [
    ['A fehérjék megkötik a ___ionokat, ezért pufferként emelik a gyomor pH-ját.', ['hidrogén', 'H+', 'H']],
    ['Gyorsan ható, háztartásban is ismert savlekötő anyag a ___.', ['szódabikarbóna', 'nátrium-hidrogén-karbonát', 'nátrium-bikarbonát']],
    ['Fehérjedús étkezés után a gyomor több sósavat és ___ termel.', ['pepszint', 'pepszin']],
  ],
  ma: [
    ['Párosítsd az ételcsoportot azzal, ahogyan a gyomor pH-ját emeli!', [
      ['Hús, tojás, tejtermék', 'a fehérjék megkötik a hidrogénionokat'],
      ['Zöldség, banán, ivóvíz', 'hígítják a gyomornedvet, kevésbé savasak'],
      ['Szódabikarbóna, lúgos víz', 'savlekötők, gyorsan emelik a pH-t'],
    ]],
  ],
  fc: [
    ['Mely ételekre nő a gyomor pH-ja? (3 csoport)', '1. Fehérjedús ételek (hús, hal, tojás, hüvelyes, tejtermék). 2. Magasabb pH-jú növényi ételek és víz (zöldség, banán, dinnye). 3. Lúgosító, savlekötő anyagok (szódabikarbóna, lúgos víz).'],
    ['Meddig tart a gyomor pH-jának emelkedése?', 'Átmeneti: a gyomor több sósavat és pepszint termel, és hamar visszaáll a savas tartomány.'],
    ['Miért emeli a fehérje a gyomor pH-ját?', 'Megköti a hidrogénionokat, pufferként működik.'],
  ],
});

DZH.add(12, {
  op: ['Hogyan hat a kvantitatív éhezés a gyógyszer-metabolizmusra?', [
    'Kvantitatív éhezés: a táplálék mennyisége elégtelen, minden tápanyagból kevés jut be (súlyos formája a marasmus); a kvalitatív éhezésben egy-egy tápanyag hiányzik (pl. kwashiorkor)',
    'I. fázis (oxidáció, redukció, hidrolízis): a máj CYP450 enzimrendszere visszaesik, a szerek lassabban ürülnek, magasabb a vérszintjük (teofillin, koffein, karbamazepin)',
    'II. fázis (konjugáció): csökken a glükuronidáció, a szulfatáció és a glutation-konjugáció kapacitása',
    'Paracetamol: kimerülnek a máj glutationraktárai, a toxikus NAPQI nem semlegesítődik, normál dózis is májkárosodást okozhat',
    'A prodrugok (klopidogrél, egyes ACE-gátlók) aktiválása csökken, a hatás elmaradhat vagy gyengébb',
    'Csökkent plazmafehérje-kötődés: a hipoalbuminémia miatt nő az erősen kötődő szerek szabad hányada (warfarin, fenitoin)',
    'Megváltozik az eloszlási térfogat, és csökken a máj és a vese vérátáramlása',
    'Következmény: a szokásos dózis is toxikus lehet, főleg a szűk terápiás indexű szereknél – adagcsökkentés és szorosabb vérszint-ellenőrzés kell',
  ]],
  sc: [
    ['Mit jelent a kvantitatív éhezés?', ['A táplálék mennyisége elégtelen, minden tápanyagból kevés jut be', 'Egy-egy tápanyag hiányzik az egyébként elegendő étrendből', 'Csak a fehérje hiányzik', 'Csak a vitaminok hiányoznak']],
    ['Mi a kvantitatív éhezés súlyos formája?', ['Marasmus', 'Kwashiorkor', 'Skorbut', 'Beriberi'], 'A kwashiorkor a fehérjehiány, vagyis a kvalitatív éhezés példája.'],
    ['Melyik enzimrendszer működése esik vissza kifejezetten éhezésben?', ['A máj citokróm P450 (CYP450) rendszere', 'A hasnyálmirigy lipáza', 'A gyomor pepszinje', 'A nyál amiláza']],
    ['Miért veszélyes a paracetamol az éhező betegnél?', ['Kimerülnek a máj glutationraktárai, a toxikus NAPQI nem semlegesítődik', 'Mert nem szívódik fel a bélből', 'Mert prodrug, és nem aktiválódik', 'Mert fokozza a vérzékenységet']],
    ['Mi történik a prodrugokkal (pl. klopidogrél, egyes ACE-gátlók) éhezésben?', ['A csökkent enzimaktivitás miatt a hatás elmaradhat vagy gyengébb', 'A hatásuk mindig erősödik', 'A hatásuk nem változik', 'Azonnal toxikussá válnak']],
    ['Hogyan hat a hipoalbuminémia az erősen fehérjekötött gyógyszerekre (pl. warfarin, fenitoin)?', ['Megnő a szabad, aktív hányad: erősebb hatás és mellékhatás', 'Csökken a szabad hányad: gyengébb hatás', 'Nem befolyásolja őket', 'Gyorsítja a felszívódásukat']],
    ['Mely gyógyszereknél a legnagyobb a toxicitás veszélye éhezésben?', ['A szűk terápiás indexű szereknél', 'A széles terápiás indexű szereknél', 'A helyileg ható szereknél', 'A vitaminkészítményeknél']],
    ['Mi a teendő a gyógyszereléssel éhező, alultáplált betegnél?', ['Az adagok csökkentése és a vérszintek szorosabb ellenőrzése', 'Az adagok emelése', 'Nincs teendő, a szokásos adag megfelelő', 'Minden gyógyszer leállítása']],
  ],
  mc: [
    ['Mely reakciók tartoznak a gyógyszer-metabolizmus I. fázisához?', ['*Oxidáció', '*Redukció', '*Hidrolízis', 'Glükuronidáció', 'Szulfatáció']],
    ['Mely II. fázisú reakciók kapacitása csökken éhezésben?', ['*Glükuronidáció', '*Szulfatáció', '*Glutation-konjugáció', 'Oxidáció', 'Hidrolízis']],
    ['Mely szerek ürülnek lassabban a CYP450 visszaesése miatt?', ['*Teofillin', '*Koffein', '*Karbamazepin', 'Dezmopresszin', 'Inzulin']],
    ['Mely változások fokozzák a gyógyszerhatást éhezésben?', ['*Csökkent plazmafehérje-kötődés', '*Megváltozott eloszlási térfogat', '*Csökkent máj- és veseátáramlás', '*Csökkent CYP450-aktivitás', 'Fokozott vesekiválasztás']],
  ],
  tf: [
    ['A kvalitatív éhezésben minden tápanyagból kevés jut a szervezetbe.', 0, 'Az a kvantitatív éhezés; a kvalitatívban egy-egy tápanyag hiányzik.'],
    ['A kwashiorkor a fehérjehiány, vagyis a kvalitatív éhezés példája.', 1],
    ['Éhezésben a gyógyszerek lassabban ürülnek, vérszintjük magasabb lehet.', 1],
    ['A NAPQI a paracetamol toxikus anyagcsereterméke, amelyet a glutation semlegesít.', 1],
    ['Éhezésben a szokásos felnőtt dózis is toxikussá válhat.', 1],
    ['Éhezésben a máj és a vese vérátáramlása fokozódik, ezért a gyógyszerek gyorsabban ürülnek.', 0, 'A keringés lassul, az átáramlás csökken, a kiürülés lassabb.'],
    ['Éhezésben a klopidogrél hatása erősebb, mert több aktív forma képződik belőle.', 0, 'Prodrug: a csökkent enzimaktivitás miatt kevesebb aktív forma képződik, a hatás gyengébb.'],
  ],
  fi: [
    ['Az I. fázisú reakciókat a máj citokróm ___ enzimrendszere végzi.', ['P450', 'cyp450', 'p-450']],
    ['Éhezésben kimerülnek a máj ___raktárai, ezért a paracetamol normál dózisban is toxikus lehet.', ['glutation', 'glutathion']],
    ['A tartós energia- és fehérjehiány alacsony szérum-___szinthez vezet.', ['albumin']],
    ['A kvantitatív éhezés súlyos formája a ___.', ['marasmus', 'marazmus']],
  ],
  ma: [
    ['Párosítsd a gyógyszert azzal, ami éhezésben történik vele!', [
      ['Teofillin, karbamazepin', 'a CYP450 visszaesése miatt lassabban ürül'],
      ['Paracetamol', 'glutationhiány miatt felhalmozódik a toxikus NAPQI'],
      ['Klopidogrél', 'prodrug, nem aktiválódik kellően'],
      ['Warfarin, fenitoin', 'a hipoalbuminémia miatt nő a szabad hányad'],
    ]],
  ],
  fc: [
    ['Kvantitatív és kvalitatív éhezés', 'Kvantitatív: a mennyiség kevés, minden tápanyagból (marasmus). Kvalitatív: egy-egy tápanyag hiányzik (kwashiorkor, vitaminhiány).'],
    ['I. fázis éhezésben', 'A CYP450 visszaesik: a teofillin, a koffein, a karbamazepin lassabban ürül, magasabb a vérszint.'],
    ['II. fázis éhezésben', 'A glükuronidáció, a szulfatáció, a glutation-konjugáció csökken. Paracetamol: NAPQI → májkárosodás normál dózisnál is.'],
    ['Prodrugok éhezésben', 'Klopidogrél, egyes ACE-gátlók: nem aktiválódnak kellően, gyengébb a hatás.'],
    ['Hipoalbuminémia és a gyógyszerek', 'Az erősen fehérjekötött szerek (warfarin, fenitoin, egyes gyulladáscsökkentők) szabad hányada nő: erősebb hatás és mellékhatás.'],
  ],
});

DZH.add(13, {
  op: ['Mi a metabolikus szindróma? Ismertesd a kritériumait és a kezelését!', [
    'Egymással összefüggő anyagcsere-kockázati tényezők együttese, amely növeli a szív- és érrendszeri betegségek és a 2-es típusú diabetes kockázatát',
    'A háttérben a hasi (centrális) elhízás és az inzulinrezisztencia áll',
    'IDF-kritérium: centrális elhízás (haskörfogat férfiaknál ≥ 94 cm, nőknél ≥ 80 cm) és legalább két további tényező',
    'Emelkedett triglicerid (≥ 1,7 mmol/l), alacsony HDL-koleszterin (férfi 1,03, nő 1,29 mmol/l alatt)',
    'Emelkedett vérnyomás (≥ 130/85 Hgmm), emelkedett éhomi vércukor (≥ 5,6 mmol/l)',
    'Fokozatos testtömegcsökkentés (első cél a kiindulási testtömeg 5–10%-a), energiaszegény étrend',
    'Telített és transz zsírsavakban szegény, telítetlen zsírsavakban gazdag, mediterrán típusú étrend',
    'Rostdús étrend (30–40 g/nap), alacsony glikémiás indexű szénhidrátok, a cukor kerülése; só 5 g alatt, kevesebb alkohol, a dohányzás elhagyása',
    'Rendszeres testmozgás, hetente legalább 150 perc',
  ]],
  sc: [
    ['Mi a metabolikus szindróma kötelező kritériuma az IDF szerint?', ['A centrális (hasi) elhízás', 'A magas LDL-koleszterin', 'A magas összkoleszterin', 'A dohányzás']],
    ['Mekkora haskörfogat számít centrális elhízásnak európai férfiaknál, illetve nőknél?', ['≥ 94 cm, illetve ≥ 80 cm', '≥ 102 cm, illetve ≥ 88 cm', '≥ 80 cm, illetve ≥ 94 cm', '≥ 110 cm, illetve ≥ 100 cm']],
    ['A centrális elhízás mellett hány további kritérium szükséges?', ['Legalább kettő', 'Legalább egy', 'Legalább három', 'Mind a négy']],
    ['Melyik trigliceridérték számít emelkedettnek?', ['≥ 1,7 mmol/l', '≥ 1,0 mmol/l', '≥ 3,0 mmol/l', '≥ 5,6 mmol/l']],
    ['Melyik éhomi vércukorérték számít emelkedettnek?', ['≥ 5,6 mmol/l', '≥ 4,0 mmol/l', '≥ 7,8 mmol/l', '≥ 11,1 mmol/l']],
    ['Mi a testtömegcsökkentés első célértéke?', ['A kiindulási testtömeg 5–10%-a', 'A kiindulási testtömeg 1–2%-a', 'A kiindulási testtömeg 25–30%-a', 'Az ideális testtömeg elérése egy hónap alatt']],
    ['Milyen típusú étrend ajánlott?', ['Mediterrán típusú', 'Telített zsírban gazdag', 'Rostszegény', 'Kristálycukorban gazdag']],
    ['Melyik vérnyomásérték teljesíti a kritériumot?', ['≥ 130/85 Hgmm', '≥ 120/70 Hgmm', '≥ 160/100 Hgmm', '≥ 180/110 Hgmm']],
  ],
  mc: [
    ['Melyek az IDF-kritériumok a centrális elhízás mellett?', ['*Emelkedett triglicerid', '*Alacsony HDL-koleszterin', '*Emelkedett vérnyomás', '*Emelkedett éhomi vércukor', 'Emelkedett HDL-koleszterin', 'Alacsony triglicerid']],
    ['Mely elemek tartoznak a kezeléshez?', ['*Fokozatos testtömegcsökkentés', '*Rostdús étrend (30–40 g/nap)', '*Napi 5 g alatti sóbevitel', '*Hetente legalább 150 perc mozgás', 'Több kristálycukor', 'Több telített zsír']],
  ],
  tf: [
    ['A metabolikus szindróma hátterében a hasi elhízás és az inzulinrezisztencia áll.', 1],
    ['Metabolikus szindrómában a HDL-koleszterin jellemzően magas.', 0, 'Alacsony: férfiaknál 1,03, nőknél 1,29 mmol/l alatt.'],
    ['A kezelt hypertonia is teljesíti a vérnyomás-kritériumot.', 1],
    ['A HDL-koleszterin határértéke nőknél alacsonyabb, mint férfiaknál.', 0, 'Nőknél 1,29, férfiaknál 1,03 mmol/l – a nőké a magasabb.'],
    ['A metabolikus szindróma növeli a 2-es típusú diabetes kockázatát.', 1],
    ['Az ismert 2-es típusú diabetes is teljesíti a vércukor-kritériumot.', 1],
  ],
  fi: [
    ['Centrális elhízás: a haskörfogat európai férfiaknál legalább ___ cm.', ['94']],
    ['Centrális elhízás: a haskörfogat európai nőknél legalább ___ cm.', ['80']],
    ['Az ajánlott rostbevitel metabolikus szindrómában ___ g naponta (tartomány).', ['30–40', '30-40']],
    ['A metabolikus szindróma hátterében a hasi elhízás és az ___ áll.', ['inzulinrezisztencia', 'inzulin rezisztencia', 'inzulin-rezisztencia']],
  ],
  ma: [
    ['Párosítsd a kritériumot a határértékével!', [
      ['Haskörfogat, férfi', '≥ 94 cm'],
      ['Haskörfogat, nő', '≥ 80 cm'],
      ['Triglicerid', '≥ 1,7 mmol/l'],
      ['Éhomi vércukor', '≥ 5,6 mmol/l'],
      ['Vérnyomás', '≥ 130/85 Hgmm'],
    ]],
  ],
  fc: [
    ['A metabolikus szindróma IDF-kritériumai', 'Centrális elhízás (férfi ≥ 94, nő ≥ 80 cm) + legalább 2: triglicerid ≥ 1,7; HDL férfi < 1,03, nő < 1,29; vérnyomás ≥ 130/85; éhomi vércukor ≥ 5,6 mmol/l.'],
    ['A metabolikus szindróma életmódkezelésének számai', 'Fogyás 5–10%; rost 30–40 g; só 5 g alatt; mozgás legalább 150 perc hetente.'],
    ['A metabolikus szindróma háttere', 'Hasi (centrális) elhízás és inzulinrezisztencia.'],
  ],
});

DZH.add(14, {
  op: ['Mit kell tudni a pektinről?', [
    'Vízben oldódó élelmi rost, növényi poliszacharid; fő alkotója a galakturonsav',
    'Az emberi emésztőenzimek nem bontják le, a vastagbélben a bélflóra fermentálja',
    'Forrásai: alma (főleg reszelt nyers alma), birsalma, citrusfélék héja, sárgarépa, banán, kajszi, ribizli',
    'Vizet köt, zselés állagúvá válik – az élelmiszeripar zselésítő anyagként használja',
    'Csillapítja a hasmenést: megköti a vizet és a toxinokat, bevonja és nyugtatja a gyulladt bélfalat',
    'Lassítja a cukrok felszívódását, mérsékli a vércukor- és az inzulinválaszt',
    'Megköti az epesavakat, így csökkenti a koleszterin- (LDL-) szintet',
    'Teltségérzetet ad, prebiotikus; colitis ulcerosában és Crohn-betegségben a nyugalmi időszak ajánlott rostja',
  ]],
  sc: [
    ['Milyen anyag a pektin?', ['Vízben oldódó élelmi rost', 'Vízben nem oldódó, durva rost', 'Állati eredetű fehérje', 'Zsírsav']],
    ['Mi a pektin fő alkotója?', ['Galakturonsav', 'Glükóz', 'Aminosavak', 'Zsírsavak']],
    ['Mi történik a pektinnel az emésztőrendszerben?', ['Az emésztőenzimeink nem bontják, a vastagbélben a bélflóra fermentálja', 'A gyomorban a pepszin bontja le', 'A vékonybélben teljesen felszívódik', 'A hasnyálmirigy lipáza bontja le']],
    ['Hogyan csökkenti a pektin a koleszterinszintet?', ['Megköti az epesavakat', 'Gátolja a zsírok emulgeálását a gyomorban', 'Fokozza a koleszterin felszívódását', 'Megköti a glükózt']],
    ['Melyik élelmiszer kiemelkedő pektinforrás?', ['Alma, főleg reszelve, nyersen', 'Fehér kenyér', 'Csirkemell', 'Vaj']],
    ['Hogyan hat a pektin a vércukorra?', ['Lassítja a cukrok felszívódását, mérsékli a vércukorválaszt', 'Gyorsítja a cukrok felszívódását', 'Nincs hatása a vércukorra', 'Fokozza az inzulinválaszt']],
  ],
  mc: [
    ['Melyek a pektin forrásai?', ['*Alma, birsalma', '*Citrusfélék héja', '*Sárgarépa', '*Banán', 'Hús', 'Tojás']],
    ['Melyek a pektin élettani hatásai?', ['*Csillapítja a hasmenést', '*Csökkenti a koleszterin- (LDL-) szintet', '*Mérsékli a vércukorválaszt', '*Támogatja a bélflórát', 'Fokozza a zsírok felszívódását', 'Emeli az LDL-szintet']],
    ['Hogyan csillapítja a pektin a hasmenést?', ['*Megköti a vizet', '*Bevonja és nyugtatja a gyulladt bélfalat', '*Megköti a káros anyagokat, toxinokat', 'Fokozza a perisztaltikát', 'Elpusztítja a baktériumokat']],
  ],
  tf: [
    ['A pektint az emberi emésztőenzimek lebontják, és glükózként szívódik fel.', 0, 'Nem bontják; a vastagbélben a bélflóra fermentálja.'],
    ['A pektin vizet köt és zselés állagúvá válik, ezért lekvárok zselésítésére használják.', 1],
    ['A pektin a colitis ulcerosa és a Crohn-betegség nyugalmi időszakának ajánlott rostja.', 1],
    ['A pektin fokozza az étkezés utáni vércukor-emelkedést.', 0, 'Lassítja a cukrok felszívódását, ezért mérsékli.'],
    ['A pektin durva, vízben nem oldódó rost.', 0, 'Vízben oldódó rost.'],
    ['A pektin teltségérzetet ad.', 1],
  ],
  fi: [
    ['A pektin fő alkotója a ___.', ['galakturonsav', 'galakturon sav']],
    ['A pektin megköti az ___, ezért csökkenti a koleszterinszintet.', ['epesavakat', 'epesavak', 'epesavat', 'epesav']],
    ['A bélflórát támogató hatás neve: ___ hatás.', ['prebiotikus', 'prebiotikum']],
  ],
  fc: [
    ['Mi a pektin?', 'Vízben oldódó élelmi rost, növényi poliszacharid (galakturonsav). Az enzimeink nem bontják, a vastagbél flórája fermentálja.'],
    ['A pektin öt hatása', 'Csillapítja a hasmenést; lassítja a cukorfelszívódást; epesavkötéssel csökkenti az LDL-t; teltségérzetet ad; prebiotikus.'],
    ['A pektin forrásai', 'Alma (reszelve), birsalma, citrusfélék héja, sárgarépa, banán, kajszi, ribizli, aszalt gyümölcsök.'],
  ],
});

DZH.add(15, {
  op: ['Mi az összefüggés a Conn-szindróma és a nátrium között?', [
    'A Conn-szindróma primer hiperaldoszteronizmus: a mellékvesekéreg fokozott aldoszterontermelése (adenoma vagy hyperplasia)',
    'Az aldoszteron a vesében fokozza a nátrium és a víz visszaszívását (és a kálium ürítését)',
    'Következmény: magas szérum-nátriumszint, folyadékvisszatartás, magas vérnyomás',
    'Emellett hypokalaemia és alkalózis; az aldoszteron emelkedett, a renin csökkent',
    'A diéta célja a vérnyomás csökkentése: nátriumszegény (sószegény) étrend',
    'Kerülendők: sós chips, sós keksz, sóval tartósított termékek, készételek, húskészítmények, sajtok, juhtúró; a sótlanság fűszerekkel leplezhető',
    'Kivétel: vízhajtó szedésekor az étrend nem lehet szigorúan nátriumszegény',
    'Az édesgyökér (glicirrizin) kerülendő; a terápia műtét vagy aldoszteronantagonista (Verospiron)',
  ]],
  sc: [
    ['Mi a Conn-szindróma?', ['Primer hiperaldoszteronizmus: a mellékvesekéreg fokozott aldoszterontermelése', 'A mellékvesekéreg elégtelen működése', 'Az ADH hiánya', 'A pajzsmirigy alulműködése']],
    ['Hogyan hat az aldoszteron a vesében a nátriumra?', ['Fokozza a nátrium és a víz visszaszívását', 'Fokozza a nátrium ürítését', 'Nincs hatása a nátriumra', 'Gátolja a víz visszaszívását']],
    ['Mi a diéta elsődleges célja Conn-szindrómában?', ['A vérnyomás csökkentése nátriumszegény étrenddel', 'A nátrium pótlása sós ételekkel', 'A kiszáradás megakadályozása folyadékbő étrenddel', 'A húgysavszint csökkentése']],
    ['Hogyan alakul a reninszint Conn-szindrómában?', ['Csökken', 'Emelkedik', 'Nem változik', 'Naponta ingadozik']],
    ['Melyik élelmiszer okozhat nagy mennyiségben hiperaldoszteronizmus-szerű tüneteket?', ['Édesgyökér (medvecukor)', 'Grépfrút', 'Spenót', 'Szójabab']],
    ['Mikor nem lehet szigorúan nátriumszegény az étrend?', ['Vízhajtó szedésekor', 'Lázas állapotban', 'Idős korban', 'Soha, mindig szigorúan sószegény']],
  ],
  mc: [
    ['Mely ételek kerülendők a nátriumszegény étrendben?', ['*Sós chips, sós keksz', '*Húskészítmények', '*Sajtok, juhtúró', '*Készételek, sóval tartósított termékek', 'Friss gyümölcs', 'Sótlanul főtt burgonya']],
    ['Mi jellemző a Conn-szindrómára?', ['*Magas vérnyomás', '*Hypokalaemia', '*Alkalózis', '*Emelkedett aldoszteronszint', 'Emelkedett reninszint', 'Hyperkalaemia']],
  ],
  tf: [
    ['Conn-szindrómában a szérum nátriumszintje alacsony.', 0, 'Magas, mert az aldoszteron visszatartja a nátriumot.'],
    ['A Conn-szindróma oka leggyakrabban mellékvesekéreg-adenoma vagy -hyperplasia.', 1],
    ['A sótlanságot fűszerekkel és konyhatechnikai eljárásokkal lehet leplezni.', 1],
    ['A Verospiron (Aldactone) aldoszteronantagonista.', 1],
    ['A folyadékvisszatartás miatt Conn-szindrómában alacsony a vérnyomás.', 0, 'A folyadékvisszatartás magas vérnyomást okoz.'],
    ['A Conn-szindróma a Crohn-betegség egyik formája.', 0, 'A Conn-szindróma mellékvesekéreg-betegség; a Crohn-betegség bélbetegség.'],
  ],
  fi: [
    ['A Conn-szindróma más néven primer ___.', ['hiperaldoszteronizmus', 'hyperaldosteronismus', 'hyperaldoszteronizmus', 'hiperaldosteronizmus']],
    ['Az édesgyökér hatóanyaga a ___.', ['glicirrizin', 'glycyrrhizin', 'glicirizin']],
    ['A vérnyomás csökkentésére Conn-szindrómában ___szegény étrend kell.', ['nátrium', 'só']],
  ],
  fc: [
    ['Conn-szindróma', 'Primer hiperaldoszteronizmus (adenoma vagy hyperplasia). Nátrium- és vízvisszatartás → hypertonia; káliumvesztés → hypokalaemia, alkalózis. Aldoszteron magas, renin alacsony.'],
    ['A Conn-szindróma diétája', 'Nátriumszegény és káliumban gazdag. Kivétel: vízhajtó mellett nem szigorúan nátriumszegény; káliumspóroló szer (Verospiron) mellett nem káliumdús.'],
    ['Édesgyökér', 'A glicirrizin nagy mennyiségben hiperaldoszteronizmus-szerű tüneteket okoz, ezért kerülendő.'],
  ],
});
