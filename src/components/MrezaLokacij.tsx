import { SimpleGrid, Text } from "@chakra-ui/react";
import { Kartica } from "./Deli";
import { Naslov } from "./Osnove";
import { lokacije } from "@/lib/vsebina";

// ============================================================
//  Seznam krajev, iz katerih ljudje prihajajo — urejen po
//  oddaljenosti. Uporabljata ga domača stran in Salon Žalec,
//  da sta seznama vedno enaka.
// ============================================================

export default function MrezaLokacij({
  /** Na strani Salon Žalec Žalca ne povezujemo samega nase */
  brezPovezaveNa,
}: {
  brezPovezaveNa?: string;
}) {
  return (
    <SimpleGrid columns={{ base: 2, sm: 3, lg: 4 }} gap="4" alignItems="stretch">
      {lokacije.map((l) => {
        const pot = l.kraj === brezPovezaveNa ? undefined : l.pot;
        const tu = l.km === 0;

        return (
          <Kartica key={l.kraj} pot={pot} p="5" gap="1">
            <Naslov raven="h3" fontSize="1.1rem" color={tu ? "hmelj.fg" : undefined}>
              {l.kraj}
            </Naslov>
            <Text fontSize="0.92rem" color="tekstMehko">
              {l.opis ?? `${l.vozna} vožnje · ${l.razdalja}`}
            </Text>
            {pot ? (
              <Text fontWeight="700" fontSize="0.88rem" color="hmelj.fg" mt="auto" pt="2">
                Več →
              </Text>
            ) : null}
          </Kartica>
        );
      })}
    </SimpleGrid>
  );
}
