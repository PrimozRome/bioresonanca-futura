import type { Metadata, Viewport } from "next";
import { Literata, Karla } from "next/font/google";
import Glava from "@/components/Glava";
import Noga from "@/components/Noga";
import Ponudnik from "@/components/Ponudnik";
import { SchemaPodjetje, SchemaStran } from "@/components/Schema";
import { site } from "@/lib/site";

const literata = Literata({
  subsets: ["latin-ext"],
  weight: ["400", "600"],
  variable: "--font-literata",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-karla",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Bioresonanca Celje, Velenje in Žalec | Bioresonanca Futura",
    template: "%s | Bioresonanca Futura",
  },
  description:
    "Bioresonančne obravnave z napravo BICOM Optima v Žalcu — 12 minut iz Celja, 20 iz Velenja. Alergije, intolerance, odvajanje od kajenja. Pokličite za termin.",
  applicationName: site.ime,
  authors: [{ name: site.ime }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "sl_SI",
    siteName: site.ime,
    url: site.url,
    title: "Bioresonanca Celje, Velenje in Žalec | Bioresonanca Futura",
    description:
      "Bioresonančne obravnave z napravo BICOM Optima v središču Žalca. Alergije, intolerance na hrano, odvajanje od kajenja.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.ime }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bioresonanca Celje, Velenje in Žalec | Bioresonanca Futura",
    description:
      "Bioresonančne obravnave z napravo BICOM Optima v središču Žalca.",
    images: [{ url: "/og.png", alt: site.ime }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FCFDFB" },
    { media: "(prefers-color-scheme: dark)", color: "#141712" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="sl"
      className={`${literata.variable} ${karla.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Ponudnik>
          <Glava />
          <main id="vsebina">{children}</main>
          <Noga />
        </Ponudnik>
        <SchemaPodjetje />
        <SchemaStran />
      </body>
    </html>
  );
}
