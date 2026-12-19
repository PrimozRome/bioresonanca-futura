import { Box, Flex, Text } from "@chakra-ui/react";
import { Fragment } from "react";

/**
 * Shema poti signala pri bioresonančni obravnavi.
 *
 * Narisano v kodi namesto fotografije iz treh razlogov: pot signala je
 * zaporedje, ki ga slika naprave ne pokaže; nobene lastne fotografije
 * naprave še nimamo; in izvirna shema je nekaj, česar konkurenčni portali
 * nimajo.
 *
 * Postavitev ni ena sama velika grafika, ker bi se besedilo v njej na
 * telefonu pomanjšalo v nečitljivo. Kartice se zato na ozkih zaslonih
 * prelomijo eno pod drugo, puščice pa se zavrtijo navzdol; besedilo ostane
 * pravo besedilo in je berljivo pri vsaki širini. Ikone so okrasne in imajo
 * aria-hidden, pomen nosi besedilo.
 */

const SVG = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function IkonaZajem() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" {...SVG}>
      <circle cx="8" cy="16" r="3.5" />
      <path d="M15 11.5c1.8 1.5 1.8 7.5 0 9" />
      <path d="M20 8.5c3 2.6 3 13.4 0 15" />
      <path d="M25 5.5c4.2 3.6 4.2 17.4 0 21" />
    </svg>
  );
}

function IkonaObdelava() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" {...SVG}>
      <rect x="3" y="7.5" width="26" height="17" rx="3" />
      <path d="M7 16c1-2 2-2 3 0s2 2 3 0" />
      <path d="M16 16c1.6-5.5 3.2-5.5 4.8 0s3.2 5.5 4.8 0" />
    </svg>
  );
}

function IkonaVrnitev() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" {...SVG}>
      <circle cx="24" cy="16" r="3.5" />
      <path d="M4 16h12.5" />
      <path d="M12.5 11.5 17 16l-4.5 4.5" />
    </svg>
  );
}

function Puscica() {
  return (
    <Flex
      align="center"
      justify="center"
      flexShrink="0"
      color="obrobaKrepka"
      py={{ base: "1", md: "0" }}
      px={{ base: "0", md: "1" }}
    >
      <Box transform={{ base: "rotate(90deg)", md: "none" }}>
        <svg viewBox="0 0 24 24" width="22" height="22" {...SVG} strokeWidth={1.8}>
          <path d="M4 12h15" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </Box>
    </Flex>
  );
}

const koraki = [
  {
    ikona: <IkonaZajem />,
    naslov: "Zajem",
    opis:
      "Prevodne elektrode na obravnavanem delu telesa zajamejo signal. Vbodov ni.",
  },
  {
    ikona: <IkonaObdelava />,
    naslov: "Obdelava",
    opis:
      "Naprava signal glede na cilj obravnave oslabi, okrepi ali obrne. Separator iz njega izloči posamezne dele.",
  },
  {
    ikona: <IkonaVrnitev />,
    naslov: "Vrnitev",
    opis:
      "Spremenjen signal se po drugem kablu vrne v elektrodo, običajno nameščeno na hrbtu.",
  },
];

export default function ShemaSignala() {
  return (
    <Box as="figure" m="0">
      <Flex direction={{ base: "column", md: "row" }} align="stretch" gap="0">
        {koraki.map((k, i) => (
          <Fragment key={k.naslov}>
            <Box
              flex="1"
              borderWidth="1px"
              borderColor="obroba"
              borderRadius="l"
              bg="ploskev"
              p={{ base: "5", lg: "6" }}
            >
              <Flex align="center" gap="3" mb="2.5">
                <Box color="hmelj.fg">{k.ikona}</Box>
                <Text textStyle="oznaka" color="tekstTiho">
                  {String(i + 1).padStart(2, "0")}
                </Text>
              </Flex>
              <Text fontWeight="700" fontSize="1.02rem">
                {k.naslov}
              </Text>
              <Text fontSize="0.92rem" color="tekstMehko" lineHeight="1.55" mt="1.5">
                {k.opis}
              </Text>
            </Box>
            {i < koraki.length - 1 ? <Puscica /> : null}
          </Fragment>
        ))}
      </Flex>

      <Text
        as="figcaption"
        fontSize="0.88rem"
        color="tekstTiho"
        lineHeight="1.6"
        mt="4"
        maxW="66ch"
      >
        Krogotok je sklenjen: signal se iz telesa vrne v telo. Postopek je
        neboleč, poteka brez vbodov in brez odvzema krvi ter traja od pet do
        trideset minut.
      </Text>
    </Box>
  );
}
