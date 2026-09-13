// Generator statičnega predogleda domače strani.
// Uporablja isto CSS in isto vsebino kot Next.js projekt, da lahko
// oblikovanje preverimo brez npm install.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const tu = dirname(fileURLToPath(import.meta.url));
const koren = join(tu, "..");

const css = readFileSync(join(koren, "src/app/globals.css"), "utf8");
const logoB64 = readFileSync(join(koren, "public/logo.webp")).toString("base64");
const logo = `data:image/webp;base64,${logoB64}`;

// ---- podatki (zrcalijo src/lib) ----
const site = {
  ime: "Bioresonanca Futura",
  slogan: "Center za bioresonanco in zdravljenje",
  telefon: "051 395 360",
  telefonHref: "tel:+38651395360",
  email: "bioresonanca.futura@gmail.com",
  ulica: "Šlandrov trg 40",
  posta: "3310",
  kraj: "Žalec",
  aparat: "BICOM Optima",
  proizvajalec: "Regumed",
};

const nav = [
  ["Domov", "/"],
  ["Salon Žalec", "/salon-zalec"],
  ["Terapije", "/terapije"],
  ["Bioresonanca", "/bioresonanca"],
  ["Kontakt", "/kontakt"],
];

const terapije = [
  ["Alergije in seneni nahod", "Testiranje preobčutljivosti brez vboda in terapija ob sezonskih težavah — cvetni prah, pršica, živalska dlaka, plesni.", "45–60 min", "list"],
  ["Intolerance na hrano", "Ugotavljanje živil, ki obremenjujejo prebavo, brez odvzema krvi. Testiramo laktozo, gluten, histamin, kvasovke in posamezna živila.", "60 min", "prebava"],
  ["Odvajanje od kajenja", "Enkratna obravnava, ki je namenjena zmanjšanju telesne potrebe po nikotinu. Vključuje pogovor o sprožilcih in navodila za prve dni.", "40 min", "dim"],
  ["Bioresonanca za otroke", "Neboleča obravnava, prilagojena otrokom — pogoste okužbe, atopijski dermatitis, prebavne težave, sum na intolerance.", "45 min", "otrok"],
  ["Kronična utrujenost in izgorelost", "Obravnava dolgotrajne izčrpanosti, motenj spanja in obdobij povečanega stresa.", "60 min", "energija"],
  ["Glavoboli in migrene", "Iskanje sprožilcev — živila, obremenitve iz okolja, napetost v vratni hrbtenici — in terapija po individualnem načrtu.", "45 min", "glava"],
];

const ikone = {
  list: '<path d="M12 21c-4-2.5-6-5.8-6-9a6 6 0 0 1 12 0c0 3.2-2 6.5-6 9Z"/><path d="M12 21V8"/><path d="M12 12c1.8 0 3-1.3 3-3"/>',
  prebava: '<path d="M6 2.6v7.2a2.6 2.6 0 0 0 5.2 0V2.6"/><path d="M8.6 12.4V21.4"/><path d="M17.6 2.6c-1.6 1.2-2.4 3.1-2.4 5.4 0 1.8.9 3 2.4 3.4V21.4"/>',
  dim: '<rect x="2" y="14" width="16" height="4.5" rx="1.2"/><path d="M13.5 14v4.5"/><path d="M20.6 14v4.5"/><path d="M17 4.2c0 1.6 1.6 1.6 1.6 3.2s-1.6 1.6-1.6 3.2"/><path d="M21.2 5.4c0 1.2 1.2 1.2 1.2 2.4"/>',
  otrok: '<circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M10 6.5h.01M14 6.5h.01"/>',
  energija: '<path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5Z"/>',
  glava: '<path d="M15.5 21v-3.2c2.5-1.3 4-3.8 4-6.6A7.5 7.5 0 0 0 5 9.4L3.2 13l2 .8v2.4a2 2 0 0 0 2 2h1.8V21"/><path d="M12 7.5v3"/>',
  telefon: '<path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6A2 2 0 0 1 3.3 2H6a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.8a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2Z"/>',
  lokacija: '<path d="M20 10.5c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10.5" r="3"/>',
  ura: '<circle cx="12" cy="12" r="9"/><path d="M12 6.8V12l3.4 2"/>',
  naprava: '<rect x="3" y="5" width="18" height="12" rx="2.5"/><path d="M6.5 11.5h2l1.5-3 2 6 1.5-3h4"/><path d="M9 21h6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>',
  opozorilo: '<path d="M10.3 3.6 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4.5M12 17.2h.01"/>',
  meni: '<path d="M4 7h16M4 12h16M4 17h16" stroke-width="2"/>',
};

