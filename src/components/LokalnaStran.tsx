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
import NextLink from "next/link";
import { Cta, Drobtine, Faq, Kartica, NaslovStrani, Obvestilo, Znacka } from "./Deli";
import { ikone, IkonaLokacija, IkonaCena, IkonaTelefon, IkonaUra } from "./Ikone";
import {
  GlavaSekcije,
  Kljukice,
  Koraki,
  Naslov,
  Ovoj,
  Sekcija,
  Telo,
  Tiho,
} from "./Osnove";
import { SchemaDrobtine, SchemaFaq } from "./Schema";
import type { Lokacija } from "@/lib/lokacije";
import { site } from "@/lib/site";
import { cenaPrvegaObiska } from "@/lib/vsebina";
import { terapije } from "@/lib/vsebina";

export default function LokalnaStran({ l }: { l: Lokacija }) {
  const izbrane = terapije.filter((t) => t.skupina === "pogosto").slice(0, 4);

  return (
    <>
      <Drobtine pot={[{ naslov: `Bioresonanca ${l.kraj}` }]} />

      <NaslovStrani
        oznaka={`${l.vozna} ${l.izKraja}`}
        naslov={l.naslovStrani}
        uvod={l.uvod[0]}
        otroci={
          <HStack gap="2" flexWrap="wrap">
            <Znacka vrsta="voda">{l.razdalja}</Znacka>
            <Znacka>{l.vozna} vožnje</Znacka>
            <Znacka vrsta="obris">Parkiranje ob salonu</Znacka>
          </HStack>
        }
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="5">
              {l.uvod.slice(1).map((p) => (
                <Telo key={p}>{p}</Telo>
              ))}

              <Naslov raven="h2" mt="4">
                Kako do nas {l.izKraja}
              </Naslov>
              <Koraki koraki={l.poti.map((p) => ({ naslov: p.ime, besedilo: p.opis }))} />

              <Tiho mt="3">Na isti poti so tudi {l.okolica.join(", ")}.</Tiho>
            </Stack>

            <Card.Root as="aside" layerStyle="panel" p={{ base: "6", md: "8" }} gap="4">
              <Naslov raven="h2" fontSize="1.25rem">
                Salon
              </Naslov>
              <Stack gap="0">
                <HStack align="flex-start" gap="3" py="3" borderBottomWidth="1px" borderColor="obroba">
                  <Box color="hmelj.fg" flexShrink="0" mt="1">
                    <IkonaLokacija width={21} height={21} />
                  </Box>
                  <Box>
                    <Text fontWeight="700" fontSize="0.97rem">
                      {site.naslov.ulica}, {site.naslov.posta} {site.naslov.kraj}
                    </Text>
                    <Text fontSize="0.9rem" color="tekstMehko">
                      {l.razdalja} {l.izKraja}, približno {l.vozna} vožnje
                    </Text>
                  </Box>
                </HStack>

                <HStack align="flex-start" gap="3" py="3" borderBottomWidth="1px" borderColor="obroba">
                  <Box color="hmelj.fg" flexShrink="0" mt="1">
                    <IkonaUra width={21} height={21} />
                  </Box>
                  <Box>
                    <Text fontWeight="700" fontSize="0.97rem">
                      Odpiralni čas
                    </Text>
                    <Text fontSize="0.9rem" color="tekstMehko">
                      {site.odpiralniCasKratko}
                    </Text>
                  </Box>
                </HStack>

                <HStack align="flex-start" gap="3" py="3">
                  <Box color="hmelj.fg" flexShrink="0" mt="1">
                    <IkonaCena width={21} height={21} />
                  </Box>
                  <Box>
                    <Text fontWeight="700" fontSize="0.97rem">
                      <ChakraLink asChild color="primarna">
                        <NextLink href="/cenik">Prvi obisk {cenaPrvegaObiska}</NextLink>
                      </ChakraLink>
                    </Text>
                    <Text fontSize="0.9rem" color="tekstMehko">
                      Celoten cenik obravnav
                    </Text>
                  </Box>
                </HStack>

                <HStack align="flex-start" gap="3" py="3">
                  <Box color="hmelj.fg" flexShrink="0" mt="1">
                    <IkonaTelefon width={21} height={21} />
                  </Box>
                  <Box>
                    <Text fontWeight="700" fontSize="0.97rem">
                      <ChakraLink href={site.telefonHref} color="primarna">
                        {site.telefon}
                      </ChakraLink>
                    </Text>
                    <Text fontSize="0.9rem" color="tekstMehko">
                      Naročanje in vprašanja
                    </Text>
                  </Box>
                </HStack>
              </Stack>
              <Button asChild colorPalette="hmelj" borderRadius="polno" mt="2">
                <NextLink href="/narocanje">Naročite se</NextLink>
              </Button>
            </Card.Root>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="4">
              <GlavaSekcije oznaka="Zakaj pridejo" naslov={`Najpogostejši razlogi ${l.izKraja}`} />
              <Telo>
                To so težave, s katerimi k nam najpogosteje prihajajo obiskovalci{" "}
                {l.izKraja} in okolice. Seznam ni omejitev — če vaše težave ni
                med njimi, pokličite in v nekaj minutah bova ugotovila, ali je
                obisk smiseln.
              </Telo>
            </Stack>
            <Kljukice postavke={[...l.razlogi]} />
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Stack gap="8">
            <Naslov raven="h2">Obravnave, ki jih izvajamo</Naslov>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="5">
              {izbrane.map((t) => {
                const Ikona = ikone[t.ikona];
                return (
                  <Kartica key={t.slug} pot={`/terapije/${t.slug}`}>
                    <Box color="hmelj.fg" mb="1">
                      <Ikona width={36} height={36} />
                    </Box>
                    <Naslov raven="h3" fontSize="1.1rem">
                      {t.naslov}
                    </Naslov>
                    <Text fontSize="0.92rem" color="tekstMehko" lineHeight="1.5">
                      {t.kratko}
                    </Text>
                  </Kartica>
                );
              })}
            </SimpleGrid>
            <Button
              asChild
              variant="outline"
              colorPalette="hmelj"
              borderRadius="polno"
              alignSelf="flex-start"
            >
              <NextLink href="/terapije">Vsa področja obravnave</NextLink>
            </Button>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Stack gap="8">
            <Naslov raven="h2">Vprašanja obiskovalcev {l.izKraja}</Naslov>
            <Faq vprasanja={[...l.faq]} />
            <Obvestilo naslov="Bioresonanca je dopolnilna metoda" vrsta="opozorilo">
              Obravnava ne nadomešča obiska pri zdravniku, ne predstavlja
              medicinske diagnoze in ni razlog za opustitev predpisane terapije.
            </Obvestilo>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Cta
            naslov={`Do nas je ${l.vozna} vožnje`}
            besedilo="Pokličite in povejte, kaj vas teži. Povem vam ceno in ali je obisk sploh smiseln — preden se peljete."
          />
        </Ovoj>
      </Sekcija>

      <SchemaFaq vprasanja={[...l.faq]} />
      <SchemaDrobtine pot={[{ naslov: `Bioresonanca ${l.kraj}`, url: `/${l.slug}/` }]} />
    </>
  );
}
