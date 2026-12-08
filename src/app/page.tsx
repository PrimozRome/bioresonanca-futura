import {
  Box,
  Button,
  Card,
  Grid,
  HStack,
  Link as ChakraLink,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Cta, Faq, Kartica, Obvestilo, Znacka } from "@/components/Deli";
import {
  ikone,
  IkonaCena,
  IkonaLokacija,
  IkonaNaprava,
  IkonaTelefon,
  IkonaUra,
} from "@/components/Ikone";
import {
  GlavaSekcije,
  Koraki,
  Naslov,
  Oznaka,
  Ovoj,
  Sekcija,
  Telo,
  Uvod,
  ZAMIK_POD_NADNASLOV,
} from "@/components/Osnove";
import MrezaLokacij from "@/components/MrezaLokacij";
import Mnenja from "@/components/Mnenja";
import { SchemaFaq } from "@/components/Schema";
import { site } from "@/lib/site";
import { cenaPrvegaObiska, faq, koraki, terapije } from "@/lib/vsebina";

export const metadata: Metadata = {
  title: {
    absolute: "Bioresonanca Celje, Velenje in Žalec | Bioresonanca Futura",
  },
  description:
    "Bioresonančne obravnave z napravo BICOM Optima v Žalcu — 12 minut iz Celja, 20 iz Velenja. Alergije, intolerance na hrano, odvajanje od kajenja. Brez vbodov.",
  alternates: { canonical: "/" },
};

function Podatek({
  ikona: Ikona,
  naslov,
  opis,
  zadnji,
}: {
  ikona: React.ComponentType<{ width?: number; height?: number }>;
  naslov: React.ReactNode;
  opis: string;
  zadnji?: boolean;
}) {
  return (
    <HStack
      align="flex-start"
      gap="3"
      py="3"
      borderBottomWidth={zadnji ? undefined : "1px"}
      borderColor="obroba"
    >
      <Box color="hmelj.fg" flexShrink="0" mt="1">
        <Ikona width={21} height={21} />
      </Box>
      <Box>
        <Text fontWeight="700" fontSize="0.97rem">
          {naslov}
        </Text>
        <Text fontSize="0.9rem" color="tekstMehko" lineHeight="1.5">
          {opis}
        </Text>
      </Box>
    </HStack>
  );
}

