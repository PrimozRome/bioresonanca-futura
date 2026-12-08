import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

// ============================================================
//  Oblikovni sistem HMELJ v Chakra UI v3
//
//  Barve so izpeljane iz logotipa Bioresonance Futura:
//    oliva  #6A9641  (hmelj.500)
//    limeta #8DC63F  (znamka, samo logotip)
//
//  Družine:
//    hmelj   primarna zelena
//    kamen   nevtralna z zelenim podtonom
//    jantar  poudarek — cene, oznake, sezonske ponudbe
//    voda    razlagalni deli — koraki postopka, obvestila
// ============================================================

const config = defineConfig({
  // Chakra sam pripne CSS spremenljivke z začetnico --hmelj-*,
  // da jih lahko uporabimo tudi v navadnem CSS zunaj komponent.
  cssVarsPrefix: "hmelj",

  globalCss: {
    "html, body": {
      bg: "ozadje",
      color: "tekst",
      fontFamily: "body",
      fontSize: "17px",
      lineHeight: "1.65",
      textRendering: "optimizeLegibility",
    },
    "*::selection": {
      bg: "hmelj.200",
      color: "hmelj.900",
    },
    "*:focus-visible": {
      outline: "2.5px solid",
      outlineColor: "hmelj.500",
      outlineOffset: "3px",
      borderRadius: "3px",
    },
  },

  theme: {
    // ---------------- osnovni žetoni ----------------
    tokens: {
      colors: {
        hmelj: {
          50: { value: "#F3F8EF" },
          100: { value: "#E5F0DE" },
          200: { value: "#CBDFC0" },
          300: { value: "#A7C795" },
          400: { value: "#83AC6B" },
          500: { value: "#6A9641" },
          600: { value: "#4E7439" },
          700: { value: "#3C5A2C" },
          800: { value: "#2C4321" },
          900: { value: "#1E2E16" },
          950: { value: "#131C0F" },
        },
        kamen: {
          50: { value: "#F4F6F2" },
          100: { value: "#E7EAE4" },
          200: { value: "#D4D9D1" },
          300: { value: "#B7BDB4" },
          400: { value: "#969D92" },
          500: { value: "#767E72" },
          600: { value: "#5B6357" },
          700: { value: "#434A40" },
          800: { value: "#2C312A" },
          900: { value: "#1C201A" },
          950: { value: "#141712" },
        },
        jantar: {
          50: { value: "#FDF8EF" },
          100: { value: "#F7EBD6" },
          200: { value: "#EED8B4" },
          300: { value: "#E5BC7F" },
          400: { value: "#DDA24A" },
          500: { value: "#C2801E" },
          600: { value: "#9C6416" },
          700: { value: "#7D4F11" },
          800: { value: "#5E3B0D" },
          900: { value: "#3F2708" },
          950: { value: "#2F2413" },
        },
        voda: {
          50: { value: "#EDF5F4" },
          100: { value: "#DCECEA" },
          200: { value: "#C2DBD9" },
          300: { value: "#94BFBC" },
          400: { value: "#6BA29F" },
          500: { value: "#4A8280" },
          600: { value: "#3A6E6C" },
          700: { value: "#2F5F5E" },
          800: { value: "#1F4443" },
          900: { value: "#152826" },
          950: { value: "#0E1C1B" },
        },
        // Barvi iz logotipa — rezervirani za znamko, ne za vmesnik.
        znamka: {
          oliva: { value: "#6A9641" },
          limeta: { value: "#8DC63F" },
          svetla: { value: "#AAD15C" },
        },
        napaka: {
          50: { value: "#F8EBEA" },
          200: { value: "#E8B5B1" },
          500: { value: "#A83A32" },
          600: { value: "#8E302A" },
          900: { value: "#2E1D1B" },
        },
      },

      fonts: {
        heading: { value: "var(--font-literata), Georgia, 'Times New Roman', serif" },
        body: { value: "var(--font-karla), 'Helvetica Neue', Arial, sans-serif" },
      },

      radii: {
        s: { value: "6px" },
        m: { value: "10px" },
        l: { value: "16px" },
        xl: { value: "24px" },
        polno: { value: "999px" },
      },

      shadows: {
        s1: { value: "0 1px 2px rgba(28,32,26,.06), 0 1px 1px rgba(28,32,26,.04)" },
        s2: { value: "0 4px 14px rgba(28,32,26,.07), 0 1px 3px rgba(28,32,26,.05)" },
        s3: { value: "0 14px 40px rgba(28,32,26,.10), 0 3px 10px rgba(28,32,26,.05)" },
      },

      sizes: {
        ovoj: { value: "1140px" },
        // Pasici nad vsebino — glava in drobtinice — sta namenoma širši od
        // vsebine. Navigacija s šestimi postavkami, telefonom in gumbom
        // potrebuje več prostora, kot ga ima tekoče besedilo, logotip pa ob
        // tem dobi zrak okoli sebe. Stran ima zato dve levi liniji: pasice
        // pri "pasica", vsebino pri "ovoj". Kdor to razveljavi, naj nastavi
        // isto vrednost kot "ovoj" — ne samo na enem od obeh mest.
        pasica: { value: "1280px" },
        ozko: { value: "780px" },
        // Največja udobna dolžina vrstice za tekoče besedilo
        besedilo: { value: "68ch" },
        uvod: { value: "62ch" },
      },
    },

    // ---------------- pomenski žetoni ----------------
    // Vse komponente se sklicujejo SAMO nanje, nikoli neposredno
    // na odtenek — tako temni način deluje brez podvajanja slogov.
    semanticTokens: {
      colors: {
        ozadje: {
          value: { base: "#FCFDFB", _dark: "{colors.kamen.950}" },
        },
        ploskev: {
          value: { base: "white", _dark: "{colors.kamen.900}" },
        },
        ploskevMirna: {
          value: { base: "{colors.hmelj.50}", _dark: "#232821" },
        },
        ploskevTiha: {
          value: { base: "{colors.kamen.100}", _dark: "{colors.kamen.800}" },
        },
        obroba: {
          value: { base: "#DFE4DB", _dark: "#343A32" },
        },
        obrobaKrepka: {
          value: { base: "{colors.kamen.300}", _dark: "#4A5147" },
        },
        tekst: {
          value: { base: "{colors.kamen.900}", _dark: "#EFF2EC" },
        },
        tekstMehko: {
          value: { base: "{colors.kamen.600}", _dark: "{colors.kamen.300}" },
        },
        tekstTiho: {
          value: { base: "{colors.kamen.500}", _dark: "{colors.kamen.400}" },
        },
        primarna: {
          value: { base: "{colors.hmelj.600}", _dark: "{colors.hmelj.300}" },
        },
        primarnaHover: {
          value: { base: "{colors.hmelj.700}", _dark: "{colors.hmelj.200}" },
        },
        naPrimarni: {
          value: { base: "white", _dark: "{colors.hmelj.950}" },
        },
        poudarek: {
          value: { base: "{colors.jantar.700}", _dark: "{colors.jantar.400}" },
        },
        opozorilo: {
          value: { base: "{colors.napaka.500}", _dark: "#E8908A" },
        },
        opozoriloPloskev: {
          value: { base: "{colors.napaka.50}", _dark: "{colors.napaka.900}" },
        },

        // Paleta za colorPalette="hmelj"
        hmelj: {
          solid: { value: "{colors.hmelj.600}" },
          contrast: { value: "white" },
          fg: { value: { base: "{colors.hmelj.700}", _dark: "{colors.hmelj.300}" } },
          muted: { value: { base: "{colors.hmelj.100}", _dark: "#26301F" } },
          subtle: { value: { base: "{colors.hmelj.50}", _dark: "#1F2A19" } },
          emphasized: { value: { base: "{colors.hmelj.200}", _dark: "{colors.hmelj.800}" } },
          focusRing: { value: "{colors.hmelj.500}" },
        },
        jantar: {
          solid: { value: "{colors.jantar.600}" },
          contrast: { value: "white" },
          fg: { value: { base: "{colors.jantar.700}", _dark: "{colors.jantar.400}" } },
          muted: { value: { base: "{colors.jantar.100}", _dark: "{colors.jantar.950}" } },
          subtle: { value: { base: "{colors.jantar.50}", _dark: "#241B0E" } },
          emphasized: { value: { base: "{colors.jantar.200}", _dark: "{colors.jantar.800}" } },
          focusRing: { value: "{colors.jantar.500}" },
        },
        voda: {
          solid: { value: "{colors.voda.700}" },
          contrast: { value: "white" },
          fg: { value: { base: "{colors.voda.800}", _dark: "{colors.voda.200}" } },
          muted: { value: { base: "{colors.voda.50}", _dark: "{colors.voda.900}" } },
          subtle: { value: { base: "{colors.voda.50}", _dark: "#122220" } },
          emphasized: { value: { base: "{colors.voda.200}", _dark: "#2A4644" } },
          focusRing: { value: "{colors.voda.500}" },
        },
      },
    },

    // ---------------- tipografija ----------------
    textStyles: {
      junak: {
        value: {
          fontFamily: "heading",
          fontWeight: "600",
          fontSize: "clamp(2rem, 1.4rem + 2.8vw, 3.2rem)",
          lineHeight: "1.13",
          letterSpacing: "-0.022em",
          textWrap: "balance",
        },
      },
      naslov2: {
        value: {
          fontFamily: "heading",
          fontWeight: "600",
          fontSize: "clamp(1.55rem, 1.2rem + 1.6vw, 2.2rem)",
          lineHeight: "1.2",
          letterSpacing: "-0.015em",
          textWrap: "balance",
        },
      },
      naslov3: {
        value: {
          fontFamily: "heading",
          fontWeight: "600",
          fontSize: "clamp(1.2rem, 1.05rem + 0.7vw, 1.45rem)",
          lineHeight: "1.25",
          textWrap: "balance",
        },
      },
      uvod: {
        value: {
          fontFamily: "heading",
          fontSize: "clamp(1.08rem, 1rem + 0.5vw, 1.25rem)",
          lineHeight: "1.6",
          color: "tekstMehko",
        },
      },
      telo: {
        value: {
          fontFamily: "body",
          fontSize: "1rem",
          lineHeight: "1.65",
        },
      },
      oznaka: {
        value: {
          fontFamily: "body",
          fontSize: "0.75rem",
          fontWeight: "700",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          // Brez tega podeduje 1.65 iz telesa in pod nadnaslovom nastane
          // nekaj pikslov prazne vrstice, ki ga odmakne od naslova.
          lineHeight: "1.2",
        },
      },
      cena: {
        value: {
          fontFamily: "heading",
          fontWeight: "600",
          fontSize: "1.42rem",
          fontVariantNumeric: "tabular-nums",
        },
      },
    },

    // ---------------- ponovljivi sloji ----------------
    layerStyles: {
      kartica: {
        value: {
          bg: "ploskev",
          borderWidth: "1px",
          borderColor: "obroba",
          borderRadius: "l",
          boxShadow: "s1",
        },
      },
      panel: {
        value: {
          bg: "ploskev",
          borderWidth: "1px",
          borderColor: "obroba",
          borderRadius: "xl",
          boxShadow: "s2",
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
