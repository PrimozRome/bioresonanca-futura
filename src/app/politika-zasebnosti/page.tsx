import { Link as ChakraLink, Stack } from "@chakra-ui/react";
import type { Metadata } from "next";
import { Drobtine, NaslovStrani, Todo } from "@/components/Deli";
import { Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import { SchemaDrobtine } from "@/components/Schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politika zasebnosti",
  description:
    "Kako Bioresonanca Futura ravna z osebnimi podatki obiskovalcev spletne strani in strank, skladno s Splošno uredbo o varstvu podatkov.",
  alternates: { canonical: "/politika-zasebnosti/" },
  robots: { index: true, follow: true },
};

export default function Zasebnost() {
  return (
    <>
      <Drobtine pot={[{ naslov: "Politika zasebnosti" }]} />

      <NaslovStrani
        oznaka="Varstvo podatkov"
        naslov="Politika zasebnosti"
        uvod="Ta stran pojasnjuje, katere podatke zbiramo, zakaj jih zbiramo in kaj lahko glede njih zahtevate."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <Stack gap="4" maxW="760px">
            <Todo>
              Osnutek. Pred objavo naj besedilo pregleda oseba, pristojna za
              varstvo podatkov, in se dopolni z dejanskim rokom hrambe
              zdravstvene dokumentacije ter s seznamom uporabljenih obdelovalcev
              (gostovanje, e-pošta, rezervacijski sistem, analitika).
            </Todo>

            <Naslov raven="h2" mt="4">
              Upravljavec podatkov
            </Naslov>
            <Telo>
              {site.firma}, {site.naslov.ulica}, {site.naslov.posta}{" "}
              {site.naslov.kraj}. Kontakt: {site.telefon},{" "}
              <ChakraLink href={`mailto:${site.email}`} color="primarna">
                {site.email}
              </ChakraLink>
              .
            </Telo>

            <Naslov raven="h2" mt="6">
              Kateri podatki se zbirajo
            </Naslov>
            <Telo>
              <strong>Prek obrazcev na spletni strani:</strong> ime in priimek,
              telefonska številka, e-naslov in vsebina vašega sporočila. Te
              podatke uporabimo izključno za odgovor in za dogovor o terminu.
            </Telo>
            <Telo>
              <strong>Med obravnavo:</strong> podatki o vaših težavah,
              dosedanjem zdravljenju in ugotovitvah testiranja. Ti podatki so
              občutljive narave in se hranijo ločeno ter niso dostopni nikomur
              razen terapevtki.
            </Telo>
            <Telo>
              <strong>Samodejno:</strong> spletna stran ne uporablja piškotkov
              za sledenje in ne vgrajuje oglaševalskih skript. Če bo v prihodnje
              dodana spletna analitika ali rezervacijski sistem, bo to navedeno
              tukaj.
            </Telo>

            <Naslov raven="h2" mt="6">
              Pravna podlaga
            </Naslov>
            <Telo>
              Obdelava podatkov iz obrazcev temelji na vaši privolitvi (člen
              6(1)(a) Splošne uredbe o varstvu podatkov), obdelava podatkov o
              obravnavi pa na izvajanju pogodbe o storitvi (člen 6(1)(b)) oziroma
              na izrecni privolitvi za podatke posebne vrste (člen 9(2)(a)).
            </Telo>

            <Naslov raven="h2" mt="6">
              Kako dolgo se podatki hranijo
            </Naslov>
            <Telo>
              Sporočila iz kontaktnega obrazca hranimo največ dvanajst mesecev.
              Dokumentacijo o obravnavah hranimo toliko časa, kolikor to
              zahtevajo predpisi o zdravilski dejavnosti, nato pa jo uničimo.
            </Telo>

            <Naslov raven="h2" mt="6">
              Komu se podatki posredujejo
            </Naslov>
            <Telo>
              Vaših podatkov ne prodajamo in jih ne posredujemo tretjim osebam
              za namene trženja. Podatki se lahko obdelujejo pri ponudnikih
              storitev, ki jih uporabljamo za delovanje spletne strani in
              e-pošte, vedno na podlagi pogodbe o obdelavi.
            </Telo>

            <Naslov raven="h2" mt="6">
              Vaše pravice
            </Naslov>
            <Telo>
              Kadarkoli lahko zahtevate dostop do svojih podatkov, njihov
              popravek ali izbris, omejitev obdelave, prenos podatkov ali
              ugovarjate obdelavi. Privolitev lahko kadarkoli prekličete.
              Zahtevo pošljite na{" "}
              <ChakraLink href={`mailto:${site.email}`} color="primarna">
                {site.email}
              </ChakraLink>{" "}
              — odgovorimo v enem mesecu.
            </Telo>
            <Telo>
              Če menite, da so vaše pravice kršene, se lahko pritožite pri
              Informacijskem pooblaščencu Republike Slovenije.
            </Telo>

            <Naslov raven="h2" mt="6">
              Spremembe
            </Naslov>
            <Telo>
              Politika se lahko spremeni. Datum zadnje spremembe bo objavljen na
              tej strani.
            </Telo>
          </Stack>
        </Ovoj>
      </Sekcija>

      <SchemaDrobtine pot={[{ naslov: "Politika zasebnosti", url: "/politika-zasebnosti/" }]} />
    </>
  );
}
