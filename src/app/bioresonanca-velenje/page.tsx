import type { Metadata } from "next";
import LokalnaStran from "@/components/LokalnaStran";
import { lokalneStrani } from "@/lib/lokacije";

const l = lokalneStrani.find((x) => x.slug === "bioresonanca-velenje")!;

export const metadata: Metadata = {
  title: { absolute: `${l.seoNaslov} | Bioresonanca Futura` },
  description: l.seoOpis,
  alternates: { canonical: `/${l.slug}/` },
  openGraph: {
    title: l.seoNaslov,
    description: l.seoOpis,
    url: `/${l.slug}/`,
    type: "website",
  },
};

export default function Stran() {
  return <LokalnaStran l={l} />;
}
