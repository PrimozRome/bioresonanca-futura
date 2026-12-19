import {
  Box,
  Button,
  Card,
  HStack,
  Link as ChakraLink,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { Metadata } from "next";
import Image from "next/image";
import NextLink from "next/link";
import { Cta, Drobtine, NaslovStrani } from "@/components/Deli";
import { IkonaCena, IkonaLokacija, IkonaNaprava, IkonaTelefon, IkonaUra } from "@/components/Ikone";
import { GlavaSekcije, Kljukice, Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import MrezaLokacij from "@/components/MrezaLokacij";
import { SchemaDrobtine } from "@/components/Schema";
import { site } from "@/lib/site";
import { cenaPrvegaObiska } from "@/lib/vsebina";

export const metadata: Metadata = {
  title: "Salon Žalec — Šlandrov trg 40",
  description:
    "Center za bioresonanco v središču Žalca, na Šlandrovem trgu 40. Parkiranje v bližini, 12 minut iz Celja in 20 iz Velenja. Naprava BICOM Optima.",
  alternates: { canonical: "/salon-zalec/" },
};

function Vrstica({
  ikona: Ikona,
  naslov,
  opis,
  zadnja,
}: {
  ikona: React.ComponentType<{ width?: number; height?: number }>;
  naslov: React.ReactNode;
  opis: string;
  zadnja?: boolean;
}) {
  return (
    <HStack
      align="flex-start"
      gap="3"
      py="3"
      borderBottomWidth={zadnja ? undefined : "1px"}
      borderColor="obroba"
    >
      <Box color="hmelj.fg" flexShrink="0" mt="1">
        <Ikona width={21} height={21} />
      </Box>
      <Box>
        <Text fontWeight="700" fontSize="0.97rem">
          {naslov}
        </Text>
        <Text fontSize="0.9rem" color="tekstMehko">
          {opis}
        </Text>
      </Box>
    </HStack>
  );
}

/** Enoten okvir za fotografije v tem stolpcu */
function Okvir({ children }: { children: React.ReactNode }) {
  return (
    <Box
      borderRadius="l"
      overflow="hidden"
      borderWidth="1px"
      borderColor="obroba"
      boxShadow="s1"
    >
      {children}
    </Box>
  );
}

export default function SalonZalec() {
  return (
    <>
      <Drobtine pot={[{ naslov: "Salon Žalec" }]} />

      <NaslovStrani
        naslov="Naš salon v središču Žalca"
        uvod="Salon je na Šlandrovem trgu v starem jedru Žalca. Dvanajst minut vožnje iz Celja, dvajset iz Velenja."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="5">
              <Telo>
                Salon je na Šlandrovem trgu, v starem jedru Žalca. Obravnave
                potekajo po predhodnem dogovoru.
              </Telo>
              <Telo>
                Žalec leži v Savinjski dolini, dvanajst minut vožnje iz Celja in
                dvajset iz Velenja. Zaradi te lege obiskovalci prihajajo iz
                celotne doline — iz Šempetra, Braslovč, Polzele, Prebolda in
                Vranskega, pa tudi iz Laškega in Šentjurja.
              </Telo>

              <Telo>
                Obravnave izvaja{" "}
                <ChakraLink asChild color="primarna">
                  <NextLink href="/o-terapevtki">{site.terapevtka}</NextLink>
                </ChakraLink>
                , ki z bioresonanco dela od leta {site.terapevtkaOdLeta}.
              </Telo>

              <Naslov raven="h2" mt="4">
                Dostop in parkiranje
              </Naslov>
              <Kljukice
                postavke={[
                  "Parkiranje je urejeno v neposredni bližini Šlandrovega trga.",
                  "Avtobusna postaja Žalec je nekaj minut hoje od salona.",
                  "Iz smeri avtoceste A1 izvoz Šempeter, nato dobre tri minute do središča Žalca.",
                  "Ob prvem obisku je ob iskanju vhoda na voljo telefonska pomoč.",
                ]}
              />
            </Stack>

            <Card.Root as="aside" layerStyle="panel" p={{ base: "6", md: "8" }} gap="4">
              <Naslov raven="h2" fontSize="1.25rem">
                Osnovni podatki
              </Naslov>
              <Box>
                <Vrstica
                  ikona={IkonaLokacija}
                  naslov={`${site.naslov.ulica}, ${site.naslov.posta} ${site.naslov.kraj}`}
                  opis="Staro mestno jedro, pritličje"
                />
                <Vrstica
                  ikona={IkonaTelefon}
                  naslov={
                    <ChakraLink href={site.telefonHref} color="primarna">
                      {site.telefon}
                    </ChakraLink>
                  }
                  opis="Naročanje in vprašanja"
                />
                <Vrstica
                  ikona={IkonaUra}
                  naslov="Odpiralni čas"
                  opis={site.odpiralniCasKratko}
                />
                <Vrstica
                  ikona={IkonaCena}
                  naslov={
                    <ChakraLink asChild color="primarna">
                      <NextLink href="/cenik">Prvi obisk {cenaPrvegaObiska}</NextLink>
                    </ChakraLink>
                  }
                  opis="Celoten cenik obravnav"
                />
                <Vrstica
                  ikona={IkonaNaprava}
                  naslov={site.aparat}
                  opis={`Naprava nemškega proizvajalca ${site.proizvajalec}`}
                  zadnja
                />
              </Box>
              <Button asChild colorPalette="hmelj" borderRadius="polno" mt="2">
                <NextLink href="/narocanje">Naročite se</NextLink>
              </Button>
            </Card.Root>
          </SimpleGrid>

          {/* ZAČASNI SLIKI — posnetka Google Street View, obrezana tako, da na
              njiju ni Googlovih gradnikov; vtisnjen napis "© Google" v sami
              sliki je obvezen in mora ostati. Zamenjati z lastnima posnetkoma,
              takrat odstrani tudi pripis o viru pod njima.

              ODPRTO tudi pri obeh slikah naprave nižje na strani:
              bicom-optima.webp ima vodni žig in je nizke ločljivosti
              (602 × 332), bicom-testiranje.webp pa je videti proizvajalčeva in
              prikazuje BICOM optima Mobil, ne naprave iz salona. Preveriti
              pravico do uporabe. */}
          <Stack gap="3" mt={{ base: "10", lg: "14" }}>
            <SimpleGrid columns={{ base: 1, sm: 2 }} gap={{ base: "4", lg: "5" }}>
              <Stack gap="2">
                <Okvir>
                  <Image
                    src="/salon/vhod.webp"
                    alt="Šlandrov trg v starem jedru Žalca, kjer je salon Bioresonanca Futura"
                    width={1600}
                    height={899}
                    sizes="(max-width: 48em) 100vw, 540px"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </Okvir>
                <Text fontSize="0.86rem" color="tekstTiho" lineHeight="1.55">
                  Šlandrov trg v starem jedru Žalca.
                </Text>
              </Stack>

              <Stack gap="2">
                <Okvir>
                  <Image
                    src="/salon/parkiranje.webp"
                    alt="Parkirna mesta ob Šlandrovem trgu v Žalcu, nekaj korakov od salona"
                    width={1600}
                    height={900}
                    sizes="(max-width: 48em) 100vw, 540px"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </Okvir>
                <Text fontSize="0.86rem" color="tekstTiho" lineHeight="1.55">
                  Parkiranje ob Šlandrovem trgu, nekaj korakov od salona.
                </Text>
              </Stack>
            </SimpleGrid>
            <Text fontSize="0.82rem" color="tekstTiho">
              Posnetka: Google Street View.
            </Text>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije
              oznaka="Oddaljenost"
              naslov="Oddaljenost iz okoliških krajev"
              uvod="Kraji so urejeni po oddaljenosti od Šlandrovega trga."
            />
            <MrezaLokacij brezPovezaveNa="Žalec" />
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            {/* Levo besedilo skupaj: opis, opozorilo in gumb */}
            <Stack gap="5">
              <GlavaSekcije oznaka="Naprava" naslov="BICOM Optima" />
              <Telo>
                Obravnave se izvajajo z napravo BICOM Optima nemškega
                proizvajalca Regumed, eno razširjenejših naprav te vrste v
                Evropi.
              </Telo>
              <Telo>
                Naprava z elektrodami zajame šibke signale telesa, jih glede na
                cilj obravnave spremeni in vrne nazaj. Postopek je neboleč in ne
                vključuje vbodov ali odvzema krvi.
              </Telo>

              <Naslov raven="h3" fontSize="1.12rem" mt="2">
                Testne ampule
              </Naslov>
              <Telo>
                Pri testiranju se uporablja komplet zaprtih steklenih ampul.
                Vsaka vsebuje vzorec posamezne snovi — živila, alergena ali
                obremenitve iz okolja — in se vstavi v za to namenjen predal
                naprave.
              </Telo>
              <Telo>
                Ampula ostane zaprta: vsebina se ne zaužije in ne pride v stik
                s kožo. Naprava ob vsakem vzorcu preveri, kako se telo odzove,
                terapevtka pa odzive sproti zapisuje. Komplet obsega živila,
                cvetni prah, pršico, živalsko dlako in plesni.
              </Telo>

              <Button
                asChild
                variant="outline"
                colorPalette="hmelj"
                borderRadius="polno"
                alignSelf="flex-start"
              >
                <NextLink href="/bioresonanca">Kako bioresonanca deluje</NextLink>
              </Button>
            </Stack>

            {/* Desno fotografije: prostor, naprava in testiranje z ampulami */}
            <Stack gap="4">
              {/* ZAČASNA SLIKA — ni posnetek tega salona. Zamenjati z lastnim
                  posnetkom prostora za obravnavo, preden gre stran v živo. */}
              <Okvir>
                <Image
                  src="/salon/prostor.webp"
                  alt="Obravnava z bioresonančno napravo — elektrodi v rokah obiskovalke"
                  width={570}
                  height={320}
                  sizes="(max-width: 48em) 100vw, 520px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </Okvir>

              <Okvir>
                <Image
                  src="/salon/bicom-optima.webp"
                  alt="Naprava BICOM Optima z zaslonom in priključenim elektrodnim kablom v terapevtskem prostoru"
                  width={602}
                  height={332}
                  sizes="(max-width: 48em) 100vw, 520px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </Okvir>

              <Stack gap="2">
                <Okvir>
                  <Image
                    src="/salon/bicom-testiranje.webp"
                    alt="Terapevtka jemlje ampulo iz kompleta testnih ampul pred napravo BICOM Optima med testiranjem"
                    width={1200}
                    height={655}
                    sizes="(max-width: 48em) 100vw, 520px"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </Okvir>
                <Text fontSize="0.86rem" color="tekstTiho" lineHeight="1.55">
                  Komplet testnih ampul. Vsaka vsebuje vzorec, na katerega
                  preverimo odziv telesa — pri testiranju ni vboda in ne
                  odvzamemo krvi.
                </Text>
              </Stack>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Cta />
        </Ovoj>
      </Sekcija>

      <SchemaDrobtine pot={[{ naslov: "Salon Žalec", url: "/salon-zalec/" }]} />
    </>
  );
}
