# Bioresonanca Futura — prenova spletne strani

Next.js 15 (App Router, TypeScript) + **Chakra UI v3** za
**bioresonanca-futura.net**. Oblikovni sistem **Hmelj** je zapisan kot Chakra
tema; barve so izpeljane iz obstoječega logotipa. Vključuje temni način.

---

## Zagon

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # produkcijska gradnja
```

> **Stanje:** `npx tsc --noEmit` teče brez napak na vseh 15 straneh.
> Pisavi Literata in Karla se prek `next/font/google` prenašata pravilno.

### Odvisnosti

```
@chakra-ui/react  ^3.37   komponente in stilni sistem
@emotion/react    ^11.14  runtime za Chakro
next-themes       ^0.4    temni način
```

### Ostanki pred Chakro — lahko izbrišete

- `src/app/globals.css` — nadomestila ga je tema, nikjer ni več uvožen
- `predogled/` — predogled brez npm, zdaj nepotreben, ker `npm run dev` deluje

---

## Struktura

```
src/
├─ app/
│  ├─ layout.tsx                  glava, noga, pisave, osnovni meta + schema
│  ├─ page.tsx                    Domov
│  ├─ globals.css                 celoten oblikovni sistem (tokeni + komponente)
│  ├─ salon-zalec/                Salon Žalec
│  ├─ terapije/                   seznam + [slug] za posamezno terapijo
│  ├─ cenik/                      cenik
│  ├─ kako-poteka/                potek obiska
│  ├─ bioresonanca/               razlaga + [slug] za članke
│  ├─ pogosta-vprasanja/          FAQ
│  ├─ o-terapevtki/               E-E-A-T stran
│  ├─ kontakt/                    kontakt, zemljevid, obrazec
│  ├─ narocanje/                  naročanje (koledar je zaenkrat mockup)
│  ├─ politika-zasebnosti/        GDPR
│  ├─ bioresonanca-velenje/       lokalna stran (170 iskanj/mes)
│  ├─ bioresonanca-celje/         lokalna stran (90 iskanj/mes)
│  ├─ actions.ts                  Server Action za oddajo obrazcev
│  ├─ not-found.tsx               404
│  ├─ sitemap.ts                  samodejni sitemap.xml
│  └─ robots.ts                   samodejni robots.txt
├─ components/
│  ├─ Glava.tsx  Noga.tsx         glava in noga
│  ├─ Deli.tsx                    Cta, Faq, Drobtine, NaslovStrani, Obvestilo, Todo
│  ├─ Obrazec.tsx                 kontaktni in naročilni obrazec (client)
│  ├─ LokalnaStran.tsx            skupna predloga za lokalne strani
│  ├─ Ikone.tsx                   vse SVG ikone (črtna debelina 1,6 px)
│  └─ Schema.tsx                  JSON-LD strukturirani podatki
└─ lib/
   ├─ site.ts                     NAP, odpiralni čas, ekipa, navigacija
   ├─ lokacije.ts                 vsebina lokalnih strani
   └─ vsebina.ts                  VSA BESEDILA, terapije, cenik, FAQ, članki
