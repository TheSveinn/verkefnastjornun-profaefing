// Prófin fylgja röð, vægi og valkostum í frumritunum. Rétt svar er númerað frá núlli.
// Sjálfsmatsatriðin eru ritstýrð með hliðsjón af kennsluefninu, einkum V10.2 og V14.2.
window.EXAMS = {
  "2024": {
    "title": "Lokapróf 2024",
    "instructions": "Svaraðu öllum 16 spurningunum. Veldu eitt svar í hverri krossaspurningu (1–10). Skrifaðu svör við hugtakaspurningunum (11–12), spurningunum um þitt eigið skylduverkefni (13–14) og tilvikinu (15–16).",
    "questions": [
      {
        "id": "2024-1",
        "type": "choice",
        "topic": "Hlutverk verkefnastjórnunar",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir best verkefnastjórnun?",
        "options": [
          "Stjórnunaraðferð þar sem lögð er mikil áhersla á að fylgja nákvæmri tíma- og kostnaðaráætlun.",
          "Stjórnun flókinnar skipuheildar sem er að fara í gegnum miklar breytingar.",
          "Stjórnun stórra framkvæmda þar sem mikilvægt er að kostnaður fari ekki úr böndunum.",
          "Stjórnun tímabundinnar skipuheildar (e. organization)."
        ],
        "correct": 3,
        "guide": [
          "Verkefni hefur upphaf og endi. Verkefnastjórinn samhæfir tímabundna skipuheild sem á að skila tiltekinni niðurstöðu."
        ],
        "source": "Lokapróf 2024, sp. 1, bls. 1."
      },
      {
        "id": "2024-2",
        "type": "choice",
        "topic": "Verkefnalíkanið",
        "points": 2,
        "prompt": "Hvað af eftirfarandi er EKKI hluti af verkefnalíkani (e. project model) kennslubókarinnar?",
        "options": [
          "Gerð tímasettrar kostnaðaráætlunar (e. accrued budgeting).",
          "Framkvæmd (e. execution).",
          "Undirbúningur (e. pre-study).",
          "Lok (e. closure)."
        ],
        "correct": 0,
        "guide": [
          "Undirbúningur, framkvæmd og lok eru fasar í verkefnalíkaninu. Tímasett kostnaðaráætlun er afurð áætlanagerðar."
        ],
        "source": "Lokapróf 2024, sp. 2, bls. 1."
      },
      {
        "id": "2024-3",
        "type": "choice",
        "topic": "Hagsmunaaðilar",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir best hagsmunaaðilum (e. stakeholders)",
        "options": [
          "Aðilar sem verða fyrir áhrifum af verkefninu.",
          "Aðilar sem ráða því hvort verkefnið verði framkvæmt.",
          "Aðilar sem hafa áhrif á verkefnið eða verða fyrir áhrifum af verkefninu.",
          "Aðilar sem hafa áhrif á verkefnið."
        ],
        "correct": 2,
        "guide": [
          "Hópurinn nær bæði til þeirra sem geta haft áhrif á ákvarðanir og þeirra sem finna fyrir afleiðingum þeirra."
        ],
        "source": "Lokapróf 2024, sp. 3, bls. 2."
      },
      {
        "id": "2024-4",
        "type": "choice",
        "topic": "Niðurbrot verkþátta",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir því best hvað átt er við með 100% reglunni við niðurbrot verkþátta (e. work breakdown structure)?",
        "options": [
          "Niðurbrotið þarf að vera 100% rétt.",
          "Niðurbrotið þarf að vera samþykkt af öllum hagsmunaaðilum.",
          "Niðurbrotið þarf vera algerlega í samræmi við markmið verkefnisins.",
          "Niðurbrotið þarf að innhalda öll þau verk sem á að framkvæma í verkefninu."
        ],
        "correct": 3,
        "guide": [
          "Allt sem þarf að vinna innan afmörkunar verkefnisins á heima í verkþáttaskiptingunni. Undirþættir hvers liðar eiga saman að ná yfir alla vinnu liðarins."
        ],
        "source": "Lokapróf 2024, sp. 4, bls. 2."
      },
      {
        "id": "2024-5",
        "type": "choice",
        "topic": "Bundin leið",
        "points": 2,
        "prompt": "Á myndinni sést hvernig verkþættir tengjast ásamt tímaupplýsingum fyrir hvern verkþátt (ES: early start, EF: early finish, LS: late start, LF: late finish). Tímarnir eru í vikum. Hvaða verkþættir eru á bundnu leiðinni (e. critical path)?",
        "options": [
          "A-D-C-G-I",
          "A-B-C-G-I",
          "A-D-E-H-I",
          "A-D-F-H-I"
        ],
        "correct": 2,
        "guide": [
          "ES og LS eru jöfn fyrir A, D, E, H og I. Verkþættirnir hafa því engan slaka og mynda samfellda leið frá upphafi til loka."
        ],
        "image": "exam-assets/bundin-leid.webp",
        "imageAlt": "Verkþættir og forverar: A byrjar. B og D fylgja A. C fylgir B og D. E og F fylgja D. G fylgir C. H fylgir E og F. I fylgir G og H. Tímar í röðinni ES, EF, LS, LF: A (1, 3, 1, 3), B (4, 8, 6, 10), C (11, 14, 19, 22), D (4, 10, 4, 10), E (11, 24, 11, 24), F (11, 16, 19, 24), G (15, 24, 23, 32), H (25, 32, 25, 32), I (33, 34, 33, 34).",
        "source": "Lokapróf 2024, sp. 5, bls. 3."
      },
      {
        "id": "2024-6",
        "type": "choice",
        "topic": "Áætlanagerð",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir best muninum á hefðbundinni áætlanagerð og agile áætlanagerð eins og þeim er lýst í kennslubók?",
        "options": [
          "Ólíkt hefðbundinni áætlanagerð þá er í agile áætlanagerð ekki gerðar neinar kostnaðaráætlanir.",
          "Ólíkt agile áætlanagerð þá er í hefðbundinni áætlanagerð ekki gerð nein forgangsröðun.",
          "Ólíkt hefðbundinni áætlanagerð þá er í agile áætlanagerð ekki gert ráð fyrir hvernig verkþættir tengjast saman.",
          "Ólíkt agile áætlanagerð þá er í hefðbundinni áætlanagerð útbúin tímasett kostnaðaráætlun."
        ],
        "correct": 3,
        "guide": [
          "Í samanburði kennslubókarinnar er kostnaður verkþátta lagður á tímalínu í hefðbundnu áætluninni. Í kviku verklagi er hægt að stýra kostnaði með stöðugu teymi og föstum tímalotum."
        ],
        "source": "Lokapróf 2024, sp. 6, bls. 4."
      },
      {
        "id": "2024-7",
        "type": "choice",
        "topic": "Ræsifundur",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir best hlutverki ræsifunda (e. kick-off meetings) í upphafi verkefna?",
        "options": [
          "Að ákveða tilgang og markmið verkefnisins.",
          "Að velja fólk í teymið.",
          "Að byggja upp liðsanda og mynda sameiginlega sýn á verkefnið sem allt teymið stendur á bak við.",
          "Að byggja upp liðsanda."
        ],
        "correct": 2,
        "guide": [
          "Á ræsifundi skapar teymið sameiginlegan skilning á því sem það ætlar að ná fram og leggur grunn að samstarfi."
        ],
        "source": "Lokapróf 2024, sp. 7, bls. 4."
      },
      {
        "id": "2024-8",
        "type": "choice",
        "topic": "Unnið virði",
        "points": 2,
        "prompt": "Ef unnið virði (e. earned value) er 50 og áætlað virði (e. planned value) er 100 og áfallinn kostnaður (e. actual cost) er 50 hvert er þá SPI (e. schedule performance index)?",
        "options": [
          "0,5",
          "-2",
          "1",
          "2"
        ],
        "correct": 0,
        "guide": [
          "SPI = EV / PV. Unnið virði er 50 og áætlað virði 100. Hlutfallið er því 0,5. Áfallinn kostnaður kemur ekki inn í þessa reiknireglu."
        ],
        "source": "Lokapróf 2024, sp. 8, bls. 5."
      },
      {
        "id": "2024-9",
        "type": "choice",
        "topic": "Mat í verkefnislok",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir því best hvað sé æskilegt að meta (e. evaluate) í lok verkefnis?",
        "options": [
          "Frávik frá áætlun.",
          "Bæði frávik frá áætlun og vinnubrögð í verkefninu.",
          "Áhrif verkefnisins á hagsmunaaðila og áhrif hagsmunaaðila á verkefnið.",
          "Vinnubrögð í verkefninu"
        ],
        "correct": 1,
        "guide": [
          "Berðu raunútkomu saman við áætlun og skoðaðu vinnubrögðin sem leiddu til hennar. Hvort tveggja nýtist við næsta verkefni."
        ],
        "source": "Lokapróf 2024, sp. 9, bls. 5."
      },
      {
        "id": "2024-10",
        "type": "choice",
        "topic": "Mat á áhrifum",
        "points": 2,
        "prompt": "Hvenær er heppilegast að meta áhrif (e. impact) verkefna?",
        "options": [
          "Sex mánuðum eftir að verkefni lýkur.",
          "Það er mismunandi eftir verkefnum og eðlilegast að ákveða viðeigandi dagsetningu í lok verkefnis.",
          "Í verkefnislok.",
          "Áður en verkefni lýkur."
        ],
        "correct": 1,
        "guide": [
          "Veldu dagsetningu þegar raunhæft er að áhrif verkefnisins séu komin fram. Í lok verkefnisins þarf að liggja fyrir hvenær sú eftirfylgni fer fram."
        ],
        "source": "Lokapróf 2024, sp. 10, bls. 6."
      },
      {
        "id": "2024-11",
        "type": "essay",
        "topic": "Tilgangur, markmið og kröfur",
        "points": 10,
        "prompt": "Skilgreindu hugtökin tilgangur (e. purpose), markmið (e. goals) og kröfulýsing (e. requirement specification) í samhengi verkefnastjórnunar og útskýrðu hvernig þau tengjast. Af hverju eru þau mikilvæg fyrir verkefnastjórnun?",
        "guide": [
          "Skýrðu hvaða þörf eða ávinning tilgangurinn lýsir, hvaða niðurstöðu verkefnið á að skila og hvaða eiginleika afurðin verður að hafa.",
          "Sýndu með einu dæmi hvernig mælanlegt markmið leiðir til prófanlegrar kröfu.",
          "Tengdu þetta við afmörkun, forgangsröðun eða samþykki afurðar."
        ],
        "source": "Lokapróf 2024, sp. 11, bls. 7."
      },
      {
        "id": "2024-12",
        "type": "essay",
        "topic": "Sjálfsvitund og endurgjöf",
        "points": 10,
        "prompt": "Skilgreindu hugtökin sjálfsvitund (e. self-awareness) og endurgjöf (e. feedback) í samhengi verkefnastjórnunar og útskýrðu hvernig þau tengjast. Af hverju eru þau mikilvæg fyrir verkefnastjórnun?",
        "guide": [
          "Lýstu hvernig sjálfsvitund felur í sér að þekkja eigin hegðun og áhrif hennar á aðra.",
          "Útskýrðu hvernig sértæk endurgjöf getur varpað ljósi á blindan blett. Tengdu við Johari-gluggann eða dæmi úr samstarfi.",
          "Sýndu hvernig verkefnastjóri getur brugðist við og fylgst með því hvort samskiptin batna."
        ],
        "source": "Lokapróf 2024, sp. 12, bls. 8."
      },
      {
        "id": "2024-13",
        "type": "essay",
        "topic": "Stjórnun skylduverkefnisins",
        "points": 10,
        "prompt": "Lýsið stuttlega með aðstoð grunnhugtaka verkefnastjórnunar hvað gekk vel og hvað hefði mátt bæta við verkefnastjórn í skylduverkefninu ykkar.",
        "guide": [
          "Veldu afmarkað atvik úr eigin verkefni sem sýnir hvað tókst vel. Tilgreindu hvaða vinnubrögð, ákvörðun eða skipting ábyrgðar skýrir árangurinn.",
          "Greindu annað atvik þar sem breyting hefði hjálpað. Tengdu það við hugtak, t.d. samhæfingu, samskipti eða verkefnisgát.",
          "Segðu hvaða breytingu þú myndir prófa næst og hvers vegna."
        ],
        "source": "Lokapróf 2024, sp. 13, bls. 9."
      },
      {
        "id": "2024-14",
        "type": "essay",
        "topic": "Verkefnisáætlun skylduverkefnisins",
        "points": 10,
        "prompt": "Lýsið stuttlega með aðstoð grunnhugtaka verkefnastjórnunar helstu styrkleikum og veikleikum verkefnisáætlanarinnar sem þið útbjugguð í skylduverkefninu.",
        "guide": [
          "Bentir þú á ákveðinn hluta ykkar eigin áætlunar sem nýttist vel og sýndir hvers vegna?",
          "Ræddu dæmi um veikleika, t.d. óljósa kröfu, óraunhæft mat eða óúthlutaða ábyrgð, ef það á við um ykkar áætlun.",
          "Útskýrðu áhrif þessa á framkvæmdina og hvað þið gætuð bætt."
        ],
        "source": "Lokapróf 2024, sp. 14, bls. 10."
      },
      {
        "id": "2024-15",
        "type": "essay",
        "topic": "Val á teymi",
        "points": 20,
        "prompt": "Yfirmaður þinn biður þig um aðstoð við að velja teymið. Hvað myndir þú ráðleggja henni?",
        "context": "Notaðu lýsinguna á aðstæðum verkefnastjórans ásamt efni úr kennslubók og frásögnum af eigin reynslu til að rökstyðja hvað þú myndir gera.\n\nÞú hefur verið ráðinn verkefnastjóri í nýsköpunarfyrirtæki þar sem 20 manns starfa við vöruþróun. Eftir nokkra daga í starfi kemur yfirmaður þinn til þín og biður þig um að stjórna verkefni sem á að fara að setja á laggirnar. Markmið verkefnisins er að uppfæra vöru sem hefur verið á markaðnum síðustu fimm árin.\n\nVaran er framleiðsluvara og er byggð á véleindatækni (e. mechatronics), þ.e. blöndu af véltækni (e. mechanics), rafeindatækni (e. electronics) og hugbúnaði (e. software). Hún naut mikilla vinsælda fyrstu þrjú árin en hefur átt undir högg að sækja upp á síðkastið í samkeppni við nýjar vörur samkeppnisaðilanna. Markaðs- og söludeildin hefur tekið saman lista yfir þær kröfur sem uppfærslan (afurð verkefnisins) á að uppfylla og næsta skref er að setja saman þverfaglegt teymi og gangsetja verkefnið.",
        "guide": [
          "Rökstyddu hvaða þekkingu uppfærsla véleindavörunnar krefst. Íhugaðu vélbúnað, rafeindir, hugbúnað og tengslin við fólk sem þekkir markaðinn.",
          "Lýstu hvernig 20 manna fyrirtæki gæti skipað lítinn kjarna og samið um aðgang að sérfræðingum meðfram daglegum rekstri.",
          "Skýrðu hvernig verkefnastjóri sem er nýr í starfi getur aflað þekkingar á vörunni, skýrt ábyrgð og komið samstarfinu af stað."
        ],
        "source": "Lokapróf 2024, sp. 15, bls. 12 (bakgrunnur á bls. 11)."
      },
      {
        "id": "2024-16",
        "type": "essay",
        "topic": "Val á vinnulagi",
        "points": 20,
        "prompt": "Yfirmaðurinn er að velta því fyrir sér hvort það sé ástæða til að breyta vinnulagi í þróunarverkefnum fyrirtækisins. Undanfarin tíu ár hafa þau verið unnin af þverfaglegum teymum með aðstoð hefðbundinna aðferða verkefnastjórnunar. Yfirmanninum finnst það verklag vera ósveigjanlegt og erfitt að taka tillit til nýrra upplýsinga og þekkingar eftir að af stað er farið. Hún hefur heyrt að sum fyrirtæki, sérstaklega hugbúnaðarfyrirtæki, noti svokallaðar Agile aðferðir verkefnastjórnunar til að ná fram auknum sveigjanleika. Hún spyr þig hvort það væri ástæða til að breyta til og nota slíkar aðferðir í nýja verkefninu. Hvað myndir þú ráðleggja henni?",
        "context": "Notaðu lýsinguna á aðstæðum verkefnastjórans ásamt efni úr kennslubók og frásögnum af eigin reynslu til að rökstyðja hvað þú myndir gera.\n\nÞú hefur verið ráðinn verkefnastjóri í nýsköpunarfyrirtæki þar sem 20 manns starfa við vöruþróun. Eftir nokkra daga í starfi kemur yfirmaður þinn til þín og biður þig um að stjórna verkefni sem á að fara að setja á laggirnar. Markmið verkefnisins er að uppfæra vöru sem hefur verið á markaðnum síðustu fimm árin.\n\nVaran er framleiðsluvara og er byggð á véleindatækni (e. mechatronics), þ.e. blöndu af véltækni (e. mechanics), rafeindatækni (e. electronics) og hugbúnaði (e. software). Hún naut mikilla vinsælda fyrstu þrjú árin en hefur átt undir högg að sækja upp á síðkastið í samkeppni við nýjar vörur samkeppnisaðilanna. Markaðs- og söludeildin hefur tekið saman lista yfir þær kröfur sem uppfærslan (afurð verkefnisins) á að uppfylla og næsta skref er að setja saman þverfaglegt teymi og gangsetja verkefnið.",
        "guide": [
          "Dragðu fram ástæður þess að óvissa, endurgjöf og kostnaður við breytingar eru mismunandi í hugbúnaði og vélbúnaði.",
          "Taktu rökstudda afstöðu. Þú getur t.d. tengt stuttar prófunarlotur hugbúnaðar við sameiginlegar vörður fyrir samþættingu og framleiðslu.",
          "Segðu hvernig þú myndir prófa nýtt verklag í fyrirtæki með tíu ára hefð, ákveða hver forgangsraðar kröfum og fylgjast með árangri."
        ],
        "source": "Lokapróf 2024, sp. 16, bls. 13 (bakgrunnur á bls. 11)."
      }
    ]
  },
  "2025": {
    "title": "Sjúkra- og upptökupróf 2025",
    "instructions": "Svaraðu öllum 16 spurningunum. Veldu eitt svar í hverri krossaspurningu (1–10). Skrifaðu svör við hugtakaspurningunum (11–12), spurningunum um þitt eigið skylduverkefni (13–14) og tilvikinu (15–16).",
    "questions": [
      {
        "id": "2025-1",
        "type": "choice",
        "topic": "Hlutverk verkefnastjórnunar",
        "points": 2,
        "prompt": "Byggt á stefnumarkandi hlutverki skipuheilda, hvað af eftirfarandi lýsir best hlutverki verkefnastjórnunar?",
        "options": [
          "Stjórnun flókinnar skipuheildar sem er að fara í gegnum miklar breytingar.",
          "Stjórnunaraðferð til að færa skipuheildina úr núverandi stöðu í ákveðna framtíðarstöðu með því að búa til afmarkaða og einstaka niðurstöðu.",
          "Stjórnun ferla til að tryggja öruggan rekstur í starfseminni.",
          "Stjórnunaraðferð til þess að tryggja að afurðum verkefna sé skilað á réttum tíma og innan þess kostnaðar sem skilgreindur hefur verið."
        ],
        "correct": 1,
        "guide": [
          "Verkefni getur verið leið skipuheildar til að hrinda stefnu í framkvæmd. Afmörkuð afurð verkefnis gerir henni kleift að færa sig í þá framtíðarstöðu sem hún sækist eftir."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 1, bls. 1."
      },
      {
        "id": "2025-2",
        "type": "choice",
        "topic": "Verkefnalíkanið",
        "points": 2,
        "prompt": "Hvað af eftirfarandi er EKKI hluti af verkefnalíkani (e. project model) kennslubókarinnar?",
        "options": [
          "Framkvæmd (e. execution)",
          "Gerð tímasettrar tímaáætlunar (e. accrued budget)",
          "Undirbúningur (e. pre-study)",
          "Verklok (e. closure)"
        ],
        "correct": 1,
        "guide": [
          "Undirbúningur, framkvæmd og verklok eru fasar í verkefnalíkaninu. Orðalag annars valkostar er tekið úr prófinu. Gerð áætlunar er verk sem unnið er innan fasa."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 2, bls. 1."
      },
      {
        "id": "2025-3",
        "type": "choice",
        "topic": "Hagsmunaaðilar",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir best hagsmunaaðilum (e. stakeholders)",
        "options": [
          "Aðilar sem hafa áhrif á verkefnið eða verða fyrir áhrifum af verkefninu.",
          "Aðilar sem ráða því hvort verkefnið verði framkvæmt.",
          "Aðilar sem hafa áhrif á verkefnið.",
          "Aðilar sem verða fyrir áhrifum af verkefninu."
        ],
        "correct": 0,
        "guide": [
          "Hópurinn nær bæði til þeirra sem geta haft áhrif á ákvarðanir og þeirra sem finna fyrir afleiðingum þeirra."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 3, bls. 2."
      },
      {
        "id": "2025-4",
        "type": "choice",
        "topic": "Niðurbrot verkþátta",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir því best hvað átt er við með 100% reglunni við niðurbrot verkþátta (e. work breakdown structure)?",
        "options": [
          "Niðurbrotið þarf að vera samþykkt af öllum hagsmunaaðilum.",
          "Niðurbrotið þarf að innhalda öll þau verk sem á að framkvæma í verkefninu.",
          "Niðurbrotið þarf að vera 100% rétt.",
          "Niðurbrotið þarf vera algerlega í samræmi við markmið verkefnisins."
        ],
        "correct": 1,
        "guide": [
          "Allt sem þarf að vinna innan afmörkunar verkefnisins á heima í verkþáttaskiptingunni. Undirþættir hvers liðar eiga saman að ná yfir alla vinnu liðarins."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 4, bls. 2."
      },
      {
        "id": "2025-5",
        "type": "choice",
        "topic": "Bundin leið",
        "points": 2,
        "prompt": "Á myndinni sést hvernig verkþættir tengjast ásamt tímaupplýsingum fyrir hvern verkþátt (ES: early start, EF: early finish, LS: late start, LF: late finish). Tímarnir eru í vikum. Hvaða verkþættir eru á bundnu leiðinni (e. critical path)?",
        "options": [
          "A-D-F-H-I",
          "A-B-C-G-I",
          "A-D-E-H-I",
          "A-D-C-G-I"
        ],
        "correct": 2,
        "guide": [
          "ES og LS eru jöfn fyrir A, D, E, H og I. Verkþættirnir hafa því engan slaka og mynda samfellda leið frá upphafi til loka."
        ],
        "image": "exam-assets/bundin-leid.webp",
        "imageAlt": "Verkþættir og forverar: A byrjar. B og D fylgja A. C fylgir B og D. E og F fylgja D. G fylgir C. H fylgir E og F. I fylgir G og H. Tímar í röðinni ES, EF, LS, LF: A (1, 3, 1, 3), B (4, 8, 6, 10), C (11, 14, 19, 22), D (4, 10, 4, 10), E (11, 24, 11, 24), F (11, 16, 19, 24), G (15, 24, 23, 32), H (25, 32, 25, 32), I (33, 34, 33, 34).",
        "source": "Sjúkra- og upptökupróf 2025, sp. 5, bls. 3."
      },
      {
        "id": "2025-6",
        "type": "choice",
        "topic": "Áætlanagerð",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir best muninum á hefðbundinni áætlanagerð og agile áætlanagerð eins og þeim er lýst í kennslubók?",
        "options": [
          "Ólíkt hefðbundinni áætlanagerð þá er í agile áætlanagerð ekki gert ráð fyrir hvernig verkþættir tengjast saman.",
          "Ólíkt hefðbundinni áætlanagerð þá er í agile áætlanagerð ekki gerðar neinar kostnaðaráætlanir.",
          "Ólíkt agile áætlanagerð þá er í hefðbundinni áætlanagerð ekki gerð nein forgangsröðun.",
          "Ólíkt agile áætlanagerð þá er í hefðbundinni áætlanagerð útbúin tímasett kostnaðaráætlun."
        ],
        "correct": 3,
        "guide": [
          "Í samanburði kennslubókarinnar er kostnaður verkþátta lagður á tímalínu í hefðbundnu áætluninni. Í kviku verklagi er hægt að stýra kostnaði með stöðugu teymi og föstum tímalotum."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 6, bls. 4."
      },
      {
        "id": "2025-7",
        "type": "choice",
        "topic": "Ræsifundur",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir best hlutverki ræsifunda (e. kick-off meetings) í upphafi verkefna?",
        "options": [
          "Að velja fólk í teymið.",
          "Að byggja upp liðsanda.",
          "Að byggja upp liðsanda og mynda sameiginlega sýn á verkefnið sem allt teymið stendur á bak við.",
          "Að ákveða tilgang og markmið verkefnisins."
        ],
        "correct": 2,
        "guide": [
          "Á ræsifundi skapar teymið sameiginlegan skilning á því sem það ætlar að ná fram og leggur grunn að samstarfi."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 7, bls. 4."
      },
      {
        "id": "2025-8",
        "type": "choice",
        "topic": "Unnið virði",
        "points": 2,
        "prompt": "Í útreikningum tengt unnu virði (e. earned value) hvað lýsir best útreiknuðu stærðinni Estimate at Completion (EAC)?",
        "options": [
          "Mismunur upphaflegrar kostnaðaráætlunar og núverandi raunkostnaðar.",
          "Upphaflegt mat á heildarkostnaði verkefnis.",
          "Áætlaður kostnaður sem þarf til þess að klára alla vinnu sem eftir er, frá tiltekinni dagsetningu.",
          "Áætlaður heildarkostnaður verkefnis við verkefnislok."
        ],
        "correct": 3,
        "guide": [
          "EAC er uppfærð spá um heildarkostnað við lok verkefnis. Hún nær bæði til áfallins kostnaðar og þess kostnaðar sem áætlað er að eigi eftir að falla til (ETC)."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 8, bls. 5."
      },
      {
        "id": "2025-9",
        "type": "choice",
        "topic": "Mat í verkefnislok",
        "points": 2,
        "prompt": "Hvað af eftirfarandi lýsir því best hvað sé æskilegt að meta (e. evaluate) í lok verkefnis?",
        "options": [
          "Áhrif verkefnisins á hagsmunaaðila og áhrif hagsmunaaðila á verkefnið.",
          "Bæði frávik frá áætlun og vinnubrögð í verkefninu.",
          "Frávik frá áætlun.",
          "Vinnubrögð í verkefninu"
        ],
        "correct": 1,
        "guide": [
          "Berðu raunútkomu saman við áætlun og skoðaðu vinnubrögðin sem leiddu til hennar. Hvort tveggja nýtist við næsta verkefni."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 9, bls. 5."
      },
      {
        "id": "2025-10",
        "type": "choice",
        "topic": "Mat á áhrifum",
        "points": 2,
        "prompt": "Hvenær er heppilegast að meta áhrif (e. impact) verkefna?",
        "options": [
          "Í verkefnislok.",
          "Sex mánuðum eftir að verkefni lýkur.",
          "Það er mismunandi eftir verkefnum og eðlilegast að ákveða viðeigandi dagsetningu í lok verkefnis.",
          "Áður en verkefni lýkur."
        ],
        "correct": 2,
        "guide": [
          "Veldu dagsetningu þegar raunhæft er að áhrif verkefnisins séu komin fram. Í lok verkefnisins þarf að liggja fyrir hvenær sú eftirfylgni fer fram."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 10, bls. 6."
      },
      {
        "id": "2025-11",
        "type": "essay",
        "topic": "Hagaðilar, áhætta og samskipti",
        "points": 10,
        "prompt": "Skilgreindu hugtökin hagaðilagreining (e. stakeholder analysis), áhættugreining (e. risk analysis) og samskiptaáætlun (e. communication plan) í samhengi verkefnastjórnunar og útskýrðu hvernig þau tengjast. Af hverju eru þau mikilvæg fyrir verkefnastjórnun?",
        "guide": [
          "Greindu á milli þess að kortleggja áhrif og væntingar hagaðila, meta líkur og áhrif óvissuþátta og ákveða hver miðlar hverju til hvers, hvenær og hvernig.",
          "Tengdu þetta með dæmi. Hvaða áhætta skapast ef mikilvægur hagaðili kemur of seint að verkefninu og hvernig mætti bregðast við með skipulögðu samráði?",
          "Útskýrðu hvernig fylgja má viðbragðinu eftir og uppfæra samskiptaáætlun þegar aðstæður breytast."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 11, bls. 7."
      },
      {
        "id": "2025-12",
        "type": "essay",
        "topic": "Sjálfsvitund og endurgjöf",
        "points": 10,
        "prompt": "Skilgreindu hugtökin sjálfsvitund (e. self-awareness) og endurgjöf (e. feedback) í samhengi verkefnastjórnunar og útskýrðu hvernig þau tengjast. Af hverju eru þau mikilvæg fyrir verkefnastjórnun og hvaða leiðir myndir þú nefna til þess að styrkja þessa hæfni?",
        "guide": [
          "Lýstu hvernig sjálfsvitund felur í sér að þekkja eigin hegðun og áhrif hennar á aðra.",
          "Útskýrðu hvernig sértæk endurgjöf getur varpað ljósi á blindan blett. Tengdu við Johari-gluggann eða dæmi úr samstarfi.",
          "Sýndu hvernig verkefnastjóri getur brugðist við og fylgst með því hvort samskiptin batna.",
          "Nefndu framkvæmanlegar leiðir til að efla hæfnina, svo sem að biðja um endurgjöf um afmarkaða hegðun, ígrunda ákveðið atvik og prófa breytt viðbragð."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 12, bls. 8."
      },
      {
        "id": "2025-13",
        "type": "essay",
        "topic": "Þróun teymis í skylduverkefninu",
        "points": 10,
        "prompt": "Þróun teymis í skylduverkefninu.\n\na) Lýsið stuttlega með aðstoð grunnhugtaka verkefnateyma úr kennslubók hvað gekk vel og hvað hefði mátt ganga betur í samvinnu ykkar teymis í skylduverkefninu ykkar.\n\nb) Í kennslubók er fjallað um líkan Susan Wheelan þegar kemur að þróun og þroska sjálfstýrandi teyma (e. Self-governing teams) sem skiptir þroskaferlinu í fjögur stig. Þessi stig heita á ensku Affiliation & Security, Opposition & Conflict, Trust & Structure og Work & Productivity. Lýsið stuttlega hverju stigi fyrir sig, ásamt því að spegla þroskaferli ykkar skylduverkefnisteymis í hverju þeirra.",
        "guide": [
          "a) Veldu dæmi um árangursríka samvinnu og annað um áskorun. Útskýrðu atvikin með hugtökum um t.d. hlutverk, traust eða ákvarðanatöku.",
          "b) Lýstu því hvernig fólk leitar öryggis og tengsla í nýjum hópi, tekst á um vinnubrögð, byggir upp traust og skýrari verkaskiptingu og vinnur loks sjálfstætt að sameiginlegu markmiði.",
          "Tengdu hvert stig við raunverulegt atvik úr hópnum. Ef merki um tiltekið stig vantaði, rökstyddu það með eigin athugun."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 13, bls. 9."
      },
      {
        "id": "2025-14",
        "type": "essay",
        "topic": "Verkefnisáætlun skylduverkefnisins",
        "points": 10,
        "prompt": "Verkefnisáætlun í skylduverkefni.\n\na) Lýsið stuttlega með aðstoð grunnhugtaka verkefnastjórnunar helstu styrkleikum og veikleikum verkefnisáætlunarinnar sem þið útbjugguð í skylduverkefninu.\n\nb) Með tilliti til eðlis þess verkefnis sem þið völduð, lýsið stuttlega hvaða þættir áætlunarinnar skipta að ykkar mati mestu til þess að verkefniseigandi og/eða bakhjarl hrindi verkefninu í framkvæmd.",
        "guide": [
          "a) Vísaðu í ákveðinn lið eigin áætlunar og rökstyddu hvað reyndist sterkt, hvað vantaði og hvaða afleiðingar það hefði við framkvæmd.",
          "b) Veldu þá þætti sem eiga mest við ykkar verkefni, t.d. ávinning, fjárþörf, mannafla eða áhættu. Útskýrðu hvaða forsendur bakhjarl þyrfti til að geta tekið ákvörðun."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 14, bls. 10."
      },
      {
        "id": "2025-15",
        "type": "essay",
        "topic": "Afmörkun verkefnis, breytingastjórn og verklok",
        "points": 20,
        "prompt": "Miðað við framangreinda stöðu, ræðir þú stöðuna við verkefniseigandann, sem jafnframt er forstjóri OF. Þið verðið ásátt um að mikilvægt sé að ná utan um skýra afmörkun og umfang verkefnis sem og breytingastjórn. Hvorugt var sérstaklega skilgreint fyrir verkefnið þegar það lagði af stað.\n\na) Hvernig myndir þú leggja til að nálgast afmörkun (e. scope) út frá núverandi stöðu?\n\nb) Hvernig myndir þú leggja til að útfæra skýrt breytingaferli (e. change management) innan verkefnisins og af hverju væri það mikilvægt?\n\nc) Hvernig myndir þú leggja til að ná sátt um verklok (e. closure) á verkefninu og hvernig myndir þú útfæra sjálf verklokin?",
        "context": "Notaðu lýsinguna á aðstæðum verkefnastjórans ásamt efni úr kennslubók og frásögnum af eigin reynslu til að rökstyðja hvað þú myndir gera.\n\nSkipulagsheildin. Orkufyrirtækið (OF) framleiðir og selur raforku til heimila og smáfyrirtækja. Fyrirtækið byggir á gömlum grunni og var nánast í einokunaraðstöðu lengi vel á markaði, en með virkri samkeppni hefur OF tekið markviss skref í átt að nútímalegri þjónustuvæðingu. Breytingar hafa ekki verið auðveldar í starfsemi OF en með stefnuáherslu um stafræna umbreytingu vonast stjórnendur til þess að hraða nútímavæðingu og nauðsynlegum breytingum í átt að kvikari, þjónustuvæddari starfsemi og tryggja þannig stöðu sína á markaði.\n\nVerkefnið. Eitt af lykilverkefnum í stafrænu umbreytingarferli OF er MínOrka, app og þjónustugátt þar sem viðskiptavinir OF geta fylgst með eigin orkunotkun, hlaðið rafmagnsbílinn, sótt þjónustu og jafnvel spjallað við snjallmenni varðandi þjónustu og upplýsingagjöf. Verkefnið var áætlað 18 mánuðir að lengd og heildarkostnaðaráætlun var um 250 milljónir ISK.\n\nAðstæðurnar. Þú hefur verið ráðinn sem verkefnastjóri hjá OF til að taka við þessu verkefni eftir að fyrri verkefnastjóri hætti fyrir um mánuði síðan. Verkefnið er komið vel inn í framkvæmdarhluta (e. execution) og ætti samkvæmt tímaáætlun að fara inn í verklok (e. closure) eftir um 6 mánuði. Þegar þú hefur fengið tækifæri til þess að setja þig betur inn í stöðuna blasa við krefjandi aðstæður í verkefninu.\n\n1) Verkefnisnálgun og fyrri verkefnisstjóri. Innan OF er talsverð hefð fyrir verkefnastjórnun, en fyrst og fremst í vel skilgreindum verklegum framkvæmdum. Með þessari nýlegu stafrænu umbreytingaráætlun var ákveðið að nýta agile aðferðir frekar en hefðbundnara ferli. Aðferðirnar voru talsvert framandi fyrir OF og þrátt fyrir að hluti af þróunarteyminu hafi verið verktakar sem þekktu agile aðferðir vel, þá hefur reynst erfitt að innleiða þær. Fyrri verkefnastjóri þessa verkefnis hafði reynslu úr hefðbundnari verkefnum innan OF en þrátt fyrir góðan vilja þá reyndist honum erfitt að færa sig yfir í agile aðferðir og að lokum reyndist álag og streita sem fylgdu verkefninu og nýrri nálgun of mikil, sem leiddu til þess að hann sagði upp störfum.\n\n2) Staða MínOrka smáforrits. App og þjónustugátt eru komin í loftið, en aðeins fyrir takmarkaðan hóp viðskiptavina í beta-útgáfu. Sölu- og markaðsstjóri OF (einn af lykilhagsmunaaðilum verkefnisins) er ekki ánægður með að útfærsla á snjallhluta sem nýta átti gervigreind hefur ekki verið útfærð og segist ekki munu samþykkja verklok nema að sá hluti verði kláraður. Við skoðun á stofnskrá (e. Project Charter) sérðu að það er minnst á snjallhluta kerfisins í því skjali, en engar kröfur hafa verið settar fram í verkefnisáætlun (e. project management plan).\n\n3) Rekstrarhluti. Þjónustustjórinn er alls ekki ánægður með núverandi útgáfu af MínOrka, því mikil vinna er hjá UT-rekstri við að halda kerfinu á lífi, flókin samþætting við eldri kerfi kalli á mikla vöktun og mikið berst inn af kvörtunum og símtölum frá notendum þjónustunnar.\n\n4) Verkefnateymið. Mikil þreyta er komin í verkefnateymið vegna mikils álags, erfiðrar samþættingar við eldri kerfi og verktakarnir eru farnir að telja dagana þangað til þeir losna úr þessu verkefni.\n\n5) Kostnaður verkefnis. Áætlaður kostnaður verkefnisins er þegar kominn mjög nærri áætluðum heildarkostnaði, þó enn sé hálft ár eftir af verkefnistímanum.",
        "guide": [
          "a) Berðu stofnskrá saman við kröfur og beta-útgáfuna. Hvað er innan og utan umfangs? Hvernig getur eigandinn forgangsraðað snjallhlutanum þegar fjárheimildin er nær uppurin og sex mánuðir eftir?",
          "b) Lýstu ferli frá skráningu breytingabeiðni til áhrifa- og kostnaðarmats, ákvörðunar með skýru umboði, uppfærslu áætlunar og upplýsingagjafar. Rökstyddu hvernig það leysir ágreining um nýjar kröfur.",
          "c) Leggðu fram prófanleg viðtökuskilyrði og tilgreindu hver samþykkir. Taktu á afhendingu til rekstrar, óloknum atriðum, þekkingarflutningi verktaka, lærdómi og ábyrgð á ávinningsmati."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 15, bls. 12 (bakgrunnur á bls. 11)."
      },
      {
        "id": "2025-16",
        "type": "essay",
        "topic": "Teymið, innleiðing og breytingastjórn",
        "points": 20,
        "prompt": "Samtal þitt við verkefniseigandann leiðir einnig að fleiri þáttum verkefnisins, þar sem einhvern veginn þarf að bregðast við núverandi áskorunum. Þetta á við gagnvart verkefnateyminu, hópnum sem sér um rekstur og þjónustu MínOrka og ekki síst viðskiptavinum OF.\n\na) Hvernig myndir þú leggja til að byggja upp traust, samheldni og stemningu í verkefnateyminu?\n\nb) Hvernig myndir þú leggja til að endurreisa traust, samvinnu og tengsl við rekstrarhluta OF?\n\nc) Hvernig myndir þú leggja til að nálgast samskipti og breytingastjórn gagnvart viðskiptavinum OF um þessa nýju vöru og stafrænu vegferð fyrirtækisins?",
        "context": "Notaðu lýsinguna á aðstæðum verkefnastjórans ásamt efni úr kennslubók og frásögnum af eigin reynslu til að rökstyðja hvað þú myndir gera.\n\nSkipulagsheildin. Orkufyrirtækið (OF) framleiðir og selur raforku til heimila og smáfyrirtækja. Fyrirtækið byggir á gömlum grunni og var nánast í einokunaraðstöðu lengi vel á markaði, en með virkri samkeppni hefur OF tekið markviss skref í átt að nútímalegri þjónustuvæðingu. Breytingar hafa ekki verið auðveldar í starfsemi OF en með stefnuáherslu um stafræna umbreytingu vonast stjórnendur til þess að hraða nútímavæðingu og nauðsynlegum breytingum í átt að kvikari, þjónustuvæddari starfsemi og tryggja þannig stöðu sína á markaði.\n\nVerkefnið. Eitt af lykilverkefnum í stafrænu umbreytingarferli OF er MínOrka, app og þjónustugátt þar sem viðskiptavinir OF geta fylgst með eigin orkunotkun, hlaðið rafmagnsbílinn, sótt þjónustu og jafnvel spjallað við snjallmenni varðandi þjónustu og upplýsingagjöf. Verkefnið var áætlað 18 mánuðir að lengd og heildarkostnaðaráætlun var um 250 milljónir ISK.\n\nAðstæðurnar. Þú hefur verið ráðinn sem verkefnastjóri hjá OF til að taka við þessu verkefni eftir að fyrri verkefnastjóri hætti fyrir um mánuði síðan. Verkefnið er komið vel inn í framkvæmdarhluta (e. execution) og ætti samkvæmt tímaáætlun að fara inn í verklok (e. closure) eftir um 6 mánuði. Þegar þú hefur fengið tækifæri til þess að setja þig betur inn í stöðuna blasa við krefjandi aðstæður í verkefninu.\n\n1) Verkefnisnálgun og fyrri verkefnisstjóri. Innan OF er talsverð hefð fyrir verkefnastjórnun, en fyrst og fremst í vel skilgreindum verklegum framkvæmdum. Með þessari nýlegu stafrænu umbreytingaráætlun var ákveðið að nýta agile aðferðir frekar en hefðbundnara ferli. Aðferðirnar voru talsvert framandi fyrir OF og þrátt fyrir að hluti af þróunarteyminu hafi verið verktakar sem þekktu agile aðferðir vel, þá hefur reynst erfitt að innleiða þær. Fyrri verkefnastjóri þessa verkefnis hafði reynslu úr hefðbundnari verkefnum innan OF en þrátt fyrir góðan vilja þá reyndist honum erfitt að færa sig yfir í agile aðferðir og að lokum reyndist álag og streita sem fylgdu verkefninu og nýrri nálgun of mikil, sem leiddu til þess að hann sagði upp störfum.\n\n2) Staða MínOrka smáforrits. App og þjónustugátt eru komin í loftið, en aðeins fyrir takmarkaðan hóp viðskiptavina í beta-útgáfu. Sölu- og markaðsstjóri OF (einn af lykilhagsmunaaðilum verkefnisins) er ekki ánægður með að útfærsla á snjallhluta sem nýta átti gervigreind hefur ekki verið útfærð og segist ekki munu samþykkja verklok nema að sá hluti verði kláraður. Við skoðun á stofnskrá (e. Project Charter) sérðu að það er minnst á snjallhluta kerfisins í því skjali, en engar kröfur hafa verið settar fram í verkefnisáætlun (e. project management plan).\n\n3) Rekstrarhluti. Þjónustustjórinn er alls ekki ánægður með núverandi útgáfu af MínOrka, því mikil vinna er hjá UT-rekstri við að halda kerfinu á lífi, flókin samþætting við eldri kerfi kalli á mikla vöktun og mikið berst inn af kvörtunum og símtölum frá notendum þjónustunnar.\n\n4) Verkefnateymið. Mikil þreyta er komin í verkefnateymið vegna mikils álags, erfiðrar samþættingar við eldri kerfi og verktakarnir eru farnir að telja dagana þangað til þeir losna úr þessu verkefni.\n\n5) Kostnaður verkefnis. Áætlaður kostnaður verkefnisins er þegar kominn mjög nærri áætluðum heildarkostnaði, þó enn sé hálft ár eftir af verkefnistímanum.",
        "guide": [
          "a) Tengdu álag teymisins og stöðu verktakanna við raunhæfar aðgerðir. Hvaða samtal eða baksýnisrýni myndi gera vandamálin sýnileg og hvernig væri hægt að jafna álag?",
          "b) Sýndu hvernig rekstur getur tekið þátt í forgangsröðun og viðtöku. Tengdu ráðin við vöktun, samþættingu eldri kerfa og kvartanir notenda.",
          "c) Aðgreindu þarfir beta-notenda og annarra viðskiptavina. Útskýrðu hvernig innleiðing í áföngum, þjálfun eða endurgjöf gæti aukið notkun og hvernig mæla mætti árangurinn."
        ],
        "source": "Sjúkra- og upptökupróf 2025, sp. 16, bls. 13 (bakgrunnur á bls. 11)."
      }
    ]
  }
};
