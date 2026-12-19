import {
  Accordion,
  Badge,
  Box,
  Button,
  Card,
  HStack,
  Link as ChakraLink,
  Span,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { BadgeProps, CardRootProps } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { IkonaInfo, IkonaOpozorilo } from "./Ikone";
import { Naslov, Oznaka, Ovoj } from "./Osnove";
import { site } from "@/lib/site";
import { faq as vsaVprasanja, type Vprasanje } from "@/lib/vsebina";

// ---------- Značka ----------

export function Znacka({
  vrsta = "zelena",
  ...p
}: BadgeProps & {
  vrsta?: "zelena" | "jantar" | "voda" | "nevtralna" | "obris";
}) {
  // Vse značke imajo enako obrobo — pri polnjenih je prosojna. Tako so
  // natanko enako velike, ne glede na varianto.
  const slog =
    vrsta === "obris"
      ? { bg: "transparent", color: "tekstMehko", borderColor: "obrobaKrepka" }
      : vrsta === "nevtralna"
        ? { bg: "ploskevTiha", color: "tekstMehko", borderColor: "transparent" }
        : vrsta === "jantar"
          ? {
              bg: "jantar.muted",
              color: "jantar.fg",
              borderColor: "transparent",
            }
          : vrsta === "voda"
            ? { bg: "voda.muted", color: "voda.fg", borderColor: "transparent" }
            : {
                bg: "hmelj.muted",
                color: "hmelj.fg",
                borderColor: "transparent",
              };

  return (
    <Badge
      borderRadius="polno"
      borderWidth="1.5px"
      px="3"
      py="1"
      fontSize="0.78rem"
      fontWeight="700"
      letterSpacing="0.02em"
      whiteSpace="nowrap"
      {...slog}
      {...p}
    />
  );
}

// ---------- Kartica ----------

export function Kartica({
  pot,
  children,
  ...p
}: CardRootProps & { pot?: string }) {
  const kartica = (
    <Card.Root
      layerStyle="kartica"
      p="6"
      gap="2"
      w="full"
      h="full"
      transition="box-shadow .18s, border-color .18s, transform .18s"
      _hover={
        pot
          ? {
              boxShadow: "s2",
              borderColor: "hmelj.emphasized",
              transform: "translateY(-2px)",
            }
          : undefined
      }
      {...p}
    >
      {children}
    </Card.Root>
  );

  if (!pot) return kartica;

  // Chakrin Link je privzeto inline-flex in bi se skrčil na vsebino —
  // v mreži mora zapolniti celotno celico, sicer so povezane kartice ožje.
  return (
    <ChakraLink
      asChild
      display="flex"
      w="full"
      h="full"
      textDecoration="none"
      _hover={{ textDecoration: "none" }}
    >
      <NextLink href={pot}>{kartica}</NextLink>
    </ChakraLink>
  );
}

// ---------- Poziv k dejanju ----------

export function Cta({
  naslov = "Prvi obisk se začne s pogovorom",
  besedilo = "Pokličite za dogovor o terminu. Po uvodnem pogovoru in testiranju boste izvedeli, ali je obravnava za vašo težavo smiselna in kako bi potekala.",
  slika = true,
}: {
  naslov?: string;
  besedilo?: string;
  /** Fotografija v ozadju desne polovice — na ozkih zaslonih se ne prikaže */
  slika?: boolean;
}) {
  return (
    <Box
      position="relative"
      overflow="hidden"
      borderRadius="xl"
      px={{ base: "6", md: "12" }}
      py={{ base: "10", md: "16" }}
      bgGradient="to-br"
      gradientFrom="hmelj.800"
      gradientVia="hmelj.600"
      gradientTo="#5F8D3D"
      color="white"
    >
      {/* Fotografija zapolni desno polovico in se z masko zlije v zeleno.
          Skrita je pod 48em, kjer bi besedilo teklo čeznjo. */}
      {slika ? (
        <Box
          aria-hidden="true"
          position="absolute"
          top="0"
          right="0"
          bottom="0"
          w="60%"
          hideBelow="md"
          pointerEvents="none"
          opacity="0.55"
          css={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,.5) 34%, #000 78%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,.5) 34%, #000 78%)",
          }}
        >
          <Image
            src="/vzdusje/cta-kamni.webp"
            alt=""
            fill
            sizes="(max-width: 48em) 0px, 60vw"
            style={{ objectFit: "cover", objectPosition: "70% center" }}
          />
        </Box>
      ) : null}

      <Box
        aria-hidden="true"
        position="absolute"
        right="-90px"
        top="-100px"
        w="330px"
        h="330px"
        borderRadius="full"
        bg="radial-gradient(circle, rgba(141,199,63,.3) 0%, transparent 68%)"
        pointerEvents="none"
      />
      <Stack
        gap="3"
        align="flex-start"
        position="relative"
        maxW={{ md: "56%" }}
      >
        <Oznaka color="whiteAlpha.800">Žalec · Celje · Velenje</Oznaka>
        <Naslov raven="h2" color="white" maxW="22ch">
          {naslov}
        </Naslov>
        <Text color="whiteAlpha.900" maxW="50ch" fontSize="1.02rem">
          {besedilo}
        </Text>
        <HStack gap="3" mt="3" flexWrap="wrap">
          <Button
            asChild
            bg="white"
            color="hmelj.800"
            borderRadius="polno"
            px="7"
            _hover={{ bg: "hmelj.50" }}
          >
            <NextLink href="/narocanje">Naročite se</NextLink>
          </Button>
          <Button
            asChild
            variant="outline"
            borderColor="whiteAlpha.500"
            color="white"
            borderRadius="polno"
            px="7"
            _hover={{ bg: "whiteAlpha.200" }}
          >
            <a href={site.telefonHref}>{site.telefon}</a>
          </Button>
        </HStack>
      </Stack>
    </Box>
  );
}

