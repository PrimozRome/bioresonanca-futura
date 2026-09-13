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

  // --- Ekipa ---
  terapevtka: "Dijana Tratnik",
  asistentka: "Barbara Pirh",

  // --- Pravni podatki --- (potrjeno 11. 9. 2026, vir bizi.si)
  firma: "Dijana Tratnik s.p.",
  pravniPodatkiPotrjeni: true,
  maticna: "7575548000",
  davcna: "95684395",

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
    googleBusiness: "https://maps.google.com/?cid=14465279952487331769",
  },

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
      { naslov: "Cenik", pot: "/cenik", opis: "Cene obravnav in kaj vključujejo" },
      { naslov: "Kako poteka obisk", pot: "/kako-poteka", opis: "Korak za korakom" },
    ],
  },
  {
    naslov: "Bioresonanca",
    pot: "/bioresonanca",
    opis: "Kaj je bioresonanca in kako deluje",
    podmeni: [
      { naslov: "Kaj je bioresonanca", pot: "/bioresonanca" },
      { naslov: "Pogosta vprašanja", pot: "/pogosta-vprasanja" },
      { naslov: "O terapevtki", pot: "/o-terapevtki" },
    ],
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