const sv = (k, cls = "", st = "") =>
  `<svg class="${cls}" style="${st}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ikone[k]}</svg>`;

const koraki = [
  ["Pogovor in anamneza", "Najprej se pogovoriva. Zanima me, kaj vas teži, kako dolgo že, kaj ste do zdaj poskusili in kakšne izvide imate. Prinesite jih s seboj — tudi tiste, ki se vam zdijo nepomembni.", "15–20 min"],
  ["Neboleče testiranje", "Z elektrodami, ki jih držite v rokah ali so nameščene na koži, izmerimo odzive telesa na različne obremenitve in živila. Ne gre za odvzem krvi in ne za medicinsko diagnozo.", "20–30 min"],
  ["Terapija", "Napravo nastavim na izmerjene vrednosti. Vi med tem sproščeno sedite ali ležite. Večina ljudi ne čuti ničesar posebnega, nekateri rahlo toploto ali umirjenost.", "5–30 min"],
  ["Priporočila in dogovor", "Dobite pisna navodila glede prehrane in pitja vode ter predlog, koliko obiskov bi bilo smiselnih. Če menim, da bioresonanca za vašo težavo ni prava pot, vam to povem.", "10 min"],
];

const lokacije = [
  ["Celje", "12 minut", "13 km"],
  ["Velenje", "20 minut", "19 km"],
  ["Šempeter", "5 minut", "4 km"],
  ["Laško", "22 minut", "24 km"],
  ["Šentjur", "25 minut", "26 km"],
  ["Polzela", "7 minut", "6 km"],
];

const faq = [
  ["Ali je bioresonanca boleča?", "Ne. Elektrode se položijo na kožo ali jih držite v rokah. Ni vbodov, ni odvzema krvi in ni stranskih učinkov v smislu, kot jih poznamo pri zdravilih. Med terapijo večina ljudi ne čuti ničesar posebnega."],
  ["Koliko obiskov potrebujem?", "Odvisno od težave. Pri akutnih stanjih pogosto zadostujeta dva do trije obiski. Pri dolgotrajnih težavah terapevtski načrt običajno obsega od šest do deset obravnav, razporejenih čez več tednov."],
  ["Ali bioresonanca nadomesti obisk pri zdravniku?", "Ne. Bioresonanca je dopolnilna metoda. Ne postavljamo medicinskih diagnoz, ne predpisujemo zdravil in vam nikoli ne bomo odsvetovali terapije, ki vam jo je predpisal zdravnik."],
  ["Ali je metoda znanstveno dokazana?", "Bioresonanca ni del uradne medicine in nima enakega obsega kliničnih dokazov kot konvencionalne metode. Obstajajo posamezne študije in veliko izkušenj iz prakse, vendar bi bilo nepošteno trditi, da gre za znanstveno potrjeno zdravljenje."],
  ["Je primerna za otroke?", "Da. Obravnava je neboleča, zato jo otroci običajno dobro sprejmejo. Otroci so med obravnavo vedno v spremstvu starša ali skrbnika. Za najmlajše prilagodimo trajanje."],
  ["Kako daleč ste iz Celja in Velenja?", "Salon je na Šlandrovem trgu v središču Žalca. Iz Celja je približno 12 minut vožnje, iz Velenja približno 20, iz Šempetra pet in iz Laškega dobrih dvajset. Parkiranje je urejeno v neposredni bližini."],
];

const kajNi = [
  ["Ni medicinska diagnoza", "Rezultat testiranja ni izvid in ni diagnoza. Je podatek o tem, kako se je vaše telo odzvalo med meritvijo."],
  ["Ni nadomestilo za zdravnika", "Če imate simptome, ki vas skrbijo, je prvi naslov osebni zdravnik. Bioresonanca stoji ob strani, ne namesto."],
  ["Ni zagotovilo za rezultat", "Nekaterim ljudem pomaga hitro, drugim manj ali nič. Kdor vam obljublja zagotovljen uspeh, vam ne govori resnice."],
  ["Ni razlog za opustitev zdravil", "Predpisane terapije nikoli ne opuščajte na svojo roko in nikoli na podlagi tega, kar ste izvedeli pri nas."],
];

// ---- sestavljanje ----