export default function Domov() {
  const pogoste = terapije.filter((t) => t.skupina === "pogosto").slice(0, 6);

  return (
    <>
      {/* ---------- Junak ---------- */}
      <Box
        position="relative"
        overflow="hidden"
        borderBottomWidth="1px"
        borderColor="obroba"
        bgGradient="to-b"
        gradientFrom="ploskevMirna"
        gradientTo="ozadje"
      >
        <Box
          aria-hidden="true"
          position="absolute"
          right="-14%"
          top="-34%"
          w="min(720px, 82vw)"
          aspectRatio="1"
          borderRadius="full"
          bg="radial-gradient(circle, rgba(141,199,63,.16) 0%, rgba(141,199,63,.05) 46%, transparent 70%)"
          pointerEvents="none"
        />

        <Ovoj position="relative">
          <Grid
            templateColumns={{ base: "1fr", lg: "1.1fr 0.9fr" }}
            gap={{ base: "10", lg: "16" }}
            alignItems="center"
            /* Na prenosniku s 13 palci je junak segal do roba zaslona.
               Od lg naprej odmik raste z VIŠINO okna, ne s širino: najmanj
               56 px, na visokem zaslonu spet 112 px kot prej. */
            py={{ base: "3rem", md: "4rem", lg: "clamp(3.5rem, 9vh, 7rem)" }}
          >
            <Stack gap="6">
              <Naslov raven="h1">Bioresonanca v Savinjski dolini</Naslov>
              <Uvod>
                Neboleča obravnava z napravo {site.aparat}, ki išče obremenitve,
                zaradi katerih se telo ne umiri samo. Brez vbodov, brez odvzema
                krvi in brez obljub, ki jih ne moremo izpolniti.
              </Uvod>
              <HStack gap="2" flexWrap="wrap" css={{ "& > *": { px: "2.5", fontSize: "0.72rem" } }}>
                <Znacka>Brez vbodov</Znacka>
                <Znacka>Brez odvzema krvi</Znacka>
                <Znacka vrsta="voda">Izkušnje od {site.terapevtkaOdLeta}</Znacka>
                <Znacka vrsta="nevtralna">{site.aparat}</Znacka>
              </HStack>
              <HStack gap="3" flexWrap="wrap">
                <Button asChild colorPalette="hmelj" size="lg" borderRadius="polno" px="7">
                  <NextLink href="/narocanje">Naročite se na obravnavo</NextLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  colorPalette="hmelj"
                  size="lg"
                  borderRadius="polno"
                  px="7"
                >
                  <NextLink href="/kako-poteka">Kako poteka prvi obisk</NextLink>
                </Button>
              </HStack>
            </Stack>

            <Card.Root as="aside" layerStyle="panel" p={{ base: "6", md: "8" }} gap="4">
              <Naslov raven="h2" fontSize="1.25rem">
                Kje nas najdete
              </Naslov>
              <Box>
                <Podatek
                  ikona={IkonaLokacija}
                  naslov={`${site.naslov.ulica}, ${site.naslov.posta} ${site.naslov.kraj}`}
                  opis="12 min iz Celja · 20 min iz Velenja · 5 min iz Šempetra"
                />
                <Podatek
                  ikona={IkonaTelefon}
                  naslov={
                    <ChakraLink href={site.telefonHref} color="primarna">
                      {site.telefon}
                    </ChakraLink>
                  }
                  opis="Naročanje po telefonu v času odprtja"
                />
                <Podatek
                  ikona={IkonaUra}
                  naslov="Odpiralni čas"
                  opis={site.odpiralniCasKratko}
                />
                <Podatek
                  ikona={IkonaCena}
                  naslov={
                    <ChakraLink asChild color="primarna">
                      <NextLink href="/cenik">Prvi obisk {cenaPrvegaObiska}</NextLink>
                    </ChakraLink>
                  }
                  opis="90 minut · celoten cenik obravnav"
                />
                <Podatek
                  ikona={IkonaNaprava}
                  naslov={site.aparat}
                  opis={`Naprava nemškega proizvajalca ${site.proizvajalec}`}
                  zadnji
                />
              </Box>
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno" mt="2">
                <NextLink href="/salon-zalec">Več o salonu</NextLink>
              </Button>
            </Card.Root>
          </Grid>
        </Ovoj>
      </Box>

      {/* ---------- Terapije ---------- */}
      <Sekcija>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije
              oznaka="Pri čem pomagamo"
              naslov="Najpogostejši razlogi za obisk"
              uvod="Vsaka obravnava se začne s pogovorom in testiranjem. Šele nato se odločimo, ali in kako nadaljevati."
            />

            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap="5">
              {pogoste.map((t) => {
                const Ikona = ikone[t.ikona];
                return (
                  <Kartica key={t.slug} pot={`/terapije/${t.slug}`}>
                    <Box color="hmelj.fg" mb="1">
                      <Ikona width={36} height={36} />
                    </Box>
                    <Naslov raven="h3" fontSize="1.16rem">
                      {t.naslov}
                    </Naslov>
                    <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.55">
                      {t.kratko}
                    </Text>
                    <HStack justify="space-between" gap="3" mt="auto" pt="3" flexWrap="wrap">
                      <Znacka vrsta="voda">{t.trajanje}</Znacka>
                      <Text fontWeight="700" fontSize="0.92rem" color="hmelj.fg">
                        Preberite več →
                      </Text>
                    </HStack>
                  </Kartica>
                );
              })}
            </SimpleGrid>

            <Button
              asChild
              variant="outline"
              colorPalette="hmelj"
              borderRadius="polno"
              alignSelf="flex-start"
            >
              <NextLink href="/terapije">Vsa področja obravnave</NextLink>
            </Button>
          </Stack>
        </Ovoj>
      </Sekcija>

      {/* ---------- Kako poteka ---------- */}
      <Sekcija mirna>
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="4">
              <GlavaSekcije
                oznaka="Prvi obisk"
                naslov="Kako poteka obravnava"
                uvod="Prvi obisk traja od ene do poldrugo uro. Ni vam treba ničesar posebej pripraviti — prinesite le izvide, ki jih imate."
              />
              <Text fontSize="0.98rem" color="tekstMehko" lineHeight="1.6">
                Obravnavo vodi{" "}
                <ChakraLink asChild color="primarna">
                  <NextLink href="/o-terapevtki">{site.terapevtka}</NextLink>
                </ChakraLink>
                , ki z bioresonanco dela od leta {site.terapevtkaOdLeta} in ima
                licenco za zdravilsko dejavnost.
              </Text>
              <Button
                asChild
                variant="outline"
                colorPalette="hmelj"
                borderRadius="polno"
                alignSelf="flex-start"
                mt="2"
              >
                <NextLink href="/kako-poteka">Podroben opis obiska</NextLink>
              </Button>
            </Stack>
            {/* Koraki se poravnajo z NASLOVOM, ne z nadnaslovom nad njim.
                Zamik je višina nadnaslova (0,75rem × 1,2 = 0,9rem) plus
                razmik do naslova (0,5rem). Na mobilnem sta stolpca eden pod
                drugim, zato zamika ni. */}
            <Koraki koraki={koraki} mt={ZAMIK_POD_NADNASLOV} />
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      {/* ---------- Poštenost ---------- */}
      <Sekcija>
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="4">
              <Oznaka>Odkrito</Oznaka>
              <Naslov raven="h2">Česa bioresonanca ne more</Naslov>
              <Telo>
                Marsikje boste prebrali obljube o zagotovljenem ozdravljenju. Pri
                nas jih ne boste. Bioresonanca ni del uradne medicine in nima
                obsega kliničnih dokazov, kakršnega imajo uveljavljene metode.
              </Telo>
              <Telo>
                To pomeni dvoje. Prvič: rezultat testiranja ni medicinski izvid
                in ni diagnoza. Drugič: če imate simptome, ki vas skrbijo, je
                prvi naslov osebni zdravnik — ne mi.
              </Telo>
              <Telo>
                Kar lahko obljubimo, je, da vam po prvem pogovoru odkrito
                povemo, ali je obravnava za vašo težavo sploh smiselna. Če ni,
                vam tega ne bomo prodajali.
              </Telo>
            </Stack>

            {/* Poravnano z NASLOVOM, ne z nadnaslovom — enako kot pri korakih. */}
            <Stack gap="4" mt={ZAMIK_POD_NADNASLOV}>
              <Obvestilo naslov="Kdaj obravnave ne izvajamo">
                Pri nosečnosti, pri osebah s srčnim spodbujevalnikom ali drugim
                vsajenim elektronskim pripomočkom ter pri epilepsiji brez
                predhodnega posveta z zdravnikom.
              </Obvestilo>
              <Obvestilo naslov="Predpisanih zdravil ne opuščajte" vrsta="opozorilo">
                Nikoli na svojo roko in nikoli na podlagi tega, kar ste izvedeli
                pri nas. O spremembah terapije se pogovorite z zdravnikom, ki
                vam jo je predpisal.
              </Obvestilo>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      {/* ---------- Lokacije ---------- */}
      <Sekcija mirna>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije
              oznaka="Dostop"
              naslov="Iz katerega kraja prihajate"
              uvod="Salon je v središču Žalca, na Šlandrovem trgu. Parkiranje je urejeno v neposredni bližini. Kraji so urejeni po oddaljenosti."
            />

            <MrezaLokacij />

            <Button
              asChild
              variant="outline"
              colorPalette="hmelj"
              borderRadius="polno"
              alignSelf="flex-start"
            >
              <NextLink href="/kontakt">Zemljevid in kontakt</NextLink>
            </Button>
          </Stack>
        </Ovoj>
      </Sekcija>

      {/* ---------- Pogosta vprašanja ---------- */}
      <Sekcija>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije oznaka="Pogosta vprašanja" naslov="Kar ljudi najpogosteje zanima" />
            <Faq vprasanja={faq.slice(0, 6)} />
            <Button
              asChild
              variant="outline"
              colorPalette="hmelj"
              borderRadius="polno"
              alignSelf="flex-start"
            >
              <NextLink href="/pogosta-vprasanja">Vsa vprašanja in odgovori</NextLink>
            </Button>
          </Stack>
        </Ovoj>
      </Sekcija>

      {/* ---------- Mnenja ----------
           Tik pred pozivom k dejanju: socialni dokaz deluje najbolje
           takrat, ko se obiskovalec odloča, ali naj pokliče. */}
      <Mnenja />

      {/* ---------- CTA ---------- */}
      <Sekcija ozja>
        <Ovoj>
          <Cta />
        </Ovoj>
      </Sekcija>

      <SchemaFaq vprasanja={faq.slice(0, 6)} />
    </>
  );
}
