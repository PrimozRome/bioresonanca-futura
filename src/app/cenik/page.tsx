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
        uvod="Cene obravnav v našem salonu v Žalcu. Pri vsaki postavki piše, kaj vključuje in koliko traja — da veste, za kaj plačate, preden pridete."
      />

      <Sekcija ozja pt="0">
        <Ovoj>
          <Stack gap="5">
            {!cenePotrjene ? (
              <Todo>
              Vaš cenik v PDF-ju je iz <b>1. 7. 2025</b> in se glasi na{" "}
              <b>Janez Tratnik s.p.</b> z davčno SI20786255. Izdati ga je treba
              na novo, na Dijana Tratnik s.p., matična 7575548000, davčna
              95684395, brez predpone SI.
              <br />
              <br />
              Ob tem prosimo, da <b>preletite vse postavke</b> in potrdite, da
              držijo. Od dveh, po katerih smo vprašali, sta bili obe napačni —
              kontrolne terapije ni, čip ni 5 € ampak 10 €.
              <br />
              <br />
              Manjka še <b>trajanje</b> pri testiranju brez terapije; zaenkrat
              piše „po dogovoru".
            </Todo>
            ) : null}

            <Todo>
              V ceniku sta <b>dve neskladji</b> med vašim PDF-jem in odgovori v
              vprašalniku. Prosimo, potrdite, kaj velja:
              <br />
              <b>1.</b> Kontrolna terapija — v PDF-ju 40 €, v vprašalniku ste
              napisali 50 €. Zaenkrat je na strani <b>40 €</b>.
              <br />
              <b>2.</b> Čip — v PDF-ju 5 €, v vprašalniku 10 €. Deset evrov so
              po PDF-ju velike informirane kapljice, zato sta postavki ločeni.
              <br />
              <br />
              Prav tako: v PDF-ju ni <b>trajanja</b> pri testiranju brez
              terapije in pri kontrolni terapiji — zaenkrat piše „po dogovoru".
              In: vaš PDF se glasi na <b>Janez Tratnik s.p.</b> z davčno
              številko SI20786255. Ta cenik je treba izdati na novo, na Dijana
              Tratnik s.p., matična 7575548000, davčna 95684395.
            </Todo>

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
                      <Text textStyle="cena" color="poudarek">
                        {p.cena !== null ? `${p.cena.toFixed(2).replace(".", ",")} €` : "—"}
                      </Text>
                      <Text fontSize="0.83rem" color="tekstTiho" fontVariantNumeric="tabular-nums">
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
              <GlavaSekcije oznaka="Dobro je vedeti" naslov="Kaj je v ceni in kaj ne" />
              <Telo>
                Prvi obisk vključuje pogovor in anamnezo, neboleče testiranje,
                prvo terapijo in pisna priporočila. Ni skritih doplačil za izvid
                ali za razlago rezultatov.
              </Telo>
              <Telo>
                Prehranska dopolnila, če jih priporočimo, niso vključena v ceno
                in jih ne prodajamo. Kupite jih, kjer želite, ali pa sploh ne.
              </Telo>
            </Stack>

            <Stack gap="4">
              <Obvestilo naslov="Samoplačniška storitev" vrsta="jantar">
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
                Če se termina ne morete udeležiti, se javite vsaj en delovni dan
                prej. Termin bomo z veseljem prestavili, hkrati pa ga lahko
                ponudimo nekomu drugemu.
              </Obvestilo>
            </Stack>
          </SimpleGrid>
        </Ovoj>
      </Sekcija>

      <Sekcija ozja>
        <Ovoj>
          <Stack gap="4">
            <Naslov raven="h2">Koliko obiskov je običajno potrebnih</Naslov>
            <Telo>
              Pri akutnih stanjih pogosto zadostujeta dva do trije obiski. Pri
              dolgotrajnih težavah načrt običajno obsega šest do deset obravnav,
              razporejenih čez več tednov. Natančnejšo oceno — in oceno skupnega
              stroška — dobite po prvem obisku, ne prej.
            </Telo>
            <Telo>
              Paketa sta namenjena prav temu: če se že po prvem obisku ve, da bo
              obravnav več, je vnaprejšnje plačilo nekoliko ugodnejše. Ni pa
              pogoj — obravnave lahko plačujete tudi sproti.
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
            naslov="Ceno povemo, preden se dogovorimo za termin"
            besedilo="Pokličite in povejte, kaj vas teži. Povem vam, koliko bo stalo in ali je obisk sploh smiseln."
          />
        </Ovoj>
      </Sekcija>

      <SchemaCenik />
      <SchemaDrobtine pot={[{ naslov: "Cenik", url: "/cenik/" }]} />
    </>
  );
}
