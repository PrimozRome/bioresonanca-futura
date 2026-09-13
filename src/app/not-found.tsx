import { Button, HStack, Stack } from "@chakra-ui/react";
import NextLink from "next/link";
import { Naslov, Oznaka, Ovoj, Sekcija, Uvod } from "@/components/Osnove";

export default function NajdenoNi() {
  return (
    <Sekcija>
      <Ovoj>
        <Stack gap="5" maxW="640px">
          <Oznaka>Napaka 404</Oznaka>
          <Naslov raven="h1">Te strani ni</Naslov>
          <Uvod>
            Stran, ki ste jo iskali, ne obstaja ali pa se je ob prenovi
            preselila. Spodaj so povezave, ki vas bodo verjetno pripeljale do
            cilja.
          </Uvod>
          <HStack gap="3" flexWrap="wrap" mt="2">
            <Button asChild colorPalette="hmelj" borderRadius="polno">
              <NextLink href="/">Na domačo stran</NextLink>
            </Button>
            <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
              <NextLink href="/terapije">Terapije</NextLink>
            </Button>
            <Button asChild variant="outline" colorPalette="hmelj" borderRadius="polno">
              <NextLink href="/kontakt">Kontakt</NextLink>
            </Button>
          </HStack>
        </Stack>
      </Ovoj>
    </Sekcija>
  );
}
