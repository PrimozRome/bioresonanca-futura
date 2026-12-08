import { Box, Button, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import {
  Cta,
  Drobtine,
  Faq,
  Kartica,
  NaslovStrani,
  Obvestilo,
  Znacka,
} from "@/components/Deli";
import { ikone } from "@/components/Ikone";
import { Kljukice, Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import { SchemaDrobtine, SchemaFaq, SchemaStoritev } from "@/components/Schema";
import { cenaPrvegaObiska, faq, terapije } from "@/lib/vsebina";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return terapije.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = terapije.find((x) => x.slug === slug);
  if (!t) return {};
  return {
    title: { absolute: `${t.seoNaslov} | Bioresonanca Futura` },
    description: t.seoOpis,
    alternates: { canonical: `/terapije/${t.slug}/` },
    openGraph: {
      title: t.seoNaslov,
      description: t.seoOpis,
      url: `/terapije/${t.slug}/`,
      type: "article",
    },
  };
}

export default async function Terapija({ params }: Props) {
  const { slug } = await params;
  const t = terapije.find((x) => x.slug === slug);
  if (!t) notFound();

  const Ikona = ikone[t.ikona];
  const sorodne = terapije.filter((x) => x.slug !== t.slug).slice(0, 3);
  const splosna = faq.filter((v) =>
    [
      "Ali je bioresonanca boleča?",
      "Koliko obiskov potrebujem?",
      "Ali bioresonanca nadomesti obisk pri zdravniku?",
    ].includes(v.vprasanje),
  );
  // Vprašanja, značilna za to težavo, pridejo prva; splošna za njimi.
  const vsaVprasanja = [...t.faq, ...splosna];

  return (
    <>
      <Drobtine pot={[{ naslov: "Terapije", url: "/terapije" }, { naslov: t.naslov }]} />

      <NaslovStrani
        oznaka="Terapija"
        naslov={t.naslov}
        uvod={t.uvod[0]}
        otroci={
          <HStack gap="2" flexWrap="wrap">
            <Znacka vrsta="voda">{t.trajanje}</Znacka>
            <Znacka>Brez vbodov</Znacka>
            <Znacka vrsta="nevtralna">BICOM Optima</Znacka>
          </HStack>
        }
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="5">
              <Box color="hmelj.fg">
                <Ikona width={44} height={44} />
              </Box>
              {t.uvod.slice(1).map((p) => (
                <Telo key={p}>{p}</Telo>
              ))}

              <Naslov raven="h2" mt="4">
                Kaj naredimo
              </Naslov>
              <Kljukice postavke={[...t.potek]} />
            </Stack>

            <Stack gap="5">
              <Kartica>
                <Naslov raven="h3">Zaradi česa ljudje pridejo</Naslov>
                <Kljukice postavke={[...t.znaki]} mt="3" />
              </Kartica>

              <Obvestilo naslov="Kdaj k zdravniku, ne k nam" vrsta="opozorilo">
                {t.opozorilo}
              </Obvestilo>

              <Kartica>
                <Naslov raven="h3">Trajanje in cena</Naslov>
                <Text fontSize="0.95rem" color="tekstMehko">
                  Obravnava traja {t.trajanje}. Prvi obisk vključuje pogovor,
                  testiranje in prvo terapijo.
                </Text>
                <Box
                  mt="3"
                  pt="4"
                  borderTopWidth="1px"
                  borderColor="obroba"
                  w="full"
                >
                  <HStack justify="space-between" align="baseline" gap="3" flexWrap="wrap">
                    <Text fontSize="0.95rem" color="tekstMehko">
                      Prvi obisk z diagnostiko
                    </Text>
                    <Text textStyle="cena" color="poudarek">
                      {cenaPrvegaObiska}
                    </Text>
                  </HStack>
                  <Button
                    asChild
                    colorPalette="hmelj"
                    borderRadius="polno"
                    w="full"
                    mt="3"
                  >
                    <NextLink href="/cenik">Celoten cenik</NextLink>
                  </Button>
                </Box>
              </Kartica>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="8">
            <Naslov raven="h2">Pogosta vprašanja — {t.naslov.toLowerCase()}</Naslov>
            <Faq vprasanja={vsaVprasanja} />
            <HStack gap="3" flexWrap="wrap">
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/pogosta-vprasanja">Vsa vprašanja</NextLink>
              </Button>
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/o-terapevtki">Kdo izvaja obravnave</NextLink>
              </Button>
            </HStack>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Stack gap="8">
            <Naslov raven="h2">Druga področja obravnave</Naslov>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap="5">
              {sorodne.map((s) => {
                const IkonaS = ikone[s.ikona];
                return (
                  <Kartica key={s.slug} pot={`/terapije/${s.slug}`}>
                    <Box color="hmelj.fg" mb="1">
                      <IkonaS width={36} height={36} />
                    </Box>
                    <Naslov raven="h3" fontSize="1.16rem">
                      {s.naslov}
                    </Naslov>
                    <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.55">
                      {s.kratko}
                    </Text>
                  </Kartica>
                );
              })}
            </SimpleGrid>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Cta naslov="Naročite se na obravnavo" />
        </Ovoj>
      </Sekcija>

      <SchemaStoritev naslov={t.naslov} opis={t.kratko} url={`/terapije/${t.slug}/`} />
      <SchemaFaq vprasanja={vsaVprasanja} />
      <SchemaDrobtine
        pot={[
          { naslov: "Terapije", url: "/terapije/" },
          { naslov: t.naslov, url: `/terapije/${t.slug}/` },
        ]}
      />
    </>
  );
}
