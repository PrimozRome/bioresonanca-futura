import {
  Box,
  Grid,
  Heading,
  Link as ChakraLink,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { BoxProps } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { nogaLokacije, nogaPovezave, site } from "@/lib/site";

// Logotip je širok 220 px pri razmerju 760 : 168, torej visok približno 49 px;
// z razmikom pod njim se besedilo levega stolpca začne pri približno 64 px.
// Za toliko spustimo stolpce s povezavami, da se naslovi poravnajo z besedilom.
const ODMIK_OD_LOGOTIPA = { base: "0", lg: "16" };

function Stolpec({
  naslov,
  povezave,
  children,
  ...p
}: BoxProps & {
  naslov: string;
  povezave?: { naslov: string; pot: string }[];
}) {
  return (
    <Box {...p}>
      <Heading
        as="h3"
        fontFamily="body"
        fontSize="0.82rem"
        fontWeight="700"
        letterSpacing="0.08em"
        textTransform="uppercase"
        color="whiteAlpha.700"
        mb="4"
      >
        {naslov}
      </Heading>
      {povezave ? (
        <Stack as="ul" gap="2.5" listStyleType="none">
          {povezave.map((p2) => (
            <Box as="li" key={p2.pot}>
              <ChakraLink
                asChild
                color="whiteAlpha.900"
                textDecoration="none"
                _hover={{ color: "white", textDecoration: "underline" }}
              >
                <NextLink href={p2.pot}>{p2.naslov}</NextLink>
              </ChakraLink>
            </Box>
          ))}
        </Stack>
      ) : null}
      {children}
    </Box>
  );
}

export default function Noga() {
  const leto = new Date().getFullYear();

  return (
    <Box as="footer" bg="hmelj.900" color="whiteAlpha.800" pt="20" pb="10" fontSize="0.94rem">
      <Box maxW="ovoj" mx="auto" px="5">
        <Grid
          templateColumns={{
            base: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "1.7fr repeat(3, 1fr)",
          }}
          columnGap={{ base: "8", lg: "14" }}
          rowGap="12"
        >
          {/* Znamka in kontakt */}
          <Stack gap="5" pr={{ lg: "8" }}>
            <Image
              src="/logo.webp"
              alt={site.ime}
              width={760}
              height={168}
              style={{
                width: "220px",
                height: "auto",
                filter: "brightness(0) invert(1)",
                opacity: 0.94,
              }}
            />
            <Text maxW="34ch" lineHeight="1.7">
              Center za bioresonanco v središču Žalca. Obravnave z napravo{" "}
              {site.aparat} za obiskovalce iz Savinjske doline, Celja in
              Velenja.
            </Text>

            <Box as="address" fontStyle="normal" lineHeight="1.8">
              {site.naslov.ulica}
              <br />
              {site.naslov.posta} {site.naslov.kraj}
              <br />
              <ChakraLink
                href={site.telefonHref}
                color="whiteAlpha.900"
                textDecoration="none"
                _hover={{ color: "white", textDecoration: "underline" }}
              >
                {site.telefon}
              </ChakraLink>
              <br />
              <ChakraLink
                href={`mailto:${site.email}`}
                color="whiteAlpha.900"
                textDecoration="none"
                _hover={{ color: "white", textDecoration: "underline" }}
              >
                {site.email}
              </ChakraLink>
            </Box>

            <Box>
              <Text
                fontSize="0.82rem"
                fontWeight="700"
                letterSpacing="0.08em"
                textTransform="uppercase"
                color="whiteAlpha.700"
                mb="1"
              >
                Odpiralni čas
              </Text>
              <Text>{site.odpiralniCasKratko}</Text>
            </Box>
          </Stack>

          <Stolpec
            naslov="Strani"
            povezave={nogaPovezave.slice(0, 5)}
            pt={ODMIK_OD_LOGOTIPA}
          />
          <Stolpec
            naslov="Informacije"
            povezave={nogaPovezave.slice(5)}
            pt={ODMIK_OD_LOGOTIPA}
          />
          <Stolpec naslov="Območje" povezave={nogaLokacije} pt={ODMIK_OD_LOGOTIPA}>
            <Text maxW="24ch" mt="5" fontSize="0.88rem" color="whiteAlpha.700" lineHeight="1.7">
              {site.obmocje.slice(0, 9).join(" · ")}
            </Text>
          </Stolpec>
        </Grid>

        <Text
          mt="16"
          fontSize="0.82rem"
          color="whiteAlpha.600"
          maxW="80ch"
          lineHeight="1.7"
        >
          Bioresonanca je dopolnilna metoda in ni del uradne medicine. Obravnava
          ne nadomešča obiska pri zdravniku, ne predstavlja medicinske diagnoze
          in ni razlog za opustitev predpisane terapije. Storitve so
          samoplačniške in niso krite iz zdravstvenega zavarovanja.
        </Text>

        <Stack
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          gap="3"
          mt="8"
          pt="6"
          borderTopWidth="1px"
          borderColor="whiteAlpha.300"
          fontSize="0.85rem"
          color="whiteAlpha.600"
        >
          <Text>
            © {leto} {site.firma}
          </Text>
          {site.pravniPodatkiPotrjeni ? (
            <Text>
              Matična št. {site.maticna} · Davčna št. {site.davcna}
            </Text>
          ) : null}
        </Stack>
      </Box>
    </Box>
  );
}
