"use client";

import {
  Box,
  Button,
  chakra,
  Checkbox,
  Field,
  HStack,
  Input,
  NativeSelect,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { IkonaOpozorilo } from "./Ikone";
import { posljiSporocilo, zacetnoStanje } from "@/app/actions";
import { terapije } from "@/lib/vsebina";

function Gumb({ napis }: { napis: string }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      colorPalette="hmelj"
      borderRadius="polno"
      w="full"
      size="lg"
      loading={pending}
      loadingText="Pošiljam …"
    >
      {napis}
    </Button>
  );
}

function Uspeh({ sporocilo }: { sporocilo: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <HStack
      ref={ref}
      tabIndex={-1}
      role="status"
      align="flex-start"
      gap="4"
      p="6"
      borderRadius="l"
      borderWidth="1px"
      borderColor="voda.emphasized"
      bg="voda.muted"
      color="voda.fg"
      outline="none"
    >
      <Box flexShrink="0" mt="1">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 2.7 2.7L16 9.4" />
        </svg>
      </Box>
      <Text fontSize="0.95rem" maxW="60ch">
        <Text as="b" display="block" mb="1">
          Hvala za sporočilo
        </Text>
        {sporocilo}
      </Text>
    </HStack>
  );
}

export default function Obrazec({
  vrsta = "kontakt",
  idPredpona = "k",
}: {
  vrsta?: "kontakt" | "narocanje";
  idPredpona?: string;
}) {
  const [stanje, oddaj] = useActionState(posljiSporocilo, zacetnoStanje);
  const [t0, setT0] = useState(0);
  const napakaRef = useRef<HTMLDivElement>(null);

  // Čas prikaza obrazca — služi za prepoznavo robotov.
  useEffect(() => setT0(Date.now()), []);
  useEffect(() => {
    if (stanje.ok === false) napakaRef.current?.focus();
  }, [stanje]);

  if (stanje.ok === true) return <Uspeh sporocilo={stanje.sporocilo} />;

  const id = (s: string) => `${idPredpona}-${s}`;
  const napaka = (p: string) => stanje.napake?.[p];

  return (
    <chakra.form action={oddaj} display="flex" flexDirection="column" gap="4">
      <input type="hidden" name="t0" value={t0} />

      {/* Past za robote — skrita pred ljudmi in pred bralniki zaslona */}
      <Box aria-hidden="true" position="absolute" left="-9999px">
        <label htmlFor={id("hp")}>Naslov podjetja</label>
        <input
          id={id("hp")}
          name="naslov_podjetja"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </Box>

      {stanje.ok === false ? (
        <HStack
          ref={napakaRef}
          tabIndex={-1}
          role="alert"
          align="flex-start"
          gap="4"
          p="5"
          borderRadius="m"
          borderWidth="1px"
          borderColor="jantar.emphasized"
          bg="jantar.muted"
          color="jantar.fg"
          outline="none"
        >
          <Box flexShrink="0" mt="0.5">
            <IkonaOpozorilo width={20} height={20} />
          </Box>
          <Text fontSize="0.92rem">{stanje.sporocilo}</Text>
        </HStack>
      ) : null}

      <SimpleGrid columns={{ base: 1, sm: 2 }} gap="4">
        <Field.Root invalid={!!napaka("ime")}>
          <Field.Label htmlFor={id("ime")}>Ime in priimek</Field.Label>
          <Input
            id={id("ime")}
            name="ime"
            autoComplete="name"
            borderRadius="m"
          />
          <Field.ErrorText>{napaka("ime")}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!napaka("telefon")}>
          <Field.Label htmlFor={id("telefon")}>Telefon</Field.Label>
          <Input
            id={id("telefon")}
            name="telefon"
            type="tel"
            autoComplete="tel"
            borderRadius="m"
          />
          <Field.ErrorText>{napaka("telefon")}</Field.ErrorText>
        </Field.Root>
      </SimpleGrid>

      <Field.Root invalid={!!napaka("email")}>
        <Field.Label htmlFor={id("email")}>
          E-pošta{" "}
          <Text as="span" color="tekstTiho" fontWeight="400">
            — neobvezno
          </Text>
        </Field.Label>
        <Input
          id={id("email")}
          name="email"
          type="email"
          autoComplete="email"
          borderRadius="m"
        />
        <Field.ErrorText>{napaka("email")}</Field.ErrorText>
      </Field.Root>

      {vrsta === "narocanje" ? (
        <>
          <Field.Root>
            <Field.Label htmlFor={id("vrsta")}>Vrsta obravnave</Field.Label>
            <NativeSelect.Root borderRadius="m">
              <NativeSelect.Field
                id={id("vrsta")}
                name="vrsta"
                defaultValue="Prvi obisk z diagnostiko"
              >
                <option>Prvi obisk z diagnostiko</option>
                <option>Nadaljnja terapija</option>
                {terapije.map((t) => (
                  <option key={t.slug}>{t.naslov}</option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>

          <Field.Root>
            <Field.Label htmlFor={id("termin")}>
              Kdaj vam ustreza{" "}
              <Text as="span" color="tekstTiho" fontWeight="400">
                — neobvezno
              </Text>
            </Field.Label>
            <Input
              id={id("termin")}
              name="termin"
              borderRadius="m"
              placeholder="npr. popoldne po 17. uri, najraje v torek ali četrtek"
            />
          </Field.Root>
        </>
      ) : null}

      <Field.Root invalid={!!napaka("sporocilo")}>
        <Field.Label htmlFor={id("sporocilo")}>
          {vrsta === "narocanje" ? "Na kratko o vaših težavah" : "Sporočilo"}
        </Field.Label>
        <Textarea
          id={id("sporocilo")}
          name="sporocilo"
          minH="130px"
          borderRadius="m"
          placeholder="Kaj vas teži, kako dolgo že in kaj ste do zdaj poskusili."
        />
        <Field.ErrorText>{napaka("sporocilo")}</Field.ErrorText>
      </Field.Root>

      <Field.Root invalid={!!napaka("privolitev")}>
        <Checkbox.Root
          name="privolitev"
          value="da"
          colorPalette="hmelj"
          alignItems="flex-start"
          cursor="pointer"
        >
          <Checkbox.HiddenInput />
          <Checkbox.Control mt="0.5" />
          <Checkbox.Label
            fontSize="0.88rem"
            fontWeight="400"
            color="tekstMehko"
            lineHeight="1.5"
          >
            Strinjam se, da Bioresonanca Futura moje podatke uporabi za odgovor
            in dogovor o terminu. Podatkov ne posredujemo tretjim osebam.
          </Checkbox.Label>
        </Checkbox.Root>
        <Field.ErrorText>{napaka("privolitev")}</Field.ErrorText>
      </Field.Root>

      <Gumb
        napis={
          vrsta === "narocanje"
            ? "Pošljite zahtevo za termin"
            : "Pošljite sporočilo"
        }
      />
    </chakra.form>
  );
}
