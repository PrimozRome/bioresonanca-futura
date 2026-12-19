import { site } from "@/lib/site";
import { cenePotrjene, cenik, faq, terapije, type Vprasanje } from "@/lib/vsebina";

function Json({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/* ---------- Podjetje (na vsaki strani prek layouta) ---------- */

export function SchemaPodjetje() {
  const odpiralni = site.odpiralniCas
    .filter((d) => d.od && d.do)
    .map((d) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: d.dnevi,
      opens: d.od,
      closes: d.do,
    }));

  const data = {
    "@context": "https://schema.org",
    "@type": ["HealthAndBeautyBusiness", "LocalBusiness"],
    "@id": `${site.url}/#podjetje`,
    name: site.ime,
    alternateName: site.slogan,
    legalName: site.firma,
    url: site.url,
    telephone: site.telefon,
    email: site.email,
    ...(site.pravniPodatkiPotrjeni
      ? { taxID: site.davcna, identifier: site.maticna }
      : {}),
    image: `${site.url}/logo.webp`,
    logo: `${site.url}/logo.webp`,
    priceRange: "€€",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.naslov.ulica,
      postalCode: site.naslov.posta,
      addressLocality: site.naslov.kraj,
      addressCountry: site.naslov.drzava,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.naslov.lat,
      longitude: site.naslov.lng,
    },
    ...(odpiralni.length ? { openingHoursSpecification: odpiralni } : {}),
    areaServed: site.obmocje.map((k) => ({ "@type": "City", name: k })),
    knowsLanguage: ["sl"],
    employee: [
      {
        "@type": "Person",
        name: site.terapevtka,
        jobTitle: "Bioresonančna terapevtka",
      },
      {
        "@type": "Person",
        name: site.asistentka,
        jobTitle: "Asistentka",
      },
    ],
    availableService: terapije.map((t) => ({
      "@type": "Service",
      name: t.naslov,
      description: t.kratko,
      url: `${site.url}/terapije/${t.slug}`,
    })),
    ...(site.socialna.facebook || site.socialna.instagram || site.socialna.googleBusiness
      ? {
          sameAs: [
            site.socialna.facebook,
            site.socialna.instagram,
            site.socialna.googleBusiness,
          ].filter(Boolean),
        }
      : {}),
  };

  return <Json data={data} />;
}

/* ---------- Spletna stran ---------- */

export function SchemaStran() {
  return (
    <Json
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${site.url}/#stran`,
        url: site.url,
        name: site.ime,
        inLanguage: "sl-SI",
        publisher: { "@id": `${site.url}/#podjetje` },
      }}
    />
  );
}

/* ---------- Pogosta vprašanja ---------- */

export function SchemaFaq({ vprasanja = faq }: { vprasanja?: Vprasanje[] }) {
  return (
    <Json
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: vprasanja.map((v) => ({
          "@type": "Question",
          name: v.vprasanje,
          acceptedAnswer: { "@type": "Answer", text: v.odgovor },
        })),
      }}
    />
  );
}

/* ---------- Drobtine ---------- */

export function SchemaDrobtine({
  pot,
}: {
  pot: { naslov: string; url: string }[];
}) {
  return (
    <Json
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Domov", item: site.url },
          ...pot.map((p, i) => ({
            "@type": "ListItem",
            position: i + 2,
            name: p.naslov,
            item: `${site.url}${p.url}`,
          })),
        ],
      }}
    />
  );
}

/* ---------- Članek ---------- */

export function SchemaClanek({
  naslov,
  opis,
  datum,
  url,
}: {
  naslov: string;
  opis: string;
  datum: string;
  url: string;
}) {
  return (
    <Json
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: naslov,
        description: opis,
        datePublished: datum,
        dateModified: datum,
        inLanguage: "sl-SI",
        mainEntityOfPage: `${site.url}${url}`,
        publisher: { "@id": `${site.url}/#podjetje` },
        author: { "@type": "Organization", name: site.ime },
      }}
    />
  );
}

