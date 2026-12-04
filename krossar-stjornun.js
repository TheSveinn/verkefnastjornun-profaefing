// Spurningarnar byggja á tilgreindum kennsluglærum. Blaðsíðutölur miðast við PDF-skjölin.
// Reiturinn correct vísar í rétta svarmöguleikann. Talning hefst á núlli.
window.KROSSAR_STJORNUN = [
  {
    id: "kst-01",
    topic: "Stjórnskipulag",
    prompt: "Deildarstjóri ákveður hve miklum tíma hönnuður má verja í verkefni. Verkefnastjóri ákveður í hvaða röð hönnuðurinn vinnur verkþætti þess. Hvaða skipulag lýsir þessu best?",
    options: [
      "Verkefnaskipulag þar sem teymið heyrir að öllu leyti undir verkefnastjóra.",
      "Deildaskipulag þar sem deildarstjórinn stýrir einnig daglegri verkefnavinnu.",
      "Sjálfstýrt teymi þar sem liðsmenn ráða bæði mönnun og forgangsröðun.",
      "Fléttuskipulag þar sem verkefni og fagdeild deila stjórn."
    ],
    correct: 3,
    guide: ["Í fléttuskipulagi hefur starfsmaður tengsl bæði við fagdeild sína og verkefnið. Stjórnendurnir þurfa að samræma mönnun og forgang."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 12"
  },
  {
    id: "kst-02",
    topic: "Stjórnskipulag",
    prompt: "Við ákvörðunarhlið fær stýrihópur niðurstöður úr tilraunaframleiðslu. Hvað er hópurinn að ákveða þegar hann afgreiðir málið?",
    options: [
      "Hvaða aðferð hver tæknimaður noti við næstu framleiðslumælingu.",
      "Hver taki við daglegri verkstjórn á hverri vakt næsta áfanga.",
      "Hvort niðurstöðurnar réttlæti fjárfestingu í næsta áfanga.",
      "Hvernig mælingar tilraunaframleiðslunnar skuli bókaðar í tímaskrá."
    ],
    correct: 2,
    guide: ["Við hlið metur stýrihópurinn forsendur næsta áfanga. Hann getur heimilað framhald, óskað eftir breytingu eða stöðvað verkefnið."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 10–11"
  },
  {
    id: "kst-03",
    topic: "Stjórnskipulag",
    prompt: "Í hlutverkafléttu (RACI) eru tveir skráðir með A fyrir sömu ákvörðun. Hvað ætti að skýra áður en ákvörðunin er tekin?",
    options: [
      "Hvor þeirra framkvæmir stærri hluta þeirrar vinnu sem fylgir ákvörðuninni.",
      "Hvernig báðir geta fengið tilkynningu eftir að ákvörðunin er tekin.",
      "Hvernig þeir skipta á milli sín söfnun upplýsinga fyrir ákvörðunina.",
      "Hvor þeirra hefur lokaumboð til að samþykkja niðurstöðuna."
    ],
    correct: 3,
    guide: ["A táknar endanlega ábyrgð og á að vera hjá einum í hverri línu. Fleiri en einn geta unnið verkið eða komið að samráði."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 15–16"
  },
  {
    id: "kst-04",
    topic: "Stjórnskipulag",
    prompt: "Vörueigandi má ráða umfangi útgáfu innan samþykkts fjárhagsramma. Hvaða ákvörðun fellur undir umboð hans í agile-verkefni?",
    options: [
      "Að hækka heildarfjárveitingu til að rúma báða eiginleikana.",
      "Að færa aðgengisúrbót ofar í bakskrána en nýtt útlitsþema.",
      "Að flytja forritara úr ótengdu verkefni milli deilda.",
      "Að leggja fyrir þróunarteymið hvaða forritunaraðferð það verði að nota."
    ],
    correct: 1,
    guide: ["Vörueigandi forgangsraðar vinnu eftir virði innan rammans. Teymið velur útfærsluna og breyting á fjárveitingu krefst annars umboðs."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 14"
  },
  {
    id: "kst-05",
    topic: "Stjórnskipulag",
    prompt: "Verkefnastjóri felur reyndum starfsmanni að leiða samþættingarpróf. Hvað þarf að fylgja svo um virkt framsal sé að ræða?",
    options: [
      "Flutningur á ábyrgð á heildarmarkmiðum verkefnisins til prófstjórans.",
      "Skýr niðurstaða, viðeigandi ákvörðunarumboð og samkomulag um eftirfylgni.",
      "Nákvæm fyrirmæli um hvert skref og samþykki verkefnastjóra fyrir öllum ákvörðunum.",
      "Breyting á stofnskrá þannig að starfsmaðurinn taki við hlutverki verkefniseiganda."
    ],
    correct: 1,
    guide: ["Framsal felur í sér heimild til að ráða framkvæmd tiltekins verks. Verkefnastjóri heldur ábyrgð á heildarárangri og fylgir niðurstöðunni eftir."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 26–27"
  },
  {
    id: "kst-06",
    topic: "Stjórnskipulag",
    prompt: "Framkvæmdastjóri, notendafulltrúi og tækniráðgjafi sitja sama fund. Hvað sker úr um hver þeirra má samþykkja breytingu á afhendingardegi?",
    options: [
      "Umboðið sem gildir fyrir þessa tegund og stærð breytingar.",
      "Starfsaldur hvers og eins í skipulagsheildinni.",
      "Hvort viðkomandi hafi fyrst sett fram breytingartillöguna.",
      "Hversu ítarlega viðkomandi getur útskýrt tæknilegar afleiðingar."
    ],
    correct: 0,
    guide: ["Umboð til breytinga ræðst af samþykktu stjórnskipulagi og áhrifum breytingarinnar. Ráðgjöf eða fundarseta veitir ekki sjálfkrafa ákvörðunarrétt."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 9–11, 29–30"
  },
  {
    id: "kst-07",
    topic: "Tilgangur, markmið og kröfur",
    prompt: "Stofnun hyggst stytta bið umsækjenda. Hver eftirfarandi setninga lýsir mælanlegu markmiði um ávinning?",
    options: [
      "Teymið setji nýja umsóknargátt í loftið fyrir lok september.",
      "Tæknideild haldi tvö námskeið um móttöku stafrænna umsókna.",
      "Miðgildi biðtíma fari úr tíu dögum í sex daga innan hálfs árs frá opnun.",
      "Gáttin bjóði upp á staðfestingarpóst þegar umsókn berst."
    ],
    correct: 2,
    guide: ["Styttri bið er sá bati sem sóst er eftir. Setningin tilgreinir fyrra gildi, markgildi og hvenær árangurinn verði metinn."],
    source: "V4.2 · Verkefnisáætlun, DISC og viðbótarverkefni, bls. 21–22"
  },
  {
    id: "kst-08",
    topic: "Tilgangur, markmið og kröfur",
    prompt: "Sveitarfélag vill auðvelda börnum ferð til skóla. Hver setning lýsir kröfu til afurðarinnar?",
    options: [
      "Skólinn vilji stuðla að virkari ferðamátum barna allt árið.",
      "Fleiri nemendur hjóli en í ferðavenjukönnun síðasta hausts.",
      "Við skólann verði minnst 40 læsanleg hjólastæði undir þaki.",
      "Sviðsstjóri beri ábyrgð á mælingu ferðavenja næsta vor."
    ],
    correct: 2,
    guide: ["Fjöldi læsanlegra stæða og skjól eru eiginleikar afurðar sem má kanna við afhendingu. Hin atriðin lýsa tilgangi, útkomu og ábyrgð á mælingu."],
    source: "V4.2 · Verkefnisáætlun, DISC og viðbótarverkefni, bls. 7–8, 21–22"
  },
  {
    id: "kst-09",
    topic: "Tilgangur, markmið og kröfur",
    prompt: "Eigandi setur lágmarksviðmið (MIN) og hámarksviðmið (MAX) fyrir sama markmið. Hvernig á að lesa þessi viðmið?",
    options: [
      "MIN miðast við áætlun verkefnastjóra og MAX við fjárveitingu eigandans.",
      "MIN lýsir stöðunni fyrir verkefnið og MAX stöðunni við afhendingu.",
      "MIN er lægsta ásættanlega niðurstaða og MAX það sem stefnt er að ef vel gengur.",
      "MIN miðast við líklegustu niðurstöðu og MAX við verstu mögulegu niðurstöðu."
    ],
    correct: 2,
    guide: ["Lágmark og hámark lýsa samþykktu árangursbili. Grunnmæling á stöðunni fyrir verkefnið er sjálfstætt viðmið."],
    source: "V4.2 · Verkefnisáætlun, DISC og viðbótarverkefni, bls. 21"
  },
  {
    id: "kst-10",
    topic: "Tilgangur, markmið og kröfur",
    prompt: "Stofnskrá segir að ráðstefnudagurinn sé fastur, kostnaðarþakið bindandi og fjöldi málstofa sveigjanlegur. Húsaleiga hækkar. Hvaða valkost á fyrst að kanna í samræmi við þessar áherslur?",
    options: [
      "Að fækka málstofum þannig að dagsetning og fjárhagsrammi haldist.",
      "Að færa ráðstefnuna þangað til húsaleiga lækkar á ný.",
      "Að hækka kostnaðarþakið svo fjöldi málstofa haldist óbreyttur.",
      "Að samþykkja hærri leigu og ákveða síðar hvaða skorða víkur."
    ],
    correct: 0,
    guide: ["Stofnskráin tilgreinir hvaða skorða má víkja. Umfangið er sveigjanlegt hér og því eðlilegt að meta minni útfærslu fyrst."],
    source: "V2.1 · Teymisvinna, verkefnastrigi og stofnskrá, bls. 31"
  },
  {
    id: "kst-11",
    topic: "Tilgangur, markmið og kröfur",
    prompt: "Notendur óska eftir að „einfaldara verði að leiðrétta bókun“. Hvert er heppilegasta næsta skrefið áður en lausn er valin?",
    options: [
      "Að setja nýjan leiðréttingarhnapp í kostnaðaráætlun sem samþykkta afurð.",
      "Að kanna hvar notendur lenda í vanda og orða prófanlega kröfu út frá því.",
      "Að flokka breytinguna sem tæknivandamál og láta forritara velja umfang hennar.",
      "Að gera notendahópnum grein fyrir hvaða útlit fellur best að núverandi kerfi."
    ],
    correct: 1,
    guide: ["Óskin leiðir að þörf sem þarf að skilja áður en hún verður að kröfu. Þá er hægt að bera lausnir saman og prófa hvort þær mæta þörfinni."],
    source: "V5.1 · Hugleiðingar, baksýnisrýni og greiningin, bls. 25–28"
  },
  {
    id: "kst-12",
    topic: "Hagaðilar og samskipti",
    prompt: "Hagaðilagreining sýnir að deild með ákvörðunarvald um nauðsynlegt rekstrarleyfi hefur efasemdir um lausnina. Hvaða aðgerð er best rökstudd?",
    options: [
      "Að færa deildinni endanlegt ákvörðunarvald yfir allri hönnun afurðarinnar.",
      "Að ræða forsendur leyfisins og áhyggjur deildarinnar áður en hönnun er fest.",
      "Að senda deildinni sömu lokakynningu og almennum notendum eftir samþykkt hönnunar.",
      "Að skilgreina deildina sem verkkaupa þar sem leyfið er forsenda afhendingar."
    ],
    correct: 1,
    guide: ["Áhrif og afstaða deildarinnar kalla á snemmbært samráð. Leyfisveiting veitir henni afmarkað vald og skilgreinir hvaða atriði þarf að ræða."],
    source: "V5.1 · Hugleiðingar, baksýnisrýni og greiningin, bls. 25–27"
  },
  {
    id: "kst-13",
    topic: "Hagaðilar og samskipti",
    prompt: "Íbúar hafa skoðanir á tveimur lóðum. Bæjarstjórn á lokaákvörðun en lofar að leita álits íbúa og skýra hvernig athugasemdir nýttust. Á hvaða samráðsstigi er þetta?",
    options: [
      "Að upplýsa íbúa um tekna ákvörðun.",
      "Að ráðfæra sig við íbúa.",
      "Að valdefla íbúa til að velja lóðina.",
      "Að fela íbúum daglega verkstjórn."
    ],
    correct: 1,
    guide: ["Bæjarstjórn leitar álits á meðan valið er enn opið og skýrir hvernig hún notar það. Lokaákvörðunin er áfram hjá bæjarstjórninni."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 21–22"
  },
  {
    id: "kst-14",
    topic: "Hagaðilar og samskipti",
    prompt: "Hvaða færsla í samskiptaáætlun er nægilega skýr til að hægt sé að fylgja henni eftir?",
    options: [
      "Áhætta við afhendingu skal vera sýnileg öllum sem hafa hagsmuni af lausninni.",
      "Verkefnastjóri og rekstur nota sameiginlegt tungumál þegar afhending nálgast.",
      "Staða rekstrar skiptir mestu þegar líður að lokaákvörðun um afhendingu.",
      "Verkefnastjóri sendir rekstrarstjóra vikulega stöðuskýrslu í tölvupósti um tilbúnað kerfisins og óleystar bilanir."
    ],
    correct: 3,
    guide: ["Rétta færslan tilgreinir sendanda, viðtakanda, efni, leið og tíðni. Þannig verður hægt að kanna hvort samskiptin eigi sér stað."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 21–24"
  },
  {
    id: "kst-15",
    topic: "Hagaðilar og samskipti",
    prompt: "Eftir verkfund telja tveir verkstjórar sig báðir eiga að panta sama búnaðinn. Hvaða skráning hefði best komið í veg fyrir tvíverknaðinn?",
    options: [
      "Nákvæm endursögn í tímaröð á því sem báðir sögðu um pöntunina.",
      "Listi yfir starfsheiti allra sem sátu fundinn og sáu kostnaðartöluna.",
      "Almenn yfirlýsing um að báðir styðji sameiginlega ákvörðun fundarins.",
      "Eitt aðgerðaratriði sem tilgreinir hvað á að panta, hver pantar og fyrir hvaða dag."
    ],
    correct: 3,
    guide: ["Skýrt aðgerðaratriði tengir næsta skref við einn ábyrgðaraðila og skiladag. Þar með sést hver á að framkvæma ákvörðunina."],
    source: "V9.2 · Verkefnisgát, unnið virði og afhending, bls. 9, 13"
  },
  {
    id: "kst-16",
    topic: "Hagaðilar og samskipti",
    prompt: "Breyta á opnunartíma heilsugæslu. Hvert dæmi sýnir skýrast að fólk getur verið hagaðili án þess að hafa formlegt ákvörðunarvald um breytinguna?",
    options: [
      "Kvöldvaktarfólk sem getur misst aðgang að viðtölum fyrir vinnu.",
      "Framkvæmdastjóri sem staðfestir nýja opnunartímann.",
      "Sviðsstjóri sem samþykkir breytta vaktaskiptingu.",
      "Fjármálastjóri sem heimilar nauðsynlega aukafjárveitingu."
    ],
    correct: 0,
    guide: ["Kvöldvaktarfólkið finnur fyrir áhrifum breytingarinnar þótt það samþykki hvorki opnunartíma né fjárveitingu. Hagaðilagreining þarf að ná til slíks hóps."],
    source: "V5.1 · Hugleiðingar, baksýnisrýni og greiningin, bls. 25–27"
  },
  {
    id: "kst-17",
    topic: "Teymisvinna",
    prompt: "Hvaða atriði á best heima í teymissáttmála?",
    options: [
      "Hvaða fjárhæð eigandinn heimilar til kaupa á utanaðkomandi þjónustu.",
      "Hver ber endanlega ábyrgð á ávinningi eftir að verkefninu lýkur.",
      "Hvaða eiginleikar afurðarinnar verða prófaðir fyrir formlega viðtöku.",
      "Hvernig teymið gefur endurgjöf og tekur á seinkun einstakra framlaga."
    ],
    correct: 3,
    guide: ["Teymissáttmáli er samkomulag liðsmanna um hvernig þeir vinna saman. Sameiginleg viðmið hjálpa þegar á reynir í samstarfinu."],
    source: "V2.1 · Teymisvinna, verkefnastrigi og stofnskrá, bls. 15–18"
  },
  {
    id: "kst-18",
    topic: "Teymisvinna",
    prompt: "Nýtt teymi bíður eftir skýrum fyrirmælum, fáir tala og fólk áttar sig illa á hlutverkum sínum. Hvaða aðgerð hentar best á þessu stigi í líkani Wheelan?",
    options: [
      "Að framselja teyminu allar ákvarðanir um forgang án umfjöllunar.",
      "Að gera upp valdabaráttu milli fylkinga áður en vinnan hefst.",
      "Að endurskoða viðtökuskilyrði vegna óvissu um tæknilega eiginleika.",
      "Að skýra hlutverk, hjálpa fólki að kynnast og semja um fyrstu skrefin."
    ],
    correct: 3,
    guide: ["Leit að tengslum og öryggi einkennir fyrsta stigið. Skýr rammi og kunnugleiki auðvelda fólki að taka þátt."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 13–14, 26"
  },
  {
    id: "kst-19",
    topic: "Teymisvinna",
    prompt: "Teymið hefur mótað vinnureglur og meðlimir fara að leita hver til annars um ráð. Áður höfðu deilur um áhrif tafið ákvarðanir. Hvaða stig Wheelan lýsir þessari breytingu best?",
    options: [
      "Traust og skipulag.",
      "Tengsl og öryggi.",
      "Mótstaða og átök.",
      "Vinna og framleiðni sem komin er í fullan gang."
    ],
    correct: 0,
    guide: ["Við þriðja stigið styrkist traust og samskipti opnast. Sameiginlegar vinnureglur og gagnkvæm ráðgjöf benda til að teymið sé að ná tökum á samstarfinu."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 14"
  },
  {
    id: "kst-20",
    topic: "Teymisvinna",
    prompt: "Á prófunarfundi kemur nýr starfsmaður auga á galla sem getur tafið útgáfu. Hvaða viðbragð styður best bæði sálfélagslegt öryggi og metnað um gæði?",
    options: [
      "Að þakka ábendinguna og sleppa frekari umræðu til að létta álaginu.",
      "Að kalla eftir nafni þess sem gerði mistökin áður en gallinn er skoðaður.",
      "Að fela nýja starfsmanninum einum að sanna gallann áður en hann má ræða hann við teymið.",
      "Að þakka ábendinguna, kanna gallann og skýra hver fylgir honum eftir."
    ],
    correct: 3,
    guide: ["Öryggi auðveldar fólki að vekja máls á hættu. Fagleg eftirfylgni sýnir að ábyrgð á gæðum helst virk."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 15–16"
  },
  {
    id: "kst-21",
    topic: "Teymisvinna",
    prompt: "Verkefnastjóri áttar sig á því eftir samtal við teymið að hann grípur oft fram í þegar fólk lýsir áhættu. Hvaða hluti Johari-gluggans minnkar þegar hann fær þessa vitneskju?",
    options: [
      "Falda svæðið.",
      "Blindi bletturinn.",
      "Opna svæðið.",
      "Óþekkta svæðið."
    ],
    correct: 1,
    guide: ["Aðrir sáu hegðunina áður en verkefnastjórinn sá hana sjálfur. Endurgjöfin gerir honum kleift að þekkja hana og breyta henni."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 21–22"
  },
  {
    id: "kst-22",
    topic: "Teymisvinna",
    prompt: "Hvaða endurgjöf lýsir aðstæðum, hegðun og áhrifum á þann hátt sem kenndur var í námskeiðinu?",
    options: [
      "„Þú ert kærulaus þegar mest liggur við. Við þurfum á traustari einstaklingi að halda.“",
      "„Okkur finnst öllum að einhver þurfi að vanda sig meira við vinnuna.“",
      "„Það hefði örugglega allt gengið vel ef vinnustaðurinn hefði verið öðruvísi.“",
      "„Í gær vantaði mælinguna í skilin. Við gátum því ekki staðfest niðurstöðuna á fundinum.“"
    ],
    correct: 3,
    guide: ["Endurgjöfin tengir tiltekið atvik og sjáanlega hegðun við afleiðingu. Viðtakandinn getur þá rætt hvað gerðist og hvað má gera öðruvísi."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 21–23"
  },
  {
    id: "kst-23",
    topic: "Teymisvinna",
    prompt: "Í baksýnisrýni kemst teymi að því að síðbúin rýni leiði sífellt til tvíverknaðar. Hvaða afurð rýninnar er líklegust til að nýtast í næstu lotu?",
    options: [
      "Samkomulag um að prófa fyrri rýni, með ábyrgðaraðila og mati í næstu rýni.",
      "Tölvupóstur með öllum athugasemdum fundarins án ákvörðunar um framhald.",
      "Ný krafa um þrjú samþykki á allri vinnu án tillits til orsakar töfanna.",
      "Skýrsla með samanburði á því hver hafi síðast skilað sínum hluta of seint."
    ],
    correct: 0,
    guide: ["Baksýnisrýni leiðir til fárra afmarkaðra umbóta sem teymið prófar. Eftirfylgni gerir kleift að sjá hvort endurvinna minnkaði."],
    source: "V5.1 · Hugleiðingar, baksýnisrýni og greiningin, bls. 15–19"
  },
  {
    id: "kst-24",
    topic: "Ágreiningur",
    prompt: "Tveir ráðgjafar hafa reynt að leysa ágreining sín á milli án árangurs. Verkefnastjóri velur sáttamiðlun (mediation). Hvað felst í því?",
    options: [
      "Hann ber lausnirnar saman og kveður upp bindandi úrskurð.",
      "Hann fylgist með framvindunni úr fjarlægð meðan þeir semja einir áfram.",
      "Hann leiðir samtal svo ráðgjafarnir geti sjálfir komist að samkomulagi.",
      "Hann flytur lokaákvörðunina til þess ráðgjafa sem hefur lengri starfsaldur."
    ],
    correct: 2,
    guide: ["Í sáttamiðlun hjálpar þriðji aðili deiluaðilum að finna lausn. Þegar þriðji aðilinn úrskurðar sjálfur um niðurstöðuna er um annars konar inngrip að ræða."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 28"
  },
  {
    id: "kst-25",
    topic: "Ágreiningur",
    prompt: "Teymismaður missir ítrekað af fundum. Enginn hefur enn rætt við hann um ástæðuna. Hvert er heppilegasta fyrsta skref verkefnastjóra?",
    options: [
      "Að ræða við hann einslega um tiltekin atvik, heyra hans sjónarmið og semja um framhald.",
      "Að bera afköst hans saman við hinna á næsta sameiginlega stöðufundi.",
      "Að tilkynna eiganda að teymismaðurinn verði tekinn úr verkefninu.",
      "Að dreifa verkefnum hans varanlega á hina án samtals um málið."
    ],
    correct: 0,
    guide: ["Einkasamtal leiðir fyrst í ljós hvað liggur að baki. Þá má semja um raunhæfa breytingu og ákveða hvenær fylgt verður eftir."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 22, 28"
  },
  {
    id: "kst-26",
    topic: "Ágreiningur",
    prompt: "Tveir hlutar teymis taka andstæðar ákvarðanir um sama verkþátt. Báðir telja samráðshlutverk sitt fela í sér lokaákvörðun. Hvaða breyting tekur best á orsök ágreiningsins?",
    options: [
      "Að auka tíðni almennra upplýsingafunda fyrir alla hagaðila.",
      "Að skýra muninn á ráðgjöf og lokaumboði í hlutverkafléttunni.",
      "Að skrá báða hópa með A svo hvor hafi viðurkennt umboð.",
      "Að færa verkþáttinn á annan dag í bjálkaritinu."
    ],
    correct: 1,
    guide: ["C veitir ráð áður en ákvörðun er tekin. Einn A ber endanlega ábyrgð og tekur ákvörðunina samkvæmt umboði."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 15–16"
  },
  {
    id: "kst-27",
    topic: "Gæðastjórnun",
    prompt: "Hvert eftirfarandi atriði er dæmi um gæðatryggingu (quality assurance) við hönnun vöru?",
    options: [
      "Að mæla burðarþol síðasta eintaksins og bera við lágmarksgildi.",
      "Að telja galla í úrtaki úr framleiðslulotu fyrir afhendingu.",
      "Að mæla víddir fullunninna hluta á móti samþykktum teikningum.",
      "Að kanna reglulega hvort samþykktu hönnunar- og rýniferli sé fylgt."
    ],
    correct: 3,
    guide: ["Gæðatrygging beinist að því hvort ferlið styðji rétt vinnubrögð. Mælingar á tilbúnum eintökum eru dæmi um gæðaeftirlit."],
    source: "V8.1 · Endurgjöf, kostnaður, gæði og áhætta, bls. 18–21"
  },
  {
    id: "kst-28",
    topic: "Gæðastjórnun",
    prompt: "Teymi þarf að ákveða hvernig kaupendur muni staðfesta að ný vara uppfylli samkomulagið. Hvert er best dæmi um viðtökuskilyrði?",
    options: [
      "Að minnsta kosti níu af tíu þátttakendum geti sett vöruna saman innan tíu mínútna við notendapróf.",
      "Notendur taki þátt í hönnunarfundi og fái áætlun um afhendingu tímanlega.",
      "Verkefnastjóri kynni framtíðarnotkun vörunnar á fundi með kaupanda.",
      "Kaupandi fái tækifæri til að lýsa hugmyndum að umbótum eftir opnun."
    ],
    correct: 0,
    guide: ["Viðtökuskilyrði þarf að gera kleift að skera úr um hvort afurðin standist. Fjöldi notenda, verkefnið og tíminn mynda prófanleg viðmið."],
    source: "V8.1 · Endurgjöf, kostnaður, gæði og áhætta, bls. 19–23"
  },
  {
    id: "kst-29",
    topic: "Gæðastjórnun",
    prompt: "Forritari finnur misvísandi kröfu í hönnun áður en smíði hefst. Hvað skýrir best hvers vegna gagnlegt er að leysa hana strax?",
    options: [
      "Breytingin flyst sjálfkrafa yfir í rekstraráætlun þegar hún finnst snemma.",
      "Fyrri staðfesting kröfunnar kemur í staðinn fyrir prófanir á fullbúinni lausn.",
      "Færri afurðir hafa verið byggðar á kröfunni og minni vinna þarf að fara til spillis.",
      "Kostnaðargrunnlínan fellur niður á meðan hönnunarkröfur eru endurskoðaðar."
    ],
    correct: 2,
    guide: ["Sein uppgötvun getur kallað á breytingar á hönnun, kóða, prófunum og afhentri lausn. Kostnaður við leiðréttingu eykst gjarnan eftir því sem verkinu vindur fram."],
    source: "V8.1 · Endurgjöf, kostnaður, gæði og áhætta, bls. 19–21"
  },
  {
    id: "kst-30",
    topic: "Gæðastjórnun",
    prompt: "Við yfirferð uppgötvast að áskilið öryggispróf hefur engan verkþátt, ábyrgðarmann né fjárveitingu. Hvernig á að samræma áætlunina?",
    options: [
      "Að færa prófunina úr kröfulýsingu í hugmyndalista til að jafna áætlunina.",
      "Að tengja kröfuna við prófun, ábyrgð, tímalengd og kostnað í viðkomandi köflum.",
      "Að bíða með skipulag prófunarinnar þar til frammistaða hefur verið metin við verklok.",
      "Að skrá prófunina sem mögulega viðbót ef svigrúm skapast síðar í verkefninu."
    ],
    correct: 1,
    guide: ["Samþykkt krafa þarf að koma fram í vinnunni sem sannreynir hana. Sú vinna þarf sömu áætlun um fólk, tíma og kostnað og aðrir verkþættir."],
    source: "V8.2 · Heimsókn 2 og samræming verkefnisáætlunar, bls. 7–11"
  },
  {
    id: "kst-31",
    topic: "Gæðastjórnun",
    prompt: "Samningur kveður á um að mest 2% eininga í afhendingarúrtaki megi vera gallaðar. Fimm af 200 einingum reynast gallaðar. Hver er niðurstaða gæðaeftirlitsins fyrir þetta viðmið?",
    options: [
      "Úrtakið stenst ekki viðmiðið, því gallahlutfallið er 2,5%.",
      "Úrtakið stenst viðmiðið, því 195 einingar reyndust gallalausar.",
      "Úrtakið stenst viðmiðið, því fimm gallaðar einingar jafngilda 0,4%.",
      "Niðurstaðan er óákveðin þar til fjárhæð viðgerðarkostnaðar liggur fyrir."
    ],
    correct: 0,
    guide: ["Fimm deilt með 200 er 0,025 eða 2,5%. Við 2% hámark mættu fjórar af 200 einingum vera gallaðar."],
    source: "V9.2 · Verkefnisgát, unnið virði og afhending, bls. 33"
  },
  {
    id: "kst-32",
    topic: "Verkefnalíkanið",
    prompt: "Tvær deildir nota sama verkefnalíkan. Önnur undirbýr húsnæði en hin þróar þjónustu. Hvað geta þær sótt í líkanið þótt dagleg verkefni þeirra séu ólík?",
    options: [
      "Sameiginlegan ramma um áfanga, ákvarðanir við vörður, hlutverk og skjöl.",
      "Eina samþykkta kostnaðargrunnlínu sem báðar geta notað við mánaðarlegt stöðumat.",
      "Sömu tæknilegu viðtökuskilyrði sem gilda um afhendingar beggja deilda.",
      "Fullbúna verkþáttaskiptingu sem tilgreinir vinnuna við húsnæðið og þjónustuna."
    ],
    correct: 0,
    guide: ["Verkefnalíkanið gefur deildunum sameiginlega umgjörð um lífsferil, ábyrgð og upplýsingar sem þurfa að liggja fyrir. Hvor deild útfærir verkþætti, kostnað og viðtökuskilyrði fyrir sína afurð."],
    source: "V14.2 · Námskeiðið í heild og það sem framundan er, bls. 7"
  },
  {
    id: "kst-33",
    topic: "Breytingastjórnun",
    prompt: "Ný þjónustuleið á að taka við af eldra verklagi. Fólkið sem á að nota hana óskaði eftir henni, en skilur illa hvernig á að framkvæma fyrstu skrefin. Hvar í ADKAR er líklegasta hindrunin?",
    options: [
      "Þekking (Knowledge).",
      "Vitund (Awareness).",
      "Vilji (Desire).",
      "Festa (Reinforcement)."
    ],
    correct: 0,
    guide: ["Viljinn er til staðar. Hér vantar leiðbeiningar eða sýnikennslu svo starfsfólk viti hvernig það á að bera sig að."],
    source: "V7.2 · Breytingastjórnun og drög að verkefnisáætlun, bls. 9–12"
  },
  {
    id: "kst-34",
    topic: "Breytingastjórnun",
    prompt: "Starfsfólk kann nýtt verklag og framkvæmir það rétt undir eftirliti. Þremur mánuðum síðar er gamla venjan aftur ráðandi. Hvaða aðgerð styður beinast síðasta stig ADKAR?",
    options: [
      "Að endurtaka upphafskynningu á ástæðum þess að ráðist var í breytinguna.",
      "Að fylgja notkuninni reglulega eftir og styrkja teymin þegar nýja venjan helst.",
      "Að hefja nýja greiningu á því hvaða kerfi ætti upphaflega að kaupa.",
      "Að skýra í fyrsta skipti með skjámyndum hvaða takka á að nota."
    ],
    correct: 1,
    guide: ["Festa (reinforcement) hjálpar til við að viðhalda hegðun eftir að þekking og geta eru komnar til staðar."],
    source: "V7.2 · Breytingastjórnun og drög að verkefnisáætlun, bls. 11–13"
  },
  {
    id: "kst-35",
    topic: "Breytingastjórnun",
    prompt: "Eigandi samþykkir breytingu sem tefur vörðu um viku og krefst nýrrar verkaskiptingar. Hvaða skref tryggir að teymið vinni samkvæmt ákvörðuninni?",
    options: [
      "Að láta undirritaða breytingabeiðni koma í stað verkáætlunar fyrir allan tímann sem eftir er.",
      "Að varðveita ákvörðunina fram að lokaskýrslu svo eldri áætlun haldist auðlesin.",
      "Að biðja hvern teymismann að laga sína hluta án sameiginlegrar dagsetningar.",
      "Að uppfæra áætlun og breytingaskrá og miðla nýju forsendunum til viðkomandi aðila."
    ],
    correct: 3,
    guide: ["Samþykkið er einungis eitt skref. Upplýsingar um nýju vörðuna og hlutverkin þurfa að komast í nothæfa áætlun og til þeirra sem breyta vinnu sinni."],
    source: "V7.1 · Stjórnskipulag, hlutverk og samskipti, bls. 29–30"
  },
  {
    id: "kst-36",
    topic: "Ræsfundur",
    prompt: "Í lok ræsfundar fyrir flutning verkstæðis þekkja allir tilganginn. Enginn veit þó hver á að mæla nýja rýmið á mánudag eða hvar mælingarnar eiga að liggja fyrir. Hvernig ætti verkefnastjóri helst að verja síðustu tíu mínútum fundarins?",
    options: [
      "Láta teymið ákveða hver mælir, hvenær og hvernig niðurstaðan kemst til þeirra sem teikna innréttingarnar.",
      "Fela eigandanum að kynna aftur hvaða langtímaávinning fyrirtækið væntir af stærra verkstæði.",
      "Bera mánaðarlegan fundartíma teymisins saman við fundatíðni í fyrri húsnæðisverkefnum.",
      "Taka saman styrkleika nýja húsnæðisins fyrir þá sem þurfa að kynna flutninginn fyrir viðskiptavinum."
    ],
    correct: 0,
    guide: ["Á ræsfundi á teymið að komast að samkomulagi um fyrstu aðgerðir og vinnulagið. Með því að úthluta mælingunni og ákveða skil hennar getur næsti aðili hafið sína vinnu á réttum gögnum."],
    source: "V9.1 · Teymið og verkefnastjórinn, bls. 13"
  },
  {
    id: "kst-37",
    topic: "Verkefnislok og lærdómur",
    prompt: "Rekstrardeild neitar að taka við nýju kerfi við opnun vegna þess að enginn hjá henni hefur fengið þjálfun. Hvað hefði helst dregið úr þessari áhættu?",
    options: [
      "Að vista allar hönnunarteikningar í möppu rekstrar í lok framkvæmdarinnar.",
      "Að draga rekstur snemma inn í undirbúninginn og gera þjálfun að tímasettum verkþætti.",
      "Að afmarka notendaprófin þannig að eingöngu þróunarteymið sæti prófunarfundina.",
      "Að láta eiganda staðfesta kostnaðaráætlunina oftar á framkvæmdatímanum."
    ],
    correct: 1,
    guide: ["Þátttaka rekstrar snemma dregur fram kröfur um þjálfun og stuðning. Síðan þarf að útvega tíma, fólk og fé til að sinna þeim."],
    source: "V9.2 · Verkefnisgát, unnið virði og afhending, bls. 32–34"
  },
  {
    id: "kst-38",
    topic: "Verkefnislok og lærdómur",
    prompt: "Hvert þessara atvika markar sjálfa afhendinguna (handover) á nýju upplýsingakerfi?",
    options: [
      "Fyrsti notandinn mætir á námskeið í notkun kerfisins.",
      "Forritari skoðar fyrstu bilanatilkynninguna eftir að kerfið fer í loftið.",
      "Rekstraraðili staðfestir móttöku afurða og tekur formlega við ábyrgð þeirra.",
      "Verkefnastjóri lýkur fyrstu kostnaðarspá fyrir rekstrarárið."
    ],
    correct: 2,
    guide: ["Afhending felur í sér staðfest og tímasett ábyrgðarskipti. Þjálfun styður innleiðingu og bilanameðferð er hluti af þjónustu við kerfið."],
    source: "V9.2 · Verkefnisgát, unnið virði og afhending, bls. 32–34"
  },
  {
    id: "kst-39",
    topic: "Verkefnislok og lærdómur",
    prompt: "Fjárfestingarákvörðun bíður á miðju verkefni. Þegar er búið að verja 30 m.kr. Tvær leiðir eru eftir og þær skila mismunandi ávinningi. Hvernig á að fara með þessar 30 m.kr. við val á leið?",
    options: [
      "Telja þær sem framtíðarsparnað við að halda áfram með upphaflegu leiðina.",
      "Velja leiðina sem líklegust er til að krefjast viðbótarfjárhæðar sem nemur 30 m.kr.",
      "Líta á þær sem sokkinn kostnað og bera saman kostnað og ávinning leiðanna héðan í frá.",
      "Krefjast þess að báðar leiðir gefi sömu bókhaldslegu niðurstöðu á liðnu tímabili."
    ],
    correct: 2,
    guide: ["Útgjöld sem þegar hafa fallið til eru óendurkræf í báðum kostum. Val núna ræðst af væntum framtíðaráhrifum þess að halda áfram, breyta eða hætta."],
    source: "V10.1 · Verkefnislok, lærdómur og ávinningur, bls. 10"
  },
  {
    id: "kst-40",
    topic: "Verkefnislok og lærdómur",
    prompt: "Þrjú verkefni í röð vanmeta prófanavinnu. Hvaða viðbragð sýnir tvöfalda námslykkju í skipulagsheildinni?",
    options: [
      "Að bera rauntíma oftar saman við óbreytta áætlun í næsta verkefni.",
      "Að endurskoða forsenduna um prófanatíma og breyta matsaðferðinni fyrir komandi verkefni.",
      "Að kalla til aðstoð þegar prófanavinnan í yfirstandandi verkefni safnast upp.",
      "Að senda tíðari stöðuskýrslur um vikufrávik til viðkomandi stýrihóps."
    ],
    correct: 1,
    guide: ["Í tvöfaldri lykkju eru forsendur eða reglur sem stýra vinnunni teknar til endurmats. Aukin eftirfylgni innan sömu aðferðar er dæmi um einfalda lykkju."],
    source: "V10.2 · Skipuheildin sem lærir og tilviksgreining, bls. 6–9"
  },
  {
    id: "kst-41",
    topic: "Ávinningur",
    prompt: "Skóli hefur sett upp nýtt bókunarkerfi fyrir vinnustofur. Hvað úr eftirfarandi er útkoma (outcome) kerfisins?",
    options: [
      "Forritið, notendahandbókin og kennslumyndbandið eru afhent skólanum.",
      "Verkefnið er samþykkt í fjárhagsáætlun skólans fyrir næsta skólaár.",
      "Nemendur fara að bóka laus sæti sjálfir í stað þess að senda kennara tölvupóst.",
      "Tæknimaður ver 40 vinnustundum í að tengja gáttina við stundaskrána."
    ],
    correct: 2,
    guide: ["Útkoma er breytt hegðun eða vinnulag eftir að afurðin fer í notkun. Gátt og leiðbeiningar eru afurðir, fjárveiting og vinnustundir eru aðföng."],
    source: "V10.1 · Verkefnislok, lærdómur og ávinningur, bls. 16–17"
  },
  {
    id: "kst-42",
    topic: "Ávinningur",
    prompt: "Fyrirtæki vill sýna fram á að nýtt ferli stytti afgreiðslutíma. Hvað skiptir mestu að gera áður en innleiðing hefst?",
    options: [
      "Skrá hversu margir taka þátt í kynningu á væntanlegri breytingu.",
      "Reikna hve margar vinnustundir hafa farið í uppsetningu kerfisins.",
      "Telja hversu margir kaflar eru í notendahandbók gamla ferlisins.",
      "Mæla núverandi afgreiðslutíma og skilgreina sambærileg mál fyrir seinni mælingu."
    ],
    correct: 3,
    guide: ["Grunnmæling gerir kleift að sjá breytinguna. Með sambærilegum málum dregur úr hættu á að breytt samsetning mála skýri niðurstöðuna."],
    source: "V10.1 · Verkefnislok, lærdómur og ávinningur, bls. 16–19"
  },
  {
    id: "kst-43",
    topic: "Ávinningur",
    prompt: "Markmiðið er að fækka röngum sendingum sex mánuðum eftir innleiðingu. Teymið á að leysast upp við afhendingu. Hvernig er best að tryggja eftirfylgni?",
    options: [
      "Teymið skilar eigin mati á fjölda rangra sendinga næstu sex mánaða við lokafundinn.",
      "Birgir staðfestir að lausnin uppfylli tæknikröfur og skráir þar með ávinninginn.",
      "Eigandi tilnefnir ábyrgðaraðila í rekstri, skráir viðmið og ákveður mælingardag.",
      "Verkefnastjóri styður matið með samanburði á kostnaðaráætlun og raunkostnaði verkefnisins."
    ],
    correct: 2,
    guide: ["Ávinningurinn kemur fram í rekstri síðar. Áður en tímabundna teymið leysist upp þarf skýran eiganda mælingarinnar, viðmið og tímasetningu."],
    source: "V10.1 · Verkefnislok, lærdómur og ávinningur, bls. 16–19"
  },
  {
    id: "kst-44",
    topic: "Ávinningur",
    prompt: "Verkefni er afhent á réttum tíma, innan kostnaðarramma og stenst öll tæknileg viðtökuskilyrði. Hvaða ályktun styðja þessi gögn við verklok?",
    options: [
      "Að langtímaáhrifin hafi þegar orðið að fullu þar sem eigandi samþykkti afurðina.",
      "Að hægt sé að reikna út bata í þjónustu með því að deila raunkostnaði í fjárveitinguna.",
      "Að tími, kostnaður og gæði við afhendingu hafi staðist tilgreind viðmið.",
      "Að notendahópurinn hafi breytt vinnubrögðum um leið og tækniskilyrðin stóðust."
    ],
    correct: 2,
    guide: ["Við verklok má meta afhendingu, tíma og kostnað. Áhrif og ávinningur eiga sér aðrar mælingar sem krefjast reynslu af notkun."],
    source: "V10.1 · Verkefnislok, lærdómur og ávinningur, bls. 11–17"
  }
];
