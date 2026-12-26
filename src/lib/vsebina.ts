// ============================================================
//  Vsebina spletne strani na enem mestu.
//  Urejanje besedil in cen poteka izključno tukaj.
// ============================================================

// ---------- TERAPIJE ----------

export type Terapija = {
  slug: string;
  naslov: string;
  kratko: string;
  trajanje: string;
  skupina: "pogosto" | "ostalo";
  ikona: "list" | "val" | "dim" | "otrok" | "prebava" | "glava" | "energija" | "koza";
  /** SEO naslov strani (do 60 znakov) */
  seoNaslov: string;
  /** Meta opis (150–160 znakov) */
  seoOpis: string;
  /** Dva uvodna odstavka na podstrani */
  uvod: string[];
  /** Znaki oziroma razlogi, zaradi katerih ljudje pridejo */
  znaki: string[];
  /** Kaj pri tej težavi konkretno naredimo */
  potek: string[];
  /** Kdaj je pravi naslov zdravnik, ne mi */
  opozorilo: string;
  /** Vprašanja, značilna prav za to težavo (poleg treh splošnih) */
  faq: Vprasanje[];
};

export const terapije: Terapija[] = [
  {
    slug: "alergije",
    naslov: "Alergije in seneni nahod",
    kratko:
      "Testiranje preobčutljivosti brez vboda in terapija ob sezonskih težavah — cvetni prah, pršica, živalska dlaka, plesni.",
    trajanje: "45–60 min",
    skupina: "pogosto",
    ikona: "list",
    seoNaslov: "Bioresonanca za alergije — testiranje brez vboda",
    seoOpis:
      "Testiranje alergij brez vboda in obravnava senenega nahoda z napravo BICOM v Žalcu. Za obiskovalce iz Celja, Velenja in Savinjske doline.",
    uvod: [
      "Sezonske alergije so najpogostejši razlog za obisk. Ljudje pridejo spomladi, ko jih za več tednov zamaši nos, pečejo oči in izgubijo spanec — pogosto potem, ko so že leta na antihistaminikih.",
      "Najpogostejša napaka je, da se oglasijo takrat, ko jim je najhuje. Takrat je telo že v polnem odzivu in vsak ukrep deluje slabše. Smiselno je začeti štiri do šest tednov pred pričakovanim začetkom sezone.",
    ],
    znaki: [
      "Zamašen ali tekoč nos, ki se vrača vsako leto ob istem času",
      "Srbeče, solzeče ali pekoče oči",
      "Ponavljajoče se kihanje zjutraj ali ob vračanju domov",
      "Poslabšanje težav ob košnji, cvetenju breze ali čiščenju prahu",
      "Kožne spremembe po stiku z živalsko dlako",
    ],
    potek: [
      "Testiramo odzive na posamezne alergene — cvetni prah dreves in trav, pršico, živalsko dlako in plesni.",
      "Po testiranju sestavimo načrt obravnav, običajno tri do šest obiskov v razmiku enega do dveh tednov.",
      "Hkrati pogledamo prebavo. Pri marsikom se sezonske težave ublažijo, ko se uredi črevesje.",
      "Dobite pisna priporočila za obdobje cvetenja — kdaj prezračiti, kdaj ne, in kaj pri prehrani pomaga.",
    ],
    opozorilo:
      "Če imate astmo ali ste kdaj doživeli hudo alergijsko reakcijo, predpisanih zdravil ne opuščajte. Antihistaminike in inhalatorje imejte pri sebi ne glede na potek bioresonančne obravnave.",
    faq: [
      {
        vprasanje: "Kdaj začeti pri sezonski alergiji na brezo?",
        odgovor:
          "Štiri do šest tednov pred pričakovanim začetkom cvetenja. V Savinjski dolini to pomeni konec februarja oziroma v začetku marca. Če pridete sredi sezone, je telo že v polnem odzivu in vsak ukrep deluje slabše.",
      },
      {
        vprasanje: "Ali lahko med obravnavo jemljem antihistaminike?",
        odgovor:
          "Da. Predpisanih ali priporočenih zdravil ne opuščajte. Povejte nam le, kaj jemljete in kdaj, da to upoštevamo pri načrtu.",
      },
      {
        vprasanje: "Ali testiranje nadomesti alergološki test pri zdravniku?",
        odgovor:
          "Ne. Naše testiranje ni medicinska preiskava in ne postavlja diagnoze alergije. Če alergije še niste imeli potrjene, je smiselno opraviti pregled pri alergologu.",
      },
      {
        vprasanje: "Koliko obiskov je običajno pri sezonskih alergijah?",
        odgovor:
          "Načrt najpogosteje obsega tri do šest obravnav v razmiku enega do dveh tednov, odvisno od tega, na koliko alergenov se telo odzove.",
      },
    ],
  },
  {
    slug: "intolerance-na-hrano",
    naslov: "Intolerance na hrano",
    kratko:
      "Ugotavljanje živil, ki obremenjujejo prebavo, brez odvzema krvi. Testiramo laktozo, gluten, histamin, kvasovke in posamezna živila.",
    trajanje: "60 min",
    skupina: "pogosto",
    ikona: "prebava",
    seoNaslov: "Testiranje intolerance na hrano brez odvzema krvi",
    seoOpis:
      "Testiranje intoleranc na hrano z bioresonanco v Žalcu — brez odvzema krvi. Laktoza, gluten, histamin, kvasovke. Pisni izvid in načrt izločanja.",
    uvod: [
      "Intoleranca ni alergija. Pri alergiji se odzove imunski sistem, običajno hitro. Pri intoleranci telo živila ne predela dobro — odziv je počasnejši in blažji, zato ga je veliko težje povezati z vzrokom.",
      "Ker se znaki pojavijo z zamikom nekaj ur, ljudje pogosto sumijo napačno živilo: tisto, ki so ga jedli nazadnje, namesto tistega izpred pol dneva.",
    ],
    znaki: [
      "Napihnjenost in napenjanje eno do tri ure po obroku",
      "Občutek težke utrujenosti po jedi",
      "Nihanje blata brez jasnega vzorca",
      "Ponavljajoči se glavoboli brez očitnega vzroka",
      "Kožne spremembe, ki nihajo skupaj s prehrano",
    ],
    potek: [
      "Z nebolečim testiranjem preverimo odzive na skupine živil in posamezna živila, ki jih redno jeste.",
      "Rezultat dobite zapisan — seznam živil, ki so se odzvala, urejen po jakosti odziva.",
      "Pripravimo načrt izločanja: katera živila za tri do štiri tedne izpustiti in kako jih nato postopoma vračati.",
      "Prav ta drugi del je pogosto pomembnejši od samega testa. Dosleden izločevalni poskus pove več kot katerakoli meritev.",
    ],
    opozorilo:
      "Če opažate kri v blatu, nepojasnjeno izgubo teže, vročino ali močne bolečine, to niso znaki intolerance in pravi naslov je osebni zdravnik. Pri sumu na celiakijo je potreben krvni test in po potrebi endoskopija — teh preiskav bioresonanca ne nadomesti.",
    faq: [
      {
        vprasanje: "V čem se intoleranca razlikuje od alergije?",
        odgovor:
          "Pri alergiji se odzove imunski sistem, običajno hitro in včasih nevarno. Pri intoleranci telo živila ne predela dobro — odziv je počasnejši in blažji, zato ga je težje povezati z vzrokom.",
      },
      {
        vprasanje: "Koliko živil testirate?",
        odgovor:
          "Testiramo skupine živil in nato posamezna živila, ki jih redno jeste. Prinesite seznam tega, kar običajno pride na vaš krožnik — brez tega je testiranje manj uporabno.",
      },
      {
        vprasanje: "Kaj dobim s seboj domov?",
        odgovor:
          "Zapisan seznam živil, ki so se odzvala, urejen po jakosti odziva, in načrt izločanja: katera živila za tri do štiri tedne izpustiti in kako jih nato postopoma vračati.",
      },
      {
        vprasanje: "Ali to nadomesti test za celiakijo?",
        odgovor:
          "Ne. Pri sumu na celiakijo je potreben krvni test in po potrebi endoskopija. Teh preiskav bioresonanca ne nadomesti in vam jih ne bomo odsvetovali.",
      },
    ],
  },
  {
    slug: "odvajanje-od-kajenja",
    naslov: "Odvajanje od kajenja",
    kratko:
      "Enkratna obravnava, ki je namenjena zmanjšanju telesne potrebe po nikotinu. Vključuje pogovor o sprožilcih in navodila za prve dni.",
    trajanje: "40 min",
    skupina: "pogosto",
    ikona: "dim",
    seoNaslov: "Odvajanje od kajenja z bioresonanco — Žalec, Celje",
    seoOpis:
      "Enkratna obravnava za prenehanje kajenja z napravo BICOM v Žalcu. Pogovor o sprožilcih, obravnava in navodila za prvih sedem dni.",
    uvod: [
      "Obravnava za odvajanje od kajenja je enkratna in traja približno štirideset minut. Namenjena je zmanjšanju telesne potrebe po nikotinu v prvih dneh — torej obdobju, ko večina poskusov propade.",
      "Prinesite s seboj cigarete, ki jih trenutno kadite. Uporabijo se med testiranjem.",
    ],
    znaki: [
      "Več neuspelih poskusov prenehanja za sabo",
      "Prva cigareta v pol ure po prebujanju",
      "Kajenje ob kavi, po obroku ali ob stresu kot ustaljena navada",
      "Odločitev za prenehanje, ki je vaša in ne od nekoga drugega",
    ],
    potek: [
      "Najprej se pogovoriva o vaših navadah: kdaj kadite največ, kaj so sprožilci, koliko ste že poskušali prenehati.",
      "Sledi obravnava z napravo, med katero sproščeno sedite.",
      "Dobite navodila za prvih sedem dni — kaj piti, katere situacije prvi teden obiti in kaj narediti, ko pride želja.",
      "Telesna odvisnost od nikotina v grobem popusti v enem tednu. Navada ostane dlje, zato je prvi teden odločilen.",
    ],
    opozorilo:
      "Metoda ne more sprejeti odločitve namesto kadilca. Obravnava pri osebah, ki pridejo na pobudo nekoga drugega, praviloma ni uspešna.",
    faq: [
      {
        vprasanje: "Ali zadostuje en sam obisk?",
        odgovor:
          "Obravnava je zasnovana kot enkratna in traja približno štirideset minut. Če po nekaj tednih začutite, da želja narašča, se lahko dogovorimo za kontrolo.",
      },
      {
        vprasanje: "Kaj naj prinesem s seboj?",
        odgovor:
          "Cigarete, ki jih trenutno kadite. Uporabijo se med testiranjem.",
      },
      {
        vprasanje: "Kaj pomeni ena cigareta v prvem tednu?",
        odgovor:
          "V veliki večini primerov to pomeni vrnitev na staro. Prvih sedem dni je odločilnih.",
      },
      {
        vprasanje: "Ali obravnava deluje brez lastne odločitve?",
        odgovor:
          "Praviloma ne. Ljudje, ki se odločijo sami, imajo bistveno boljše možnosti. Odločitve metoda ne more sprejeti namesto vas.",
      },
    ],
  },
  {
    slug: "otroci",
    naslov: "Bioresonanca za otroke",
    kratko:
      "Neboleča obravnava, prilagojena otrokom — pogoste okužbe, atopijski dermatitis, prebavne težave, sum na intolerance.",
    trajanje: "45 min",
    skupina: "pogosto",
    ikona: "otrok",
    seoNaslov: "Bioresonanca za otroke — neboleče testiranje v Žalcu",
    seoOpis:
      "Neboleča bioresonančna obravnava za otroke v Žalcu. Pogoste okužbe, atopijski dermatitis, prebavne težave in sum na intolerance.",
    uvod: [
      "Ker je obravnava neboleča in brez vbodov, jo otroci običajno dobro sprejmejo. Elektrode držijo v rokah ali jih imajo položene na koži, med tem pa lahko berejo, gledajo ali se pogovarjajo.",
      "Otrok je med obravnavo vedno v spremstvu starša ali skrbnika. Za najmlajše prilagodimo trajanje.",
    ],
    znaki: [
      "Vrtec ali šola pomeni verigo okužb, ki se ne prekine",
      "Atopijski dermatitis ali ponavljajoči se ekcemi",
      "Prebavne težave, ki nihajo brez jasnega vzorca",
      "Sum na preobčutljivost na mleko, jajca ali gluten",
      "Nemirno spanje in razdražljivost brez očitnega vzroka",
    ],
    potek: [
      "Pogovor s starši o poteku težav, dosedanjih izvidih in prehrani otroka.",
      "Kratko, neboleče testiranje, prilagojeno starosti.",
      "Obravnava, ki pri mlajših otrocih traja krajši čas kot pri odraslih.",
      "Pisna priporočila za starše — kaj spremeniti v prehrani in na kaj biti pozoren v naslednjih tednih.",
    ],
    opozorilo:
      "Pri vročini, izpuščaju z vročino, težkem dihanju ali nenadnem poslabšanju stanja otroka je pristojen pediater, in sicer takoj.",
    faq: [
      {
        vprasanje: "Od katere starosti naprej?",
        odgovor:
          "Obravnavo prilagodimo starosti otroka; pri najmlajših skrajšamo trajanje. Otrok je vedno v spremstvu starša ali skrbnika.",
      },
      {
        vprasanje: "Ali otrok med obravnavo lahko počne kaj drugega?",
        odgovor:
          "Da. Elektrode drži v rokah ali jih ima položene na koži, med tem pa lahko bere, gleda ali se pogovarja.",
      },
      {
        vprasanje: "Ali je za otroke varno?",
        odgovor:
          "Postopek je neboleč in ne vključuje vbodov. Obravnave ne izvajamo pri otrocih z vsajenim elektronskim pripomočkom ali z epilepsijo brez predhodnega posveta z zdravnikom.",
      },
      {
        vprasanje: "Kdaj je pravi naslov pediater?",
        odgovor:
          "Pri vročini, izpuščaju z vročino, težkem dihanju ali nenadnem poslabšanju stanja — takoj in brez odlašanja.",
      },
    ],
  },
  {
    slug: "utrujenost-in-izgorelost",
    naslov: "Kronična utrujenost in izgorelost",
    kratko:
      "Obravnava dolgotrajne izčrpanosti, motenj spanja in obdobij povečanega stresa.",
    trajanje: "60 min",
    skupina: "pogosto",
    ikona: "energija",
    seoNaslov: "Bioresonanca pri kronični utrujenosti in izgorelosti",
    seoOpis:
      "Obravnava dolgotrajne izčrpanosti, motenj spanja in obdobij stresa z bioresonanco v Žalcu. Za obiskovalce iz Celja in Velenja.",
    uvod: [
      "Utrujenost, ki ne popusti po spanju, je eden najpogostejših razlogov, zaradi katerih ljudje iščejo pomoč zunaj ordinacije — pogosto potem, ko so krvne slike v redu in jim je bilo rečeno, da je vse normalno.",
      "Vzroki so praviloma sestavljeni: dolgotrajen stres, slabo spanje, prebava, ki ne dela dobro, in obremenitve, ki se nabirajo leta.",
    ],
    znaki: [
      "Utrujenost, ki traja več mesecev in ne popusti po počitku",
      "Težko prebujanje kljub dovolj uram spanja",
      "Padec zbranosti in spomina",
      "Občutek, da se telo po naporu obnavlja bistveno dlje kot prej",
      "Ponavljajoče se okužbe v obdobjih preobremenjenosti",
    ],
    potek: [
      "Daljši uvodni pogovor — pri tej težavi je anamneza pomembnejša kot pri drugih.",
      "Testiranje obremenitev in odzivov, vključno s prebavo in živili.",
      "Načrt obravnav, ki običajno obsega šest do deset obiskov čez več tednov.",
      "Priporočila glede spanja, hidracije in prehrane, ki jih dobite zapisana.",
    ],
    opozorilo:
      "Dolgotrajna utrujenost ima lahko medicinske vzroke, ki jih je treba izključiti — ščitnica, slabokrvnost, sladkorna bolezen, motnje spanja. Če teh preiskav še niste opravili, jih opravite pri osebnem zdravniku. Če imate občutek, da gre za depresijo ali tesnobo, se posvetujte s strokovnjakom za duševno zdravje.",
    faq: [
      {
        vprasanje: "Kaj naj opravim pri zdravniku, preden pridem?",
        odgovor:
          "Smiselno je izključiti ščitnico, slabokrvnost, sladkorno bolezen in motnje spanja. Če imate te izvide, jih prinesite — zelo pomagajo pri načrtu.",
      },
      {
        vprasanje: "Zakaj je prvi obisk daljši kot pri drugih težavah?",
        odgovor:
          "Ker je pri dolgotrajni utrujenosti pogovor pomembnejši od meritve. Vzroki so praviloma sestavljeni in brez dobre anamneze se jih ne da razvozlati.",
      },
      {
        vprasanje: "Koliko obiskov je običajno?",
        odgovor:
          "Načrt najpogosteje obsega šest do deset obravnav čez več tednov. Pri tej težavi rezultati prihajajo počasneje kot pri akutnih stanjih.",
      },
      {
        vprasanje: "Ali obravnavate depresijo ali tesnobo?",
        odgovor:
          "Če imate občutek, da gre za to, se posvetujte s strokovnjakom za duševno zdravje. Bioresonanca tega ne obravnava in ne nadomešča.",
      },
    ],
  },
  {
    slug: "migrene-in-glavoboli",
    naslov: "Glavoboli in migrene",
    kratko:
      "Iskanje sprožilcev — živila, obremenitve iz okolja, napetost v vratni hrbtenici — in terapija po individualnem načrtu.",
    trajanje: "45 min",
    skupina: "pogosto",
    ikona: "glava",
    seoNaslov: "Bioresonanca pri migreni in glavobolih — Žalec",
    seoOpis:
      "Iskanje sprožilcev migrene in ponavljajočih se glavobolov z bioresonanco v Žalcu. Živila, obremenitve iz okolja, napetost.",
    uvod: [
      "Pri ponavljajočih se glavobolih je najbolj koristno delo iskanje sprožilcev. Ti so pri vsakem drugačni: pri enem je to zorjeni sir in rdeče vino, pri drugem neprespana noč, pri tretjem vremenska sprememba.",
      "Zato je prvi korak dnevnik — in prav zato vas prosim, da ga začnete voditi že pred obiskom.",
    ],
    znaki: [
      "Glavobol, ki se pojavi vsaj nekajkrat na mesec",
      "Migrena z avro ali brez nje",
      "Glavobol, ki se veže na določena živila ali pijače",
      "Bolečina, ki izhaja iz vratu in se širi navzgor",
      "Poslabšanje ob menstrualnem ciklu ali vremenskih spremembah",
    ],
    potek: [
      "Pregledamo dnevnik glavobolov, če ga imate — kdaj, kako dolgo, kaj je bilo pred tem.",
      "Testiramo odzive na živila, ki so pogosti sprožilci, in na obremenitve iz okolja.",
      "Obravnave po individualnem načrtu, običajno štiri do osem obiskov.",
      "Priporočila glede prehrane, hidracije in ritma spanja.",
    ],
    opozorilo:
      "Nenaden, najhujši glavobol v življenju, glavobol z vročino in otrdelim vratom, z motnjami vida ali govora, ali glavobol po poškodbi glave so nujna medicinska stanja. V teh primerih pokličite 112 ali takoj k zdravniku.",
    faq: [
      {
        vprasanje: "Zakaj naj pred obiskom vodim dnevnik?",
        odgovor:
          "Ker so sprožilci pri vsakem drugačni in se pokažejo šele iz vzorca. Zapisujte datum, uro, trajanje, kaj ste jedli in pili ter kako ste spali.",
      },
      {
        vprasanje: "Katera živila so najpogostejši sprožilci?",
        odgovor:
          "Pri marsikom zorjeni siri, rdeče vino, čokolada, ojačevalci okusa in daljši premori med obroki. Kateri veljajo za vas, pokaže šele testiranje in dnevnik.",
      },
      {
        vprasanje: "Ali lahko med obravnavo jemljem zdravila proti bolečinam?",
        odgovor:
          "Da. Predpisane terapije ne opuščajte. Povejte nam, kaj in kako pogosto jemljete.",
      },
      {
        vprasanje: "Kdaj je glavobol nujno stanje?",
        odgovor:
          "Nenaden najhujši glavobol v življenju, glavobol z vročino in otrdelim vratom, z motnjami vida ali govora, ali glavobol po poškodbi glave. Takrat pokličite 112.",
      },
    ],
  },
  {
    slug: "kandida-in-glivice",
    naslov: "Kandida, glivice in bakterije",
    kratko:
      "Obravnava ponavljajočih se glivičnih obremenitev in podpora črevesni flori.",
    trajanje: "45 min",
    skupina: "ostalo",
    ikona: "val",
    seoNaslov: "Bioresonanca pri kandidi in glivičnih obremenitvah",
    seoOpis:
      "Obravnava ponavljajočih se glivičnih obremenitev in podpora črevesni flori z bioresonanco v Žalcu.",
    uvod: [
      "Ponavljajoče se glivične težave so pogosto povezane s stanjem črevesne flore, zlasti po antibiotikih ali po daljših obdobjih prehrane z veliko sladkorja.",
      "Zato obravnava skoraj vedno vključuje tudi prehranski del — brez tega je učinek kratkotrajen.",
    ],
    znaki: [
      "Ponavljajoče se glivične okužbe kljub zdravljenju",
      "Obložen jezik in slab zadah",
      "Močna želja po sladkem",
      "Napenjanje, ki se poslabša po sladkorju ali kvašenem pecivu",
      "Težave po daljšem jemanju antibiotikov",
    ],
    potek: [
      "Testiranje obremenitev in odzivov na živila, ki glivice hranijo.",
      "Obravnave po načrtu, običajno štiri do osem obiskov.",
      "Podroben prehranski načrt za obdobje obravnave.",
      "Priporočila za podporo črevesni flori po zaključku.",
    ],
    opozorilo:
      "Potrjena glivična okužba, ki se ne umakne, sodi k zdravniku. Pri ponavljajočih se okužbah je smiselno izključiti sladkorno bolezen in druge medicinske vzroke.",
    faq: [
      {
        vprasanje: "Zakaj je prehranski del obvezen?",
        odgovor:
          "Ker brez njega učinek ostane kratkotrajen. Glivice se hranijo s sladkorjem in kvašenimi izdelki, zato je sprememba prehrane del obravnave, ne priporočilo.",
      },
      {
        vprasanje: "Koliko časa traja prehranski načrt?",
        odgovor:
          "Običajno štiri do osem tednov, vzporedno z obravnavami. Načrt dobite zapisan, skupaj z navodili, kaj po zaključku postopoma vračati.",
      },
      {
        vprasanje: "Ali prodajate prehranska dopolnila?",
        odgovor:
          "Ne. Če kaj priporočimo, ga kupite, kjer želite, ali pa sploh ne.",
      },
      {
        vprasanje: "Kdaj k zdravniku?",
        odgovor:
          "Če je okužba potrjena in se kljub zdravljenju ne umakne. Pri ponavljajočih se okužbah je smiselno izključiti sladkorno bolezen.",
      },
    ],
  },
  {
    slug: "koza",
    naslov: "Kožne težave",
    kratko:
      "Atopijski dermatitis, ekcemi, akne in srbeča koža — pogosto v povezavi s prehrano in prebavo.",
    trajanje: "45 min",
    skupina: "ostalo",
    ikona: "koza",
    seoNaslov: "Bioresonanca pri kožnih težavah in dermatitisu",
    seoOpis:
      "Obravnava atopijskega dermatitisa, ekcemov in srbeče kože z bioresonanco v Žalcu. Povezava s prehrano in prebavo.",
    uvod: [
      "Koža pogosto kaže tisto, kar se dogaja v prebavi. Zato pri kožnih težavah skoraj vedno pogledamo tudi prehrano in odzive na živila.",
      "Rezultati pri koži prihajajo počasneje kot pri drugih težavah — računajte na več tednov, ne dni.",
    ],
    znaki: [
      "Atopijski dermatitis, ki se vrača v valovih",
      "Srbeča koža brez jasnega vzroka",
      "Ekcemi na rokah ali v pregibih",
      "Akne pri odraslih, ki nihajo s prehrano",
      "Poslabšanje ob stresu ali določenih živilih",
    ],
    potek: [
      "Pogovor o poteku težav in dosedanjem zdravljenju.",
      "Testiranje odzivov na živila in obremenitve.",
      "Obravnave po individualnem načrtu.",
      "Prehranska priporočila in navodila za nego kože v obdobju obravnave.",
    ],
    opozorilo:
      "Hitro razraščajoča se kožna sprememba, spreminjanje znamenja, rana, ki se ne celi, ali izpuščaj z vročino zahtevajo pregled pri zdravniku ali dermatologu.",
    faq: [
      {
        vprasanje: "Kako hitro so vidni rezultati?",
        odgovor:
          "Pri koži počasneje kot pri drugih težavah — računajte na več tednov, ne dni. Koža se obnavlja v ciklih in prej se spremembe preprosto ne pokažejo.",
      },
      {
        vprasanje: "Zakaj sprašujete o prebavi, če imam težave s kožo?",
        odgovor:
          "Ker koža pogosto kaže tisto, kar se dogaja v prebavi. Pri marsikom se stanje umiri šele, ko se uredi črevesje.",
      },
      {
        vprasanje: "Ali moram opustiti kremo, ki mi jo je predpisal dermatolog?",
        odgovor:
          "Ne. Predpisane terapije nikoli ne opuščajte na svojo roko. Povejte nam, kaj uporabljate.",
      },
      {
        vprasanje: "Kdaj je nujen pregled pri dermatologu?",
        odgovor:
          "Pri hitro razraščajoči se spremembi, spreminjanju znamenja, rani, ki se ne celi, ali izpuščaju z vročino.",
      },
    ],
  },
];

