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
  title: "Terapije — področja bioresonančne obravnave",
  description:
    "Področja bioresonančne obravnave v Žalcu: alergije, intolerance na hrano, odvajanje od kajenja, otroci, utrujenost, migrene. Neinvazivno, brez vbodov.",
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
        oznaka="Terapije"
        naslov="Področja bioresonančne obravnave"
        uvod="Spodaj so področja, zaradi katerih obiskovalci najpogosteje pridejo. Vsako ima svoj opis, potek obravnave in navedbo, kdaj je pristojen zdravnik."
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
              uvod="Ta področja nimajo svoje podstrani, so pa del rednega dela. Če vaše težave ni na seznamu, pokličite; po kratkem pogovoru boste izvedeli, ali je obravnava smiselna."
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

      {/* Dva ločena razdelka z lastnima ozadjema. Prej sta bila v isti
          sekciji, ker je med njima pri dveh sekcijskih odmikih nastala
          vrzel; ta pa je bila moteča samo zato, ker sta bila na istem
          ozadju. Ob prehodu barve se isti odmik bere kot meja razdelkov,
          ne kot luknja. Stran tako nadaljuje izmenjavo: kartice (svetlo),
          Obravnavamo tudi (mirno), Česa ne prevzamemo (svetlo),
          Kako izbrati (mirno), poziv k dejanju (svetlo). */}
      <Sekcija ozja>
        <Ovoj>
          <SimpleGrid
            columns={{ base: 1, md: 2 }}
            gap={{ base: "8", lg: "16" }}
            alignItems="start"
          >
            <Stack gap="4">
              <GlavaSekcije oznaka="Omejitve" naslov={neprevzemamo.naslov} />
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
        </Ovoj>
      </Sekcija>

      <Sekcija ozja mirna>
        <Ovoj>
          <Stack gap="4" maxW="760px">
            <GlavaSekcije oznaka="Pred prvim obiskom" naslov="Kako izbrati, kje začeti" />
            <Telo>
              Pri več hkratnih težavah izbira področja vnaprej ni potrebna.
              Prvi obisk se začne s pogovorom in testiranjem; načrt obravnav
              nastane šele na podlagi ugotovitev.
            </Telo>
            <Telo>
              S seboj prinesite zdravniške izvide, ki jih imate, tudi starejše
              — pogosto so izhodišče za odločitev, kje začeti.
            </Telo>
            <HStack gap="3" flexWrap="wrap" mt="2">
              {/* Povezava na potek obiska je na vrhu strani, zato tu ostane
                  samo cenik — primarni cilj tega razdelka. */}
              <Button asChild colorPalette="hmelj" borderRadius="polno" px="6">
                <NextLink href="/cenik">Poglejte cenik</NextLink>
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

      <SchemaDrobtine pot={[{ naslov: "Terapije", url: "/terapije/" }]} />
    </>
  );
}