// ---------- Pogosta vprašanja ----------

export function Faq({
  vprasanja = vsaVprasanja,
  odprtoPrvo = true,
}: {
  vprasanja?: Vprasanje[];
  odprtoPrvo?: boolean;
}) {
  return (
    <Accordion.Root
      collapsible
      defaultValue={
        odprtoPrvo && vprasanja.length ? [vprasanja[0].vprasanje] : undefined
      }
      borderTopWidth="1px"
      borderColor="obroba"
    >
      {vprasanja.map((v) => (
        <Accordion.Item
          key={v.vprasanje}
          value={v.vprasanje}
          borderBottomWidth="1px"
          borderColor="obroba"
        >
          <Accordion.ItemTrigger py="4" cursor="pointer" gap="4">
            <Span
              flex="1"
              fontWeight="700"
              fontSize="1.05rem"
              textAlign="start"
              color="tekst"
            >
              {v.vprasanje}
            </Span>
            <Accordion.ItemIndicator color="hmelj.fg" />
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <Accordion.ItemBody
              pb="5"
              color="tekstMehko"
              fontSize="0.98rem"
              maxW="66ch"
            >
              {v.odgovor}
            </Accordion.ItemBody>
          </Accordion.ItemContent>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

// ---------- Drobtine ----------

export function Drobtine({ pot }: { pot: { naslov: string; url?: string }[] }) {
  // Domov je vedno prva drobtina, zadnja postavka je trenutna stran.
  const vse = [{ naslov: "Domov", url: "/" }, ...pot];

  return (
    <Box
      as="nav"
      aria-label="Drobtine"
      bg="ploskevMirna"
      borderBottomWidth="1px"
      borderColor="obroba"
      fontSize="0.85rem"
    >
      {/* Ozadje pasice teče čez cel zaslon, besedilo drobtinic pa je
          poravnano z vsebino strani — drobtinica spada k strani, ne h glavi,
          in mora biti v isti levi liniji kot naslov pod njo. */}
      <Ovoj>
        <HStack as="ol" gap="1.5" flexWrap="wrap" listStyleType="none" py="3">
          {vse.map((p, i) => {
            const zadnja = i === vse.length - 1;

            return (
              <Box
                as="li"
                key={p.naslov}
                display="inline-flex"
                alignItems="center"
                gap="1.5"
                _before={
                  i > 0
                    ? {
                        content: '"\u203A"',
                        color: "obrobaKrepka",
                        fontSize: "1.05rem",
                        lineHeight: "1",
                        mt: "-1px",
                      }
                    : undefined
                }
              >
                {p.url && !zadnja ? (
                  <ChakraLink
                    asChild
                    color="tekstMehko"
                    textDecoration="none"
                    _hover={{ color: "primarna", textDecoration: "none" }}
                  >
                    <NextLink href={p.url}>{p.naslov}</NextLink>
                  </ChakraLink>
                ) : (
                  <Span color="tekst" fontWeight="600" aria-current="page">
                    {p.naslov}
                  </Span>
                )}
              </Box>
            );
          })}
        </HStack>
      </Ovoj>
    </Box>
  );
}

// ---------- Naslov strani ----------

export function NaslovStrani({
  oznaka,
  naslov,
  uvod,
  otroci,
  tesno,
}: {
  oznaka?: string;
  naslov: string;
  uvod?: string;
  otroci?: React.ReactNode;
  /** Uporabi, kadar uvod neposredno prehaja v tekoče besedilo —
   *  sicer med njima nastane razmik v velikosti cele sekcije. */
  tesno?: boolean;
}) {
  return (
    // Zračnost pod pasico z drobtinami — naslov strani se je prej prijemal
    // njene spodnje obrobe.
    <Box
      as="section"
      pt={{ base: "8", md: "10" }}
      pb={tesno ? { base: "5", md: "6" } : { base: "12", md: "16" }}
    >
      <Ovoj>
        <Stack gap="4">
          {/* Nadnaslov in naslov sta ena enota, zato tesneje kot do uvoda. */}
          <Stack gap="2">
            {oznaka ? <Oznaka>{oznaka}</Oznaka> : null}
            <Naslov raven="h1" maxW="20ch">
              {naslov}
            </Naslov>
          </Stack>
          {uvod ? (
            <Text textStyle="uvod" maxW="uvod">
              {uvod}
            </Text>
          ) : null}
          {otroci}
        </Stack>
      </Ovoj>
    </Box>
  );
}

// ---------- Obvestila ----------

export function Obvestilo({
  naslov,
  children,
  vrsta = "info",
}: {
  naslov?: string;
  children: React.ReactNode;
  /** Vrsta spremeni samo ikono, ne barv — obvestilo ostaja nevtralno */
  vrsta?: "info" | "opozorilo";
}) {
  const Ikona = vrsta === "opozorilo" ? IkonaOpozorilo : IkonaInfo;

  // Brez polnila in brez barvnih poudarkov. Obvestilo loči od besedila samo
  // tanka obroba; vrsto pove ikona. Tako ne bere kot sistemsko sporočilo.
  return (
    <HStack
      align="flex-start"
      gap="4"
      px="6"
      py="5"
      borderWidth="1px"
      borderColor="obroba"
      borderRadius="m"
    >
      <Box flexShrink="0" mt="0.5" color="tekstTiho">
        <Ikona width={20} height={20} />
      </Box>
      <Text fontSize="0.95rem" color="tekstMehko" maxW="66ch">
        {naslov ? (
          <Text as="b" display="block" mb="1" color="tekst">
            {naslov}
          </Text>
        ) : null}
        {children}
      </Text>
    </HStack>
  );
}

// ---------- Opozorilo za naročnika ----------

export function Todo({ children }: { children: React.ReactNode }) {
  if (process.env.SKRIJ_TODO === "1") return null;

  return (
    <HStack
      align="flex-start"
      gap="4"
      p="5"
      borderRadius="m"
      borderWidth="1.5px"
      borderStyle="dashed"
      borderColor="jantar.500"
      bg="jantar.muted"
      color="jantar.fg"
      fontSize="0.9rem"
    >
      <Box flexShrink="0" mt="0.5">
        <IkonaOpozorilo width={20} height={20} />
      </Box>
      <Box>
        <Text as="b" display="block" mb="0.5">
          Manjka podatek naročnika
        </Text>
        {children}
      </Box>
    </HStack>
  );
}
