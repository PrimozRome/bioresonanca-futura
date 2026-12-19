import {
  Box,
  Card,
  HStack,
  Link as ChakraLink,
  SimpleGrid,
  Table,
  Text,
} from "@chakra-ui/react";
import type { Metadata } from "next";
import { Drobtine, NaslovStrani } from "@/components/Deli";
import { IkonaLokacija, IkonaPosta, IkonaTelefon, IkonaUra } from "@/components/Ikone";
import Obrazec from "@/components/Obrazec";
import { Naslov, Ovoj, Sekcija } from "@/components/Osnove";
import { SchemaDrobtine } from "@/components/Schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt in odpiralni čas — Žalec",
  description:
    "Bioresonanca Futura, Šlandrov trg 40, 3310 Žalec. Telefon 051 395 360. Zemljevid, odpiralni čas in kontaktni obrazec. Parkiranje v neposredni bližini.",
  alternates: { canonical: "/kontakt/" },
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

export default function Kontakt() {
  const zemljevid = `https://www.openstreetmap.org/export/embed.html?bbox=${
    site.naslov.lng - 0.006
  }%2C${site.naslov.lat - 0.003}%2C${site.naslov.lng + 0.006}%2C${
    site.naslov.lat + 0.003
  }&layer=mapnik&marker=${site.naslov.lat}%2C${site.naslov.lng}`;

  return (
    <>
      <Drobtine pot={[{ naslov: "Kontakt" }]} />

      <NaslovStrani
        naslov="Kontakt in odpiralni čas"
        uvod="Najhitrejša pot je telefon. Med obravnavo klica ni mogoče sprejeti; pustite sporočilo ali pišite po e-pošti in pokličemo nazaj."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          {/* Mreža 2 × 2: podatki in odpiralni čas zgoraj, obrazec in zemljevid spodaj.
              Kartice v isti vrstici se raztegnejo na enako višino. */}
          <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: "5", lg: "6" }}>
            <Card.Root layerStyle="panel" p={{ base: "6", md: "8" }} gap="4" h="full">
              <Naslov raven="h2" fontSize="1.25rem">
                Podatki
              </Naslov>
              <Box>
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
                  ikona={IkonaPosta}
                  naslov={
                    <ChakraLink href={`mailto:${site.email}`} color="primarna">
                      {site.email}
                    </ChakraLink>
                  }
                  opis="Odgovorimo v enem delovnem dnevu"
                />
                <Vrstica
                  ikona={IkonaLokacija}
                  naslov={`${site.naslov.ulica}, ${site.naslov.posta} ${site.naslov.kraj}`}
                  opis="Parkiranje v neposredni bližini"
                  zadnja
                />
              </Box>
            </Card.Root>

            <Card.Root layerStyle="panel" p={{ base: "6", md: "8" }} gap="4" h="full">
              <HStack gap="2">
                <Box color="hmelj.fg">
                  <IkonaUra width={20} height={20} />
                </Box>
                <Naslov raven="h2" fontSize="1.25rem">
                  Odpiralni čas
                </Naslov>
              </HStack>

              <Table.Root size="sm" variant="line">
                <Table.Body>
                  {site.odpiralniCas.map((d) => (
                    <Table.Row key={d.oznaka} bg="transparent">
                      <Table.Cell borderColor="obroba" color="tekst">
                        {d.oznaka}
                      </Table.Cell>
                      <Table.Cell
                        borderColor="obroba"
                        textAlign="end"
                        fontVariantNumeric="tabular-nums"
                        color="tekstMehko"
                      >
                        {d.od && d.do ? `${d.od} – ${d.do}` : d.opomba}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>

              {/* Namenoma brez okvirja in ikone — pod odpiralnim časom
                  zadošča besedilo. Levi zamik 2 je enak vodoravnemu odmiku
                  celic pri Table size="sm", zato se besedilo poravna z
                  besedilom v tabeli nad njim. */}
              <Box mt="auto" pt="2" pl="2">
                <Text fontSize="0.9rem" color="tekstMehko" maxW="52ch">
                  <Text as="b" display="block" mb="1" color="tekst">
                    Obravnave potekajo po dogovoru
                  </Text>
                  Vsak termin je rezerviran za eno osebo, zato prosimo, da se
                  naročite vnaprej. Brez najave ne moremo zagotoviti, da bo kdo
                  v salonu.
                </Text>
              </Box>
            </Card.Root>

            <Card.Root layerStyle="panel" p={{ base: "6", md: "8" }} gap="4" h="full">
              <Naslov raven="h2" fontSize="1.25rem">
                Pišite nam
              </Naslov>
              <Obrazec vrsta="kontakt" idPredpona="k" />
            </Card.Root>

            <Box
              borderRadius="l"
              overflow="hidden"
              borderWidth="1px"
              borderColor="obroba"
              boxShadow="s1"
              h="full"
              minH="380px"
            >
              <iframe
                title="Zemljevid — Šlandrov trg 40, Žalec"
                src={zemljevid}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  width: "100%",
                  height: "100%",
                  minHeight: 380,
                  border: 0,
                  display: "block",
                }}
              />
            </Box>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <SchemaDrobtine pot={[{ naslov: "Kontakt", url: "/kontakt/" }]} />
    </>
  );
}