// ---------- DODATNA PODROČJA ----------
// Težave brez samostojne podstrani, urejene po sklopih. Zapisane so kot
// razlogi, zaradi katerih ljudje pridejo — ne kot bolezni, ki bi jih
// zdravili. Seznam diagnoz, ki jih namenoma ne prevzemamo, je spodaj.

export type SklopPodrocij = { skupina: string; postavke: string[] };

export const dodatnaPodrocja: SklopPodrocij[] = [
  {
    skupina: "Prebava in črevesje",
    postavke: [
      "Napihnjenost, vetrovi in občutek teže po jedi",
      "Prebavne motnje, zgaga in nelagodje v zgornjem delu trebuha",
      "Sindrom razdražljivega črevesja — krči, zaprtje ali driska",
      "Prekomerna razrast bakterij v tankem črevesu (SIBO)",
      "Preobčutljivost na živila, ki ni alergija",
    ],
  },
  {
    skupina: "Bolečine in gibala",
    postavke: [
      "Bolečine v hrbtenici in križu",
      "Bolečine v sklepih in obraba",
      "Razširjena bolečina v mišicah in fibromialgija",
      "Športne poškodbe, zvini in okrevanje po preobremenitvi",
    ],
  },
  {
    skupina: "Hormoni in presnova",
    postavke: [
      "Predmenstrualne težave (PMS) in boleče menstruacije",
      "Menopavzalne težave — vročinski oblivi, nemiren spanec",
      "Uravnavanje telesne teže",
      "Zadrževanje vode in otekanje nog",
    ],
  },
  {
    skupina: "Napetost, spanec in energija",
    postavke: [
      "Nespečnost in nemiren, pretrgan spanec",
      "Notranja napetost in tesnoba ob dolgotrajni preobremenjenosti",
      "Padec energije sredi dneva",
      "Izčrpanost po daljšem obdobju stresa",
    ],
  },
  {
    skupina: "Imunski sistem in obremenitve iz okolja",
    postavke: [
      "Ponavljajoče se okužbe dihal",
      "Počasno okrevanje po dolgotrajni okužbi",
      "Obremenitve s plesnimi, kovinami in ostanki iz okolja",
      "Obremenitve z elektrosmogom in sevanji",
      "Podporna obravnava med in po zdravljenju",
    ],
  },
];

