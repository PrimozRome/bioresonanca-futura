import { Button, Link as ChakraLink, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Cta, Drobtine, Faq, NaslovStrani, Obvestilo } from "@/components/Deli";
import {
  GlavaSekcije,
  Kljukice,
  Koraki,
  Naslov,
  Ovoj,
  Sekcija,
} from "@/components/Osnove";
import { SchemaDrobtine, SchemaFaq } from "@/components/Schema";
import { site } from "@/lib/site";
import { faq, koraki, poTerapiji, pripravaNaObisk } from "@/lib/vsebina";

export const metadata: Metadata = {
  // Ciljna ključna beseda: "kako poteka bioresonanca" (20 iskanj/mes,
  // težavnost 0 po Semrush, baza SI). Naslovni predložek v layout.tsx doda
  // " | Bioresonanca Futura", zato je title namenoma kratek.
  title: "Kako poteka bioresonanca — potek prvega obiska",
  description:
    "Kako poteka bioresonanca v praksi: uvodni pogovor, neboleče testiranje z napravo BICOM Optima, terapija in priporočila. Prvi obisk traja 90 minut.",
  alternates: { canonical: "/kako-poteka/" },
};

export default function KakoPoteka() {
  const izbrana = faq.filter((v) =>
    [
      "Ali je bioresonanca boleča?",
      "Koliko obiskov potrebujem?",
      "Kaj naj prinesem s seboj?",
      "Ali imam lahko srčni spodbujevalnik?",
      "Ali lahko pridem med nosečnostjo?",
    ].includes(v.vprasanje),
  );

  return (
    <>
      <Drobtine pot={[{ naslov: "Kako poteka obisk" }]} />

      <NaslovStrani
        oznaka="Prvi obisk"
        naslov="Kako poteka bioresonanca"
        uvod="Prvi obisk traja 90 minut. V nadaljevanju je potek obravnave opisan po korakih."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <Stack gap="5" maxW="760px">
            <Koraki koraki={koraki} />
            <Text fontSize="0.98rem" color="tekstMehko" lineHeight="1.6">
              Obravnavo vodi{" "}
              <ChakraLink asChild color="primarna">
                <NextLink href="/o-terapevtki">{site.terapevtka}</NextLink>
              </ChakraLink>
              , ki z bioresonanco dela od leta {site.terapevtkaOdLeta} in ima
              licenco za zdravilsko dejavnost.
            </Text>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="4">
              <GlavaSekcije oznaka="Pred obiskom" naslov="Kako se pripravite" />
              <Kljukice postavke={[...pripravaNaObisk]} />
            </Stack>
            <Stack gap="4">
              <GlavaSekcije oznaka="Po obravnavi" naslov="Kaj priporočamo" />
              <Kljukice postavke={[...poTerapiji]} />
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      {/* Razdelek o omejitvah metode je bil tu podvojen z /bioresonanca in
          vsebinsko ni sodil na stran o poteku obiska. Ostaja na strani o
          metodi, tu je nanjo le povezava. Kontraindikacije ostajajo: stran o
          poteku obiska je mesto, kjer jih obiskovalec pred naročilom
          potrebuje. */}
      <Sekcija ozja>
        <Ovoj>
          <Stack gap="4" maxW="760px">
            <Obvestilo naslov="Kontraindikacije">
              Obravnave ne izvajamo med nosečnostjo, pri osebah s srčnim
              spodbujevalnikom ali drugim vsajenim elektronskim pripomočkom ter
              pri epilepsiji brez predhodnega posveta z zdravnikom. Na navedeno
              nas opozorite že ob naročanju.
            </Obvestilo>
            <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.6">
              Obseg metode in njene omejitve so opisani na strani{" "}
              <ChakraLink asChild color="primarna">
                <NextLink href="/bioresonanca">Kaj je bioresonanca</NextLink>
              </ChakraLink>
              .
            </Text>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="8">
            <Naslov raven="h2">Pogosta vprašanja o obisku</Naslov>
            <Faq vprasanja={izbrana} />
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

      <Sekcija ozja>
        <Ovoj>
          <Cta />
        </Ovoj>
      </Sekcija>

      <SchemaFaq vprasanja={izbrana} />
      <SchemaDrobtine pot={[{ naslov: "Kako poteka obisk", url: "/kako-poteka/" }]} />
    </>
  );
}