```

**Vsebina se ureja izključno v `src/lib/site.ts` in `src/lib/vsebina.ts`.**
Komponent ni treba odpirati.

---

## Kaj mora naročnik še posredovati

V kodi so ta mesta označena s komponento `<Todo>`, ki se izriše kot rumeno
opozorilo na strani — da nič ne ostane pozabljeno.

| Prioriteta | Kaj | Kje se vpiše |
|---|---|---|
| **1** | **Cene** | `vsebina.ts` → `cenik`, nato `cenePotrjene = true` |
| ~~1~~ | ~~Odpiralni čas~~ | ✅ vneseno: pon–pet 8–21, sob 8–12 |
| ~~1~~ | ~~Ime terapevtke~~ | ✅ Dijana Tratnik, asistentka Barbara Pirh |
| **1** | **Izobrazba in foto terapevtke** | `src/app/o-terapevtki/page.tsx` |
| **1** | **Matična in davčna številka** | `site.ts` → nato `pravniPodatkiPotrjeni = true` |
| **1** | **Licenca MZ RS / dovoljenje** (skenirano) | `public/dokumenti/` |
| 2 | BICOM certifikat | `public/dokumenti/` |
| 2 | Mnenja strank (5–10, s privolitvijo) | `vsebina.ts` → `mnenja`, `mnenjaPotrjena = true` |
| 2 | Fotografije salona, aparata, terapevtke | `public/salon/` |
| 2 | Facebook / Instagram / Google Business | `site.ts` → `socialna` |

### Odstranitev opozoril pred javnim zagonom

Ko so podatki vneseni, opozorila izginejo sama (vezana so na zastavice).
Če želite vsa opozorila skriti kljub manjkajočim podatkom, nastavite
spremenljivko okolja `SKRIJ_TODO=1`.

---

## Kaj še ni dokončano

1. **Kontaktni obrazec je narejen, a potrebuje ključ.** Uporablja Server Action
   in [Resend](https://resend.com) prek HTTP API (brez dodatnega npm paketa).
   Vgrajena je zaščita proti robotom: skrito polje in časovni prag. Kopirajte
   `.env.example` v `.env.local` in vpišite `RESEND_API_KEY` ter `POSTA_OD`.
   Dokler ključa ni, obrazec obiskovalcu pove, naj pokliče — nič se ne izgubi.
2. **Koledar za naročanje je oblikovni prikaz.** Priporočeni ponudniki:
   **Reservio**, **Bookla** ali **Calendly** — vsi imajo brezplačen začetni
   paket in vgradnjo prek iframe. Nihče od petih analiziranih konkurentov nima
   pravega spletnega naročanja, zato je to konkurenčna prednost.
3. **Zemljevid** uporablja OpenStreetMap (brez piškotkov, brez API ključa). Če
   želite Google Maps, upoštevajte, da zahteva privolitev za piškotke.
4. **Fotografije** — trenutno je vgrajen samo logotip.

---

## SEO

### Že vgrajeno

- `<html lang="sl">`
- Unikaten `title` in `meta description` na vsaki strani
- Kanonični URL-ji
- Open Graph in Twitter card z **og.png** (1200 × 630)
- JSON-LD: `HealthAndBeautyBusiness` + `LocalBusiness`, `Service`, `FAQPage`,
  `BreadcrumbList`, `Article`, `WebSite`
- `areaServed` s trinajstimi kraji Savinjske doline
- Samodejni `sitemap.xml` in `robots.txt`
- `public/llms.txt` za citiranje v ChatGPT in Perplexity
- 301 preusmeritvi s stare strani: `/zdravljenje → /terapije`, `/links → /`
- Opisni alt teksti (brez keyword stuffinga, ki je bil na stari strani)

### Strateška odločitev: Žalec ni primarna ključna beseda

Podatki iz Semrusha (baza Slovenija):

| Ključna beseda | Iskanj / mesec |
|---|---|
| bioresonanca velenje | **170** |
| bioresonanca cena | **140** |
| kaj je bioresonanca | 110 |
| bioresonanca celje | **90** |
| bioresonanca cenik | 30 |
| bioresonanca žalec | **10** |

Stara stran je imela Žalec na prvem mestu v naslovu — beseda z desetimi
iskanji na mesec. Nova stran cilja **celotno gravitacijsko območje salona**
(Velenje, Celje, Savinjska dolina), ker je tam 15-krat več povpraševanja,
težavnost pa le 10–16.

### Po zagonu

1. Registrirajte domeno v **Google Search Console** in oddajte sitemap.
2. Dodajte **Google Analytics 4** ali analitiko brez piškotkov (Plausible).
3. Uredite **Google Business Profile** — naslov, odpiralni čas in fotografije
   morajo biti enaki kot na strani.
4. Preverite, da stara Wix stran ne ostane dosegljiva vzporedno.
5. Odstranite stran `/links` (prazna Wix predloga s 16 povezavami na wix.com).

---

## Naslednji koraki za rast

Ko bo osnovna stran zagnana, so to področja z največ neizkoriščenega
iskalnega prometa (podrobneje v strateškem dokumentu v projektu):

- Dodatne lokalne strani: Laško, Šentjur, Slovenske Konjice
  (Velenje in Celje sta že narejena)
- Nadaljnji članki: „ali bioresonanca deluje", „bioresonanca izkušnje",
  „bioresonanca za dojenčke" (40 iskanj/mes)
- Zbiranje in objava mnenj strank — le eden od petih konkurentov jih ima
- Darilni boni (sezonsko: december, materinski dan)

---

## Objava na Vercelu

```bash
# prvič
npx vercel
# produkcija
npx vercel --prod
```

Vercel samodejno zazna Next.js. Posebnih nastavitev ni potrebnih.
Po objavi v nastavitvah projekta dodajte domeno `bioresonanca-futura.net`
in `www.bioresonanca-futura.net`.

---

## Oblikovni sistem v Chakri

Vse je v **`src/theme.ts`** (`defineConfig` → `createSystem`). Nikoli ne
zapisujte barv neposredno — uporabljajte pomenske žetone, ki se v temnem
načinu prevežejo sami.

### Kaj je kje

| Plast | Kje | Primer uporabe |
|---|---|---|
| Osnovni žetoni | `theme.tokens` | `bg="hmelj.600"` |
| Pomenski žetoni | `theme.semanticTokens` | `color="tekstMehko"` |
| Barvne palete | `semanticTokens.colors.hmelj` | `colorPalette="hmelj"` |
| Tipografija | `theme.textStyles` | `textStyle="uvod"` |
| Ponovljivi sloji | `theme.layerStyles` | `layerStyle="kartica"` |

### Pomenski žetoni

`ozadje` · `ploskev` · `ploskevMirna` · `ploskevTiha` · `obroba` ·
`obrobaKrepka` · `tekst` · `tekstMehko` · `tekstTiho` · `primarna` ·
`primarnaHover` · `naPrimarni` · `poudarek` · `opozorilo`

Vsak ima različico za svetlo in temno temo prek `_dark`.

### Lastni gradniki

`src/components/Osnove.tsx` je tanek sloj nad Chakro, da so razmiki in ritem
sekcij enaki povsod: `Ovoj`, `Sekcija`, `Oznaka`, `Naslov`, `Uvod`, `Telo`,
`Tiho`, `GlavaSekcije`, `Kljukice`, `Koraki`.

`src/components/Deli.tsx` so sestavljeni deli: `Znacka`, `Kartica`, `Cta`,
`Faq`, `Drobtine`, `NaslovStrani`, `Obvestilo`, `Todo`.

### Temni način

Prek `next-themes` (`attribute="class"`), preklopnik je v glavi strani
(`src/components/BarvniNacin.tsx`). Privzeto sledi nastavitvi naprave.

| Družina | Namen |
|---|---|
| **Hmelj** (`--hmelj-*`) | primarna zelena, izpeljana iz logotipa (`500` = `#6A9641`) |
| **Kamen** (`--kamen-*`) | nevtralna z zelenim podtonom — besedilo, obrobe |
| **Jantar** (`--jantar-*`) | cene, oznake, sezonske ponudbe |
| **Voda** (`--voda-*`) | koraki postopka, informativna obvestila |

Pisavi: **Literata** (naslovi, uvodi) in **Karla** (vmesnik, telo), obe prek
`next/font/google` s podnaborom `latin-ext` zaradi šumnikov. V temi sta
navedeni kot `fonts.heading` in `fonts.body`.

Vsa kontrastna razmerja so preverjena po WCAG 2.1 AA.

### Cena Chakre

Chakra v3 je CSS-in-JS prek Emotiona in 112 od 119 njenih komponent nosi
`"use client"`. Vsebina se še vedno prerendera na strežniku, zato SEO ne trpi,
se pa naloži približno 100–150 kB dodatnega JS. To je bila zavestna odločitev v
zameno za vzdržljivost, dostopnost komponent in hitrejši razvoj.
