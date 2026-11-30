import type { SVGProps } from "react";

const osnova: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function IkonaList(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <path d="M12 21c-4-2.5-6-5.8-6-9a6 6 0 0 1 12 0c0 3.2-2 6.5-6 9Z" />
      <path d="M12 21V8" />
      <path d="M12 12c1.8 0 3-1.3 3-3" />
    </svg>
  );
}

export function IkonaVal(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <path d="M2 12h3l2.5-7 4 14 3.5-9 2 4h5" />
    </svg>
  );
}

export function IkonaDim(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <rect x="2" y="14" width="16" height="4.5" rx="1.2" />
      <path d="M13.5 14v4.5" />
      <path d="M20.6 14v4.5" />
      <path d="M17 4.2c0 1.6 1.6 1.6 1.6 3.2s-1.6 1.6-1.6 3.2" />
      <path d="M21.2 5.4c0 1.2 1.2 1.2 1.2 2.4" />
    </svg>
  );
}

export function IkonaOtrok(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
      <path d="M10 6.5h.01M14 6.5h.01" />
    </svg>
  );
}

export function IkonaPrebava(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <path d="M6 2.6v7.2a2.6 2.6 0 0 0 5.2 0V2.6" />
      <path d="M8.6 12.4V21.4" />
      <path d="M17.6 2.6c-1.6 1.2-2.4 3.1-2.4 5.4 0 1.8.9 3 2.4 3.4V21.4" />
    </svg>
  );
}

export function IkonaGlava(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <path d="M15.5 21v-3.2c2.5-1.3 4-3.8 4-6.6A7.5 7.5 0 0 0 5 9.4L3.2 13l2 .8v2.4a2 2 0 0 0 2 2h1.8V21" />
      <path d="M12 7.5v3" />
    </svg>
  );
}

export function IkonaEnergija(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5Z" />
    </svg>
  );
}

export function IkonaKoza(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 9.5h.01M15 9h.01M9.5 15h.01M14.5 14.5h.01M12 12h.01" />
    </svg>
  );
}

export function IkonaTelefon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6A2 2 0 0 1 3.3 2H6a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.8a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2Z" />
    </svg>
  );
}

export function IkonaLokacija(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <path d="M20 10.5c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10.5" r="3" />
    </svg>
  );
}

export function IkonaUra(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.8V12l3.4 2" />
    </svg>
  );
}

export function IkonaPosta(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </svg>
  );
}

export function IkonaInfo(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.8h.01" />
    </svg>
  );
}

export function IkonaOpozorilo(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <path d="M10.3 3.6 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4.5M12 17.2h.01" />
    </svg>
  );
}

export function IkonaMeni(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} strokeWidth={2} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IkonaNaprava(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...osnova} {...p}>
      <rect x="3" y="5" width="18" height="12" rx="2.5" />
      <path d="M6.5 11.5h2l1.5-3 2 6 1.5-3h4" />
      <path d="M9 21h6" />
    </svg>
  );
}

export function IkonaCena(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const ikone = {
  list: IkonaList,
  val: IkonaVal,
  dim: IkonaDim,
  otrok: IkonaOtrok,
  prebava: IkonaPrebava,
  glava: IkonaGlava,
  energija: IkonaEnergija,
  koza: IkonaKoza,
} as const;