// Stanja, ki jih namenoma ne prevzemamo. Ta seznam je na strani naveden
// naglas — konkurenca ga nima in je hkrati naša pravna zaščita.
export const neprevzemamo = {
  naslov: "Česa ne prevzamemo",
  postavke: [
    "Anafilaksija in huda alergijska reakcija",
    "Astma in druge kronične bolezni pljuč",
    "Kronična vnetna črevesna bolezen (Crohn, ulcerozni kolitis)",
    "Bolezni ščitnice",
    "Zvišan krvni tlak in srčno-žilne bolezni",
    "Depresija, ADHD in avtizem",
    "Rane, ki se ne celijo, in venske razjede",
  ],
  pojasnilo:
    "Pri teh stanjih je nosilec obravnave zdravnik. Marsikje boste prebrali, da bioresonanca pomaga tudi pri njih — mi tega ne trdimo in takšnih obravnav ne izvajamo.",
};

// ---------- CENIK ----------
// TODO: NAROČNIK MORA POSREDOVATI CENE.
// Dokler je `cenePotrjene` false, se na strani izpiše pošteno obvestilo
// namesto izmišljenih zneskov.

export const cenePotrjene = true;

export type Postavka = {
  naslov: string;
  opis: string;
  trajanje: string;
  /** null pomeni, da cena še ni določena */
  cena: number | null;
  /** Vizualno poudarjena postavka (prvi obisk) */
  poudarjeno?: boolean;
};

