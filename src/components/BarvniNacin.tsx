"use client";

import { ClientOnly, IconButton, Skeleton } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import type { SVGProps } from "react";

function Sonce(p: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...p}
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </svg>
  );
}

function Luna(p: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...p}
    >
      <path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" />
    </svg>
  );
}

export default function BarvniNacin() {
  const { resolvedTheme, setTheme } = useTheme();
  const temno = resolvedTheme === "dark";

  return (
    <ClientOnly fallback={<Skeleton boxSize="44px" borderRadius="m" />}>
      <IconButton
        aria-label={temno ? "Preklopi na svetlo temo" : "Preklopi na temno temo"}
        title={temno ? "Svetla tema" : "Temna tema"}
        variant="ghost"
        size="md"
        borderRadius="m"
        color="tekstMehko"
        _hover={{ bg: "ploskevTiha", color: "tekst" }}
        onClick={() => setTheme(temno ? "light" : "dark")}
      >
        {temno ? <Sonce width={20} height={20} /> : <Luna width={20} height={20} />}
      </IconButton>
    </ClientOnly>
  );
}
