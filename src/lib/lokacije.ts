// ============================================================
//  Lokalne strani za kraje v gravitacijskem območju salona.
//  Vsaka mora imeti LASTEN kontekst — podvojena vsebina Googlu škodi.
// ============================================================

import type { Vprasanje } from "./vsebina";

export type Lokacija = {
  slug: string;
  kraj: string;
  /** Sklanjatev: "iz Velenja", "iz Celja" */
  izKraja: string;
  /** Sklanjatev: "v Velenju", "v Celju" */
  vKraju: string;
  vozna: string;
  razdalja: string;
  prebivalcev: string;
  seoNaslov: string;
  seoOpis: string;
  naslovStrani: string;
  uvod: string[];
  /** Opis poti, dve možnosti */
  poti: { ime: string; opis: string }[];
  /** Okoliški kraji, ki gravitirajo na isto pot */
  okolica: string[];
  /** Zakaj ljudje iz tega kraja pridejo — brez ponavljanja med stranmi */
  razlogi: string[];
  faq: Vprasanje[];
};

export const lokalneStrani: Lokacija[] = [
  {
    slug: "bioresonanca-velenje",
    kraj: "Velenje",
    izKraja: "iz Velenja",
    vKraju: "v Velenju",
    vozna: "20 minut",
    razdalja: "19 km",
    prebivalcev: "približno 25.000",
    seoNaslov: "Bioresonanca Velenje — 20 minut od centra",
    seoOpis:
      "Bioresonančne obravnave za Velenje in Šaleško dolino. Salon je v Žalcu, 20 minut vožnje. Alergije, intolerance na hrano, odvajanje od kajenja.",
    naslovStrani: "Bioresonanca za Velenje in Šaleško dolino",
    uvod: [
      "V Velenju ni salona za bioresonanco, zato ljudje iz Šaleške doline pot najpogosteje ubirajo proti Savinjski. Do nas je dvajset minut vožnje — manj, kot marsikdo porabi za pot čez Ljubljano.",
      "Prav zato je pri nas precej obiskovalcev iz Velenja, Šoštanja in Šmartnega ob Paki. Termine za popoldne razporedimo tako, da ujamete pot domov z dela.",
    ],
    poti: [
      {
        ime: "Čez Šmartno ob Paki",
        opis:
          "Najkrajša pot: Velenje — Šmartno ob Paki — Polzela — Žalec. Približno 19 kilometrov po regionalni cesti, brez cestnine.",
      },
      {
        ime: "Po avtocesti A1",
        opis:
          "Priključek Arja vas, nato izvoz Šempeter in tri minute do središča Žalca. Nekoliko daljša pot, a hitrejša v prometni konici.",
      },
    ],
    okolica: ["Šoštanj", "Šmartno ob Paki", "Topolšica", "Bele Vode", "Paška vas"],
    razlogi: [
      "Sezonske alergije — Šaleška dolina ima zaradi lege ob vodi in gozdu izrazito sezono cvetnega prahu",
      "Dolgotrajna utrujenost pri ljudeh, ki delajo v izmenah",
      "Odvajanje od kajenja",
      "Prebavne težave in sum na intolerance na hrano",
    ],
    faq: [
      {
        vprasanje: "Koliko časa traja pot iz Velenja?",
        odgovor:
          "Približno dvajset minut po regionalni cesti čez Šmartno ob Paki. V jutranji konici računajte na pet minut več.",
      },
      {
        vprasanje: "Ali lahko dobim termin po službi?",
        odgovor:
          "Da. Odprti smo do 21. ure od ponedeljka do petka, prav zaradi obiskovalcev, ki prihajajo iz Velenja in Celja po delu.",
      },
      {
        vprasanje: "Kje parkiram?",
        odgovor:
          "Parkirišča so v neposredni bližini Šlandrovega trga. Če prvič ne najdete vhoda, pokličite in pridem pred vrata.",
      },
    ],
  },
  {
    slug: "bioresonanca-celje",
    kraj: "Celje",
    izKraja: "iz Celja",
    vKraju: "v Celju",
    vozna: "12 minut",
    razdalja: "13 km",
    prebivalcev: "približno 38.000",
    seoNaslov: "Bioresonanca Celje — 12 minut od centra",
    seoOpis:
      "Bioresonančne obravnave za Celje in okolico. Salon je v Žalcu, 12 minut vožnje po Ljubljanski cesti. Alergije, intolerance, odvajanje od kajenja.",
    naslovStrani: "Bioresonanca za Celje in okolico",
    uvod: [
      "Iz Celja je do nas dvanajst minut vožnje — po Ljubljanski cesti naravnost, brez ovinkov in brez cestnine. Za marsikoga je to bližje kot pot čez mesto v konici.",
      "Celjani so med našimi najpogostejšimi obiskovalci, zato so tudi termini prilagojeni: zgodnji jutranji pred službo in pozni popoldanski po njej.",
    ],
    poti: [
      {
        ime: "Po Ljubljanski cesti",
        opis:
          "Iz središča Celja naravnost proti Žalcu čez Petrovče. Trinajst kilometrov, približno dvanajst minut.",
      },
      {
        ime: "Po avtocesti A1",
        opis:
          "Priključek Celje zahod, izvoz Šempeter, nato tri minute do Žalca. Smiselno predvsem iz zahodnega dela mesta.",
      },
    ],
    okolica: ["Petrovče", "Vojnik", "Štore", "Ljubečna", "Škofja vas", "Šentjur"],
    razlogi: [
      "Testiranje intoleranc na hrano brez odvzema krvi",
      "Ponavljajoče se okužbe pri otrocih, ki hodijo v vrtec",
      "Glavoboli in migrene",
      "Kožne težave, ki nihajo s prehrano",
    ],
    faq: [
      {
        vprasanje: "Koliko časa traja pot iz Celja?",
        odgovor:
          "Približno dvanajst minut po Ljubljanski cesti čez Petrovče. Po avtocesti prek priključka Celje zahod je podobno.",
      },
      {
        vprasanje: "Ali se splača voziti v Žalec, če je v Celju več ponudnikov?",
        odgovor:
          "Odločite se po tem, kar vam ustreza. Pri nas dobite termin zase — en obisk naenkrat, brez prekrivanja — in ceno poveva po telefonu, preden se dogovorimo za termin.",
      },
      {
        vprasanje: "Ali lahko pripeljem otroka po šoli?",
        odgovor:
          "Da. Popoldanski termini so na voljo do 21. ure, ob sobotah pa dopoldne do 12. ure.",
      },
    ],
  },
];
