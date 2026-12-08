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
import { Cta, Drobtine, NaslovStrani, Obvestilo, Todo } from "@/components/Deli";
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
        uvod="Majhen prostor, en terapevt, en termin naenkrat. Brez čakalnice, polne ljudi, in brez občutka, da ste na tekočem traku."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="5">
              <Telo>
                Salon je na Šlandrovem trgu, v starem jedru Žalca. Prostor je
                urejen za eno obravnavo naenkrat, kar pomeni, da za vas ostane
                čas za pogovor — in da vas nihče ne priganja.
              </Telo>
              <Telo>
                Žalec leži v Savinjski dolini, dvanajst minut vožnje iz Celja in
                dvajset iz Velenja. Prav zaradi te lege k nam prihajajo ljudje
                iz celotne doline — iz Šempetra, Braslovč, Polzele, Prebolda in
                Vranskega, pa tudi iz Laškega in Šentjurja.
              </Telo>

              <Telo>
                Obravnave izvaja{" "}
                <ChakraLink asChild color="primarna">
                  <NextLink href="/o-terapevtki">{site.terapevtka}</NextLink>
                </ChakraLink>
                , ki z bioresonanco dela od leta {site.terapevtkaOdLeta}. V
                salonu poteka en termin naenkrat, tako da za pogovor ostane
                čas.
              </Telo>

              <Naslov raven="h2" mt="4">
                Dostop in parkiranje
              </Naslov>
              <Kljukice
                postavke={[
                  "Parkiranje je urejeno v neposredni bližini Šlandrovega trga.",
                  "Avtobusna postaja Žalec je nekaj minut hoje od salona.",
                  "Iz smeri avtoceste A1 izvoz Šempeter, nato dobre tri minute do središča Žalca.",
                  "Če boste prvič in ne najdete vhoda, pokličite — pridem pred vrata.",
                ]}
              />

              <Todo>
                Manjkajo še fotografije: vhod s Šlandrovega trga, čakalnica in
                prostor za obravnavo. Naravna svetloba, brez bliskavice.
                Datoteke shranite v <code>public/salon/</code>.
                <br />
                <br />
                Pri sliki naprave je treba razrešiti dvoje: ima <b>vodni žig</b>{" "}
                v zgornjem desnem kotu, kar kaže, da ni naša, in je{" "}
                <b>nizke ločljivosti</b> (602 × 332), zato je ostra le do
                približno 300 px širine.
                <br />
                <br />
                Tudi fotografija s testnimi ampulami je videti{" "}
                <b>proizvajalčeva</b> in prikazuje različico{" "}
                <b>BICOM optima Mobil</b>, ne naprave, ki jo imamo v salonu.
                Preverite, ali jo smemo uporabljati. Obe bi bilo najbolje
                zamenjati z lastnima posnetkoma.
              </Todo>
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
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije
              oznaka="Oddaljenost"
              naslov="Koliko časa vas loči od salona"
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
                Obravnave izvajamo z napravo BICOM Optima nemškega proizvajalca
                Regumed. Gre za eno najbolj razširjenih naprav te vrste v
                Evropi.
              </Telo>
              <Telo>
                Naprava z elektrodami zajame šibke signale telesa, jih glede na
                cilj obravnave spremeni in vrne nazaj. Postopek je neboleč in ne
                vključuje vbodov ali odvzema krvi.
              </Telo>

              <Obvestilo naslov="Kaj naprava ni">
                BICOM ni diagnostična medicinska naprava. Rezultat meritve ni
                izvid in ni diagnoza — je podatek o tem, kako se je vaše telo
                odzvalo med testiranjem.
              </Obvestilo>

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

            {/* Desno dve fotografiji: naprava in testiranje z ampulami */}
            <Stack gap="4">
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
