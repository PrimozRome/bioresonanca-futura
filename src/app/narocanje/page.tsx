import {
  Box,
  Button,
  Card,
  HStack,
  Link as ChakraLink,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Drobtine, NaslovStrani, Obvestilo } from "@/components/Deli";
import { IkonaTelefon } from "@/components/Ikone";
import Obrazec from "@/components/Obrazec";
import { Koraki, Naslov, Ovoj, Sekcija } from "@/components/Osnove";
import { SchemaDrobtine } from "@/components/Schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Naročanje na bioresonanco — Žalec, Celje, Velenje",
  description:
    "Naročite se na bioresonančno obravnavo v Žalcu. Pokličite na 051 395 360 ali pišite — odgovorimo v enem delovnem dnevu. Prvi obisk traja 90 minut.",
  alternates: { canonical: "/narocanje/" },
};

export default function Narocanje() {
  return (
    <>
      <Drobtine pot={[{ naslov: "Naročanje" }]} />

      <NaslovStrani
        oznaka="Rezervacija termina"
        naslov="Naročite se na obravnavo"
        uvod="Naročanje poteka po telefonu ali e-pošti. Prvi obisk traja 90 minut, nadaljnje obravnave 60 minut."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <SimpleGrid
            columns={{ base: 1, lg: 2 }}
            gap={{ base: "10", lg: "16" }}
            alignItems="start"
          >
            <Stack gap="5">
              <Naslov raven="h2" fontSize="1.25rem">
                Kako se naročite
              </Naslov>
              <Koraki
                koraki={[
                  {
                    naslov: "Pokličite ali pišite",
                    besedilo: `Najhitreje je po telefonu na ${site.telefon}. Če se ne oglasim, sem sredi obravnave — pustite sporočilo ali izpolnite obrazec in vas pokličem nazaj.`,
                    otroci: (
                      <Button
                        asChild
                        colorPalette="hmelj"
                        size="lg"
                        borderRadius="polno"
                        alignSelf="flex-start"
                        mt="1"
                      >
                        <a href={site.telefonHref}>
                          <IkonaTelefon width={19} height={19} />
                          {site.telefon}
                        </a>
                      </Button>
                    ),
                  },
                  {
                    naslov: "Povejte, kaj vas teži",
                    besedilo:
                      "V kratkem pogovoru ugotovimo, ali je obravnava za vašo težavo smiselna, in se dogovorimo za termin.",
                  },
                  {
                    naslov: "Dogovoriva se za termin",
                    besedilo:
                      "Delam po dogovoru, en termin naenkrat. Prvi obisk traja 90 minut, nadaljnje obravnave uro.",
                  },
                  {
                    naslov: "Pridete",
                    besedilo:
                      "Prinesite izvide, ki jih imate, tudi tiste, ki se vam zdijo nepomembni, in seznam zdravil ali dopolnil, ki jih jemljete.",
                  },
                ]}
              />

              <Obvestilo naslov="Pred prvim obiskom" vrsta="opozorilo">
                Povejte nam, če ste noseči, imate srčni spodbujevalnik ali drug
                vsajen elektronski pripomoček, ali imate epilepsijo. V teh
                primerih obravnave ne izvajamo oziroma je potreben predhoden
                posvet z zdravnikom.
              </Obvestilo>

              <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.6">
                Obravnavo bo vodila{" "}
                <Text as="strong" color="tekst">
                  {site.terapevtka}
                </Text>
                . Kakšna je njena izobrazba, kje se je usposabljala in katere
                licence ima, piše{" "}
                <ChakraLink asChild color="primarna">
                  <NextLink href="/o-terapevtki">na strani o terapevtki</NextLink>
                </ChakraLink>
                .
              </Text>
            </Stack>

            <Stack gap="5">
              <Card.Root layerStyle="panel" p={{ base: "6", md: "8" }} gap="4">
                <Naslov raven="h2" fontSize="1.25rem">
                  Vaši podatki
                </Naslov>
                <Obrazec vrsta="narocanje" idPredpona="n" />
              </Card.Root>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <SchemaDrobtine pot={[{ naslov: "Naročanje", url: "/narocanje/" }]} />
    </>
  );
}
