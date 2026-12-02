// Æfingarnar eru samdar upp úr kennsluefninu. Blaðsíðutölur vísa í PDF-skjölin.
// Matsatriðin sýna mögulega röksemdafærslu og birtast við yfirferð svara.
window.COURSE_BANK = [
  {
    id: "nam-rekstur", topic: "Grunnur og undirbúningur", title: "Hvenær tekur reksturinn við?",
    prompt: "Bókasafn opnar sjálfsafgreiðslu í fyrsta sinn. Innkaup, uppsetning og þjálfun taka átta vikur. Eftir opnun þarf að aðstoða gesti og sinna viðhaldi. Hvar dregurðu mörkin milli verkefnis og rekstrar? Settu fram skilyrði fyrir ábyrgðarskiptunum.",
    criteria: [
      "Innleiðingin hefur tímamörk og skilgreinda afurð. Dagleg afgreiðsla og reglubundið viðhald eru endurtekin starfsemi.",
      "Við afhendingu má til dæmis krefjast prófaðrar afgreiðslu, þjálfaðs starfsfólks og skráðs farvegs fyrir bilanir.",
      "Tiltekinn fulltrúi rekstrar staðfestir móttöku. Eftirstöðvar fá eiganda og skiladag."
    ],
    source: "V14.2, bls. 7 og V9.2, bls. 32–34"
  },
  {
    id: "nam-strigi", topic: "Grunnur og undirbúningur", title: "Frá striga að umboði",
    prompt: "Íþróttafélag vill endurnýta keppnisbúninga. Stjórn félagsins samþykkir að skoða hugmyndina en hefur enn ekki veitt fjárveitingu. Hvaða spurningar myndirðu vinna með á verkefnastriga? Hvað þarf síðan að liggja fyrir í stofnskrá til að verkefnastjóri geti hafið störf?",
    criteria: [
      "Striginn skýrir tilgang og væntanlegan ávinning, hver tekur þátt og hvernig söfnun og úthlutun gætu farið fram.",
      "Stofnskráin afmarkar afurðir, tíma og kostnað, nefnir eiganda og skýrir forgang skorða ef árekstur verður.",
      "Svar sýnir hver samþykkir umboðið og hvaða forsendur þarf að staðfesta, til dæmis fjármögnun eða samkomulag við félögin."
    ],
    source: "V2.1, bls. 23–31, V3.1, bls. 6 og V4.1, bls. 5–6"
  },
  {
    id: "nam-lyfturaeda", topic: "Grunnur og undirbúningur", title: "Lyfturæða fyrir ólíka notendur",
    prompt: "Tvær deildir vilja láta smíða upplýsingaskjá í anddyri háskólabyggingar. Önnur vill sýna herbergjaskipan en hin viðburðadagskrá. Veldu einn aðalnotendahóp, skrifaðu tvær setningar sem lýsa tillögunni og gerðu grein fyrir einni forsendu sem þarf að prófa.",
    criteria: [
      "Notendahópurinn er afmarkaður og þörfin sést í lýsingunni, til dæmis að nýnemar geti fundið kennslustofu í annarri álmu.",
      "Lyfturæðan lýsir ávinningi og hvað gerir lausnina ákjósanlega miðað við þann kost sem hópurinn notar nú.",
      "Forsenda og prófun tengjast, til dæmis að fylgjast með hvort gestir finni stofu hraðar með frumgerð en með núverandi skiltum."
    ],
    source: "V3.1, bls. 8–13 og V5.2, bls. 5–7"
  },
  {
    id: "nam-flaekja", topic: "Grunnur og undirbúningur", title: "Flókið eða margslungið?",
    prompt: "Bær þarf annars vegar að endurnýja dælu samkvæmt þekktum tæknikröfum og hins vegar að þróa nýja þjónustu sem íbúar hafa aldrei notað. Notaðu Cynefin til að bera verkefnin saman. Hvaða gögn eða tilraun myndi færa hvort verkefni nær ákvörðun?",
    criteria: [
      "Dæluskiptin geta verið flókin (complicated). Sérfræðigreining, mælingar og þekktar verklýsingar geta ráðið vali.",
      "Þjónustan getur verið margslungin (complex). Notkun og þarfir koma í ljós í litlum prófunum með íbúum.",
      "Niðurstaðan styðst við óvissuna í tilvikunum. Svarið tilgreinir hvaða niðurstaða réttlætir að halda áfram eða endurskoða lausnina."
    ],
    source: "V2.1, bls. 29–30, V5.1, bls. 29 og V14.2, bls. 8"
  },
  {
    id: "nam-vidskiptarok", topic: "Grunnur og undirbúningur", title: "Viðskiptarök sem hægt er að prófa",
    prompt: "Verksmiðja íhugar búnað sem kostar 12 m.kr. og á að spara 4 m.kr. á ári í rekstri. Hver er einfaldur endurgreiðslutími ef sparnaður helst stöðugur? Veldu tvær forsendur sem eigandinn þarf að kanna áður en fjárfestingin er samþykkt.",
    criteria: [
      "Einfaldur endurgreiðslutími er 12 / 4 = 3 ár. Reikningurinn gerir ráð fyrir að 4 m.kr. sé árlegur nettósparnaður og tekur ekki tillit til tímavirðis peninga.",
      "Prófa má hvort búnaðurinn endist lengur en þrjú ár og hvort hann skili tilætluðum sparnaði við raunverulega nýtingu.",
      "Eigandinn fær samanburð við að halda núverandi búnaði og viðmið um hvenær á að mæla raunverulegan sparnað."
    ],
    source: "V14.2, bls. 9 og V10.1, bls. 16–19"
  },
  {
    id: "nam-rekjanleiki", topic: "Hagaðilar og kröfur", title: "Frá ósk að viðtökuskilyrði",
    prompt: "Starfsmaður sundlaugar segir að afgreiðsla hópa þurfi að ganga hraðar. Rekjaðu leiðina frá þeirri ósk að sannreynanlegri kröfu. Lýstu stuttri prófun sem gæti leitt í ljós hvort krafan hafi verið uppfyllt.",
    criteria: [
      "Þörfin er skýrð með starfsmanni og eftir atvikum hópstjóra. Dæmi um spurningu er hvar bið verður þegar hópur mætir.",
      "Krafan lýsir mælanlegum árangri við tilteknar aðstæður, til dæmis afgreiðslu tuttugu gesta innan fimm mínútna.",
      "Prófunin tilgreinir þátttakendur, hvað verður mælt og hver samþykkir niðurstöðuna."
    ],
    source: "V5.1, bls. 25–28 og V8.1, bls. 18–23"
  },
  {
    id: "nam-hagadsamrad", topic: "Hagaðilar og kröfur", title: "Samráð við þrjá ólíka aðila",
    prompt: "Skóli hyggst færa hjólastæði. Húsvörðurinn sér um framkvæmdina, nemendur nota stæðin og nágrannar óttast umferð við innkeyrslu. Útskýrðu hvernig áhrif og viðhorf þessara hópa móta samskiptaáætlun þína. Nefndu aðferð og tímasetningu fyrir hvern hóp.",
    criteria: [
      "Áhrif, þekking á staðháttum og áhugi eru metin sérstaklega fyrir hvern hóp. Andstaða nágranna fær rökstudda umfjöllun.",
      "Húsvörður getur tekið þátt í staðarvali, nemendur prófað tvo kosti og nágrannar veitt umsögn áður en lokastaður er samþykktur.",
      "Svar skýrir hvaða áhrif þátttakendur fá á ákvörðunina, hver leiðir samtalið og hvernig niðurstöðu verður miðlað."
    ],
    source: "V5.1, bls. 25–27 og V7.1, bls. 20–24"
  },
  {
    id: "nam-svot", topic: "Hagaðilar og kröfur", title: "Hvað breytist eftir SVÓT-greiningu?",
    prompt: "Smiðja hefur reynda hönnuði en litla þekkingu á nýju endurunnu efni. Kaupendur sækjast eftir viðgerðarhæfum vörum og aðeins einn birgir býður efnið. Flokkaðu upplýsingarnar í SVÓT. Veldu tvö atriði og sýndu hvernig þau breyta áætluninni.",
    criteria: [
      "Reynsla hönnuða er innri styrkleiki og skortur á efnisþekkingu innri veikleiki. Eftirspurnin er ytra tækifæri og einn birgir skapar ytri ógn.",
      "Að minnsta kosti ein útfærsla tengir atriði við afurð eða verkþátt, til dæmis prófun á viðgerðarhæfni með kaupendum.",
      "Önnur útfærsla tekur á orsökinni, til dæmis með efnisprófun eða leit að varabirgi, og hefur ábyrgðaraðila."
    ],
    source: "V5.1, bls. 26 og V5.2, bls. 9–12"
  },
  {
    id: "nam-moscow", topic: "Hagaðilar og kröfur", title: "Fyrsta nothæfa útgáfan",
    prompt: "Félagsmiðstöð vill opna námskeiðaskráningu fyrir september. Hún þarf að takmarka sætafjölda og staðfesta bókanir. Óskað er eftir biðlista, uppáhaldslista og sérsniðnum litum. Forgangsraðaðu óskunum með MoSCoW og lýstu prófun með notendum sem gæti breytt röðinni.",
    criteria: [
      "Nauðsynlegar kröfur mynda nothæfa heild, til dæmis skráningu með sætastýringu og staðfestingu.",
      "Biðlisti, uppáhaldslisti og litir fá rökstuddan forgang út frá þörfum. Fram kemur hvað fellur utan fyrstu útgáfu.",
      "Prófunin notar raunhæfa skráningu, til dæmis á fullbókað námskeið. Viðbrögð geta leitt til þess að biðlisti færist ofar."
    ],
    source: "V5.1, bls. 28 og V5.2, bls. 5–7"
  },
  {
    id: "nam-sjalfbaerni", topic: "Hagaðilar og kröfur", title: "Sjálfbærni í innkaupum",
    prompt: "Skóli kaupir ný húsgögn sem seljandi kallar sjálfbær. Settu fram eitt viðmið fyrir framkvæmd innkaupanna og eitt fyrir líftíma húsgagnanna. Hvaða gögn myndirðu óska eftir? Nefndu einnig siðferðilegt álitaefni og hver ætti að koma að ákvörðuninni.",
    criteria: [
      "Framkvæmdin getur t.d. miðað við samnýttar sendingar. Fyrir afurðina má krefjast prófaðrar endingar, varahluta eða viðgerðarhæfni.",
      "Tiltekin gögn styðja hvort viðmið, til dæmis afhendingarskrá og skilmálar um varahluti. Fullyrðing seljanda ein og sér staðfestir lítið.",
      "Siðferðilega álitaefnið snertir tiltekinn hóp, til dæmis starfsfólk birgja eða nemendur með ólíkar aðgengisþarfir. Fram kemur hvernig hópurinn fær rödd."
    ],
    source: "V4.2, bls. 11–12 og V5.1, bls. 28"
  },
  {
    id: "nam-wbs", topic: "Verk- og tímaáætlun", title: "Verkhlutar opins dags",
    prompt: "Þú skipuleggur opinn dag á verkstæði með tveimur sýnikennslum. Öryggisúttekt og frágangur eru innan umfangs en almenn kynningarherferð skólans er utan þess. Settu upp tveggja laga verkþáttagreiningu (WBS). Hvernig getur teymið sannreynt 100% regluna?",
    criteria: [
      "Efra lagið skiptir verkefninu í verkhluta, til dæmis húsnæði og öryggi, sýnikennslur, gestamóttöku og frágang.",
      "Neðra lagið sýnir hvaða vinna fullgerir hvern verkhluta. Öryggisúttekt og frágangur koma skýrt fram.",
      "Samanlagt ná börn hvers verkhluta yfir allt umfang hans án tvítalningar. Kynningarherferðin helst utan og farið er yfir skiptinguna með eiganda."
    ],
    source: "V5.2, bls. 14–16 og V14.2, bls. 10"
  },
  {
    id: "nam-bundin", topic: "Verk- og tímaáætlun", title: "Tvær leiðir að opnun",
    prompt: "Hönnun A tekur 3 daga. Eftir A geta uppsetning B (4 dagar) og þjálfun C (2 dagar) hafist samtímis. Lokaprófun D tekur 1 dag og bíður eftir B og C. Gerðu ráð fyrir nægum aðföngum og upphafi við tíma 0. Finndu bundna leið, heildartíma og slaka C. Hvað gerist ef C lengist um 3 daga?",
    criteria: [
      "A lýkur við tíma 3. B lýkur við 7 og C við 5, svo D hefst við 7 og lýkur við 8.",
      "A–B–D er bundin leið, alls 8 dagar. C má ljúka við 7 og hefur því 2 daga slaka.",
      "Ef C tekur 5 daga lýkur C við 8. D lýkur við 9, A–C–D verður bundin leið og opnun færist um einn dag."
    ],
    source: "V6.1, bls. 12–18 og Æfingadæmi 2015 og 2022, dæmi 1"
  },
  {
    id: "nam-adfong", topic: "Verk- og tímaáætlun", title: "Einn sérfræðingur, tveir verkþættir",
    prompt: "A tekur 2 daga. Eftir A má vinna B (4 daga) og C (3 daga) samhliða, en eini tæknimaðurinn þarf að vinna hvorn þátt allan tímann. D tekur 1 dag og bíður eftir báðum. Berðu saman stystan verktíma með og án þeirrar mönnunarskorðu. Hvaða upplýsingar vantar til að meta tímabundna ráðningu?",
    criteria: [
      "Með óheftum aðföngum ræður lengri greinin. Verktími er 2 + 4 + 1 = 7 dagar.",
      "Einn tæknimaður vinnur B og C í röð. Stysti verktími verður 2 + 4 + 3 + 1 = 10 dagar, óháð röð B og C.",
      "Ábati af allt að þriggja daga styttingu þarf samanburð við ráðningarkostnað, tiltæka hæfni, þjálfun og samhæfingu."
    ],
    source: "V6.2, bls. 7–10 og Æfingadæmi 2015 og 2022, dæmi 1"
  },
  {
    id: "nam-pert", topic: "Verk- og tímaáætlun", title: "Tímalengd með þriggja punkta mati",
    prompt: "Teymið metur að flutningur gagna taki 2 daga ef vel gengur, líklegast 5 daga og 14 daga ef gögn reynast gölluð. Reiknaðu vegið þriggja punkta mat samkvæmt aðferð fyrirlestrarins. Hvað á verkefnastjórinn að gera við upplýsingarnar um lengsta tímann?",
    criteria: [
      "Vænt tímalengd er (2 + 4 × 5 + 14) / 6 = 6 dagar.",
      "Breitt bil og löng svartsýn spá gefa tilefni til að kanna gögnin. Sex dagar eru áætluð tímalengd, ekki loforð um lokadag.",
      "Dæmi um viðbragð er að prófa úrtak snemma, skrá ábyrgð á gagnahreinsun og kanna áhrif tafar á slaka og vörður."
    ],
    source: "V6.1, bls. 23–24 og V8.1, bls. 25–30"
  },
  {
    id: "nam-hrada", topic: "Verk- og tímaáætlun", title: "Má stytta áætlunina?",
    prompt: "Vörusýning færist fram um tvær vikur. Framleiðsla sýnishorns er á bundinni leið. Markaðsefnið hefur viku slaka. Berðu saman hraðferð (crashing), samhliðun (fast tracking) og minnkað umfang. Leggðu til viðbragð og segðu frá fórnarkostnaði þess.",
    criteria: [
      "Stytting á bundnu leiðinni getur fært lokadag. Að flýta markaðsefni einu og sér leysir ekki tímapressuna.",
      "Hraðferð getur aukið kostnað. Samhliðun getur valdið endurvinnu ef seinni verkþáttur hefst áður en forsendur hans eru staðfestar.",
      "Tillagan nefnir hvaða eiginleika eða vinnu má færa eða fella burt, áhrif á gæði og hvaða aðili hefur umboð til að samþykkja breytinguna."
    ],
    source: "V6.2, bls. 7–10 og V9.2, bls. 29–30"
  },
  {
    id: "nam-nalgun", topic: "Verk- og tímaáætlun", title: "Tveir taktar í sama verkefni",
    prompt: "Safn opnar sýningu á föstum degi. Raflagnir og leyfi þurfa að liggja fyrir, en hönnun gagnvirks leiðarvísis ræðst af prófunum með gestum. Veldu nálgun fyrir hvorn hluta og skýrðu hvernig báðir hlutar komast í tæka tíð í sameiginlega lokaprófun.",
    criteria: [
      "Leyfi og lagnir kalla á röðun undanfara, samþykktir og sýnilegar vörður. Notendaviðmótið má þróa í stuttum lotum með endurgjöf.",
      "Blönduð áætlun tilgreinir dag fyrir samþættingu og lágmarksvirkni sem þarf að vera tilbúin þá.",
      "Vörueigandi og teymi forgangsraða eiginleikum leiðarvísis innan rammans. Dæmi um ákvörðun er að færa valfrjálsa eiginleika í síðari útgáfu."
    ],
    source: "V6.2, bls. 12–18"
  },
  {
    id: "nam-raci", topic: "Skipulag og breytingar", title: "Hver samþykkir opnunina?",
    prompt: "Vefstjóri undirbýr nýjan vef, þjónustufulltrúi þekkir þarfir notenda, sviðsstjóri hefur lokaumboð til opnunar og símsvörun þarf að fá tilkynningu. Settu fram eina RACI-línu fyrir opnunina. Hvað fer úrskeiðis ef bæði vefstjóri og sviðsstjóri telja sig eiga lokaorðið?",
    criteria: [
      "Eðlileg skipting er R hjá vefstjóra og A hjá sviðsstjóra. R vinnur að opnuninni og A ber endanlega ábyrgð á ákvörðuninni.",
      "Þjónustufulltrúi er C og veitir ráð fyrir ákvörðunina. Símsvörun er I og fær tilkynningu um niðurstöðuna.",
      "Tvö lokaumboð geta valdið töfum eða ósamræmi. Nákvæmlega eitt A og skýr leið til samráðs eyða tvíræðninni."
    ],
    source: "V7.1, bls. 9–16"
  },
  {
    id: "nam-fylki", topic: "Skipulag og breytingar", title: "Sérfræðingur fær tvö fyrirmæli",
    prompt: "Hönnuður á að vinna hálfa vikuna að verkefni en deildarstjóri felur honum brýna rekstrarvinnu. Verkefnastjórinn hafði treyst á hönnuðinn fyrir prófun á föstudag. Skýrðu hvernig fylkisskipulag getur skapað þennan árekstur og leggðu til úrlausn.",
    criteria: [
      "Verkefnastjóri ber ábyrgð á verkefninu og deildarstjóri ráðstafar fólki eða sérþekkingu. Hlutfallslegt umboð þeirra ræðst af skipulaginu.",
      "Áhrif beggja kosta eru gerð sýnileg, t.d. töf á prófun og afleiðingar biðar í rekstri. Staðgengill eða önnur röðun getur leyst áreksturinn.",
      "Réttur aðili forgangsraðar ef stjórnendur ná ekki samkomulagi. Ákvörðun, ný mönnun og áhrif á vörðu eru skráð."
    ],
    source: "V7.1, bls. 8–12 og 17–19 og Æfingatilvik 2015, liður a"
  },
  {
    id: "nam-breytingabeidni", topic: "Skipulag og breytingar", title: "Viðbót eftir að hönnun er samþykkt",
    prompt: "Kaupandi vill bæta við skýrslueiningu eftir samþykkt hönnunar. Hún kostar 3 m.kr. og tefur afhendingu um viku. Verkefnastjórinn má samþykkja allt að 1 m.kr. ef afhendingardagur helst. Rekjaðu meðferð beiðninnar frá móttöku til tilkynningar og segðu hver má taka ákvörðunina.",
    criteria: [
      "Beiðnin skráir markmið, beiðanda og valkosti, til dæmis að fresta einingunni til næstu útgáfu.",
      "Metin eru áhrif á kostnað, umfang, tíma, gæði og áhættu. Báðar umboðsskorður verkefnastjórans eru brotnar.",
      "Beiðnin fer til þess aðila sem hefur viðeigandi umboð samkvæmt skipulagi verkefnisins. Ákvörðun er skráð, samþykkt breyting færð í áætlanir og aðilar upplýstir."
    ],
    source: "V7.1, bls. 27–30 og V7.2, bls. 5–7"
  },
  {
    id: "nam-adkar", topic: "Skipulag og breytingar", title: "Kennsla dugar skammt við vaktaskipti",
    prompt: "Starfsfólk skilur tilgang nýs vaktakerfis, vill taka það upp og getur lýst verklaginu. Við raunveruleg vaktaskipti sækir það samt í gamla töflureikninn. Greindu stöðuna með ADKAR. Leggðu til tvær aðgerðir og mælingu sem sýnir hvort þær virki.",
    criteria: [
      "Vitund, vilji og fræðileg þekking virðast vera til staðar. Kanna þarf getuna til að framkvæma verkefnið undir tímapressu og aðstæður á vaktinni.",
      "Verkleg æfing á staðnum með reyndum notanda getur brúað bilið. Eftirfylgni og sýnileg endurgjöf hjálpa til við að festa nýja hegðun í sessi.",
      "Hægt er að mæla hlutfall vaktaskipta sem tekst að skrá án aðstoðar og kanna ástæður þess sem enn fer í töflureikni."
    ],
    source: "V7.2, bls. 9–13 og V10.2, bls. 12–14"
  },
  {
    id: "nam-hlid", topic: "Skipulag og breytingar", title: "Ákvörðun áður en pöntun er staðfest",
    prompt: "Frumgerð stenst tæknipróf en aðeins helmingur tilraunanotenda getur notað hana án aðstoðar. Á morgun á að ákveða hvort panta eigi 1.000 eintök. Hannaðu ákvörðunarhlið (stage gate). Hvaða gögn á að leggja fram, hver ákveður og hvaða niðurstöður koma til greina?",
    criteria: [
      "Tekið er mið af áður samþykktum viðmiðum fyrir tæknipróf og notagildi. Kostnaður við að breyta hönnun eftir pöntun er gerður sýnilegur.",
      "Verkefnastjóri leggur fram stöðuna og tillögu. Verkefniseigandi eða stýrihópur tekur fjárfestingarákvörðun eftir umboði.",
      "Áframhald, endurhönnun með nýju notendaprófi og stöðvun eru raunhæfir kostir. Valið er rökstutt með tilkynntum prófunarniðurstöðum."
    ],
    source: "V7.1, bls. 10–11 og Æfingatilvik 2015, liður d"
  },
  {
    id: "nam-safn", topic: "Skipulag og breytingar", title: "Tólf hugmyndir, fjárveiting fyrir þrjár",
    prompt: "Sveitarfélag getur fjármagnað þrjú af tólf verkefnum. Tvö verkefnanna byggja á sömu nýju þjónustugátt og þriðja myndi bæta óskylda þjónustu. Berðu saman stýringu eins verkefnis, verkefnastofns (programme) og verkefnasafns (portfolio). Hvaða ákvörðun á heima á hverju stigi?",
    criteria: [
      "Verkefnastjóri stýrir tiltekinni afurð og framkvæmd, t.d. hvenær þjónustugátt er prófuð.",
      "Í verkefnastofni má samhæfa háð verkefni og sameiginlegan ávinning, t.d. samnýtingu gáttar og þjálfunar.",
      "Á safnstigi eru hugmyndir bornar saman við stefnu, ávinning, áhættu og tiltæk aðföng. Óskylt verkefni getur unnið forgang þar."
    ],
    source: "Frá hugmynd að árangri, gestafyrirlestur Orku náttúrunnar, bls. 18–25 og V7.2, bls. 21–23"
  },
  {
    id: "nam-kostnadur", topic: "Kostnaður, gæði og áhætta", title: "Hvað kostar hvor vika?",
    prompt: "Verkþáttur A krefst 30 vinnustunda í viku 1 og 10 í viku 2. Tímagjaldið er 12.000 kr. Efni að verðmæti 180.000 kr. er gjaldfært í viku 2. Reiknaðu áætlaðan kostnað hvorrar viku og uppsafnaðan kostnað í lok þeirra. Hvað þarf að vita til að áætla fjárútstreymi?",
    criteria: [
      "Vika 1 kostar 30 × 12.000 = 360.000 kr. Vika 2 kostar 10 × 12.000 + 180.000 = 300.000 kr.",
      "Uppsafnaður kostnaður er 360.000 kr. í lok fyrstu viku og 660.000 kr. í lok annarrar.",
      "Greiðslutími launa og skilmálar birgis ráða hvenær peningar fara út. Gjaldfærslu og greiðslu getur borið upp á ólíkar vikur."
    ],
    source: "V8.1, bls. 10–16 og Æfingadæmi 2015 og 2022, dæmi 1"
  },
  {
    id: "nam-emv", topic: "Kostnaður, gæði og áhætta", title: "Hvernig fæst óvissuálagið?",
    prompt: "Áhættuskrá sýnir 25% líkur á 8 m.kr. aukakostnaði vegna afhendingartafar og 10% líkur á 6 m.kr. viðgerð. Kostnaðarliðirnir skarast ekki. Reiknaðu væntan aukakostnað (EMV). Birgir býður að lækka líkur á töf í 5% gegn 1 m.kr. gjaldi. Berðu kostina saman.",
    criteria: [
      "Væntur aukakostnaður er 0,25 × 8 + 0,10 × 6 = 2,6 m.kr. Þetta er vegið meðaltal mögulegra niðurstaðna.",
      "Með tilboðinu verður væntur áhættukostnaður 0,05 × 8 + 0,10 × 6 = 1,0 m.kr. Að viðbættu gjaldi verður væntur heildarkostnaður vegna áhættu og aðgerðar 2,0 m.kr.",
      "Tilboðið lækkar væntan kostnað um 0,6 m.kr. Eftir stendur áhætta og rétt er að skoða hversu öruggt líkindamatið er."
    ],
    source: "V8.1, bls. 25–31 og V8.2, bls. 4–5"
  },
  {
    id: "nam-tvaerahaettur", topic: "Kostnaður, gæði og áhætta", title: "Áhættuskráin eftir að áætlun liggur fyrir",
    prompt: "Við undirbúning tónleika kom í ljós að leyfi fyrir sviðinu gæti tafist. Seinna sýnir áætlunin að aðeins einn tæknimaður kann að prófa hljóðkerfið og prófunin er á bundinni leið. Útskýrðu tvær umferðir áhættugreiningar og leggðu til viðbragð og ábyrgðaraðila fyrir hvora áhættu.",
    criteria: [
      "Leyfisáhættan sprettur af ytri kröfu sem sést við greiningu. Áhætta af einum tæknimanni kemur fram þegar mönnun, tengsl og tímasetning sjást.",
      "Dæmi um viðbrögð eru snemmbúið samráð um leyfið og að þjálfa varamann áður en prófun hefst. Hvor aðgerð fær tiltekinn ábyrgðaraðila.",
      "Svarið nefnir hvenær áhættan verður endurmetin og afleiðingar þess ef hún raungerist, einkum áhrif á lokadag."
    ],
    source: "V5.2, bls. 9–12 og V8.1, bls. 25–31"
  },
  {
    id: "nam-gaedi", topic: "Kostnaður, gæði og áhætta", title: "Gæði fyrir og eftir afhendingu",
    prompt: "Teymi hefur lofað að ný móttaka sé aðgengileg fyrir fólk sem notar hjólastól. Greindu á milli gæðaáætlunar, gæðatryggingar og gæðaeftirlits. Sýndu hvernig beita má hverju atriði við þessa kröfu.",
    criteria: [
      "Gæðaáætlunin ákveður viðtökuskilyrði og prófunaraðferð, til dæmis að hægt sé að fara um tiltekna leið og nýta þjónustuborðið.",
      "Gæðatrygging beinist að verklaginu, til dæmis hönnunarrýni með notendum áður en framkvæmdir hefjast.",
      "Gæðaeftirlit prófar fullbúna lausn og skráir frávik. Fram kemur hver staðfestir að úrbætur hafi reynst árangursríkar."
    ],
    source: "V8.1, bls. 18–23"
  },
  {
    id: "nam-samraemi", topic: "Kostnaður, gæði og áhætta", title: "Kröfu vantar í áætlunina",
    prompt: "Í kröfulýsingu er lofað prófun með notendum áður en ný vara fer í framleiðslu. Prófunin finnst hvorki í verkáætlun né kostnaðaráætlun. Rekjaðu hvaða kaflar áætlunarinnar þurfa að breytast og hvaða ákvörðun gæti þurft að taka ef prófunin tefur framleiðsluna.",
    criteria: [
      "Prófunin verður skilgreindur verkþáttur með undanförum, tímalengd, mönnun og kostnaði. Afleiðingar á bundna leið og fjárstreymi eru kannaðar.",
      "Skráð er hvaða niðurstaða telst fullnægjandi, hver prófar, hver samþykkir og hvernig brugðist verði við göllum.",
      "Ef samþykktur rammi breytist fá eigandi eða stýrihópur valkosti, t.d. að færa vörðu eða breyta umfangi samkvæmt breytingaferlinu."
    ],
    source: "V8.2, bls. 7–11"
  },
  {
    id: "nam-aettlunarvilla", topic: "Teymi og samskipti", title: "Mistök sem enginn sagði frá",
    prompt: "Í hverri viku merkir teymið stöðuna græna. Síðan kemur í ljós að yngsti starfsmaðurinn sá galla fyrir mánuði en treysti sér ekki til að vekja máls á honum. Hvað segir þetta um sálfélagslegt öryggi? Lýstu viðbrögðum verkefnastjóra núna og einni varanlegri breytingu á vinnulagi.",
    criteria: [
      "Svarið greinir kostnaðinn við að þegja og tengir hann við aðstæður í teyminu án þess að kenna einstaklingnum um.",
      "Verkefnastjóri þakkar fyrir ábendinguna, kannar gögn með teyminu og ber ábyrgð á að gallinn verði metinn og leiðréttur.",
      "Tiltekið vinnulag styður bæði öryggi og háar kröfur, til dæmis föst umferð á fundi um áhættu og eftirfylgni með skráðum aðgerðum."
    ],
    source: "V2.1, bls. 9–12 og V9.1, bls. 13–17"
  },
  {
    id: "nam-baksyni", topic: "Teymi og samskipti", title: "Ein úrbót úr eigin teymi",
    prompt: "Veldu atvik úr eigin skylduverkefni þar sem samvinnan hafði áhrif á niðurstöðuna. Greindu atvikið eins og í baksýnisrýni. Hvað sást í gögnum, hver var líkleg orsök og hvernig hefðuð þið kannað hvort ein tiltekin úrbót virkaði?",
    criteria: [
      "Svarið tímasetur atvikið og styður lýsinguna með dæmi úr fundargerð, af verkborði eða úr skilum teymisins.",
      "Svarið greinir á milli þess sem gerðist og túlkunar á orsök. Fleiri en eitt sjónarmið úr teyminu getur skýrt málið.",
      "Ein framkvæmanleg úrbót beinist að orsökinni. Ábyrgð, tími og mælikvarði eða gögn fyrir næstu rýni fylgja."
    ],
    source: "V5.1, bls. 15–22 og V6.1, bls. 5–8"
  },
  {
    id: "nam-stjornstill", topic: "Teymi og samskipti", title: "Hversu mikið á verkefnastjórinn að stýra?",
    prompt: "Nýtt teymi þekkir markmiðið illa og bíður eftir fyrirmælum. Eftir nokkrar vikur sýnir sama teymi að það getur leyst tæknileg vandamál sjálfstætt. Berðu saman hlutverk verkefnastjóra á þessum tveimur stigum og lýstu einu dæmi um framsal.",
    criteria: [
      "Í upphafi þarf að skýra tilgang, hlutverk, samskipti og næstu skil. Ræsfundur og teymissáttmáli geta stutt það.",
      "Með auknum þroska má draga úr beinni stýringu, veita stuðning og láta teymið velja framkvæmdina innan rammans.",
      "Framsalið tilgreinir verkefni, umboð, viðmið og eftirfylgni. Ábyrgð verkefnastjóra gagnvart eiganda er gerð skýr."
    ],
    source: "V2.1, bls. 12–18 og V9.1, bls. 24–28"
  },
  {
    id: "nam-endurgjof", topic: "Teymi og samskipti", title: "Endurgjöf sem báðir geta notað",
    prompt: "Á fundum lokar verkefnastjórinn oft umræðunni áður en aðrir ná að tala. Honum finnst hann hins vegar gefa öllum tækifæri. Tengdu þetta við Johari-gluggann og skrifaðu stutt upphaf að endurgjöf. Hvernig getur teymið séð hvort breyting varð?",
    criteria: [
      "Munurinn á því sem aðrir sjá og því sem stjórnandinn sér sjálfur á við um blinda svæðið. Endurgjöf getur minnkað það.",
      "Endurgjöfin lýsir sýnilegri hegðun í tilteknu atviki og áhrifum hennar og gefur viðtakanda færi á að lýsa upplifun sinni.",
      "Tilraun og eftirfylgni eru skýrar, t.d. að biðja alla um sjónarmið fyrir ákvörðun á næstu tveimur fundum og ræða reynsluna í rýni."
    ],
    source: "V9.1, bls. 20–23"
  },
  {
    id: "nam-spi", topic: "Verkefnisgát", title: "Lítil útgjöld en lítil framvinda",
    prompt: "Í viku sex er áætlað virði (PV) 8 m.kr., unnið virði (EV) 6 m.kr. og raunkostnaður (AC) 7,5 m.kr. Stýrihópurinn telur stöðuna góða því útgjöldin séu lægri en áætlað var. Reiknaðu SV, CV, SPI og CPI. Hvernig myndirðu útskýra stöðuna fyrir hópnum?",
    criteria: [
      "SV = EV − PV = −2 m.kr. og SPI = EV / PV = 0,75. Unnið virði nemur 75% af þeirri vinnu sem átti að vera lokið.",
      "CV = EV − AC = −1,5 m.kr. og CPI = EV / AC = 0,80. Hver greidd króna hefur skilað 80 aurum af áætluðu virði.",
      "Kostnaður er hár miðað við unnið verk og minna er lokið en áætlað var. Til að spá um lokadag þarf einnig að skoða hvaða verkþættir hafa tafist."
    ],
    source: "V9.2, bls. 20–27 og Æfingadæmi 2015 og 2022, dæmi 2"
  },
  {
    id: "nam-eac", topic: "Verkefnisgát", title: "Tvær spár um lokakostnað",
    prompt: "Heildarkostnaðaráætlun (BAC) er 48 m.kr. Unnið virði nemur 18 m.kr. og raunkostnaður 24 m.kr. Gerðu tvær spár um lokakostnað (EAC). Í fyrra tilvikinu var aukakostnaðurinn einskiptisatvik. Í hinu helst kostnaðarhagkvæmni óbreytt. Hvaða gögn myndu hjálpa þér að velja spá?",
    criteria: [
      "Einskiptisatvik gefur EAC = AC + (BAC − EV) = 24 + 30 = 54 m.kr. Eftirstandandi vinnu er þá lokið á áætluðum kostnaði.",
      "CPI = 18 / 24 = 0,75. Haldi sú kostnaðarhagkvæmni áfram verður EAC = BAC / CPI = 64 m.kr.",
      "Skoða þarf uppruna fráviks og stöðu óunninna verkþátta, t.d. hvort stofnkostnaður sé að baki eða taxtar hafi hækkað fyrir alla eftirstandandi vinnu."
    ],
    source: "V9.2, bls. 24–27 og Æfingadæmi 2015 og 2022, dæmi 1"
  },
  {
    id: "nam-verkefnisgat", topic: "Verkefnisgát", title: "Skrifaðu stöðu fyrir stýrihópinn",
    prompt: "Einn dagur er eftir af slaka í prófun. Birgir spáir þriggja daga viðbótartöf og býður hraðsendingu á 400 þús. kr. sem eyðir töfinni. Verkefnastjóri má ráðstafa 250 þús. kr. og getur ekki fært lokadag. Skrifaðu stutta stöðuskýrslu sem gerir stýrihópi kleift að taka ákvörðun.",
    criteria: [
      "Skýrslan greinir staðfesta stöðu frá spá birgis. Að óbreyttu verða tveir dagar umfram slakann, ef önnur tengsl eða aðgerðir breytast ekki.",
      "Tveir valkostir eru bornir saman með áhrifum á kostnað, tíma og eftir atvikum gæði. Óvissa um spá birgis kemur fram.",
      "Beðið er um tiltekna ákvörðun vegna umboðstakmarkana. Skýrslan segir hvenær hún þarf að liggja fyrir og hver fylgir henni eftir."
    ],
    source: "V9.2, bls. 6–7, 16–19 og 29–30"
  },
  {
    id: "nam-verkfaeri", topic: "Verkefnisgát", title: "Hvað þarf verkfærið að sýna?",
    prompt: "Lítið teymi notar töflureikni fyrir tímaáætlun og veggtöflu fyrir daglega vinnu. Nú gleymast ákvarðanir og tafir á undanförum sjást seint. Veldu tvær breytingar á vinnulaginu. Hvenær réttlætir vandinn flóknara áætlunartól?",
    criteria: [
      "Ákvörðunarskrá getur fangað niðurstöðu, dagsetningu og ábyrgð. Teymið velur hvar hún býr og hver sér um uppfærslu.",
      "Undanfarar og dagsetningar eru tengd og skoðuð reglulega, t.d. í kassariti eða bjálkariti. Veggtafla getur áfram stutt daglegt flæði.",
      "Rök fyrir nýju tóli vega þörf fyrir sjálfvirkan endurreikning og sameiginlega yfirsýn á móti kostnaði, aðgengi og tíma til að læra á það."
    ],
    source: "V11.2, bls. 5–14 og V9.2, bls. 13 og 19"
  },
  {
    id: "nam-vakt", topic: "Verkefnisgát", title: "Áætlun þegar tímasetning er óviss",
    prompt: "Sveitarfélag undirbýr tímabundna þjónustumiðstöð. Hvorki opnunardagur né fjöldi notenda er þekktur. Lýstu tveimur sviðsmyndum, upplýsingum sem leiða til ákvörðunar um að skipta milli þeirra og hvernig ólíkir hópar fá sömu stöðumynd.",
    criteria: [
      "Sviðsmyndirnar gera ólíkar forsendur um upphaf, umfang eða lengd og tengja þær við mönnun og aðföng.",
      "Tiltekin vísbending og ákvörðunaraðili eru nefnd, t.d. staðfest fjölgun beiðna yfir skilgreind mörk og heimild til að opna viðbótarborð.",
      "Stuttir stöðufundir og aðgengileg staðfest stöðuskrá tengja aðila. Svarið nefnir hver uppfærir skrána og hvenær."
    ],
    source: "Jarðeldar, gjörningaveður og alheimsfaraldrar, gestafyrirlestur, bls. 3–9 og V9.2, bls. 6–9"
  },
  {
    id: "nam-afhending", topic: "Verklok og ávinningur", title: "Tæknilega tilbúið en hver tekur við?",
    prompt: "Nýtt afgreiðslukerfi stenst virknipróf en þjónustuborðið á hvorki leiðbeiningar né samkomulag um hver lagar bilanir. Rekstrarstjórinn vill fresta móttöku. Hvernig myndirðu undirbúa afhendinguna og hvernig kæmi í ljós hvort mætti loka verkefninu?",
    criteria: [
      "Staðan er borin saman við skráð viðtökuskilyrði. Rekstur fær þjálfun, aðgang, leiðbeiningar og skýr samskipti um stuðning.",
      "Ábyrgð á rekstri og útistandandi göllum fær eiganda og dagsetningu. Valkostir geta verið formleg frestun eða samþykkt með skráðum skilyrðum.",
      "Viðtakandi og eigandi staðfesta móttöku eða ákvörðun um lok samkvæmt umboði. Frammistaða og lærdómur fara í verklokaskýrslu."
    ],
    source: "V9.2, bls. 32–34 og V10.1, bls. 10–13"
  },
  {
    id: "nam-avinningur", topic: "Verklok og ávinningur", title: "Var ávinningnum náð?",
    prompt: "Verkefni sem átti að stytta afgreiðslutíma er lokið. Leyft hafði verið að senda erindi bæði á pappír og á netinu. Skilgreindu afurð, útkomu og ávinning og settu fram áætlun fyrir eiganda til að kanna hvort stafræn afgreiðsla hafi raunverulega skilað ávinningi.",
    criteria: [
      "Afurð getur verið ný vefgátt. Útkoma er að hluti viðskiptavina notar hana. Ávinningur er til dæmis mælanlega styttri heildarafgreiðslutími.",
      "Áætlunin tilgreinir grunnlínu, mælikvarða, markgildi, mælitíma og þann sem á ávinninginn eftir að teymið lýkur störfum.",
      "Bornir eru saman sambærilegir málaflokkar og báðar innsendingarleiðir. Ef mál í gátt eru einfaldari getur samanburður ólíkra hópa villt um fyrir eiganda."
    ],
    source: "V4.2, bls. 21–22 og V10.1, bls. 16–19"
  },
  {
    id: "nam-laerdomur", topic: "Verklok og ávinningur", title: "Sama áætlunarvilla í þriðja sinn",
    prompt: "Þrjú teymi hafa vanmetið notendaprófanir. Öll skiluðu lokaskýrslu en næsta teymi notar sama gamla tímasniðmát. Lýstu einni aðgerð sem fellur undir einfalda námslykkju og annarri sem fellur undir tvöfalda. Hvernig getur þögul þekking reynda fólksins nýst næsta teymi?",
    criteria: [
      "Einföld lykkja leiðréttir frávik innan gildandi forsendna, t.d. þéttara eftirlit eða að færa til vinnu vegna tafar.",
      "Tvöföld lykkja kannar hvers vegna sniðmátið leiðir til vanmats og breytir forsendu eða aðferð, t.d. mati á ráðningu þátttakenda og endurprófunum.",
      "Reynt starfsfólk og nýtt teymi geta áætlað saman. Ábyrgð og eftirfylgni eru tilgreind svo lærdómurinn breyti næstu áætlun."
    ],
    source: "V10.1, bls. 11–14 og V10.2, bls. 6–10"
  },
  {
    id: "nam-skylduverkefni", topic: "Verklok og ávinningur", title: "Ein ákvörðun úr eigin verkefnisáætlun",
    prompt: "Veldu ákvörðun úr eigin skylduverkefni um umfang, tíma eða kostnað. Hvaða valkostir voru raunhæfir, hvaða gögn studdist teymið við og hvernig hafði ákvörðunin áhrif á aðra kafla áætlunarinnar? Lýstu einu atriði sem þú myndir prófa öðruvísi næst.",
    criteria: [
      "Ákvörðun og samhengi eru tiltekin og svarið vísar í raunverulegt dæmi eða skjal úr verkefni þínu.",
      "Tvær leiðir eru bornar saman með rökum og skýrt er hver hafði umboð. Áhrif á a.m.k. tvo tengda þætti áætlunarinnar eru rakin.",
      "Tillagan fyrir næsta verkefni byggir á því sem kom í ljós. Fram kemur hvernig teymið gæti séð hvort hún hjálpaði."
    ],
    source: "V7.2, bls. 25–27, V8.2, bls. 7–11 og V14.2, bls. 27"
  }
];
