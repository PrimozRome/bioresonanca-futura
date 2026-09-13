"use server";

import { site } from "@/lib/site";

// ============================================================
//  Oddaja obrazcev prek Resend HTTP API.
//  Namenoma brez npm odvisnosti — uporabljamo fetch.
//
//  Potrebne spremenljivke okolja (.env.local oziroma Vercel):
//    RESEND_API_KEY   ključ z resend.com
//    POSTA_OD         potrjen pošiljatelj, npr. "Spletni obrazec <obrazec@bioresonanca-futura.net>"
//    POSTA_ZA         prejemnik (privzeto e-naslov iz site.ts)
// ============================================================

export type Stanje = {
  ok: boolean | null;
  sporocilo: string;
  napake?: Record<string, string>;
};

export const zacetnoStanje: Stanje = { ok: null, sporocilo: "" };

const MIN_CAS_MS = 3000; // hitreje kot 3 s = skoraj gotovo robot

function ubezi(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function preveri(fd: FormData) {
  const napake: Record<string, string> = {};
  const ime = String(fd.get("ime") ?? "").trim();
  const telefon = String(fd.get("telefon") ?? "").trim();
  const email = String(fd.get("email") ?? "").trim();
  const sporocilo = String(fd.get("sporocilo") ?? "").trim();
  const privolitev = fd.get("privolitev");

  if (ime.length < 2) napake.ime = "Vnesite ime in priimek.";
  if (telefon.replace(/[^0-9+]/g, "").length < 8)
    napake.telefon = "Vnesite telefonsko številko, na kateri ste dosegljivi.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    napake.email = "E-naslov vnesite v obliki ime@domena.si.";
  if (sporocilo.length < 10)
    napake.sporocilo = "Na kratko opišite, kaj vas teži — vsaj nekaj besed.";
  if (!privolitev) napake.privolitev = "Za obdelavo podatkov potrebujemo vaše soglasje.";

  return { napake, ime, telefon, email, sporocilo };
}

export async function posljiSporocilo(
  _prev: Stanje,
  fd: FormData,
): Promise<Stanje> {
  // --- past za robote: polje, ki ga človek ne vidi in ne izpolni ---
  if (String(fd.get("naslov_podjetja") ?? "").length > 0) {
    return { ok: true, sporocilo: "Sporočilo je bilo poslano." };
  }

  // --- past za robote: prehiter vnos ---
  const zacetek = Number(fd.get("t0") ?? 0);
  if (zacetek && Date.now() - zacetek < MIN_CAS_MS) {
    return {
      ok: false,
      sporocilo: "Obrazec je bil izpolnjen sumljivo hitro. Poskusite znova.",
    };
  }

  const { napake, ime, telefon, email, sporocilo } = preveri(fd);
  if (Object.keys(napake).length) {
    return { ok: false, sporocilo: "Prosimo, popravite označena polja.", napake };
  }

  const vrsta = String(fd.get("vrsta") ?? "").trim();
  const termin = String(fd.get("termin") ?? "").trim();
  const kljuc = process.env.RESEND_API_KEY;
  const od = process.env.POSTA_OD;
  const za = process.env.POSTA_ZA ?? site.email;

  if (!kljuc || !od) {
    return {
      ok: false,
      sporocilo: `Pošiljanje trenutno ni na voljo. Pokličite nas na ${site.telefon} — takoj se dogovoriva.`,
    };
  }

  const naslov = vrsta
    ? `Naročanje: ${vrsta} — ${ime}`
    : `Sporočilo s spletne strani — ${ime}`;

  const html = `
    <h2>${ubezi(naslov)}</h2>
    <p><strong>Ime:</strong> ${ubezi(ime)}<br>
    <strong>Telefon:</strong> ${ubezi(telefon)}<br>
    ${email ? `<strong>E-pošta:</strong> ${ubezi(email)}<br>` : ""}
    ${vrsta ? `<strong>Vrsta obravnave:</strong> ${ubezi(vrsta)}<br>` : ""}
    ${termin ? `<strong>Želen termin:</strong> ${ubezi(termin)}<br>` : ""}</p>
    <p><strong>Sporočilo:</strong><br>${ubezi(sporocilo).replace(/\n/g, "<br>")}</p>
    <hr>
    <p style="color:#767e72;font-size:13px">Poslano prek obrazca na ${site.url}</p>
  `;

  try {
    const odgovor = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kljuc}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: od,
        to: [za],
        subject: naslov,
        html,
        ...(email ? { reply_to: email } : {}),
      }),
    });

    if (!odgovor.ok) {
      const besedilo = await odgovor.text();
      console.error("Resend napaka:", odgovor.status, besedilo);
      return {
        ok: false,
        sporocilo: `Sporočila ni bilo mogoče poslati. Pokličite nas na ${site.telefon}.`,
      };
    }
  } catch (e) {
    console.error("Napaka pri pošiljanju:", e);
    return {
      ok: false,
      sporocilo: `Sporočila ni bilo mogoče poslati. Pokličite nas na ${site.telefon}.`,
    };
  }

  return {
    ok: true,
    sporocilo: vrsta
      ? "Zahteva je poslana. Pokličemo vas v enem delovnem dnevu in potrdimo termin."
      : "Sporočilo je poslano. Odgovorimo v enem delovnem dnevu.",
  };
}