/* ---------- Storitev ---------- */

export function SchemaStoritev({
  naslov,
  opis,
  url,
}: {
  naslov: string;
  opis: string;
  url: string;
}) {
  return (
    <Json
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: naslov,
        description: opis,
        serviceType: "Bioresonančna obravnava",
        url: `${site.url}${url}`,
        provider: { "@id": `${site.url}/#podjetje` },
        areaServed: site.obmocje.map((k) => ({ "@type": "City", name: k })),
      }}
    />
  );
}

/* ---------- Cenik ---------- */

/**
 * Ponudba s cenami za stran /cenik.
 * Dokler cene niso potrjene, ne izpišemo ničesar — prazen ali izmišljen
 * Offer je slabši od nobenega, ker Google zazna neskladje s stranjo.
 */
export function SchemaCenik() {
  if (!cenePotrjene) return null;

  const skupine = cenik
    .map((s) => ({
      "@type": "OfferCatalog",
      name: s.skupina,
      itemListElement: s.postavke
        .filter((p) => p.cena !== null)
        .map((p) => ({
          "@type": "Offer",
          name: p.naslov,
          description: p.opis,
          price: p.cena?.toFixed(2),
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: `${site.url}/cenik/`,
          itemOffered: {
            "@type": "Service",
            name: p.naslov,
            serviceType: "Bioresonančna obravnava",
            provider: { "@id": `${site.url}/#podjetje` },
          },
        })),
    }))
    .filter((s) => s.itemListElement.length > 0);

  if (!skupine.length) return null;

  return (
    <Json
      data={{
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "Cenik bioresonančnih obravnav",
        url: `${site.url}/cenik/`,
        provider: { "@id": `${site.url}/#podjetje` },
        itemListElement: skupine,
      }}
    />
  );
}

/* ---------- Terapevtka ---------- */

/**
 * Person na strani /o-terapevtki. E-E-A-T signal: pri zdravstvenih temah
 * Google pripisuje težo temu, kdo je avtor oziroma izvajalec.
 * Izobrazbo dodamo, ko jo naročnica posreduje.
 */
export function SchemaOseba() {
  return (
    <Json
      data={{
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${site.url}/o-terapevtki/#terapevtka`,
        name: site.terapevtka,
        jobTitle: "Bioresonančna terapevtka",
        url: `${site.url}/o-terapevtki/`,
        worksFor: { "@id": `${site.url}/#podjetje` },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: site.terapevtkaUsposabljanje,
        },
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: `Licenca za zdravilsko dejavnost št. ${site.licenca.stevilka}`,
            credentialCategory: "license",
            recognizedBy: { "@type": "GovernmentOrganization", name: site.dovoljenje.izdajatelj },
            validFrom: "2024-09-05",
            expires: "2031-09-04",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: `Dovoljenje za opravljanje zdravilske dejavnosti št. ${site.dovoljenje.stevilka}`,
            credentialCategory: "license",
            recognizedBy: { "@type": "GovernmentOrganization", name: site.dovoljenje.izdajatelj },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: `${site.certifikat.naziv} ${site.certifikat.leto}, evidenčna št. ${site.certifikat.evidencna}`,
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: site.certifikat.izdajatelj },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Strokovni izpit za poklic medicinske sestre (2011)",
            credentialCategory: "certification",
          },
        ],
        knowsLanguage: ["sl"],
        knowsAbout: [
          "Bioresonanca",
          "Bioresonančna terapija z napravo BICOM",
          "Testiranje preobčutljivosti na živila",
          "Odvajanje od kajenja",
        ],
        workLocation: {
          "@type": "Place",
          name: site.ime,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.naslov.ulica,
            postalCode: site.naslov.posta,
            addressLocality: site.naslov.kraj,
            addressCountry: site.naslov.drzava,
          },
        },
      }}
    />
  );
}
