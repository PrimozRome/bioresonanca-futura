import {
  Box,
  Button,
  Card,
  Grid,
  HStack,
  IconButton,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { Metadata } from "next";
import { Drobtine, NaslovStrani, Obvestilo, Todo } from "@/components/Deli";
import { IkonaTelefon } from "@/components/Ikone";
import Obrazec from "@/components/Obrazec";
import { Naslov, Ovoj, Sekcija } from "@/components/Osnove";
import { SchemaDrobtine } from "@/components/Schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Naročanje na bioresonanco — Žalec, Celje, Velenje",
  description:
    "Naročite se na bioresonančno obravnavo v Žalcu. Izberite termin ali pokličite na 051 395 360. Prvi obisk traja od ene do poldrugo uro.",
  alternates: { canonical: "/narocanje/" },
};

// Prikazni koledar (mockup). Podatki so izmišljeni in služijo samo oblikovanju.
const dnevi = ["Pon", "Tor", "Sre", "Čet", "Pet", "Sob", "Ned"];
const prostiDnevi = [16, 17, 18, 22, 23, 24, 25, 29, 30];
const zasedeniDnevi = [15, 19, 26];
const termini = ["09:00", "10:30", "12:00", "14:30", "16:00", "17:30"];
const zamik = 1; // september 2026 se začne v torek
const steviloDni = 30;

function Legenda({ barva, obroba, besedilo }: { barva: string; obroba?: string; besedilo: string }) {
  return (
    <HStack gap="2">
      <Box
        w="13px"
        h="13px"
        borderRadius="3px"
        bg={barva}
        borderWidth={obroba ? "1px" : undefined}
        borderColor={obroba}
      />
      <Text fontSize="0.82rem" color="tekstTiho">
        {besedilo}
      </Text>
    </HStack>
  );
}

export default function Narocanje() {
  return (
    <>
      <Drobtine pot={[{ naslov: "Naročanje" }]} />

      <NaslovStrani
        oznaka="Rezervacija termina"
        naslov="Naročite se na obravnavo"
        uvod="Izberite dan in uro, ki vam ustreza, ali pa preprosto pokličite. Prvi obisk traja od ene do poldrugo uro, nadaljnje obravnave pol ure."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="5">
              <Todo>
                Koledar je zaenkrat samo oblikovni prikaz — termini niso
                resnični in rezervacija ne deluje. Priporočeni ponudniki za
                pravo rezervacijo: <b>Reservio</b>, <b>Bookla</b> ali{" "}
                <b>Calendly</b>. Vsi trije ponujajo brezplačen začetni paket in
                vgradnjo prek iframe, terapevtka pa termine upravlja iz svojega
                koledarja.
              </Todo>

              <Card.Root layerStyle="kartica" p="6" gap="4">
                <HStack justify="space-between" gap="3">
                  <Text fontFamily="heading" fontWeight="600" fontSize="1.1rem">
                    September 2026
                  </Text>
                  <HStack gap="2">
                    <IconButton
                      aria-label="Prejšnji mesec"
                      variant="outline"
                      size="sm"
                      borderRadius="polno"
                      borderColor="obrobaKrepka"
                    >
                      ←
                    </IconButton>
                    <IconButton
                      aria-label="Naslednji mesec"
                      variant="outline"
                      size="sm"
                      borderRadius="polno"
                      borderColor="obrobaKrepka"
                    >
                      →
                    </IconButton>
                  </HStack>
                </HStack>

                <Grid templateColumns="repeat(7, 1fr)" gap="1.5">
                  {dnevi.map((d) => (
                    <Text
                      key={d}
                      textAlign="center"
                      fontSize="0.72rem"
                      fontWeight="700"
                      color="tekstTiho"
                      textTransform="uppercase"
                      letterSpacing="0.05em"
                      pb="1"
                    >
                      {d}
                    </Text>
                  ))}

                  {Array.from({ length: zamik }).map((_, i) => (
                    <Box key={`prazno-${i}`} />
                  ))}

                  {Array.from({ length: steviloDni }).map((_, i) => {
                    const dan = i + 1;
                    const izbran = dan === 17;
                    const prost = prostiDnevi.includes(dan);
                    const zaseden = zasedeniDnevi.includes(dan);

                    return (
                      <Box
                        key={dan}
                        aspectRatio="1"
                        display="grid"
                        placeItems="center"
                        borderRadius="s"
                        fontSize="0.92rem"
                        fontVariantNumeric="tabular-nums"
                        borderWidth="1px"
                        cursor={prost || izbran ? "pointer" : undefined}
                        textDecoration={zaseden ? "line-through" : undefined}
                        {...(izbran
                          ? { bg: "hmelj.solid", color: "hmelj.contrast", borderColor: "hmelj.solid", fontWeight: "700" }
                          : prost
                            ? {
                                bg: "hmelj.muted",
                                color: "hmelj.fg",
                                borderColor: "hmelj.emphasized",
                                fontWeight: "700",
                                _hover: { bg: "hmelj.emphasized" },
                              }
                            : zaseden
                              ? { color: "obrobaKrepka", borderColor: "transparent" }
                              : { color: "tekstMehko", borderColor: "transparent" })}
                      >
                        {dan}
                      </Box>
                    );
                  })}
                </Grid>

                <HStack gap="4" flexWrap="wrap">
                  <Legenda barva="hmelj.muted" obroba="hmelj.emphasized" besedilo="Prosti termini" />
                  <Legenda barva="hmelj.solid" besedilo="Izbrani dan" />
                  <Legenda barva="ploskevTiha" besedilo="Zasedeno" />
                </HStack>

                <Box mt="2">
                  <Text fontWeight="700" mb="2">
                    Prosti termini — četrtek, 17. september
                  </Text>
                  <HStack gap="2" flexWrap="wrap">
                    {termini.map((t) => (
                      <Button
                        key={t}
                        variant="outline"
                        colorPalette="hmelj"
                        borderRadius="polno"
                        size="sm"
                        fontVariantNumeric="tabular-nums"
                      >
                        {t}
                      </Button>
                    ))}
                  </HStack>
                </Box>
              </Card.Root>
            </Stack>

            <Stack gap="5">
              <Card.Root layerStyle="panel" p={{ base: "6", md: "8" }} gap="4">
                <Naslov raven="h2" fontSize="1.25rem">
                  Vaši podatki
                </Naslov>
                <Obrazec vrsta="narocanje" idPredpona="n" />
              </Card.Root>

              <Obvestilo naslov="Raje po telefonu?">
                Pokličite na <b>{site.telefon}</b> in se dogovoriva v nekaj
                minutah. Če se ne oglasim, sem sredi obravnave — pustite
                sporočilo in pokličem nazaj.
              </Obvestilo>

              <Obvestilo naslov="Pred prvim obiskom" vrsta="jantar">
                Povejte nam, če ste noseči, imate srčni spodbujevalnik ali drug
                vsajen elektronski pripomoček, ali imate epilepsijo. V teh
                primerih obravnave ne izvajamo oziroma je potreben predhoden
                posvet z zdravnikom.
              </Obvestilo>

              <Button asChild colorPalette="hmelj" size="lg" borderRadius="polno" w="full">
                <a href={site.telefonHref}>
                  <IkonaTelefon width={19} height={19} />
                  {site.telefon}
                </a>
              </Button>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <SchemaDrobtine pot={[{ naslov: "Naročanje", url: "/narocanje/" }]} />
    </>
  );
}
