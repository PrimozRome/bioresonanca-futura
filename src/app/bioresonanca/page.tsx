import { Box, HStack, Link as ChakraLink, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Cta, Drobtine, Kartica, NaslovStrani, Znacka } from "@/components/Deli";
import { GlavaSekcije, Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import { SchemaDrobtine } from "@/components/Schema";
import ShemaSignala from "@/components/ShemaSignala";
import { site } from "@/lib/site";
import { clanki, kajNi } from "@/lib/vsebina";

export const metadata: Metadata = {
  title: "Kaj je bioresonanca in kako deluje",
  description:
    "Razlaga bioresonance v razumljivem jeziku: kaj naprava BICOM počne, kaj meri, za koga je smiselna in česa metoda ne more. Brez obljub.",
  alternates: { canonical: "/bioresonanca/" },
};

export default function Bioresonanca() {
  return (
    <>
      <Drobtine pot={[{ naslov: "Bioresonanca" }]} />

      <NaslovStrani
        tesno
        oznaka="Razlaga metode"
        naslov="Kaj je bioresonanca"
        uvod="Bioresonanca je postopek, pri katerem se z elektrodami zajamejo šibki elektromagnetni signali telesa, naprava pa jih spremeni in vrne nazaj. Spodaj je razloženo, kaj to pomeni v praksi."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <Stack gap="4" maxW="ozko">
            <Telo>
              Izhodišče metode je zamisel, da vsaka snov v telesu — tudi tista,
              ki ga obremenjuje — oddaja značilno nihanje in da spremenjen
              signal telo spodbudi k odzivu. Metoda se je začela razvijati v
              sedemdesetih letih prejšnjega stoletja v Nemčiji.
            </Telo>

            {/* Natančno ujemanje s poizvedbo "kako deluje bioresonanca"
                (20 iskanj/mes, težavnost 0 po Semrush, baza SI). */}
            <Naslov raven="h2" mt="6">
              Kako bioresonanca deluje
            </Naslov>
            <Telo>
              S prevodnimi elektrodami se zajame signal z obravnavanega dela
              telesa. Signal potuje po kablu v napravo, ki ga glede na cilj
              obravnave oslabi, okrepi ali obrne. Elektromagnetni separator
              lahko iz signala izloči posamezne dele.
            </Telo>
            <Telo>
              Tako spremenjen signal se po drugem kablu vrne v elektrodo, ki je
              običajno nameščena na hrbtu. Zamisel je, da telo ta dražljaj
              sprejme in se nanj odzove.
            </Telo>
          </Stack>

          {/* Shema sme biti širša od besedila: pri 780 px bi bile tri kartice
              po 240 px, kar je za opis preozko. */}
          <Box mt={{ base: "8", lg: "10" }}>
            <ShemaSignala />
          </Box>

          <Stack gap="4" maxW="ozko" mt={{ base: "10", lg: "14" }}>
            <Naslov raven="h2">
              Kaj se meri pri testiranju
            </Naslov>
            <Telo>
              Pri testiranju se preverja, kako se telo odzove na različne
              vzorce — na primer na posamezna živila, alergene ali obremenitve
              iz okolja. Iz teh odzivov nastane slika, na podlagi katere se
              sestavi načrt obravnav.
            </Telo>
            <Telo>
              Gre za zapis odzivov, izmerjenih med obravnavo. Ni laboratorijski
              izvid in ni medicinska diagnoza.
            </Telo>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije
              oznaka="Status metode"
              naslov="Obseg in omejitve metode"
              uvod="Bioresonanca ni del uradne medicine in nima obsega kliničnih dokazov, kakršnega imajo uveljavljene medicinske metode. Obstajajo posamezne študije in izkušnje iz prakse; za znanstveno potrjeno zdravljenje metoda ne velja."
            />
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="5">
              {kajNi.map((k) => (
                <Kartica key={k.naslov}>
                  <Naslov raven="h3" fontSize="1.12rem">
                    {k.naslov}
                  </Naslov>
                  <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.55">
                    {k.besedilo}
                  </Text>
                </Kartica>
              ))}
            </SimpleGrid>
            <Telo>
              Metodo pri nas izvaja{" "}
              <ChakraLink asChild color="primarna">
                <NextLink href="/o-terapevtki">{site.terapevtka}</NextLink>
              </ChakraLink>
              , ki ima za delo z napravo {site.aparat} certifikat, ki ga izdaja{" "}
              {site.certifikat.izdajatelj}, in licenco za zdravilsko dejavnost.
            </Telo>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije
              oznaka="Članki"
              naslov="Preberite več"
              uvod="Podrobneje o posameznih temah."
            />
            <SimpleGrid columns={{ base: 1, md: 2 }} gap="5">
              {clanki.map((c) => (
                <Kartica key={c.slug} pot={`/bioresonanca/${c.slug}`}>
                  <Naslov raven="h3" fontSize="1.16rem">
                    {c.naslov}
                  </Naslov>
                  <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.55">
                    {c.opis}
                  </Text>
                  <HStack justify="space-between" gap="3" mt="auto" pt="3" flexWrap="wrap">
                    <Znacka vrsta="obris">{c.branje} branja</Znacka>
                    <Text fontWeight="700" fontSize="0.92rem" color="hmelj.fg">
                      Preberite →
                    </Text>
                  </HStack>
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

      <SchemaDrobtine pot={[{ naslov: "Bioresonanca", url: "/bioresonanca/" }]} />
    </>
  );
}