const glava = `
<header class="glava">
  <div class="ovoj glava-vrsta">
    <a href="/" class="glava-logo" aria-label="${site.ime} — domov">
      <img src="${logo}" alt="${site.ime} — ${site.slogan}" width="760" height="168">
    </a>
    <nav class="meni" aria-label="Glavna navigacija">
      ${nav.map(([n, p]) => `<a href="${p}"${p === "/" ? ' aria-current="page"' : ""}>${n}</a>`).join("")}
    </nav>
    <div class="glava-desno">
      <a class="glava-tel" href="${site.telefonHref}">${sv("telefon", "", "width:18px;height:18px")}<span>${site.telefon}</span></a>
      <a class="gumb gumb-primarni" href="/narocanje">Naročite se</a>
      <details>
        <summary class="meni-gumb" aria-label="Odpri meni">${sv("meni", "", "width:22px;height:22px")}</summary>
        <div class="mobmeni" style="position:absolute;left:0;right:0;padding-inline:20px;box-shadow:var(--senca-3)">
          ${nav.map(([n, p]) => `<a href="${p}">${n}</a>`).join("")}
          <a href="/cenik">Cenik</a>
          <a href="/pogosta-vprasanja">Pogosta vprašanja</a>
          <a class="gumb gumb-primarni" href="/narocanje" style="margin-top:var(--r-5);width:100%">Naročite se</a>
        </div>
      </details>
    </div>
  </div>
</header>`;

const junak = `
<section class="junak">
  <div class="ovoj junak-vsebina">
    <div class="stolpec g-5">
      <span class="oznaka">${site.ulica}, ${site.kraj}</span>
      <h1>Bioresonanca v Savinjski dolini</h1>
      <p class="uvod">Neboleča obravnava z napravo ${site.aparat}, ki išče obremenitve, zaradi katerih se telo ne umiri samo. Brez vbodov, brez odvzema krvi in brez obljub, ki jih ne moremo izpolniti.</p>
      <div class="junak-kljuke">
        <span class="znacka zn-zelena">Brez vbodov</span>
        <span class="znacka zn-zelena">Brez odvzema krvi</span>
        <span class="znacka zn-voda">Prvi obisk 60–90 min</span>
        <span class="znacka zn-obris">${site.aparat}</span>
      </div>
      <div class="gumb-vrsta">
        <a class="gumb gumb-primarni" href="/narocanje">Naročite se na obravnavo</a>
        <a class="gumb gumb-sekundarni" href="/kako-poteka">Kako poteka prvi obisk</a>
      </div>
    </div>
    <aside class="junak-panel">
      <h2>Kje nas najdete</h2>
      <div>
        <div class="podatek">${sv("lokacija")}<div><b>${site.ulica}, ${site.posta} ${site.kraj}</b><span>12 min iz Celja · 20 min iz Velenja · 5 min iz Šempetra</span></div></div>
        <div class="podatek">${sv("telefon")}<div><b><a href="${site.telefonHref}">${site.telefon}</a></b><span>Naročanje po telefonu v času odprtja</span></div></div>
        <div class="podatek">${sv("ura")}<div><b>Odpiralni čas</b><span>Pon–pet 8.00–21.00 · Sob 8.00–12.00</span></div></div>
        <div class="podatek">${sv("naprava")}<div><b>${site.aparat}</b><span>Naprava nemškega proizvajalca ${site.proizvajalec}</span></div></div>
      </div>
      <a class="gumb gumb-sekundarni" href="/salon-zalec">Več o salonu</a>
    </aside>
  </div>
</section>`;

const sekTerapije = `
<section class="sekcija">
  <div class="ovoj stolpec g-6">
    <div class="stolpec g-3">
      <span class="oznaka">Pri čem pomagamo</span>
      <h2>Najpogostejši razlogi za obisk</h2>
      <p class="uvod">Vsaka obravnava se začne s pogovorom in testiranjem. Šele nato se odločimo, ali in kako nadaljevati.</p>
    </div>
    <div class="mreza mreza-3">
      ${terapije.map(([n, o, t, i]) => `
        <a class="kartica" href="/terapije/">
          ${sv(i, "ikona")}
          <h3>${n}</h3>
          <p>${o}</p>
          <div class="kartica-noga"><span class="znacka zn-voda">${t}</span><span class="vec">Preberite več →</span></div>
        </a>`).join("")}
    </div>
    <a class="gumb gumb-sekundarni" href="/terapije" style="align-self:flex-start">Vsa področja obravnave</a>
  </div>
</section>`;