// Cenik po uradnem ceniku naročnice (velja od 1. 7. 2025), dopolnjen z
// njenimi odgovori iz vprašalnika 30. 11. 2026.
//
// Popravki naročnice 2. 12. 2026, ki odstopajo od njenega PDF-ja:
//   - Kontrolne terapije NIMA. Kdor pride čez čas, gre znova skozi
//     testiranje, zato postavke ni.
//   - Čip je 10 €, ne 5 € kot piše v PDF-ju.
// Kapljic in olja ni potrdila posebej — ostajajo po PDF-ju.
//
// Paketa sta začasna in se bosta še spreminjala.
// 10 % popust za upokojence in študente še ni potrjen, zato ga tu ni.
export const cenik: { skupina: string; postavke: Postavka[] }[] = [
  {
    skupina: "Testiranje in uvodna terapija",
    postavke: [
      {
        naslov: "Testiranje in uvodna terapija — odrasli",
        opis: "Pogovor in anamneza, neboleče testiranje, prva terapija in pisna priporočila.",
        trajanje: "90 min",
        cena: 70,
        poudarjeno: true,
      },
      {
        naslov: "Testiranje in uvodna terapija — otroci",
        opis: "Enak potek, prilagojen otroku in v spremstvu staršev.",
        trajanje: "90 min",
        cena: 60,
      },
      {
        naslov: "Testiranje brez terapije",
        opis: "Samo testiranje odzivov, brez obravnave. Odrasli ali otroci.",
        trajanje: "po dogovoru",
        cena: 50,
      },
    ],
  },
  {
    skupina: "Nadaljnje obravnave",
    postavke: [
      {
        naslov: "Terapija — odrasli ali otroci",
        opis: "Obravnava po individualnem terapevtskem načrtu.",
        trajanje: "60 min",
        cena: 50,
      },
      {
        naslov: "Krajša terapija — odrasli ali otroci",
        opis: "Krajša obravnava, kadar načrt tega ne zahteva v celoti.",
        trajanje: "30 min",
        cena: 30,
      },
      {
        naslov: "Terapija — dojenčki",
        opis: "Prilagojena obravnava dojenčka v spremstvu staršev.",
        trajanje: "60 min",
        cena: 45,
      },
      {
        naslov: "Odvajanje od kajenja",
        opis: "Enkratna obravnava z navodili za prve dni.",
        trajanje: "60 min",
        cena: 50,
      },
    ],
  },
  {
    skupina: "Paketi",
    postavke: [
      {
        naslov: "Paket 5 obravnav",
        opis:
          "Nadaljnje obravnave, plačane vnaprej — 48 € na obravnavo namesto 50 €.",
        trajanje: "5 × 60 min",
        cena: 240,
      },
      {
        naslov: "Paket 10 obravnav",
        opis:
          "Za daljše načrte obravnav — 48 € na obravnavo namesto 50 €.",
        trajanje: "10 × 60 min",
        cena: 480,
      },
    ],
  },
  {
    skupina: "Dodatno",
    postavke: [
      {
        naslov: "Čip",
        opis: "Nosilec, ki ga po potrebi dobite za uporabo doma. Ni zdravilo in ni prehransko dopolnilo.",
        trajanje: "ob obravnavi",
        cena: 10,
      },
      {
        naslov: "Informirane kapljice — velike",
        opis: "Ni zdravilo in ni prehransko dopolnilo.",
        trajanje: "ob obravnavi",
        cena: 10,
      },
      {
        naslov: "Informirane kapljice — male",
        opis: "Ni zdravilo in ni prehransko dopolnilo.",
        trajanje: "ob obravnavi",
        cena: 5,
      },
      {
        naslov: "Informirano masažno olje",
        opis: "Ni zdravilo in ni kozmetični izdelek z zdravilnim učinkom.",
        trajanje: "ob obravnavi",
        cena: 5,
      },
    ],
  },
];

/** Poudarjena postavka cenika (prvi obisk) — za prikaz cene na drugih straneh */
export const prviObisk = cenik
  .flatMap((s) => s.postavke)
  .find((p) => p.poudarjeno);

/**
 * Cena prvega obiska, zapisana po slovensko: "70 €".
 * Med številko in evrom je NEDELJIVI presledek (U+00A0), da se znak za
 * evro nikoli ne prelomi sam v novo vrstico.
 */
export const cenaPrvegaObiska =
  prviObisk?.cena != null ? `${prviObisk.cena} €` : null;

// Tržni okvir — uporabljeno v pojasnilu, dokler cene niso potrjene.
// Nedeljivi presledki pred € — da se znak ne prelomi sam v novo vrstico.
export const trzniOkvir = {
  prviObisk: "90–170 €",
  terapija: "40–90 €",
  otroci: "58–100 €",
  povprecje: "okoli 63 € na obisk",
};

// ---------- KAKO POTEKA ----------

export const koraki = [
  {
    naslov: "Pogovor in anamneza",
    besedilo:
      "Najprej se pogovoriva. Zanima me, kaj vas teži, kako dolgo že, kaj ste do zdaj poskusili in kakšne izvide imate. Prinesite jih s seboj — tudi tiste, ki se vam zdijo nepomembni.",
    trajanje: "15–20 min",
  },
  {
    naslov: "Neboleče testiranje",
    besedilo:
      "Z elektrodami, ki jih držite v rokah ali so nameščene na koži, izmerimo odzive telesa na različne obremenitve in živila. Ne gre za odvzem krvi in ne za medicinsko diagnozo.",
    trajanje: "20–30 min",
  },
  {
    naslov: "Terapija",
    besedilo:
      "Napravo nastavim na izmerjene vrednosti. Vi med tem sproščeno sedite ali ležite. Večina ljudi ne čuti ničesar posebnega, nekateri rahlo toploto ali umirjenost.",
    trajanje: "5–30 min",
  },
  {
    naslov: "Priporočila in dogovor",
    besedilo:
      "Dobite pisna navodila glede prehrane in pitja vode ter predlog, koliko obiskov bi bilo smiselnih. Če obravnava za vašo težavo ni primerna, to povemo ob zaključku prvega obiska.",
    trajanje: "10 min",
  },
];

