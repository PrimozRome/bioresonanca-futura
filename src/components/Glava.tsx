"use client";

import {
  Box,
  Button,
  Container,
  Drawer,
  Flex,
  HStack,
  IconButton,
  Link as ChakraLink,
  Portal,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import BarvniNacin from "./BarvniNacin";
import { IkonaMeni, IkonaTelefon } from "./Ikone";
import { navigacija, site, type NavPostavka } from "@/lib/site";

// V predalu logotip ni v ospredju, zato je tam Domov naveden izrecno.
// Tu so samo strani, ki jih glavna navigacija nima kot svojo postavko —
// O terapevtki je od decembra 2026 v navigaciji in zato tu ne sme biti,
// sicer bi se v predalu izpisala dvakrat.
const mobilneDodatne = [
  { naslov: "Kako poteka obisk", pot: "/kako-poteka" },
  { naslov: "Pogosta vprašanja", pot: "/pogosta-vprasanja" },
];

// Ali je pot trenutna ali njena nadrejena. Ker next.config doda zaključno
// poševnico, primerjamo obojestransko: "/terapije" ujame tudi "/terapije/"
// in "/terapije/alergije/".
function zadene(pot: string, trenutna: string) {
  if (pot === "/") return trenutna === "/";
  return trenutna === pot || trenutna.startsWith(`${pot}/`);
}

// V namizni navigaciji postavko označimo tudi, kadar smo na njeni podstrani
// iz spustnega menija — cenik spada pod Terapije, o terapevtki pod Bioresonanco.
function jeAktivna(p: NavPostavka, trenutna: string) {
  if (zadene(p.pot, trenutna)) return true;
  return (p.podmeni ?? []).some((s) => zadene(s.pot, trenutna));
}

export default function Glava() {
  const { open, onOpen, onClose } = useDisclosure();
  const trenutna = usePathname() ?? "/";

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="50"
      bg="ozadje/92"
      backdropFilter="blur(12px)"
      borderBottomWidth="1px"
      borderColor="obroba"
    >
      <Container maxW="glava" px="5">
        <Flex align="center" justify="space-between" gap="4" minH="74px">
          <ChakraLink asChild aria-label={`${site.ime} — domov`} _hover={{ opacity: 0.85 }}>
            <NextLink href="/">
              <Image
                src="/logo.webp"
                alt={`${site.ime} — ${site.slogan}`}
                width={760}
                height={168}
                priority
                style={{ width: "min(235px, 46vw)", height: "auto" }}
              />
            </NextLink>
          </ChakraLink>

          <HStack as="nav" aria-label="Glavna navigacija" gap="0.5" hideBelow="lg">
            {navigacija.map((p) => {
              const aktivna = jeAktivna(p, trenutna);
              const ima = (p.podmeni ?? []).length > 0;
              return (
                // Ovoj nosi spustni meni. Odpre se ob lebdenju IN ob fokusu
                // znotraj, zato je dosegljiv tudi s tipkovnico: tabulator na
                // nadrejeno povezavo odpre seznam, naslednji tabulator stopi
                // vanj. Zato tu ni JavaScripta.
                <Box
                  key={p.pot}
                  position="relative"
                  css={
                    ima
                      ? {
                          "&:hover > [data-podmeni], &:focus-within > [data-podmeni]": {
                            opacity: 1,
                            visibility: "visible",
                            pointerEvents: "auto",
                          },
                        }
                      : undefined
                  }
                >
                  <ChakraLink
                    asChild
                    fontSize="0.95rem"
                    // Trenutna stran je zelena in polnjena, lebdenje pa samo
                    // nevtralno sivo — tako se stanji ne moreta zamenjati.
                    fontWeight={aktivna ? "700" : "600"}
                    color={aktivna ? "hmelj.fg" : "tekstMehko"}
                    bg={aktivna ? "hmelj.muted" : undefined}
                    textDecoration="none"
                    px="2.5"
                    py="2"
                    borderRadius="polno"
                    whiteSpace="nowrap"
                    display="inline-flex"
                    alignItems="center"
                    gap="1"
                    transition="background-color .15s, color .15s"
                    _hover={
                      aktivna
                        ? { textDecoration: "none" }
                        : { bg: "ploskevTiha", color: "tekst", textDecoration: "none" }
                    }
                  >
                    <NextLink href={p.pot} aria-current={aktivna ? "page" : undefined}>
                      {p.naslov}
                      {ima ? (
                        <Text as="span" aria-hidden="true" fontSize="0.6rem" opacity="0.7">
                          ▼
                        </Text>
                      ) : null}
                    </NextLink>
                  </ChakraLink>

                  {ima ? (
                    <Box
                      data-podmeni=""
                      position="absolute"
                      top="100%"
                      left="0"
                      // Odmik je hkrati most za miško: brez njega bi se meni
                      // zaprl, ko kazalec zapusti nadrejeno povezavo.
                      pt="2"
                      zIndex="60"
                      opacity="0"
                      visibility="hidden"
                      pointerEvents="none"
                      transition="opacity .12s"
                    >
                      <Stack
                        gap="0"
                        minW="15rem"
                        py="2"
                        bg="ploskev"
                        borderWidth="1px"
                        borderColor="obroba"
                        borderRadius="m"
                        boxShadow="lg"
                      >
                        {(p.podmeni ?? []).map((s) => {
                          const podAktivna = zadene(s.pot, trenutna);
                          return (
                            <ChakraLink
                              key={s.pot}
                              asChild
                              px="4"
                              py="2"
                              fontSize="0.92rem"
                              fontWeight={podAktivna ? "700" : "600"}
                              color={podAktivna ? "hmelj.fg" : "tekstMehko"}
                              textDecoration="none"
                              whiteSpace="nowrap"
                              _hover={{ bg: "ploskevTiha", color: "tekst", textDecoration: "none" }}
                            >
                              <NextLink
                                href={s.pot}
                                aria-current={podAktivna ? "page" : undefined}
                              >
                                {s.naslov}
                              </NextLink>
                            </ChakraLink>
                          );
                        })}
                      </Stack>
                    </Box>
                  ) : null}
                </Box>
              );
            })}
          </HStack>

          <HStack gap="2">
            <ChakraLink
              href={site.telefonHref}
              fontWeight="700"
              fontSize="0.95rem"
              color="tekst"
              textDecoration="none"
              display="inline-flex"
              alignItems="center"
              gap="2"
              whiteSpace="nowrap"
              _hover={{ color: "hmelj.fg", textDecoration: "none" }}
            >
              <IkonaTelefon width={18} height={18} />
              <Text as="span" hideBelow="lg">
                {site.telefon}
              </Text>
            </ChakraLink>

            <BarvniNacin />

            <Button asChild colorPalette="hmelj" borderRadius="polno" px="6" hideBelow="lg">
              <NextLink href="/narocanje">Naročite se</NextLink>
            </Button>

            <IconButton
              aria-label="Odpri meni"
              variant="outline"
              borderRadius="m"
              borderColor="obrobaKrepka"
              color="tekst"
              hideFrom="lg"
              onClick={onOpen}
            >
              <IkonaMeni width={22} height={22} />
            </IconButton>
          </HStack>
        </Flex>
      </Container>

      <Drawer.Root open={open} onOpenChange={(e) => (e.open ? onOpen() : onClose())} placement="end">
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content bg="ploskev">
              <Drawer.Header borderBottomWidth="1px" borderColor="obroba">
                <Drawer.Title fontFamily="heading">Meni</Drawer.Title>
                <Drawer.CloseTrigger asChild position="static">
                  <Button variant="ghost" size="sm" color="tekstMehko">
                    Zapri
                  </Button>
                </Drawer.CloseTrigger>
              </Drawer.Header>

              <Drawer.Body>
                <Stack gap="0" separator={<Box borderBottomWidth="1px" borderColor="obroba" />}>
                  {[
                    { naslov: "Domov", pot: "/" },
                    ...navigacija,
                    ...mobilneDodatne,
                  ].map((p) => {
                    // V predalu so podstrani naštete posebej, zato tu ne
                    // označujemo nadrejene postavke — sicer bi svetili dve vrstici.
                    const aktivna = zadene(p.pot, trenutna);
                    return (
                      <ChakraLink
                        key={p.pot}
                        asChild
                        py="3.5"
                        pl="3"
                        borderLeftWidth="3px"
                        borderColor={aktivna ? "primarna" : "transparent"}
                        fontSize="1.05rem"
                        fontWeight={aktivna ? "700" : "600"}
                        color={aktivna ? "hmelj.fg" : "tekst"}
                        textDecoration="none"
                        _hover={{ color: "hmelj.fg", textDecoration: "none" }}
                        onClick={onClose}
                      >
                        <NextLink href={p.pot} aria-current={aktivna ? "page" : undefined}>
                          {p.naslov}
                        </NextLink>
                      </ChakraLink>
                    );
                  })}
                </Stack>
              </Drawer.Body>

              <Drawer.Footer borderTopWidth="1px" borderColor="obroba">
                <Button asChild colorPalette="hmelj" borderRadius="polno" w="full" onClick={onClose}>
                  <NextLink href="/narocanje">Naročite se</NextLink>
                </Button>
              </Drawer.Footer>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </Box>
  );
}
