// ============================================================
//  Osrednji podatki o podjetju (NAP) in navigaciji.
//  Vse, kar mora naročnik posodobiti, je zbrano tukaj.
//  TODO-oznake označujejo podatke, ki jih naročnik še ni posredoval.
// ============================================================

export const site = {
  ime: "Bioresonanca Futura",
  slogan: "Center za bioresonanco in zdravljenje",
  url: "https://www.bioresonanca-futura.net",
  jezik: "sl-SI",

  // --- Kontakt ---
  telefon: "051 395 360",
  telefonHref: "tel:+38651395360",
  email: "bioresonanca.futura@gmail.com",

  // --- Naslov ---
  naslov: {
    ulica: "Šlandrov trg 40",
    posta: "3310",
    kraj: "Žalec",
    drzava: "SI",
    // Koordinate z bucke profila Google Business (prej približek trga, 86 m stran)
    lat: 46.2517732,
    lng: 15.1653067,
  },

  // --- Ekipa --- (potrjeno 30. 11. 2026)
  terapevtka: "Dijana Tratnik",
  asistentka: "Barbara Pirh",
  /** Formalna izobrazba terapevtke */
  terapevtkaIzobrazba: "srednja medicinska sestra",
  /** Leto, ko je začela delati z bioresonanco (kot medicinska sestra v tujem centru) */
  terapevtkaOdLeta: 2012,
  /** Leto, ko je odprla lasten center */
  terapevtkaCenterOdLeta: 2014,
  terapevtkaUsposabljanjeUrl: "https://www.institut-brm.si/",
  /** Približno število opravljenih obravnav (potrdila naročnica) */
  terapevtkaSteviloObravnav: "5.000",
  terapevtkaUsposabljanje: "Inštitut za bioresonanco in regulativno medicino",
  /**
   * Certifikat za BICOM terapevta (prejet 8. 12. 2026). Izdaja se za
   * posamezno leto, zato leto izpišemo — ob obnovi ga je treba posodobiti.
   * Skena ne objavljamo: vsebuje podpisa dveh tretjih oseb.
   */
  certifikat: {
    naziv: "Certifikat za BICOM terapevta",
    izdajatelj: "Inštitut za bioresonanco in regulativno medicino",
    leto: 2026,
    evidencna: "83",
    pooblastitelj: "Regumed — Regulative Medizintechnik GmbH",
  },

  // --- Dovoljenje in licenca --- (odločba MZ RS, 23. 9. 2026)
  // Na strani objavimo samo številke. Skenirana odločba vsebuje datum
  // rojstva in domači naslov terapevtke in NE sme na splet.
  dovoljenje: {
    stevilka: "1612-142/2026-2711-2",
    datum: "23. 9. 2026",
    izdajatelj: "Ministrstvo za zdravje Republike Slovenije",
    /** Izpiše se kot samostojna vrstica, zato z veliko začetnico */
    dejavnost: "Zdravilska metoda — bioresonančna metoda",
    /** Uradna razlaga licence in dovoljenja na portalu gov.si */
    url: "https://www.gov.si/zbirke/storitve/opravljanje-zdravilske-dejavnosti-licenca-in-dovoljenje/",
  },
  licenca: {
    stevilka: "1612-120/2024-2711-4",
    veljaOd: "5. 9. 2024",
    veljaDo: "4. 9. 2031",
  },
  /** Dejavnost po SKD */
  skd: "86.960 — Dejavnost tradicionalne, dopolnilne ali alternativne medicine",

  // --- Pravni podatki --- (potrjeno 11. 9. 2026, vir bizi.si)
  firma: "Dijana Tratnik s.p.",
  pravniPodatkiPotrjeni: true,
  maticna: "7575548000",
  davcna: "95684395",
  /** Ni zavezanec za DDV — cene so končne (potrjeno 30. 11. 2026) */
  zavezanecZaDDV: false,

  // --- Odpiralni čas --- (potrjeno 11. 9. 2026)
  odpiralniCasPotrjen: true,
  odpiralniCas: [
    {
      dnevi: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      od: "08:00",
      do: "21:00",
      oznaka: "Ponedeljek – petek",
    },
    { dnevi: ["Saturday"], od: "08:00", do: "12:00", oznaka: "Sobota" },
    { dnevi: ["Sunday"], od: null, do: null, oznaka: "Nedelja", opomba: "zaprto" },
  ],
  /** Kratek zapis za glavo, kartice in schemo */
  odpiralniCasKratko: "Pon–pet 8.00–21.00 · Sob 8.00–12.00",

  // --- Družbena omrežja ---
  // TODO: naročnik naj potrdi ali ustvari profile. Prazne vrednosti se ne izpišejo.
  socialna: {
    facebook: "",
    instagram: "",
    // Trajna oblika s cid — kratke povezave maps.app.goo.gl so le preusmeritve.
    // Uporablja se v schemi (sameAs) kot naslov profila.
    googleBusiness: "https://maps.google.com/?cid=14465279952487331769",
    /**
     * Neposredno na seznam mnenj, ne na profil. Googlova kanonična oblika
     * za vsa mnenja nekega kraja; placeid je stalen in se ne spreminja
     * ob preimenovanju podjetja (preverjeno 26. 12. 2026).
     */
    googleMnenja:
      "https://search.google.com/local/reviews?placeid=ChIJ0QSQSCRvZUcRuTeW-Hn_vsg",
  },
  /** Google Place ID — stalna oznaka kraja, uporabna tudi za druga orodja */
  placeId: "ChIJ0QSQSCRvZUcRuTeW-Hn_vsg",

  // --- Območje delovanja (za lokalni SEO in schema areaServed) ---
  obmocje: [
    "Žalec", "Celje", "Velenje", "Laško", "Šentjur", "Šempeter v Savinjski dolini",
    "Braslovče", "Polzela", "Prebold", "Vransko", "Mozirje", "Trbovlje",
    "Tabor", "Petrovče", "Šoštanj",
  ],

  aparat: "BICOM Optima",
  proizvajalec: "Regumed",
} as const;

