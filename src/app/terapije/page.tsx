import { Box, Button, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import {
  Cta,
  Drobtine,
  Kartica,
  NaslovStrani,
  Znacka,
} from "@/components/Deli";
import { ikone } from "@/components/Ikone";
import {
  GlavaSekcije,
  Kljukice,
  Naslov,
  Ovoj,
  Sekcija,
  Telo,
  ZAMIK_POD_NADNASLOV,
} from "@/components/Osnove";
import { SchemaDrobtine } from "@/components/Schema";
import {
  dodatnaPodrocja,
  neprevzemamo,
  terapije,
  type Terapija,
} from "@/lib/vsebina";

export const metadata: Metadata = {
  title: "Terapije — pri katerih težavah bioresonanca pomaga",
  description:
    "Področja bioresonančne obravnave v Žalcu: alergije, intolerance na hrano, odvajanje od kajenja, otroci, utrujenost, migrene. Neboleče in brez vbodov.",
  alternates: { canonical: "/terapije/" },
};

function KarticaTerapije({ t }: { t: Terapija }) {
  const Ikona = ikone[t.ikona];
  return (
    <Kartica pot={`/terapije/${t.slug}`}>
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
}

export default function Terapije() {
  // Pogostejša področja spredaj, ostala za njimi — en sam seznam,
  // da obiskovalcu ni treba ugibati, po kateri logiki je kaj razdeljeno.
  const vse = [
    ...terapije.filter((t) => t.skupina === "pogosto"),
    ...terapije.filter((t) => t.skupina === "ostalo"),
  ];

  return (
    <>
      <Drobtine pot={[{ naslov: "Terapije" }]} />

      <NaslovStrani
        oznaka="Področja obravnave"
        naslov="Pri katerih težavah pomagamo"
        uvod="Bioresonanca ni namenjena eni sami težavi. Spodaj so področja, zaradi katerih ljudje najpogosteje pridejo — vsako s svojim opisom, potekom in poštenim opozorilom, kdaj je pravi naslov zdravnik."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <Stack gap="8">
            <Naslov raven="h2">Najpogostejši razlogi za obisk</Naslov>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap="5">
              {vse.map((t) => (
                <KarticaTerapije key={t.slug} t={t} />
              ))}
            </SimpleGrid>
            {/* Obiskovalec, ki pride sem iz junaka na domači strani, se
                orientira tu — zato je povezava na potek obiska na vrhu
                strani in ne šele na dnu. */}
            <Button
              asChild
              variant="outline"
              colorPalette="hmelj"
              borderRadius="polno"
              alignSelf="flex-start"
            >
              <NextLink href="/kako-poteka">Kako poteka prvi obisk</NextLink>
            </Button>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="10">
            <GlavaSekcije
              oznaka="Poleg naštetega"
              naslov="Obravnavamo tudi"
              uvod="Ta področja nimajo svoje podstrani, so pa del rednega dela. Če vaše težave ni na seznamu, pokličite — v nekaj minutah bova ugotovila, ali je obisk sploh smiseln."
            />
            <SimpleGrid
              columns={{ base: 1, md: 2, lg: 3 }}
              gap={{ base: "8", lg: "10" }}
            >
              {dodatnaPodrocja.map((s) => (
                <Stack key={s.skupina} gap="3">
                  <Naslov raven="h3" fontSize="1.08rem">
                    {s.skupina}
                  </Naslov>
                  <Kljukice postavke={s.postavke} />
                </Stack>
              ))}
            </SimpleGrid>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          {/* Opomba in gumbi spadajo k temu razdelku, zato sta v isti
              sekciji — ne v svoji, kjer je med njima nastala vrzel
              dveh sekcijskih odmikov. */}
          <Stack gap={{ base: "12", lg: "20" }}>
            <SimpleGrid
              columns={{ base: 1, md: 2 }}
              gap={{ base: "8", lg: "16" }}
              alignItems="start"
            >
              <Stack gap="4">
                <GlavaSekcije oznaka="Pošteno" naslov={neprevzemamo.naslov} />
                <Telo>{neprevzemamo.pojasnilo}</Telo>
              </Stack>
              <Stack
                as="ul"
                gap="2.5"
                listStyleType="none"
                mt={ZAMIK_POD_NADNASLOV}
              >
                {neprevzemamo.postavke.map((p) => (
                  <HStack as="li" key={p} align="flex-start" gap="3">
                    <Box
                      aria-hidden="true"
                      flexShrink="0"
                      mt="2.5"
                      w="8px"
                      h="2px"
                      borderRadius="polno"
                      bg="obrobaKrepka"
                    />
                    <Text fontSize="0.97rem" color="tekstMehko">
                      {p}
                    </Text>
                  </HStack>
                ))}
              </Stack>
            </SimpleGrid>

            {/* Samostojen razdelek z naslovom, ne opomba v okvirju —
                vsebina je navodilo, ne stranska pripomba. */}
            <Stack gap="4">
              <Naslov raven="h2">Kako izbrati, kje začeti</Naslov>
              <Telo>
                Če imate več težav hkrati, se ne odločajte vnaprej. Prvi obisk
                se vedno začne s pogovorom in testiranjem — šele iz tega nastane
                načrt obravnav.
              </Telo>
              <Telo>
                Prinesite izvide, ki jih imate, tudi tiste, ki se vam zdijo
                nepomembni. Pogosto se prav iz njih pokaže, kje je smiselno
                začeti.
              </Telo>
              <HStack gap="3" flexWrap="wrap" mt="2">
                {/* Povezava na potek obiska je zdaj na vrhu strani, zato tu
                    ostane samo cenik — primarni cilj te sekcije. */}
                <Button asChild colorPalette="hmelj" borderRadius="polno" px="6">
                  <NextLink href="/cenik">Poglejte cenik</NextLink>
                </Button>
              </HStack>
            </Stack>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Cta />
        </Ovoj>
      </Sekcija>

      <SchemaDrobtine pot={[{ naslov: "Terapije", url: "/terapije/" }]} />
    </>
  );
}