export const pripravaNaObisk = [
  "Prinesite izvide, ki jih imate — krvne slike, alergološke teste, izvide specialistov.",
  "Napišite si seznam zdravil in prehranskih dopolnil, ki jih jemljete.",
  "Ne pridite popolnoma tešči, a tudi ne takoj po obilnem obroku.",
  "Vsaj šest ur pred obiskom se izogibajte kavi in alkoholu.",
  "Oblecite udobna oblačila, do katerih je lahko dostopati do rok in hrbta.",
  "Računajte, da bo prvi obisk trajal do poldrugo uro.",
];

export const poTerapiji = [
  "Spijte od poldrugi do dva litra navadne, nemineralne vode na dan.",
  "Zmanjšajte sladkor in izogibajte se svinjskemu mesu ter mesnim izdelkom.",
  "Šest ur po terapiji ne pijte kave in alkohola.",
  "Utrujenost, občutek toplote ali rahla vrtoglavica so običajni odzivi in običajno hitro minejo.",
];

// ---------- POGOSTA VPRAŠANJA ----------

export type Vprasanje = { vprasanje: string; odgovor: string };

/**
 * Stanja, pri katerih obravnave ne izvajamo. Izpisano kot seznam na
 * /kako-poteka; drugod (domača stran, naročanje, FAQ) je isto povedano v
 * besedilu — ob spremembi preveri tudi tam.
 */
export const kontraindikacije = [
  "Nosečnost.",
  "Srčni spodbujevalnik ali drug vsajen elektronski pripomoček.",
  "Epilepsija brez predhodnega posveta z zdravnikom.",
] as const;

export const faq: Vprasanje[] = [
  {
    vprasanje: "Ali je bioresonanca boleča?",
    odgovor:
      "Ne. Elektrode se položijo na kožo ali jih držite v rokah. Ni vbodov, ni odvzema krvi in ni stranskih učinkov v smislu, kot jih poznamo pri zdravilih. Med terapijo večina ljudi ne čuti ničesar posebnega.",
  },
  {
    vprasanje: "Koliko obiskov potrebujem?",
    odgovor:
      "Odvisno od težave. Pri akutnih stanjih pogosto zadostujeta dva do trije obiski. Pri dolgotrajnih težavah terapevtski načrt običajno obsega od šest do deset obravnav, razporejenih čez več tednov. Natančnejšo oceno dobite po prvem obisku.",
  },
  {
    vprasanje: "Je primerna za otroke?",
    odgovor:
      "Da. Obravnava je neboleča, zato jo otroci običajno dobro sprejmejo. Otroci so med obravnavo vedno v spremstvu starša ali skrbnika. Za najmlajše prilagodimo trajanje.",
  },
  {
    vprasanje: "Ali lahko pridem med nosečnostjo?",
    odgovor:
      "V nosečnosti se obravnave praviloma ne izvaja. Če ste noseči ali menite, da bi lahko bili, nam to povejte pred naročanjem.",
  },
  {
    vprasanje: "Ali imam lahko srčni spodbujevalnik?",
    odgovor:
      "Osebam s srčnim spodbujevalnikom ali drugim vsajenim elektronskim pripomočkom obravnave ne izvajamo. Prav tako ne pri epilepsiji brez predhodnega posveta z zdravnikom.",
  },
  {
    vprasanje: "Kaj naj prinesem s seboj?",
    odgovor:
      "Vse izvide, ki jih imate, in seznam zdravil ter prehranskih dopolnil. Več o pripravi je zapisano na strani o poteku obiska.",
  },
  {
    vprasanje: "Ali je obravnava krita iz zdravstvenega zavarovanja?",
    odgovor:
      "Ne. Gre za samoplačniško storitev. Računa ne morete uveljavljati pri obveznem ali dopolnilnem zdravstvenem zavarovanju.",
  },
  {
    vprasanje: "Kako se naročim?",
    odgovor:
      "Najhitreje po telefonu. Lahko pa izpolnite obrazec za naročanje in vas pokličemo nazaj v enem delovnem dnevu.",
  },
  {
    vprasanje: "Kako daleč ste iz Celja in Velenja?",
    odgovor:
      "Salon je na Šlandrovem trgu v središču Žalca. Iz Celja je približno 12 minut vožnje, iz Velenja približno 20, iz Šempetra pet in iz Laškega dobrih dvajset. Parkiranje je urejeno v neposredni bližini.",
  },
  {
    vprasanje: "Ali izvajate obravnave na živalih?",
    odgovor:
      "Ne. Obravnave izvajamo samo pri ljudeh. Za vprašanja o zdravju živali je pristojen veterinar.",
  },
  {
    vprasanje: "Ali bioresonanca nadomesti obisk pri zdravniku?",
    odgovor:
      "Ne. Bioresonanca je dopolnilna metoda. Medicinskih diagnoz ne postavljamo in zdravil ne predpisujemo. Metoda ne nadomešča predpisanega zdravljenja; o morebitnih spremembah terapije odloča zdravnik, ki jo je predpisal.",
  },
  {
    vprasanje: "Ali je metoda znanstveno dokazana?",
    odgovor:
      "Bioresonanca ni del uradne medicine in nima obsega kliničnih dokazov, kakršnega imajo konvencionalne metode. Obstajajo posamezne študije in izkušnje iz prakse; za znanstveno potrjeno zdravljenje metoda ne velja.",
  },
  {
    vprasanje: "Kaj če se ne morem udeležiti termina?",
    odgovor:
      "Odpoved sporočite vsaj en delovni dan prej. Termin prestavimo, sproščenega pa lahko ponudimo drugemu.",
  },
];

// ---------- KAJ BIORESONANCA NI ----------

export const kajNi = [
  {
    naslov: "Rezultat testiranja",
    besedilo:
      "Rezultat testiranja ni laboratorijski izvid in ni medicinska diagnoza. Gre za zapis odzivov, izmerjenih med meritvijo.",
  },
  {
    naslov: "Razmerje do zdravstvene obravnave",
    besedilo:
      "Bioresonanca je dopolnilna metoda. Za simptome, ki zahtevajo zdravstveno obravnavo, je pristojen osebni zdravnik.",
  },
  {
    naslov: "Pričakovani učinek",
    besedilo:
      "Učinek je individualen: pri nekaterih je hiter, pri drugih manjši ali ga ni. Zagotovila za rezultat metoda ne daje.",
  },
  {
    naslov: "Predpisano zdravljenje",
    besedilo:
      "Predpisane terapije ne opuščajte samoiniciativno. O morebitnih spremembah odloča zdravnik, ki jo je predpisal.",
  },
];

// ---------- MNENJA ----------
// Prepisana z javnega profila na Googlu, dobesedno in brez lepšanja
// (tudi tipkarske napake so ohranjene — gre za citate).
//
// POMEMBNO: tem mnenjem NE dodajamo sheme Review ali AggregateRating.
// Google izrecno prepoveduje oboje: „If the entity that's being reviewed
// controls the reviews about itself, their pages that use LocalBusiness or
// any other type of Organization structured data are ineligible for star
// review feature" in „Don't aggregate reviews or ratings from other
// websites". Zvezdic torej ne bi dobili, tvegali pa bi ročni ukrep.
// Prave zvezdice se prikažejo prek profila Google Business, ne od tod.

export const mnenjaPotrjena = true;

export type Mnenje = {
  besedilo: string;
  avtor: string;
  /** Približno leto objave — preveriti ob vnosu povezave na profil */
  leto: string;
};

