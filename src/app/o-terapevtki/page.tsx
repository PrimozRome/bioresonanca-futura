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
import { Cta, Drobtine, NaslovStrani } from "@/components/Deli";
import { GlavaSekcije, Kljukice, Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import { SchemaDrobtine, SchemaOseba } from "@/components/Schema";
import { site, terapevtkaPot } from "@/lib/site";

export const metadata: Metadata = {
  title: "O terapevtki — Dijana Tratnik",
  description:
    "Bioresonančne obravnave v Žalcu izvaja Dijana Tratnik. Kdo vas bo obravnaval, kako delamo in zakaj vam povemo tudi, kadar obisk ni smiseln.",
  alternates: { canonical: "/o-terapevtki/" },
};

function Oseba({ ime, vloga, zadnja }: { ime: string; vloga: string; zadnja?: boolean }) {
  return (
    <Box py="3" borderBottomWidth={zadnja ? undefined : "1px"} borderColor="obroba">
      <Text fontWeight="700" fontSize="0.97rem">
        {ime}
      </Text>
      <Text fontSize="0.9rem" color="tekstMehko">
        {vloga}
      </Text>
    </Box>
  );
}

/** Ena postaja na časovnici. Črta teče po levem robu, pika označuje letnico. */
function Mejnik({
  obdobje,
  naslov,
  opis,
  povezava,
  zadnji,
}: {
  obdobje: string;
  naslov: string;
  opis: string;
  povezava?: { besedilo: string; url: string };
  zadnji?: boolean;
}) {
  return (
    <Box
      position="relative"
      borderLeftWidth="1px"
      borderColor="obroba"
      pl={{ base: "5", sm: "7" }}
      pb={zadnji ? "0" : "7"}
    >
      <Box
        aria-hidden="true"
        position="absolute"
        left="0"
        top="0.3rem"
        transform="translateX(-50%)"
        w="9px"
        h="9px"
        borderRadius="full"
        bg="primarna"
      />
      <Text textStyle="oznaka" color="hmelj.fg">
        {obdobje}
      </Text>
      <Text fontWeight="700" fontSize="1.02rem" mt="1.5">
        {naslov}
      </Text>
      <Text fontSize="0.95rem" color="tekstMehko" lineHeight="1.6" mt="1" maxW="62ch">
        {opis}
      </Text>
      {povezava ? (
        <ChakraLink
          href={povezava.url}
          target="_blank"
          rel="noopener"
          color="primarna"
          fontSize="0.9rem"
          fontWeight="600"
          mt="1.5"
          display="inline-block"
        >
          {povezava.besedilo} ↗
        </ChakraLink>
      ) : null}
    </Box>
  );
}

export default function OTerapevtki() {
  return (
    <>
      <Drobtine pot={[{ naslov: "O terapevtki" }]} />

      <NaslovStrani
        oznaka="Kdo vas bo obravnaval"
        naslov={site.terapevtka}
        uvod="Izobrazba, usposabljanje in dovoljenja terapevtke, ki izvaja obravnave v centru Futura."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="5">
              <Telo>
                Obravnave v centru Futura izvaja{" "}
                <Text as="strong" color="tekst">
                  {site.terapevtka}
                </Text>{" "}
                z napravo {site.aparat}. Za naročanje in sprejem skrbi{" "}
                <Text as="strong" color="tekst">
                  {site.asistentka}
                </Text>
                .
              </Telo>
              <Telo>
                Obravnave potekajo po individualnem dogovoru. Načrt obravnav se
                sestavi za vsak primer posebej, na podlagi uvodnega pogovora in
                testiranja.
              </Telo>

              <Naslov raven="h2" mt="4">
                Izobrazba in usposobljenost
              </Naslov>
              <Telo>
                Dijana Tratnik je po izobrazbi {site.terapevtkaIzobrazba}. Z
                bioresonanco dela od leta {site.terapevtkaOdLeta}, od leta{" "}
                {site.terapevtkaCenterOdLeta} pa vodi lasten center. Doslej je
                opravila več kot {site.terapevtkaSteviloObravnav} obravnav.
                Celotna strokovna pot z letnicami je navedena nižje na strani.
              </Telo>
              <Telo>
                Za opravljanje zdravilske dejavnosti ima veljavno licenco in
                dovoljenje {site.dovoljenje.izdajatelj}. Številki sta navedeni
                spodaj; izvirnika sta na vpogled v salonu.
              </Telo>
              <Telo>
                Za delo z napravo {site.aparat} ima {site.certifikat.naziv} za
                leto {site.certifikat.leto} pod evidenčno številko{" "}
                {site.certifikat.evidencna}. Izdaja ga{" "}
                {site.certifikat.izdajatelj}, ekskluzivni pooblaščenec
                proizvajalca naprave.
              </Telo>

              {/* Prej kartica v desnem stolpcu; naročnica je želela seznam
                  takoj pod besedilom o izobrazbi, kamor vsebinsko sodi. */}
              <Naslov raven="h2" mt="4">
                Dovoljenja in certifikati
              </Naslov>
              <Box>
                <Oseba
                  ime={`Dovoljenje št. ${site.dovoljenje.stevilka}`}
                  vloga={`${site.dovoljenje.izdajatelj}, ${site.dovoljenje.datum}`}
                />
                <Oseba
                  ime={`Licenca št. ${site.licenca.stevilka}`}
                  vloga={`Veljavna od ${site.licenca.veljaOd} do ${site.licenca.veljaDo}`}
                />
                <Oseba
                  ime={`${site.certifikat.naziv} ${site.certifikat.leto}`}
                  vloga={`${site.certifikat.izdajatelj} · evidenčna št. ${site.certifikat.evidencna}`}
                />
                <Oseba ime="Področje" vloga={site.dovoljenje.dejavnost} zadnja />
              </Box>

              {/* Obseg licence, zapisan kot navaden pripis pod seznamom, ne
                  kot opomba v okvirju. Stran na enem mestu izpisuje stevilki
                  odločb Ministrstva za zdravje; brez te vrstice bi bralec
                  lahko sklepal na zdravstveno pooblastilo, ki ga licenca za
                  zdravilsko dejavnost ne daje. */}
              <Text fontSize="0.9rem" color="tekstTiho" lineHeight="1.6" maxW="62ch">
                Licenca in dovoljenje potrjujeta izpolnjevanje predpisanih
                pogojev za bioresonančno metodo po Zakonu o zdravilstvu; ne
                vključujeta postavljanja diagnoz ali zdravljenja bolezni.
              </Text>
            </Stack>

            <Stack gap="5">
              {/* Začasni nadomestek do prejema portreta. Ko fotografija pride:
                  shrani jo kot public/terapevtka.webp (priporočeno 800 × 1000,
                  razmerje 4 : 5, naravna svetloba) in ta blok zamenjaj z
                  <Image src="/terapevtka.webp" alt="Dijana Tratnik" ... />.
                  Črtkana obroba je namenoma — da se nadomestek loči od
                  dokončane vsebine. */}
              <Box
                aspectRatio="4 / 5"
                borderWidth="1px"
                borderStyle="dashed"
                borderColor="obrobaKrepka"
                borderRadius="m"
                bg="ploskevMirna"
                display="flex"
                alignItems="center"
                justifyContent="center"
                textAlign="center"
                px="6"
              >
                <Stack gap="1">
                  <Text fontWeight="700" fontSize="0.95rem" color="tekstMehko">
                    Fotografija terapevtke
                  </Text>
                  <Text fontSize="0.85rem" color="tekstTiho">
                    Nadomestek do prejema portreta
                  </Text>
                </Stack>
              </Box>

              <Card.Root layerStyle="panel" p={{ base: "6", md: "8" }} gap="4">
                <Naslov raven="h2" fontSize="1.25rem">
                  Ekipa
                </Naslov>
                <Box>
                  <Oseba
                    ime={site.terapevtka}
                    vloga={`Terapevtka · obravnave z napravo ${site.aparat}`}
                  />
                  <Oseba ime={site.asistentka} vloga="Asistentka" zadnja />
                </Box>
              </Card.Root>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <Stack gap={{ base: "10", md: "12" }} maxW="760px">
            <GlavaSekcije
              oznaka="Od leta 2003 do danes"
              naslov="Moja strokovna pot"
              uvod={`Z bioresonanco delam od leta ${site.terapevtkaOdLeta}, lasten center vodim od ${site.terapevtkaCenterOdLeta}. Pred tem sem se izobraževala in delala v zdravstvu — ob delu s pacienti sem se naučila poslušati in si vzeti čas za človeka, ki je zaskrbljen. To je ostalo temelj vsakega uvodnega pogovora. Spodaj so po letnicah zbrani izobrazba, delovne izkušnje in pridobljene licence.`}
            />
            {/* Pika je sredinjena na navpični črti, zato bi brez tega
                odmika segala 4,5 px čez levi rob ovoja. Zamik za polovico
                pike poravna njen levi rob z besedilom nad časovnico. */}
            <Stack gap="0" pl="4.5px">
              {terapevtkaPot.map((m, i) => (
                <Mejnik
                  key={m.obdobje + m.naslov}
                  obdobje={m.obdobje}
                  naslov={m.naslov}
                  opis={m.opis}
                  povezava={m.povezava}
                  zadnji={i === terapevtkaPot.length - 1}
                />
              ))}
            </Stack>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija>
        <Ovoj>
          <Stack gap="4" maxW="760px">
            <GlavaSekcije naslov="Način dela" />
            <Telo>
              Na prvem obisku si vzamem čas za pogovor. Zanima me, kaj vas je
              pripeljalo, kaj ste doslej poskusili in kako težava vpliva na
              vsakdan — prvi obisk zato traja 90 minut.
            </Telo>
            <Telo>
              Ljudje pridejo z različnimi pričakovanji in z različnimi
              izkušnjami z dosedanjim zdravljenjem. Vsakemu skušam dati jasno
              sliko tega, kaj sledi in zakaj.
            </Telo>
            <Kljukice
              postavke={[
                "Prvi obisk se začne s pogovorom in anamnezo, ne z napravo.",
                "Načrt obravnav nastane na podlagi uvodnega testiranja.",
                "Če obravnava za posamezno težavo ni smiselna, to povemo pred dogovorom o terminu.",
                "Prehranskih dopolnil ne prodajamo.",
                "Predpisanega zdravljenja ne odsvetujemo.",
                "Cena obravnave je znana pred dogovorom o terminu.",
              ]}
            />
            <HStack gap="3" flexWrap="wrap" mt="2">
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/kako-poteka">Kako poteka obisk</NextLink>
              </Button>
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/terapije">Naše terapije</NextLink>
              </Button>
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/cenik">Cenik</NextLink>
              </Button>
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/bioresonanca">Kaj je bioresonanca</NextLink>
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

      <SchemaOseba />
      <SchemaDrobtine pot={[{ naslov: "O terapevtki", url: "/o-terapevtki/" }]} />
    </>
  );
}
