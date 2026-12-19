import {
  Box,
  Button,
  HStack,
  Link as ChakraLink,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Cta, Drobtine, NaslovStrani, Obvestilo, Todo, Znacka } from "@/components/Deli";
import { GlavaSekcije, Naslov, Ovoj, Sekcija, Telo } from "@/components/Osnove";
import { SchemaCenik, SchemaDrobtine } from "@/components/Schema";
import { site } from "@/lib/site";
import { cenePotrjene, cenik, trzniOkvir } from "@/lib/vsebina";

export const metadata: Metadata = {
  // "cena" ima ~4,7× več iskanj kot "cenik", zato je spredaj.
  // Predloga doda " | Bioresonanca Futura" (22 znakov) — skupaj 48.
  title: "Cena bioresonance in cenik",
  description:
    "Cenik bioresonance v Žalcu: prvi obisk z diagnostiko, nadaljnje terapije, testiranje intoleranc, odvajanje od kajenja. Kaj je v ceni in kaj ni.",
  alternates: { canonical: "/cenik/" },
};

export default function Cenik() {
  return (
    <>
      <Drobtine pot={[{ naslov: "Cenik" }]} />

      <NaslovStrani
        oznaka="Cene in trajanje"
        naslov="Cenik bioresonance"
        uvod="Cene obravnav v salonu v Žalcu. Pri vsaki postavki sta navedena vsebina obravnave in njeno trajanje."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <Stack gap="5">
            {!cenePotrjene ? (
              <Todo>
                Cene še niso vnesene. V datoteki <code>src/lib/vsebina.ts</code>{" "}
                vpišite zneske pri posameznih postavkah in nastavite{" "}
                <code>cenePotrjene = true</code>. Do takrat se namesto zneskov
                izpisuje spodnje pojasnilo.
              </Todo>
            ) : null}

            {cenik.map((skupina) => (
              <Box
                key={skupina.skupina}
                layerStyle="kartica"
                overflow="hidden"
                borderRadius="l"
              >
                <Box
                  px="6"
                  py="4"
                  bg="ploskevMirna"
                  borderBottomWidth="1px"
                  borderColor="obroba"
                  fontFamily="heading"
                  fontWeight="600"
                  fontSize="1.1rem"
                >
                  {skupina.skupina}
                </Box>

                {skupina.postavke.map((p, i) => (
                  <HStack
                    key={p.naslov}
                    align="baseline"
                    justify="space-between"
                    gap={{ base: "3", sm: "6" }}
                    flexWrap="wrap"
                    px="6"
                    py="4"
                    borderBottomWidth={i === skupina.postavke.length - 1 ? undefined : "1px"}
                    borderColor="obroba"
                  >
                    <Box flex="1 1 260px" minW="0">
                      <HStack gap="2" flexWrap="wrap">
                        <Text fontWeight="700" fontSize="1.02rem">
                          {p.naslov}
                        </Text>
                        {p.poudarjeno ? <Znacka vrsta="jantar">Prvi obisk</Znacka> : null}
                      </HStack>
                      <Text fontSize="0.9rem" color="tekstMehko" mt="0.5" maxW="56ch">
                        {p.opis}
                      </Text>
                    </Box>
                    <Box textAlign="right" flexShrink="0">
                      <Text textStyle="cena" color="poudarek" whiteSpace="nowrap">
                        {p.cena !== null
                          ? `${p.cena.toFixed(2).replace(".", ",")}\u00A0€`
                          : "—"}
                      </Text>
                      <Text
                        fontSize="0.83rem"
                        color="tekstTiho"
                        fontVariantNumeric="tabular-nums"
                        whiteSpace="nowrap"
                      >
                        {p.trajanje}
                      </Text>
                    </Box>
                  </HStack>
                ))}
              </Box>
            ))}

            {!cenePotrjene ? (
              <Obvestilo naslov="Cene trenutno niso objavljene">
                Do objave cenika vam ceno povemo po telefonu na{" "}
                <ChakraLink href={site.telefonHref} color="inherit" textDecoration="underline">
                  {site.telefon}
                </ChakraLink>
                , preden se dogovorimo za termin. Za občutek: v Sloveniji se
                prvi obisk z diagnostiko giblje med {trzniOkvir.prviObisk},
                nadaljnja terapija med {trzniOkvir.terapija}, obravnava otrok pa
                med {trzniOkvir.otroci}. Povprečje na trgu je{" "}
                {trzniOkvir.povprecje}.
              </Obvestilo>
            ) : null}
          </Stack>
        </Ovoj>
      </Sekcija>

      {/* Neposreden odgovor na vprašanje, ki ga ljudje tipkajo v iskalnik.
          Kratek odstavek takoj pod naslovom je tisto, kar Google in jezikovni
          modeli povzamejo v odgovor. */}
      <Sekcija ozja pt="0">
        <Ovoj>
          <Stack gap="4" maxW="ozko">
            <Naslov raven="h2">Koliko stane bioresonanca</Naslov>
            {cenePotrjene ? (
              <Telo>
                Cena je odvisna od vrste obravnave. Prvi obisk je najdražji, ker
                vključuje pogovor, testiranje, prvo terapijo in pisna
                priporočila; nadaljnje obravnave so krajše in cenejše. Natančni
                zneski so v tabeli zgoraj.
              </Telo>
            ) : (
              <Telo>
                Cena je odvisna od vrste obravnave. Prvi obisk je najdražji, ker
                vključuje pogovor, testiranje, prvo terapijo in pisna
                priporočila; nadaljnje obravnave so krajše in cenejše. V
                Sloveniji se prvi obisk giblje med {trzniOkvir.prviObisk},
                nadaljnja terapija med {trzniOkvir.terapija}, obravnava otrok pa
                med {trzniOkvir.otroci}. Naše cene objavimo tukaj, do takrat vam
                jih povemo po telefonu.
              </Telo>
            )}
            <Telo>
              Bioresonanca je samoplačniška storitev in ni krita iz obveznega
              ali dopolnilnega zdravstvenega zavarovanja. Navedene cene so
              končne — {site.firma} ni zavezanec za DDV, zato se ta ne
              obračunava.
            </Telo>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija mirna>
        <Ovoj>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: "10", lg: "16" }} alignItems="start">
            <Stack gap="4">
              <GlavaSekcije oznaka="Vsebina cene" naslov="Kaj je v ceni in kaj ne" />
              <Telo>
                Prvi obisk vključuje pogovor in anamnezo, neboleče testiranje,
                prvo terapijo in pisna priporočila. Doplačil za izvid ali za
                razlago rezultatov ni.
              </Telo>
              <Telo>
                Prehranska dopolnila niso vključena v ceno in jih ne
                prodajamo; nabava je prepuščena obiskovalcu.
              </Telo>
            </Stack>

            <Stack gap="4">
              <Obvestilo naslov="Samoplačniška storitev">
                Obravnave niso krite iz obveznega ali dopolnilnega zdravstvenega
                zavarovanja. Računa pri zavarovalnici ni mogoče uveljavljati.
              </Obvestilo>
              <Obvestilo naslov="Darilni bon">
                Obravnavo lahko podarite. Bon se glasi na poljubno vrednost in
                velja <b>dvanajst mesecev</b> od dneva nakupa; na izrecno
                željo imetnika ga je mogoče podaljšati za en mesec. Unovči se v
                celotnem znesku naenkrat, za gotovino ga ni mogoče zamenjati.
                Dobite ga v salonu ali po dogovoru po telefonu.
              </Obvestilo>
              <Obvestilo naslov="Odpoved termina">
                Odpoved sporočite vsaj en delovni dan prej. Termin prestavimo,
                sproščenega pa lahko ponudimo drugemu.
              </Obvestilo>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Stack gap="4">
            <Naslov raven="h2">Koliko obiskov je običajno potrebnih?</Naslov>
            <Telo>
              Pri akutnih stanjih pogosto zadostujeta dva do trije obiski. Pri
              dolgotrajnih težavah načrt običajno obsega šest do deset obravnav,
              razporejenih čez več tednov. Oceno števila obravnav in skupnega
              stroška dobite po prvem obisku.
            </Telo>
            <Telo>
              Paketa sta namenjena temu primeru: pri večjem številu obravnav je
              vnaprejšnje plačilo ugodnejše. Plačilo posamezne obravnave sproti
              je prav tako mogoče.
            </Telo>
            <HStack gap="3" flexWrap="wrap" mt="2">
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/kako-poteka">Kako poteka obisk</NextLink>
              </Button>
              <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
                <NextLink href="/terapije">Področja obravnave</NextLink>
              </Button>
            </HStack>
          </Stack>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Cta
            naslov="Naročanje na obravnavo"
            besedilo="Pokličite in opišite težavo. Povedali vam bomo ceno in predvideno trajanje obravnave ter ali je ta za vaš primer smiselna."
          />
        </Ovoj>
      </Sekcija>

      <SchemaCenik />
      <SchemaDrobtine pot={[{ naslov: "Cenik", url: "/cenik/" }]} />
    </>
  );
}
