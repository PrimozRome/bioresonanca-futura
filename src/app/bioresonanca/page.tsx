import { HStack, Link as ChakraLink, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Cta, Drobtine, Kartica, NaslovStrani, Obvestilo, Znacka } from "@/components/Deli";
import { GlavaSekcije, Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import { SchemaDrobtine } from "@/components/Schema";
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
              ki ga obremenjuje — oddaja značilno nihanje, in da lahko s
              spremenjenim signalom telo spodbudimo k odzivu. Metoda se je
              začela razvijati v sedemdesetih letih prejšnjega stoletja v
              Nemčiji.
            </Telo>

            <Naslov raven="h2" mt="6">
              Kaj naprava dejansko počne
            </Naslov>
            <Telo>
              S prevodnimi elektrodami se zajame signal z dela telesa, ki ga
              obravnavamo. Signal potuje po kablu v napravo, ki ga glede na cilj
              obravnave oslabi, okrepi ali obrne. Elektromagnetni separator
              lahko iz signala izloči posamezne dele.
            </Telo>
            <Telo>
              Tako spremenjen signal se po drugem kablu vrne v elektrodo, ki je
              običajno nameščena na hrbtu. Zamisel je, da telo ta dražljaj
              sprejme in se nanj odzove. Postopek je neboleč in traja od pet do
              trideset minut.
            </Telo>

            <Naslov raven="h2" mt="6">
              Kaj se meri pri testiranju
            </Naslov>
            <Telo>
              Pri testiranju terapevt s posebnim postopkom preverja, kako se
              telo odzove na različne vzorce — na primer na posamezna živila,
              alergene ali obremenitve iz okolja. Iz teh odzivov nastane slika,
              na podlagi katere se sestavi načrt obravnav.
            </Telo>
            <Telo>
              Pomembno je razumeti, kaj ta slika je in kaj ni: je zapis odzivov,
              izmerjenih med obravnavo. Ni laboratorijski izvid in ni medicinska
              diagnoza.
            </Telo>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap="8">
            <GlavaSekcije
              oznaka="Pošteno"
              naslov="Kar je treba povedati naravnost"
              uvod="Bioresonanca ni del uradne medicine in nima obsega kliničnih dokazov, kakršnega imajo uveljavljene metode. Obstajajo posamezne študije in veliko izkušenj iz prakse, vendar bi bilo nepošteno trditi, da gre za znanstveno potrjeno zdravljenje."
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
            <Obvestilo naslov="Zakaj to pišemo na svojo stran">
              Ker bi radi, da veste, kam prihajate. Če boste imeli po prvem
              pogovoru občutek, da za vašo težavo ta pot ni prava, vam bomo to
              povedali sami — in vam po potrebi predlagali, na koga se obrniti.
            </Obvestilo>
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
              uvod="Podrobneje o posameznih temah — brez žargona in brez obljub."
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