const sekKoraki = `
<section class="sekcija sekcija-mirna">
  <div class="ovoj deljeno">
    <div class="stolpec g-4">
      <span class="oznaka">Prvi obisk</span>
      <h2>Kako poteka obravnava</h2>
      <p class="uvod">Prvi obisk traja od ene do poldrugo uro. Ni vam treba ničesar posebej pripraviti — prinesite le izvide, ki jih imate.</p>
      <div class="gumb-vrsta"><a class="gumb gumb-sekundarni" href="/kako-poteka">Podroben opis obiska</a></div>
    </div>
    <div class="koraki">
      ${koraki.map(([n, b, t]) => `
        <div class="korak"><div class="stolpec g-2">
          <h3>${n}</h3><p>${b}</p>
          <span class="znacka zn-obris" style="align-self:flex-start">${t}</span>
        </div></div>`).join("")}
    </div>
  </div>
</section>`;

const sekPostenost = `
<section class="sekcija">
  <div class="ovoj deljeno">
    <div class="stolpec g-4">
      <span class="oznaka">Odkrito</span>
      <h2>Česa bioresonanca ne more</h2>
      <p class="telo mehko">Marsikje boste prebrali obljube o zagotovljenem ozdravljenju. Pri nas jih ne boste. Bioresonanca ni del uradne medicine in nima obsega kliničnih dokazov, kakršnega imajo uveljavljene metode.</p>
      <p class="telo mehko">To pomeni dvoje. Prvič: rezultat testiranja ni medicinski izvid in ni diagnoza. Drugič: če imate simptome, ki vas skrbijo, je prvi naslov osebni zdravnik — ne mi.</p>
      <p class="telo mehko">Kar lahko obljubimo, je, da vam po prvem pogovoru odkrito povemo, ali je obravnava za vašo težavo sploh smiselna. Če ni, vam tega ne bomo prodajali.</p>
    </div>
    <div class="stolpec g-4">
      <div class="obvestilo">${sv("info")}<p><b>Kdaj obravnave ne izvajamo</b>Pri nosečnosti, pri osebah s srčnim spodbujevalnikom ali drugim vsajenim elektronskim pripomočkom ter pri epilepsiji brez predhodnega posveta z zdravnikom.</p></div>
      <div class="obvestilo obvestilo-jantar">${sv("opozorilo")}<p><b>Predpisanih zdravil ne opuščajte</b>Nikoli na svojo roko in nikoli na podlagi tega, kar ste izvedeli pri nas. O spremembah terapije se pogovorite z zdravnikom, ki vam jo je predpisal.</p></div>
    </div>
  </div>
</section>`;

const sekLokacije = `
<section class="sekcija sekcija-mirna">
  <div class="ovoj stolpec g-6">
    <div class="stolpec g-3">
      <span class="oznaka">Dostop</span>
      <h2>Iz katerega kraja prihajate</h2>
      <p class="uvod">Salon je v središču Žalca, na Šlandrovem trgu. Parkiranje je urejeno v neposredni bližini.</p>
    </div>
    <div class="mreza mreza-4">
      ${lokacije.map(([k, v, r]) => `<div class="kartica"><h3>${k}</h3><p>${v} vožnje · ${r}</p></div>`).join("")}
    </div>
    <a class="gumb gumb-sekundarni" href="/kontakt" style="align-self:flex-start">Zemljevid in kontakt</a>
  </div>
</section>`;

const sekKajNi = `
<section class="sekcija-ozja">
  <div class="ovoj stolpec g-6">
    <div class="mreza mreza-4">
      ${kajNi.map(([n, b]) => `<div class="kartica"><h3>${n}</h3><p>${b}</p></div>`).join("")}
    </div>
  </div>
</section>`;

const sekFaq = `
<section class="sekcija">
  <div class="ovoj stolpec g-6">
    <div class="stolpec g-3">
      <span class="oznaka">Pogosta vprašanja</span>
      <h2>Kar ljudi najpogosteje zanima</h2>
    </div>
    <div class="faq">
      ${faq.map(([v, o], i) => `<details class="vprasanje"${i === 0 ? " open" : ""}><summary>${v}</summary><p>${o}</p></details>`).join("")}
    </div>
    <a class="gumb gumb-sekundarni" href="/pogosta-vprasanja" style="align-self:flex-start">Vsa vprašanja in odgovori</a>
  </div>
</section>`;

const sekCta = `
<section class="sekcija-ozja">
  <div class="ovoj">
    <div class="cta">
      <span class="oznaka" style="color:rgba(255,255,255,.8)">Žalec · Celje · Velenje</span>
      <h2>Prvi korak je pogovor, ne terapija</h2>
      <p>Pokličite in v nekaj minutah bova ugotovila, ali je bioresonanca za vašo težavo sploh smiselna. Če ni, vam to povem.</p>
      <div class="gumb-vrsta">
        <a class="gumb gumb-bel" href="/narocanje">Naročite se</a>
        <a class="gumb gumb-obris-bel" href="${site.telefonHref}">${site.telefon}</a>
      </div>
    </div>
  </div>
</section>`;

