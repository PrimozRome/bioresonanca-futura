import { Box, Card, HStack, Link as ChakraLink, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Todo } from "./Deli";
import { GlavaSekcije, Ovoj, Sekcija } from "./Osnove";
import { site } from "@/lib/site";
import { mnenja } from "@/lib/vsebina";

/**
 * Mnenja z javnega profila na Googlu.
 *
 * Namenoma BREZ sheme Review/AggregateRating — Google prepoveduje
 * samopostrežna mnenja in povzemanje ocen z drugih strani. Podrobneje
 * v komentarju nad `mnenja` v src/lib/vsebina.ts.
 */

function Narekovaj() {
  return (
    <Box aria-hidden="true" color="hmelj.emphasized" lineHeight="1" mb="-2">
      <svg width="30" height="24" viewBox="0 0 30 24" fill="currentColor">
        <path d="M0 24V13.6C0 9.5 1 6.3 3 4 5 1.6 7.9.3 11.6 0v4.9c-1.9.3-3.3 1-4.2 2.2-.9 1.1-1.3 2.6-1.3 4.4h5.5V24H0Zm18.4 0V13.6c0-4.1 1-7.3 3-9.6C23.4 1.6 26.3.3 30 0v4.9c-1.9.3-3.3 1-4.2 2.2-.9 1.1-1.3 2.6-1.3 4.4H30V24H18.4Z" />
      </svg>
    </Box>
  );
}

export default function Mnenja({ mirna = true }: { mirna?: boolean }) {
  // Povezava vodi naravnost na seznam mnenj, ne na profil kraja.
  const profil = site.socialna.googleMnenja || site.socialna.googleBusiness;

  return (
    <Sekcija mirna={mirna}>
      <Ovoj>
        <Stack gap="8">
          <GlavaSekcije
            oznaka="Mnenja"
            naslov="Kaj pravijo obiskovalci"
            uvod="Najpogosteje omenjajo čas, ki si ga terapevtka vzame za pogovor, celosten pristop in občutek, da so slišani."
          />

          <SimpleGrid columns={{ base: 1, md: 3 }} gap="5" alignItems="stretch">
            {mnenja.map((m) => (
              <Card.Root key={m.avtor} layerStyle="kartica" p="6" gap="3" h="full">
                <Narekovaj />
                <Text
                  as="blockquote"
                  fontSize="0.97rem"
                  lineHeight="1.6"
                  color="tekst"
                  flex="1"
                >
                  {m.besedilo}
                </Text>
                <HStack
                  gap="2"
                  pt="3"
                  mt="auto"
                  borderTopWidth="1px"
                  borderColor="obroba"
                  flexWrap="wrap"
                >
                  <Text fontWeight="700" fontSize="0.92rem">
                    {m.avtor}
                  </Text>
                  <Text fontSize="0.85rem" color="tekstTiho">
                    · Google, {m.leto}
                  </Text>
                </HStack>
              </Card.Root>
            ))}
          </SimpleGrid>

          {profil ? (
            <Text fontSize="0.9rem" color="tekstMehko">
              {/* Izvor in podatek, da gre za izbor, ostaneta zapisana:
                  ZVPot-1 od ponudnika, ki objavlja mnenja potrošnikov,
                  zahteva podatek o tem, od kod so in ali so preverjena.
                  Povedano je enkrat in mimogrede, ne kot opravičilo. */}
              Izbor z našega profila na Googlu, kjer so objavljena{" "}
              <ChakraLink
                href={profil}
                color="primarna"
                rel="noopener"
                target="_blank"
              >
                vsa mnenja
              </ChakraLink>
              .
            </Text>
          ) : (
            <Todo>
              Manjka povezava na <b>profil Google Business</b>. Vpišite jo v{" "}
              <code>src/lib/site.ts</code> pod <code>socialna.googleBusiness</code>.
              Brez nje obiskovalec ne more preveriti, da so mnenja resnična — in
              prav tam se pokažejo zvezdice, ki jih na svoji strani ne smemo
              označevati sami.
              <br />
              <br />
              Preverite tudi <b>letnice</b> mnenj — izpeljane so iz zapisa
              „pred 2 letoma" in so približne.
            </Todo>
          )}
        </Stack>
      </Ovoj>
    </Sekcija>
  );
}
