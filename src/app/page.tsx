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
    "Bioresonančne obravnave z napravo BICOM Optima v Žalcu — 12 minut iz Celja, 20 iz Velenja. Preobčutljivosti, intolerance na hrano, odvajanje od kajenja. Neinvazivna metoda.",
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
                Neinvazivna obravnava z napravo {site.aparat}, brez vbodov in
                brez odvzema krvi. Metoda se uporablja pri preobčutljivostih,
                prebavnih težavah in odvajanju od kajenja.
              </Uvod>
              <HStack gap="2" flexWrap="wrap" css={{ "& > *": { px: "2.5", fontSize: "0.72rem" } }}>
                <Znacka>Neinvazivno</Znacka>
                <Znacka>Brez odvzema krvi</Znacka>
                <Znacka vrsta="voda">V praksi od {site.terapevtkaOdLeta}</Znacka>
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
                Salon in kontakt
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
              oznaka="Področja obravnave"
              naslov="Najpogostejši razlogi za obisk"
              uvod="Vsaka obravnava se začne s pogovorom in testiranjem; nadaljnji potek se določi šele na podlagi ugotovitev."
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
                uvod="Prvi obisk traja 90 minut. Posebna priprava ni potrebna; s seboj prinesite morebitne zdravniške izvide."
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

      {/* ---------- Metoda ----------
           Naročnica je želela težišče na tem, KAJ metoda je, ne na tem, česa
           ne zmore. Razdelek o omejitvah je zato zamenjan z razlago metode,
           status, kontraindikacije in razmerje do predpisanega zdravljenja pa
           so strnjeni v eno nepoudarjeno opombo. Obširna obravnava statusa
           metode ostaja na /bioresonanca, kamor po tako informacijo pride
           tisti, ki jo išče. Opombe ne odstranjujemo: gre za varnostni
           podatek pred storitvijo na področju zdravja. */}
      <Sekcija>
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="4">
              <Oznaka>Metoda</Oznaka>
              <Naslov raven="h2">Kaj je bioresonanca</Naslov>
              <Telo>
                Izhodišče metode je zamisel, da vsaka snov v telesu oddaja
                značilno elektromagnetno nihanje in da je telo mogoče s
                spremenjenim signalom spodbuditi k odzivu. Metoda se je začela
                razvijati v sedemdesetih letih prejšnjega stoletja v Nemčiji.
              </Telo>
              <Telo>
                S prevodnimi elektrodami se zajame signal z obravnavanega dela
                telesa. Naprava {site.aparat} ga glede na cilj obravnave
                oslabi, okrepi ali obrne in vrne nazaj. Postopek je neboleč,
                poteka brez vbodov in brez odvzema krvi.
              </Telo>
              <Telo>
                Bioresonanca spada med komplementarne oziroma alternativne
                metode. V Sloveniji je urejena z Zakonom o zdravilstvu;
                terapevtka ima zanjo licenco in dovoljenje{" "}
                {site.dovoljenje.izdajatelj}.
              </Telo>
              <HStack gap="3" flexWrap="wrap" mt="2">
                <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                  <NextLink href="/bioresonanca">Podrobneje o metodi</NextLink>
                </Button>
                <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                  <NextLink href="/o-terapevtki">Licenca in izobrazba</NextLink>
                </Button>
              </HStack>
            </Stack>

            {/* Poravnano z NASLOVOM, ne z nadnaslovom — enako kot pri korakih. */}
            <Stack gap="4" mt={ZAMIK_POD_NADNASLOV}>
              <Obvestilo naslov="Pred obravnavo">
                Obravnave ne izvajamo med nosečnostjo, pri osebah s srčnim
                spodbujevalnikom ali drugim vsajenim elektronskim pripomočkom
                ter pri epilepsiji brez predhodnega posveta z zdravnikom.
                Rezultat testiranja ni medicinski izvid in ni diagnoza, metoda
                pa ne nadomešča predpisanega zdravljenja.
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
              naslov="Dostop iz okoliških krajev"
              uvod="Salon je v središču Žalca, na Šlandrovem trgu; parkiranje je urejeno v neposredni bližini. Kraji so navedeni po oddaljenosti."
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
            <GlavaSekcije oznaka="Odgovori" naslov="Pogosta vprašanja" />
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