export const mnenja: Mnenje[] = [
  {
    besedilo:
      "Zelo strokovna in celostna obravnava v prijetnem, umirjenem ambientu. Profesionalen pristop ter sposobnost vzpostavljanja pristnega, zaupanja vrednega odnosa. Prijaznost, empatija in razumevanje ustvarjajo občutek varnosti, sprejetosti in domačnosti, zaradi česar terapija poteka v toplem in spodbudnem okolju. Na terapije hodim že leto in pol. Vključitev v tovrstno obravnavo je pomembno prispevala h kakovosti mojega življenja. Iskreno priporočam vsem, ki si želijo strokovne pomoči, podprte s človečnostjo in razumevanjem.",
    avtor: "Samantha P.",
    leto: "2026",
  },
  {
    besedilo:
      "Bioresonanco obiskujem že vrsto let zaradi različnih zdravstvenih težav, krepitve dobrega počutja in podpore pri okrevanju. Moje izkušnje so izjemno pozitivne, saj sem po številnih obravnavah opazila občutne izboljšave in dobre rezultate, zaradi katerih se vedno znova z zaupanjem vračam. K mojemu dolgoletnemu zadovoljstvu zagotovo veliko prispeva tudi terapevtka Dijana, ki s svojo strokovnostjo, srčnostjo in iskreno predanostjo svojemu delu ustvarja prijetno in zaupanja vredno okolje. Vedno si vzame čas, prisluhne in se posveti človeku kot celoti.",
    avtor: "Polona Pulko",
    leto: "2026",
  },
  {
    besedilo:
      "Z bioresonanco sem imela res lepo in pozitivno izkušnjo. Sprva sem bila malo skeptična, vendar sem se po terapiji počutila veliko bolj sproščeno, umirjeno in lahkotno. Zelo mi je bil všeč tudi prijazen in oseben pristop. Vesela sem, da sem se odločila poskusiti in bi izkušnjo z veseljem priporočila tudi drugim.",
    avtor: "Sanja Šobar",
    leto: "2026",
  },
  {
    besedilo:
      "Moja izkušnja je odlična, tako zame kot za moža. Terapevtka Dijana je strokovna, prijazna, predana svojemu delu. Po terapiji se počutim prijetno. Zato jo priporočam tudi drugim.",
    avtor: "Darinka Grešak",
    leto: "2026",
  },
  {
    besedilo:
      "Z veseljem jo priporočam vsem, ki iščete nekoga, ki resnično ve, kaj dela. Je srčna, sočutna in razumna oseba, ki zna prisluhniti in človeka obravnavati s spoštovanjem in razumevanjem. Pri njej začutiš, da ji je iskreno mar in da svojega dela ne opravlja samo strokovno, ampak tudi s srcem. Takšnih ljudi danes ni samoumevno srečati. Toplo priporočam!",
    avtor: "Mojca",
    leto: "2026",
  },
  {
    besedilo:
      "Z bioresonančno terapijo sem se prvič srečala pred nekaj leti, ko smo iskali pomoč za hčerko zaradi težav z alergijo. Tudi sama se danes na gospo Dijano obrnem predvsem v stresnih in zahtevnejših življenjskih situacijah. S svojo toplino, razumevanjem in profesionalnim pristopom mi pomaga, da se lažje soočam z izzivi, se umirim in ponovno najdem notranje ravnovesje. Iskreno cenim njen osebni pristop, prijaznost in občutek, da si v varnih rokah ter da si resnično slišan in razumljen.",
    avtor: "Barbara Mesarec Jakopič",
    leto: "2026",
  },
  {
    besedilo:
      "Z veseljem priporočam! Zelo prijetna, srčna in strokovna oseba, ki se resnično posveti vsakemu posamezniku. Pri njej se vedno počutim dobrodošlo, sproščeno in predvsem slišano. Všeč mi je njen celosten pristop, potrpežljivost in iskrena želja pomagati. Vsak obisk je prijetna izkušnja, saj svoje delo opravlja z veliko predanosti in pozitivne energije.",
    avtor: "Eva Brzović Šturm",
    leto: "2026",
  },
  {
    besedilo:
      "Z bioresonanco Futura sem izjemno zadovoljna. Terapevtka je odlična, strokovna, prijazna in predana svojemu delu. Vedno se počutim prijetno in v dobrih rokah. Toplo priporočam!",
    avtor: "Simona Jan",
    leto: "2026",
  },
  {
    besedilo:
      "Obiskovanje bioresonance mi zelo pomaga pri zdravju in počutju. Že po nekaj obiskih sem opazila občutno izboljšanje. Pristop je zelo profesionalen in prijazen. Zato jih toplo priporočam vsakomur.",
    avtor: "Tatjana Hribernik",
    leto: "2026",
  },
];

// ---------- ČLANKI ----------

export type Clanek = {
  slug: string;
  naslov: string;
  opis: string;
  datum: string;
  branje: string;
  odstavki: { naslov?: string; besedilo: string[] }[];
};

