import { Box, Button, Card, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Cta, Drobtine, NaslovStrani, Obvestilo, Todo } from "@/components/Deli";
import { GlavaSekcije, Kljukice, Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import { SchemaDrobtine, SchemaOseba } from "@/components/Schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "O terapevtki — Dijana Tratnik",
  description:
    "Bioresonančne obravnave v Žalcu izvaja Dijana Tratnik. Kdo vas bo obravnaval, kako delamo in zakaj vam povemo tudi, kadar obisk ni smiseln.",
  alternates: { canonical: "/o-terapevtki/" },
};

function Oseba({ ime, vloga, zadnja }: { ime: string; vloga: string; zadnja?: boolean }) {
  return (
    <Box py="3" borderBottomWidth={zadnja ? undefined : "1px"} borderColor="obroba">
      <Text fontWeight="700" fontSize="0.97rem">
        {ime}
      </Text>
      <Text fontSize="0.9rem" color="tekstMehko">
        {vloga}
      </Text>
    </Box>
  );
}

export default function OTerapevtki() {
  return (
    <>
      <Drobtine pot={[{ naslov: "O terapevtki" }]} />

      <NaslovStrani
        oznaka="Kdo vas bo obravnaval"
        naslov={site.terapevtka}
        uvod="Pri izbiri terapevta je prav, da veste, kdo je oseba na drugi strani mize — kakšna je njena izobrazba, kje se je usposabljala in koliko časa to počne."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="5">
              <Telo>
                Obravnave v centru Futura izvaja{" "}
                <Text as="strong" color="tekst">
                  {site.terapevtka}
                </Text>
                , ki dela z napravo {site.aparat}. Pri delu ji pomaga{" "}
                <Text as="strong" color="tekst">
                  {site.asistentka}
                </Text>
                , ki skrbi za naročanje in za to, da vas ob prihodu nekdo
                pričaka.
              </Telo>
              <Telo>
                Delo poteka po individualnem dogovoru, en termin naenkrat. To
                pomeni, da za vsakega obiskovalca ostane čas za pogovor — in da
                se načrt obravnav sestavi posebej za vas, ne po vnaprej
                pripravljenem paketu.
              </Telo>

              <Todo>
                Za to stran še potrebujemo: <b>1.</b> formalno izobrazbo Dijane
                Tratnik · <b>2.</b> leto, ko je začela delati z bioresonanco ·{" "}
                <b>3.</b> opravljena usposabljanja (kje, kdaj, pri kom) ·{" "}
                <b>4.</b> licenco oziroma dovoljenje za zdravilsko dejavnost
                (skenirano) · <b>5.</b> BICOM certifikat · <b>6.</b> portretno
                fotografijo.
                <br />
                <br />
                Google pri zdravstvenih temah močno upošteva E-E-A-T, obiskovalec
                pa se odloča prav na tej podlagi. To je najpomembnejša manjkajoča
                vsebina na celotni strani.
              </Todo>
            </Stack>

            <Stack gap="5">
              <Card.Root layerStyle="panel" p={{ base: "6", md: "8" }} gap="4">
                <Naslov raven="h2" fontSize="1.25rem">
                  Ekipa
                </Naslov>
                <Box>
                  <Oseba
                    ime={site.terapevtka}
                    vloga={`Terapevtka · obravnave z napravo ${site.aparat}`}
                  />
                  <Oseba ime={site.asistentka} vloga="Asistentka · naročanje in sprejem" zadnja />
                </Box>
              </Card.Root>

              <Obvestilo naslov="Zakaj je predstavitev pomembna">
                Štirje od petih primerljivih centrov v Sloveniji izpostavljajo
                ime terapevta, izobrazbo in licenco Ministrstva za zdravje.
                Tisti, ki tega nimajo, se za lokalne poizvedbe uvrščajo bistveno
                slabše.
              </Obvestilo>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="4" maxW="760px">
            <GlavaSekcije naslov="Kako delamo" />
            <Kljukice
              postavke={[
                "En termin naenkrat — brez prekrivanja obravnav.",
                "Prvi obisk se vedno začne s pogovorom, ne z napravo.",
                "Če presodimo, da obravnava za vašo težavo ni smiselna, vam to povemo — tudi če to pomeni, da ne pridete.",
                "Prehranskih dopolnil ne prodajamo. Če kaj priporočimo, kupite kjer želite.",
                "Nikoli vam ne bomo odsvetovali terapije, ki vam jo je predpisal zdravnik.",
                "Ceno poveva po telefonu, preden se dogovorimo za termin — brez presenečenj ob odhodu.",
              ]}
            />
            <HStack gap="3" flexWrap="wrap" mt="2">
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/kako-poteka">Kako poteka obisk</NextLink>
              </Button>
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/bioresonanca">Kaj je bioresonanca</NextLink>
              </Button>
            </HStack>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Cta />
        </Ovoj>
      </Sekcija>

      <SchemaOseba />
      <SchemaDrobtine pot={[{ naslov: "O terapevtki", url: "/o-terapevtki/" }]} />
    </>
  );
}
