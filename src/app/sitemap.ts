import type { MetadataRoute } from "next";
import { lokalneStrani } from "@/lib/lokacije";
import { site } from "@/lib/site";
import { clanki, terapije } from "@/lib/vsebina";

export default function sitemap(): MetadataRoute.Sitemap {
  const zdaj = new Date();

  const osnovne: { pot: string; p: number; f: "weekly" | "monthly" | "yearly" }[] = [
    { pot: "/", p: 1.0, f: "weekly" },
    { pot: "/narocanje/", p: 0.9, f: "monthly" },
    { pot: "/cenik/", p: 0.9, f: "monthly" },
    { pot: "/terapije/", p: 0.9, f: "monthly" },
    { pot: "/kontakt/", p: 0.8, f: "monthly" },
    { pot: "/salon-zalec/", p: 0.8, f: "monthly" },
    { pot: "/kako-poteka/", p: 0.8, f: "monthly" },
    { pot: "/bioresonanca/", p: 0.8, f: "monthly" },
    { pot: "/pogosta-vprasanja/", p: 0.7, f: "monthly" },
    { pot: "/o-terapevtki/", p: 0.7, f: "yearly" },
    { pot: "/politika-zasebnosti/", p: 0.2, f: "yearly" },
  ];

  return [
    ...osnovne.map((s) => ({
      url: `${site.url}${s.pot}`,
      lastModified: zdaj,
      changeFrequency: s.f,
      priority: s.p,
    })),
    ...lokalneStrani.map((l) => ({
      url: `${site.url}/${l.slug}/`,
      lastModified: zdaj,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...terapije.map((t) => ({
      url: `${site.url}/terapije/${t.slug}/`,
      lastModified: zdaj,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...clanki.map((c) => ({
      url: `${site.url}/bioresonanca/${c.slug}/`,
      lastModified: new Date(c.datum),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