export const clanki: Clanek[] = [
  {
    slug: "kaj-je-bioresonanca",
    naslov: "Kaj je bioresonanca in kako deluje",
    opis:
      "Razlaga metode v razumljivem jeziku — kaj naprava počne, kaj meri in česa ne more.",
    datum: "2026-09-11",
    branje: "6 min",
    odstavki: [
      {
        besedilo: [
          "Bioresonanca je postopek, pri katerem se z elektrodami zajamejo šibki elektromagnetni signali telesa, naprava pa jih spremeni in vrne nazaj. Izhaja iz zamisli, da vsaka snov v telesu — tudi tista, ki ga obremenjuje — oddaja značilno nihanje, in da lahko s spremenjenim signalom telo spodbudimo k odzivu.",
          "Metoda se je začela razvijati v sedemdesetih letih prejšnjega stoletja v Nemčiji. Naprave, ki jih danes uporabljajo terapevti po Evropi, so od takrat doživele več generacij razvoja.",
        ],
      },
      {
        naslov: "Kaj naprava dejansko počne",
        besedilo: [
          "S prevodnimi elektrodami se zajame signal z dela telesa, ki ga obravnavamo. Signal potuje po kablu v napravo, ki ga glede na cilj obravnave oslabi, okrepi ali obrne. Elektromagnetni separator lahko iz signala izloči posamezne dele.",
          "Tako spremenjen signal se po drugem kablu vrne v elektrodo, ki je običajno nameščena na hrbtu. Zamisel je, da telo ta dražljaj sprejme in se nanj odzove.",
        ],
      },
      {
        naslov: "Kaj bioresonanca ni",
        besedilo: [
          "Pomembno je biti odkrit: bioresonanca ni del uradne medicine. Nima obsega kliničnih dokazov, kakršnega imajo uveljavljene metode, in rezultat testiranja ni medicinski izvid.",
          "To ne pomeni, da ljudje od nje nimajo koristi — pomeni pa, da je vsaka obljuba o zagotovljenem ozdravljenju neresnična. Če imate simptome, ki vas skrbijo, je prvi naslov vedno osebni zdravnik.",
        ],
      },
      {
        naslov: "Za koga je smiselna",
        besedilo: [
          "Najpogostejša področja obravnave so sezonske alergije, dolgotrajna utrujenost, prebavne težave in sum na intolerance na hrano. Pogosto je tudi odvajanje od kajenja.",
          "Če se ob uvodnem pogovoru pokaže, da obravnava za vašo težavo ni smiselna, to povemo in po potrebi predlagamo, na koga se obrniti.",
        ],
      },
    ],
  },
  {
    slug: "intolerance-na-hrano-simptomi",
    naslov: "Intolerance na hrano: kdaj težave res izvirajo iz krožnika",
    opis:
      "Napenjanje, utrujenost po jedi, kožne spremembe — kdaj je smiselno pomisliti na intoleranco in kdaj ne.",
    datum: "2026-09-11",
    branje: "5 min",
    odstavki: [
      {
        besedilo: [
          "Intoleranca ni alergija. Pri alergiji se odzove imunski sistem, običajno hitro in včasih nevarno. Pri intoleranci gre za to, da telo določenega živila ne predela dobro — odziv je počasnejši, blažji in ga je zato veliko težje povezati z vzrokom.",
        ],
      },
      {
        naslov: "Pogosti znaki",
        besedilo: [
          "Napihnjenost in napenjanje eno do tri ure po obroku. Občutek težke utrujenosti po jedi. Nihanje blata brez jasnega vzorca. Ponavljajoči se glavoboli. Kožne spremembe, ki se poslabšajo v obdobjih, ko jeste določena živila.",
          "Ker se znaki pojavijo z zamikom, ljudje pogosto sumijo napačno živilo — tisto, ki so ga jedli nazadnje, namesto tistega izpred nekaj ur.",
        ],
      },
      {
        naslov: "Kdaj je pristojen zdravnik",
        besedilo: [
          "Če opažate kri v blatu, nepojasnjeno izgubo teže, vročino ali močne bolečine, to niso znaki intolerance. V teh primerih je pravi naslov osebni zdravnik, in to takoj.",
          "Prav tako je pri sumu na celiakijo smiselno opraviti krvni test in po potrebi endoskopijo — te preiskave bioresonanca ne nadomesti.",
        ],
      },
      {
        naslov: "Kaj zajema obravnava",
        besedilo: [
          "Z nebolečim testiranjem preverimo odzive na skupine živil in posamezna živila. Rezultat dobite zapisan, skupaj s predlogom, katera živila za nekaj tednov izpustiti in kako jih nato postopoma vrniti.",
          "Prav ta drugi del je pogosto pomembnejši od samega testa — dosleden izločevalni poskus pove več kot katerakoli meritev.",
        ],
      },
    ],
  },
  {
    slug: "odvajanje-od-kajenja",
    naslov: "Odvajanje od kajenja z bioresonanco: kaj pričakovati",
    opis:
      "Kako poteka obravnava, zakaj prvih sedem dni odloča in kaj metoda ne more narediti namesto vas.",
    datum: "2026-09-11",
    branje: "4 min",
    odstavki: [
      {
        besedilo: [
          "Obravnava za odvajanje od kajenja je enkratna in traja približno štirideset minut. Namenjena je zmanjšanju telesne potrebe po nikotinu v prvih dneh — torej obdobju, ko večina poskusov propade.",
        ],
      },
      {
        naslov: "Kako poteka",
        besedilo: [
          "Najprej se pogovoriva o vaših navadah: kdaj kadite največ, kaj so sprožilci, koliko ste že poskušali prenehati. Nato sledi obravnava z napravo.",
          "Prinesite s seboj cigarete, ki jih trenutno kadite — uporabijo se med testiranjem.",
        ],
      },
      {
        naslov: "Prvih sedem dni",
        besedilo: [
          "Telesna odvisnost od nikotina v grobem popusti v enem tednu. Navada pa ostane dlje. Zato dobite navodila, kako v teh dneh ravnati: kaj piti, katere situacije prvi teden obiti in kaj narediti, ko pride želja.",
          "Kdor v tem obdobju pokadi eno samo cigareto, se v veliki večini primerov vrne na staro.",
        ],
      },
      {
        naslov: "Česa metoda ne more",
        besedilo: [
          "Ne more sprejeti odločitve namesto vas. Ljudje, ki pridejo, ker jih pošilja partner, praviloma ne uspejo. Tisti, ki so se odločili sami, imajo bistveno boljše možnosti.",
        ],
      },
    ],
  },
  {
    slug: "alergije-in-seneni-nahod",
    naslov: "Sezonske alergije: kdaj začeti z obravnavo",
    opis:
      "Koledar cvetenja v Savinjski dolini in zakaj je smiselno začeti pred sezono, ne sredi nje.",
    datum: "2026-09-11",
    branje: "4 min",
    odstavki: [
      {
        besedilo: [
          "Najpogostejša napaka pri sezonskih alergijah je, da se ljudje oglasijo takrat, ko jim je najhuje. Takrat je telo že v polnem odzivu in vsak ukrep deluje slabše.",
        ],
      },
      {
        naslov: "Koledar cvetenja",
        besedilo: [
          "V Savinjski dolini se leska in jelša oglasita že konec januarja in v februarju. Breza, ki povzroča največ težav, cveti od konca marca do konca aprila. Trave prevzamejo od maja do julija, pelin in ambrozija pa od avgusta do septembra.",
          "Če veste, kaj vas prizadene, začnite z obravnavo štiri do šest tednov pred pričakovanim začetkom.",
        ],
      },
      {
        naslov: "Kaj naredimo",
        besedilo: [
          "Testiramo odzive na posamezne alergene — cvetni prah, pršico, živalsko dlako, plesni — in nato po individualnem načrtu izvedemo obravnave.",
          "Hkrati pogledamo prebavo. Pri marsikom se sezonske težave ublažijo, ko se uredi črevesje.",
        ],
      },
      {
        naslov: "Pomembno opozorilo",
        besedilo: [
          "Če imate astmo ali ste kdaj doživeli hudo alergijsko reakcijo, predpisanih zdravil ne opuščajte. Antihistaminike in inhalatorje imejte pri sebi ne glede na potek bioresonančne obravnave.",
        ],
      },
    ],
  },
  {
    slug: "ali-bioresonanca-pomaga",
    naslov: "Ali bioresonanca pomaga",
    opis:
      "Odkrit pogled na to, kaj je o metodi znano, kaj opažamo v praksi in kako sami presodite, ali je obravnava za vas smiselna.",
    datum: "2026-12-19",
    branje: "6 min",
    odstavki: [
      {
        besedilo: [
          "To je najpogostejše vprašanje, ki ga slišimo po telefonu, in si zasluži odgovor brez olepševanja. Kratek odgovor: pri nekaterih težavah ljudje redno poročajo o izboljšanju, pri drugih ne, zagotovila pa metoda ne daje nikomur.",
        ],
      },
      {
        naslov: "Kaj je o metodi znano",
        besedilo: [
          "Bioresonanca ni del uradne medicine. Obsežnih kliničnih raziskav, kakršne stojijo za uveljavljenimi medicinskimi postopki, zanjo ni. Obstajajo posamezne študije različne kakovosti in veliko zapisanih izkušenj iz prakse, vendar to ni isto kot dokazana učinkovitost.",
          "Kdor vam zatrjuje nasprotno, vam ne govori resnice. Metoda se v Sloveniji izvaja kot zdravilska dejavnost po Zakonu o zdravilstvu in je po tem zakonu ločena od zdravstvene dejavnosti.",
        ],
      },
      {
        naslov: "Kaj opažamo v praksi",
        besedilo: [
          "Po več tisoč obravnavah se da reči, pri katerih težavah se ljudje najpogosteje vračajo in poročajo o izboljšanju: sezonske alergije, sumi na intolerance na hrano, dolgotrajna utrujenost brez pojasnjenega vzroka in odvajanje od kajenja.",
          "Hkrati je treba povedati tudi to: iz posamezne izkušnje ni mogoče ločiti učinka metode od poteka težave same, od spremembe prehrane, ki jo obravnava običajno prinese, in od pričakovanja. Pošteno je priznati, da vse troje deluje hkrati.",
        ],
      },
      {
        naslov: "Kdaj ne pomaga",
        besedilo: [
          "Pri akutnih stanjih, ki zahtevajo zdravniško obravnavo, in pri boleznih, za katere obstaja uveljavljeno zdravljenje. V teh primerih obisk odsvetujemo in povemo, kam se obrniti.",
          "Pri odvajanju od kajenja brez lastne odločitve. Kdor pride, ker ga pošilja nekdo drug, praviloma ne uspe — tega ne moremo nadomestiti.",
          "Kadar človek pričakuje, da bo ena obravnava odpravila težavo, ki traja leta. Načrt obravnav se sestavi po prvem obisku in pri dolgotrajnih težavah obsega več tednov.",
        ],
      },
      {
        naslov: "Kako presodite sami",
        besedilo: [
          "Pred prvim obiskom si zapišite, kaj bi za vas pomenilo izboljšanje — koliko noči na teden prespite brez prebujanja, kolikokrat na mesec se pojavi glavobol, kako pogosto potrebujete antihistaminik. Konkretno število je edino, kar se da čez nekaj tednov pošteno primerjati.",
          "Dogovorite se za omejeno število obravnav in se po njih ustavite ter primerjajte z izhodiščem. Če ni premika, nadaljnje obravnave nimajo smisla in vam to povemo tudi sami.",
          "Predpisanega zdravljenja med tem ne opuščajte. O vsaki spremembi terapije odloča zdravnik, ki vam jo je predpisal.",
        ],
      },
    ],
  },
  {
    slug: "bioresonanca-dojencki",
    naslov: "Bioresonanca pri dojenčkih in majhnih otrocih",
    opis:
      "Kaj starše najpogosteje pripelje, kako obravnava poteka pri najmlajših in kje je meja, pri kateri je pristojen pediater.",
    datum: "2026-12-19",
    branje: "5 min",
    odstavki: [
      {
        besedilo: [
          "Starši dojenčkov in malčkov so med previdnejšimi obiskovalci in prav je tako. Spodaj je zapisano, kaj obravnava pri najmlajših zajema, česa ne, in kdaj je edini pravi naslov pediater.",
        ],
      },
      {
        naslov: "Zakaj starši pridejo",
        besedilo: [
          "Najpogosteje zaradi ponavljajočih se kožnih sprememb, nemirnega spanja, napenjanja in sumov, da otrok katerega od živil ne prenaša dobro. Pogosto pridejo po tem, ko je pediater resne vzroke že izključil, težava pa ostaja.",
          "Prav ta vrstni red je pravi. Bioresonančna obravnava ni prvi korak pri otroku, ampak šele tisti po zdravniškem pregledu.",
        ],
      },
      {
        naslov: "Kako poteka pri najmlajših",
        besedilo: [
          "Postopek je neboleč in brez vbodov. Elektrode se položijo na kožo, majhen otrok pa je ves čas v naročju ali v spremstvu starša. Trajanje prilagodimo starosti — pri najmlajših je obravnava bistveno krajša kot pri odraslih.",
          "Pri dojenih otrocih se pogovor in prehranska priporočila pogosto nanašajo na mamo, ne na otroka.",
          "Od katere starosti je obravnava smiselna, se dogovorimo po telefonu pred naročilom. Starost otroka povejte ob prvem klicu.",
        ],
      },
      {
        naslov: "Kdaj je pristojen pediater",
        besedilo: [
          "Takoj in brez odlašanja pri vročini, pri izpuščaju z vročino, pri težkem dihanju, pri nenadnem poslabšanju stanja in pri slabem pridobivanju telesne teže.",
          "Prav tako pri vsakem sumu na alergijo z močnim odzivom. Če je otroku kdaj predpisan antihistaminik ali inhalator, ga imejte s seboj ne glede na potek obravnave.",
        ],
      },
      {
        naslov: "Česa ne pričakujte",
        besedilo: [
          "Rezultat testiranja pri otroku ni alergološki izvid in ni diagnoza. Ne nadomešča pregleda pri pediatru in ne pomeni, da uvedenega zdravljenja ni več treba izvajati.",
          "Če se ob uvodnem pogovoru pokaže, da za otrokovo težavo obravnava ni smiselna, to povemo pred dogovorom o terminu.",
        ],
      },
    ],
  },
  {
    slug: "atopijski-dermatitis",
    naslov: "Atopijski dermatitis in bioresonanca",
    opis:
      "Zakaj pri kožnih težavah sprašujemo o prebavi, kaj obravnava zajema in kje je meja, pri kateri je pristojen dermatolog.",
    datum: "2026-12-19",
    branje: "5 min",
    odstavki: [
      {
        besedilo: [
          "Atopijski dermatitis je kronična vnetna kožna bolezen, ki se izmenjuje v obdobjih izbruhov in umiritve. Pogosto se pojavlja skupaj z alergijskim nahodom ali astmo, zato ga stroka obravnava kot del širše atopijske nagnjenosti.",
        ],
      },
      {
        naslov: "Zakaj sprašujemo o prebavi in prehrani",
        besedilo: [
          "Obiskovalce pogosto preseneti, da se pogovor o koži začne pri prehrani in prebavi. Razlog je preprost: pri delu obiskovalcev se izbruhi ponavljajo v obdobjih, ko so v jedilniku določena živila, in prav to je tisto, kar lahko skupaj poiščemo.",
          "To ne pomeni, da je vzrok atopijskega dermatitisa v hrani. Pomeni, da pri posamezniku obstajajo sprožilci, ki potek poslabšajo, in da je njihovo prepoznavanje smiselno.",
        ],
      },
      {
        naslov: "Kaj zajema obravnava",
        besedilo: [
          "Uvodni pogovor in anamneza: kdaj so izbruhi, kje na telesu, kaj jih je doslej umirilo. Testiranje odzivov na posamezna živila in na obremenitve iz okolja, kot so pršica, plesni in živalska dlaka. Nato pisna priporočila in po potrebi načrt izločanja.",
          "Priporočamo tudi vodenje dnevnika. Pri koži se odziv pogosto pokaže z nekajdnevnim zamikom, zato brez zapiskov povezave skoraj ni mogoče najti.",
        ],
      },
      {
        naslov: "Predpisanih zdravil ne opuščajte",
        besedilo: [
          "Kreme s kortikosteroidi, lokalni imunomodulatorji in druga predpisana terapija ostanejo v uporabi tako, kot je določil dermatolog. Obravnava jih ne nadomešča in ni razlog za njihovo opuščanje.",
          "O vsakem zmanjšanju ali ukinitvi odloča zdravnik, ki je terapijo predpisal.",
        ],
      },
      {
        naslov: "Kdaj je pristojen dermatolog",
        besedilo: [
          "Pri znakih okužbe kože — mokrenju, rumenkastih krastah, bolečini, vročini. Pri nenadnem obsežnem poslabšanju. Pri spremembah, ki se ne odzovejo na predpisano terapijo. Pri vsaki novi kožni spremembi, ki ne izgine.",
        ],
      },
    ],
  },
  {
    slug: "luskavica",
    naslov: "Luskavica: kaj je pri njej drugače",
    opis:
      "Luskavica je kronična avtoimunska bolezen. Kaj to pomeni za bioresonančno obravnavo in česa od nje ne gre pričakovati.",
    datum: "2026-12-19",
    branje: "4 min",
    odstavki: [
      {
        besedilo: [
          "Luskavica ni navadna kožna težava. Gre za kronično avtoimunsko bolezen, pri kateri imunski sistem pospeši obnovo kožnih celic; zadebeljene luskaste plošče so posledica tega procesa. Bolezen poteka v zagonih in umiritvah in je pri večini ljudi vseživljenjska.",
        ],
      },
      {
        naslov: "Zakaj je drugačna od drugih kožnih težav",
        besedilo: [
          "Pri luskavici gre za delovanje imunskega sistema, ne za preobčutljivost na posamezno snov. Zato tu ne velja pristop, ki se uporablja pri sumu na intolerance: iskanje sprožilnega živila pri luskavici praviloma ne razreši poteka bolezni.",
          "Luskavica je pogosto povezana tudi z drugimi stanji, med njimi z vnetjem sklepov. Prav zato spada njeno vodenje v roke dermatologa.",
        ],
      },
      {
        naslov: "Česa obravnava ne more",
        besedilo: [
          "Ne more ozdraviti luskavice in ne more nadomestiti sistemske ali biološke terapije. Kdor vam pri luskavici obljublja ozdravitev, vam ne govori resnice.",
          "Rezultat testiranja ni dermatološki izvid. Obravnave ne sprejmemo kot nadomestilo za zdravljenje, ki ga vodi zdravnik.",
        ],
      },
      {
        naslov: "Kdaj je pristojen dermatolog",
        besedilo: [
          "Pri postavitvi diagnoze, pri vsakem zagonu, pri bolečinah ali oteklinah sklepov in pri odločanju o terapiji. To so odločitve, ki jih zdravilska dejavnost po zakonu ne sme prevzeti.",
          "Če se za obravnavo kljub temu odločite, predpisanega zdravljenja ne opuščajte in o obisku obvestite svojega dermatologa.",
        ],
      },
    ],
  },
  {
    slug: "reakcije-po-obravnavi",
    naslov: "Kaj je po obravnavi običajno",
    opis:
      "Utrujenost, žeja, občasno kratkotrajno poslabšanje — kaj je v prvih dneh pričakovano, kaj pomaga in kdaj je treba poklicati.",
    datum: "2026-12-19",
    branje: "4 min",
    odstavki: [
      {
        besedilo: [
          "Obravnava sama je neboleča in večina ljudi med njo ne čuti ničesar posebnega. Vprašanja se pojavijo pozneje — naslednji dan ali dva. Spodaj je zapisano, kaj je pričakovano in kaj ni.",
        ],
      },
      {
        naslov: "Kaj je v prvih dneh običajno",
        besedilo: [
          "Izrazitejša utrujenost in zgodnejša potreba po spanju. Povečana žeja. Pogostejše uriniranje. Pri nekaterih blaga glavobol ali občutek teže v glavi. Te reakcije običajno minejo v dnevu ali dveh.",
          "Pri obravnavah, usmerjenih v prebavo, se lahko za kratek čas spremeni ritem odvajanja.",
        ],
      },
      {
        naslov: "Kratkotrajno poslabšanje",
        besedilo: [
          "Pri delu obiskovalcev se znaki, zaradi katerih so prišli, prvi dan ali dva nekoliko okrepijo, nato pa se umirijo. Pri kožnih težavah je to med pogostejšimi opažanji.",
          "To ni razlog za opustitev načrta, je pa razlog, da nas pokličete in poveste. Naslednjo obravnavo lahko prestavimo ali prilagodimo.",
        ],
      },
      {
        naslov: "Kaj pomaga",
        besedilo: [
          "Pijte več vode kot običajno, zlasti prvi dan. Načrtujte mirnejši večer brez napornega treninga. Izogibajte se alkoholu v prvem dnevu. Jejte lažje obroke.",
          "Če ste dobili pisna priporočila glede prehrane, so prvi dnevi tisti, ko se jih je najbolj smiselno držati.",
        ],
      },
      {
        naslov: "Kdaj pokličite zdravnika, ne nas",
        besedilo: [
          "Vročina, težko dihanje, oteklina obraza ali ustnic, močan izpuščaj, hudo ali nenadno poslabšanje stanja — to niso pričakovane reakcije po obravnavi. V teh primerih se obrnite na zdravnika ali na nujno medicinsko pomoč.",
          "Enako velja za vsak znak, ki vas resno skrbi. Presoja o tem, ali gre za nujno stanje, ni v pristojnosti zdravilske dejavnosti.",
        ],
      },
    ],
  },
];