// ============================================================
//  Strokovna pot terapevtke
// ============================================================

export type Mejnik = {
  obdobje: string;
  naslov: string;
  opis: string;
  /** Zunanja povezava, izpisana pod opisom */
  povezava?: { besedilo: string; url: string };
};

/**
 * Posredovala naročnica 19. 12. 2026.
 *
 * Pozor na izrazje: inštitut izdaja LETNE CERTIFIKATE za BICOM terapevta,
 * licenco za zdravilsko dejavnost pa podeljuje izključno Ministrstvo za
 * zdravje. Naročnica je certifikate poimenovala "letne licence"; tu sta
 * pojma namenoma ločena, da se bralcu ne zamešata.
 *
 * TODO: številka PRVE zdravilske licence iz leta 2017 nam ni znana —
 * imamo le drugo (2024–2031). Dokler je ne dobimo, letnica stoji brez nje.
 */
export const terapevtkaPot: Mejnik[] = [
  {
    obdobje: "2003–2007",
    naslov: "Srednja zdravstvena šola",
    opis: "Štiriletni program za poklic srednje medicinske sestre.",
  },
  {
    obdobje: "2010",
    naslov: "Pripravništvo",
    opis: "Zdravstveni dom Celje in Splošna bolnišnica Celje.",
  },
  {
    obdobje: "2011",
    naslov: "Strokovni izpit",
    opis: "Opravljen strokovni izpit za poklic medicinske sestre.",
  },
  {
    obdobje: "2012–2013",
    naslov: "Prvo delo z bioresonanco",
    opis: "Delo medicinske sestre v Bioresonančnem centru Divina v Celju, kjer se je prvič srečala z metodo.",
  },
  {
    obdobje: "2014",
    naslov: "Odprtje centra Bioresonanca Futura",
    opis: "Začetek samostojnega dela v Žalcu.",
  },
  {
    obdobje: "2014–2015",
    naslov: "Trije temeljni seminarji",
    opis: "Seminarji v obsegu 35, 75 in 80 ur — skupaj 190 ur — vsi zaključeni s preverjanjem znanja.",
  },
  {
    obdobje: "Od 2014",
    naslov: "Redno izpopolnjevanje",
    opis: "Seminarji in delavnice na inštitutu ter vsakoletni certifikat za BICOM terapevta; zadnji velja za leto 2026, evidenčna številka 83.",
    povezava: {
      besedilo: "Inštitut za bioresonanco in regulativno medicino",
      url: "https://www.institut-brm.si/",
    },
  },
  {
    obdobje: "2017",
    naslov: "Prva zdravilska licenca",
    opis: "Ministrstvo za zdravje je podelilo prvo licenco za opravljanje zdravilske dejavnosti.",
    povezava: {
      besedilo: "Kaj sta zdravilska licenca in dovoljenje — gov.si",
      url: "https://www.gov.si/zbirke/storitve/opravljanje-zdravilske-dejavnosti-licenca-in-dovoljenje/",
    },
  },
  {
    obdobje: "2024–2031",
    naslov: "Druga zdravilska licenca",
    opis: `Licenca št. ${site.licenca.stevilka}, veljavna od ${site.licenca.veljaOd} do ${site.licenca.veljaDo}.`,
  },
  {
    obdobje: "2026",
    naslov: "Dovoljenje za opravljanje zdravilske dejavnosti",
    opis: `Odločba št. ${site.dovoljenje.stevilka} z dne ${site.dovoljenje.datum}.`,
  },
];

