import { Button, Link as ChakraLink, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Cta, Drobtine, Faq, Kartica, NaslovStrani, Obvestilo } from "@/components/Deli";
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
import { faq, kajNi, koraki, poTerapiji, pripravaNaObisk } from "@/lib/vsebina";

export const metadata: Metadata = {
  title: "Kako poteka obisk — korak za korakom",
  description:
    "Kaj se zgodi na prvem obisku bioresonance: pogovor, neboleče testiranje, terapija in priporočila. Kako se pripraviti in kaj prinesti s seboj.",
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
        naslov="Kako poteka obravnava"
        uvod="Prvi obisk traja od ene do poldrugo uro. Spodaj je zapisano natanko to, kar se bo zgodilo — brez presenečenj."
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

      <Sekcija>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije
              oznaka="Odkrito"
              naslov="Česa bioresonanca ne more"
              uvod="To piše na naši strani, ker bi radi, da veste, kam prihajate. Kdor vam obljublja zagotovljen rezultat, vam ne govori resnice."
            />
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="5">
              {kajNi.map((k) => (
                <Kartica key={k.naslov}>
                  <Naslov raven="h3" fontSize="1.12rem">
                    {k.naslov}
                  </Naslov>
                  <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.55">
                    {k.besedilo}
                  </Text>
                </Kartica>
              ))}
            </SimpleGrid>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Obvestilo naslov="Kdaj obravnave ne izvajamo" vrsta="opozorilo">
            Med nosečnostjo, pri osebah s srčnim spodbujevalnikom ali drugim
            vsajenim elektronskim pripomočkom ter pri epilepsiji brez
            predhodnega posveta z zdravnikom. Če za katero od teh veste, nam
            povejte že ob naročanju.
          </Obvestilo>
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
