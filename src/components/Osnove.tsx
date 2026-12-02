import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import type { BoxProps, ContainerProps, StackProps } from "@chakra-ui/react";

// ============================================================
//  Gradniki postavitve — tanek sloj nad Chakro, da so razmiki,
//  širine in ritem sekcij enaki na vseh straneh.
// ============================================================

/** Vodoravni ovoj z največjo širino in stranskim robom */
export function Ovoj({ ozek, ...p }: ContainerProps & { ozek?: boolean }) {
  return <Container maxW={ozek ? "ozko" : "ovoj"} px="5" {...p} />;
}

/** Navpična sekcija z enotnim ritmom */
export function Sekcija({
  mirna,
  ozja,
  pt,
  pb,
  ...p
}: BoxProps & { mirna?: boolean; ozja?: boolean }) {
  // Odmika nastavimo ločeno, da ju klicatelj lahko zanesljivo prepiše —
  // pri hkratnem py in pt je vrstni red v CSS lahko nepredvidljiv.
  const privzeto = ozja
    ? { base: "12", md: "16", lg: "24" }
    : { base: "16", md: "20", lg: "32" };

  return (
    <Box
      as="section"
      pt={pt ?? privzeto}
      pb={pb ?? privzeto}
      bg={mirna ? "ploskevMirna" : undefined}
      {...p}
    />
  );
}

/** Majhna verzalna oznaka nad naslovom */
export function Oznaka({ children, ...p }: BoxProps) {
  return (
    <Text as="span" textStyle="oznaka" color="hmelj.fg" {...p}>
      {children}
    </Text>
  );
}

export function Naslov({
  raven = "h2",
  ...p
}: React.ComponentProps<typeof Heading> & {
  raven?: "h1" | "h2" | "h3" | "h4";
}) {
  const slog =
    raven === "h1" ? "junak" : raven === "h2" ? "naslov2" : "naslov3";
  return <Heading as={raven} textStyle={slog} color="tekst" {...p} />;
}

/** Uvodni odstavek — serifna pisava, omejena širina */
export function Uvod(p: React.ComponentProps<typeof Text>) {
  return <Text textStyle="uvod" maxW="uvod" {...p} />;
}

/** Tekoče besedilo z omejeno dolžino vrstice */
export function Telo(p: React.ComponentProps<typeof Text>) {
  return <Text maxW="besedilo" color="tekstMehko" {...p} />;
}

export function Tiho(p: React.ComponentProps<typeof Text>) {
  return <Text fontSize="0.875rem" color="tekstTiho" {...p} />;
}

/** Glava sekcije: oznaka + naslov + uvod */
export function GlavaSekcije({
  oznaka,
  naslov,
  uvod,
  raven = "h2",
  ...p
}: StackProps & {
  oznaka?: string;
  naslov: string;
  uvod?: string;
  raven?: "h1" | "h2";
}) {
  return (
    <Stack gap="3" {...p}>
      {/* Nadnaslov in naslov sta ena enota, zato tesneje kot do uvoda. */}
      <Stack gap="2">
        {oznaka ? <Oznaka>{oznaka}</Oznaka> : null}
        <Naslov raven={raven} maxW={raven === "h1" ? "20ch" : undefined}>
          {naslov}
        </Naslov>
      </Stack>
      {uvod ? <Uvod>{uvod}</Uvod> : null}
    </Stack>
  );
}

/** Seznam s kljukicami */
export function Kljukice({
  postavke,
  ...p
}: StackProps & { postavke: string[] }) {
  return (
    <Stack as="ul" gap="3" listStyleType="none" {...p}>
      {postavke.map((t) => (
        <Box
          as="li"
          key={t}
          display="grid"
          gridTemplateColumns="22px 1fr"
          gap="3"
          alignItems="start"
          fontSize="0.98rem"
          color="tekstMehko"
        >
          <Box
            aria-hidden="true"
            mt="1"
            w="20px"
            h="20px"
            borderRadius="full"
            bg="hmelj.muted"
            color="hmelj.fg"
            display="grid"
            placeItems="center"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </Box>
          <Box>{t}</Box>
        </Box>
      ))}
    </Stack>
  );
}

/**
 * Zamik desnega stolpca, kadar se levi začne z nadnaslovom.
 * 1,4rem je višina nadnaslova z razmikom (0,75rem × 1,2 + 0,5rem),
 * 0,5rem pa optični popravek: nad velikimi črkami naslova je prazen
 * prostor, ki ga pisava nosi s seboj, zato bi se obroba sicer začela
 * višje od črk.
 */
export const ZAMIK_POD_NADNASLOV = { base: "0", md: "1.9rem" } as const;

/** Oštevilčeni koraki postopka */
export function Koraki({
  koraki,
  ...p
}: StackProps & {
  koraki: {
    naslov: string;
    besedilo: string;
    trajanje?: string;
    /** Poljubna vsebina pod korakom — na primer gumb */
    otroci?: React.ReactNode;
  }[];
}) {
  return (
    <Stack gap="6" {...p}>
      {koraki.map((k, i) => (
        <Box
          key={k.naslov}
          display="grid"
          gridTemplateColumns="46px minmax(0, 1fr)"
          gap="4"
          alignItems="start"
        >
          <Box
            aria-hidden="true"
            w="46px"
            h="46px"
            borderRadius="full"
            bg="voda.muted"
            color="voda.fg"
            borderWidth="1.5px"
            borderColor="voda.emphasized"
            display="grid"
            placeItems="center"
            fontFamily="heading"
            fontWeight="600"
            fontSize="1.15rem"
          >
            {i + 1}
          </Box>
          <Stack gap="2">
            <Naslov raven="h3" fontSize="1.12rem">
              {k.naslov}
            </Naslov>
            <Text color="tekstMehko" fontSize="0.98rem" maxW="62ch">
              {k.besedilo}
            </Text>
            {k.trajanje ? (
              <Box
                alignSelf="flex-start"
                fontSize="0.78rem"
                fontWeight="700"
                px="3"
                py="1"
                borderRadius="polno"
                color="tekstMehko"
                borderWidth="1.5px"
                borderColor="obrobaKrepka"
              >
                {k.trajanje}
              </Box>
            ) : null}
            {k.otroci}
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}
