import { Box, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta, Drobtine, Kartica, NaslovStrani, Znacka } from "@/components/Deli";
import { Naslov, Ovoj, Sekcija, Telo, Tiho } from "@/components/Osnove";
import { SchemaClanek, SchemaDrobtine } from "@/components/Schema";
import { clanki } from "@/lib/vsebina";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clanki.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = clanki.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: c.naslov,
    description: c.opis,
    alternates: { canonical: `/bioresonanca/${c.slug}/` },
    openGraph: {
      title: c.naslov,
      description: c.opis,
      type: "article",
      publishedTime: c.datum,
      url: `/bioresonanca/${c.slug}/`,
    },
  };
}

export default async function Clanek({ params }: Props) {
  const { slug } = await params;
  const c = clanki.find((x) => x.slug === slug);
  if (!c) notFound();

  const drugi = clanki.filter((x) => x.slug !== c.slug).slice(0, 3);
  const datum = new Date(c.datum).toLocaleDateString("sl-SI", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <Drobtine
        pot={[{ naslov: "Bioresonanca", url: "/bioresonanca" }, { naslov: c.naslov }]}
      />

      <NaslovStrani
        tesno
        oznaka="Članek"
        naslov={c.naslov}
        uvod={c.opis}
        otroci={
          <HStack gap="2" flexWrap="wrap">
            <Znacka vrsta="obris">{datum}</Znacka>
            <Znacka vrsta="voda">{c.branje} branja</Znacka>
          </HStack>
        }
      />

      <Box as="article">
        <Sekcija ozja pt="0">
          <Ovoj>
            <Stack gap="4" maxW="ozko">
              {c.odstavki.map((o, i) => (
                <Stack key={o.naslov ?? i} gap="4">
                  {o.naslov ? (
                    <Naslov raven="h2" mt="6">
                      {o.naslov}
                    </Naslov>
                  ) : null}
                  {o.besedilo.map((b) => (
                    <Telo key={b}>{b}</Telo>
                  ))}
                </Stack>
              ))}

              <Tiho mt="10" pt="6" borderTopWidth="1px" borderColor="obroba">
                Besedilo je informativne narave. Bioresonanca je dopolnilna
                metoda, ki ne nadomešča obiska pri zdravniku in ne predstavlja
                medicinske diagnoze. Predpisane terapije ne opuščajte brez
                posveta z zdravnikom.
              </Tiho>
            </Stack>
          </Ovoj>
        </Sekcija>
      </Box>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="8">
            <Naslov raven="h2">Drugi članki</Naslov>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap="5">
              {drugi.map((d) => (
                <Kartica key={d.slug} pot={`/bioresonanca/${d.slug}`}>
                  <Naslov raven="h3" fontSize="1.12rem">
                    {d.naslov}
                  </Naslov>
                  <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.55">
                    {d.opis}
                  </Text>
                </Kartica>
              ))}
            </SimpleGrid>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Cta />
        </Ovoj>
      </Sekcija>

      <SchemaClanek
        naslov={c.naslov}
        opis={c.opis}
        datum={c.datum}
        url={`/bioresonanca/${c.slug}/`}
      />
      <SchemaDrobtine
        pot={[
          { naslov: "Bioresonanca", url: "/bioresonanca/" },
          { naslov: c.naslov, url: `/bioresonanca/${c.slug}/` },
        ]}
      />
    </>
  );
}
