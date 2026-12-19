import { Button, HStack, Stack } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Cta, Drobtine, Faq, NaslovStrani } from "@/components/Deli";
import { Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import { SchemaDrobtine, SchemaFaq } from "@/components/Schema";
import { faq } from "@/lib/vsebina";

export const metadata: Metadata = {
  title: "Pogosta vprašanja o bioresonanci",
  description:
    "Ali je bioresonanca boleča, koliko obiskov potrebujem, je primerna za otroke, ali nadomesti zdravnika. Odgovori na najpogostejša vprašanja.",
  alternates: { canonical: "/pogosta-vprasanja/" },
};

export default function PogostaVprasanja() {
  return (
    <>
      <Drobtine pot={[{ naslov: "Pogosta vprašanja" }]} />

      <NaslovStrani
        oznaka="Odgovori"
        naslov="Pogosta vprašanja"
        uvod="Najpogostejša vprašanja o poteku obravnave, trajanju, ceni in omejitvah metode."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <Stack maxW="820px">
            <Faq vprasanja={faq} odprtoPrvo={false} />
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Stack gap="4" maxW="820px">
            <Naslov raven="h2">Vprašanja ni na seznamu?</Naslov>
            <Telo>
              Pokličite ali pišite po e-pošti. Odgovor dobite tudi v primeru,
              ko se izkaže, da obravnava za vaš primer ni smiselna.
            </Telo>
            <HStack gap="3" flexWrap="wrap" mt="2">
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/kontakt">Kontakt</NextLink>
              </Button>
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/kako-poteka">Kako poteka obisk</NextLink>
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

      <SchemaFaq />
      <SchemaDrobtine pot={[{ naslov: "Pogosta vprašanja", url: "/pogosta-vprasanja/" }]} />
    </>
  );
}