// ============================================================
//  Navigacija
// ============================================================

export type NavPostavka = {
  naslov: string;
  pot: string;
  opis?: string;
  podmeni?: { naslov: string; pot: string; opis?: string }[];
};

// Domov namenoma ni v meniju — na domačo stran vodi logotip.
// V mobilnem predalu je kljub temu naveden, ker logotip tam ni v ospredju.
export const navigacija: NavPostavka[] = [
  {
    naslov: "Salon Žalec",
    pot: "/salon-zalec",
    opis: "Kje nas najdete in kako izgleda obisk",
  },
  {
    naslov: "Terapije",
    pot: "/terapije",
    opis: "Pri katerih težavah bioresonanca pomaga",
    podmeni: [
      { naslov: "Vse terapije", pot: "/terapije" },
      { naslov: "Kako poteka obisk", pot: "/kako-poteka", opis: "Korak za korakom" },
    ],
  },
  {
    naslov: "Cenik",
    pot: "/cenik",
    opis: "Cene obravnav in kaj vključujejo",
  },
  {
    naslov: "Bioresonanca",
    pot: "/bioresonanca",
    opis: "Kaj je bioresonanca in kako deluje",
    podmeni: [
      { naslov: "Kaj je bioresonanca", pot: "/bioresonanca" },
      { naslov: "Pogosta vprašanja", pot: "/pogosta-vprasanja" },
    ],
  },
  {
    naslov: "O terapevtki",
    pot: "/o-terapevtki",
    opis: "Kdo izvaja obravnave, izobrazba in licenca",
  },
  { naslov: "Kontakt", pot: "/kontakt" },
];

export const nogaPovezave = [
  { naslov: "Domov", pot: "/" },
  { naslov: "Salon Žalec", pot: "/salon-zalec" },
  { naslov: "Terapije", pot: "/terapije" },
  { naslov: "Cenik", pot: "/cenik" },
  { naslov: "Kako poteka obisk", pot: "/kako-poteka" },
  { naslov: "Kaj je bioresonanca", pot: "/bioresonanca" },
  { naslov: "Pogosta vprašanja", pot: "/pogosta-vprasanja" },
  { naslov: "O terapevtki", pot: "/o-terapevtki" },
  { naslov: "Naročanje", pot: "/narocanje" },
  { naslov: "Kontakt", pot: "/kontakt" },
  { naslov: "Politika zasebnosti", pot: "/politika-zasebnosti" },
];

/** Lokalne strani — v nogi pod svojim naslovom, urejene po oddaljenosti */
export const nogaLokacije = [
  { naslov: "Salon Žalec", pot: "/salon-zalec" },
  { naslov: "Bioresonanca Celje", pot: "/bioresonanca-celje" },
  { naslov: "Bioresonanca Velenje", pot: "/bioresonanca-velenje" },
];

// Zemljevid slovenskih dni v schema.org zapis
export const dnevi: Record<string, string> = {
  Monday: "ponedeljek",
  Tuesday: "torek",
  Wednesday: "sreda",
  Thursday: "četrtek",
  Friday: "petek",
  Saturday: "sobota",
  Sunday: "nedelja",
};