// ---------- LOKACIJE ----------

export type Kraj = {
  kraj: string;
  vozna: string;
  razdalja: string;
  /** Kilometri — samo za razvrščanje, se ne izpisuje */
  km: number;
  /** Povezava na podstran, če obstaja */
  pot?: string;
  /** Nadomesti privzeti izpis „X vožnje · Y km" */
  opis?: string;
};

// Urejeno po oddaljenosti od salona.
export const lokacije: Kraj[] = [
  {
    kraj: "Žalec",
    vozna: "—",
    razdalja: "0 km",
    km: 0,
    pot: "/salon-zalec",
    opis: "Šlandrov trg 40 — tu smo",
  },
  { kraj: "Šempeter", vozna: "5 minut", razdalja: "4 km", km: 4 },
  { kraj: "Polzela", vozna: "7 minut", razdalja: "6 km", km: 6 },
  { kraj: "Braslovče", vozna: "9 minut", razdalja: "8 km", km: 8 },
  { kraj: "Prebold", vozna: "10 minut", razdalja: "9 km", km: 9 },
  { kraj: "Celje", vozna: "12 minut", razdalja: "13 km", km: 13, pot: "/bioresonanca-celje" },
  { kraj: "Vransko", vozna: "17 minut", razdalja: "18 km", km: 18 },
  { kraj: "Velenje", vozna: "20 minut", razdalja: "19 km", km: 19, pot: "/bioresonanca-velenje" },
  { kraj: "Laško", vozna: "22 minut", razdalja: "24 km", km: 24 },
  { kraj: "Mozirje", vozna: "25 minut", razdalja: "25 km", km: 25 },
  { kraj: "Šentjur", vozna: "25 minut", razdalja: "26 km", km: 26 },
  { kraj: "Trbovlje", vozna: "45 minut", razdalja: "45 km", km: 45 },
];