const noga = `
<footer class="noga">
  <div class="ovoj">
    <div class="noga-mreza">
      <div class="stolpec g-4">
        <img class="noga-logo" src="${logo}" alt="${site.ime}" width="760" height="168">
        <p style="max-width:38ch">Center za bioresonanco v središču Žalca. Obravnave z napravo ${site.aparat} za obiskovalce iz Savinjske doline, Celja in Velenja.</p>
        <address style="font-style:normal;line-height:1.75">${site.ulica}<br>${site.posta} ${site.kraj}<br><a href="${site.telefonHref}">${site.telefon}</a><br><a href="mailto:${site.email}">${site.email}</a></address>
        <p><strong style="color:#fff">Odpiralni čas</strong><br>Pon–pet 8.00–21.00 · Sob 8.00–12.00</p>
      </div>
      <div><h3>Strani</h3><ul class="noga-povezave">
        <li><a href="/salon-zalec">Salon Žalec</a></li><li><a href="/terapije">Terapije</a></li>
        <li><a href="/cenik">Cenik</a></li><li><a href="/kako-poteka">Kako poteka obisk</a></li>
        <li><a href="/bioresonanca">Kaj je bioresonanca</a></li></ul></div>
      <div><h3>Informacije</h3><ul class="noga-povezave">
        <li><a href="/pogosta-vprasanja">Pogosta vprašanja</a></li><li><a href="/o-terapevtki">O terapevtki</a></li>
        <li><a href="/narocanje">Naročanje</a></li><li><a href="/kontakt">Kontakt</a></li>
        <li><a href="/politika-zasebnosti">Politika zasebnosti</a></li></ul></div>
      <div><h3>Območje</h3><ul class="noga-povezave" style="margin-bottom:var(--r-4)"><li><a href="/bioresonanca-velenje">Bioresonanca Velenje</a></li><li><a href="/bioresonanca-celje">Bioresonanca Celje</a></li><li><a href="/salon-zalec">Salon Žalec</a></li></ul><p style="max-width:26ch">Žalec · Celje · Velenje · Laško · Šentjur · Šempeter v Savinjski dolini · Braslovče · Polzela · Prebold</p></div>
    </div>
    <p class="noga-opozorilo">Bioresonanca je dopolnilna metoda in ni del uradne medicine. Obravnava ne nadomešča obiska pri zdravniku, ne predstavlja medicinske diagnoze in ni razlog za opustitev predpisane terapije. Storitve so samoplačniške in niso krite iz zdravstvenega zavarovanja.</p>
    <div class="noga-crta">
      <span>© 2026 Bioresonanca Futura, Dijana Tratnik s.p.</span>
    </div>
  </div>
</footer>`;

const telo = [glava, junak, sekTerapije, sekKoraki, sekPostenost, sekKajNi, sekLokacije, sekFaq, sekCta, noga].join("\n");

const pisave = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,600&family=Karla:wght@400;600;700&display=swap">`;

// spremenljivki pisav, ki ju sicer nastavi next/font
const cssPredogled = css.replace(
  "--sirina: 1140px;",
  '--font-literata: "Literata";\n  --font-karla: "Karla";\n  --sirina: 1140px;',
);

mkdirSync(join(tu, "izhod"), { recursive: true });

// 1) polni dokument za pregled v brskalniku
writeFileSync(
  join(tu, "izhod/index.html"),
  `<!doctype html>
<html lang="sl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bioresonanca Futura — predogled</title>
${pisave}
<style>${cssPredogled}</style>
</head>
<body>
${telo}
</body>
</html>`,
);

// 2) različica za objavo kot Artifact (brez skeleta)
// Notranje povezave nadomestimo s sidri, ker predogled obsega samo domačo stran.
const teloArtifact = telo.replace(/href="\/[^"]*"/g, 'href="#"');

const pas = `
<div style="background:var(--hmelj-900);color:#EEF3EA;font-family:var(--telo);font-size:13.5px;padding:10px 20px;text-align:center;line-height:1.5">
  <b>Oblikovni predogled domače strani</b> — Bioresonanca Futura, prenova 2026.
  Povezave in obrazci v tem predogledu niso dejavni.
</div>`;

writeFileSync(
  join(tu, "izhod/artifact.html"),
  `<title>Bioresonanca Futura</title>
${pisave}
<style>${cssPredogled}</style>
${pas}
${teloArtifact}`,
);

console.log("Zgrajeno: predogled/izhod/index.html in artifact.html");
