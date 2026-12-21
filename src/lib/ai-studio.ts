import { z } from "zod";

export const AiStylePresetSchema = z.enum([
  "floral-acuarela",
  "selflove-paris",
  "coquette-anime",
  "madre-corona",
  "momazo-cafe",
  "fe-botanica",
  "sakura-jdm",
]);

export type AiStylePreset = z.infer<typeof AiStylePresetSchema>;

export interface AiStyleDefinition {
  id: AiStylePreset;
  name: string;
  description: string;
  palette: [string, string, string];
  suggestedPrompt: string;
}

export const AI_STYLE_PRESETS: AiStyleDefinition[] = [
  {
    id: "floral-acuarela",
    name: "Floral Acuarela & Oro",
    description: "Peonías suaves, botánica fina y serif editorial elegante",
    palette: ["#0B254E", "#D61977", "#FCE7F3"],
    suggestedPrompt:
      "Peonías rosa pastel con destellos dorados y frase Florece sin prisa",
  },
  {
    id: "selflove-paris",
    name: "Chic Parisino & Café",
    description: "Estética tote bag, café helado, lazos y tipografía fina",
    palette: ["#0B254E", "#E11D74", "#FDF2F7"],
    suggestedPrompt:
      "Club del café helado con lazo rosa coquette y energía bonita",
  },
  {
    id: "coquette-anime",
    name: "Anime Pastel Coquette",
    description: "Luna creciente, pétalos sakura y brillo manga en tonos pastel",
    palette: ["#0B254E", "#F472B6", "#E0F2FE"],
    suggestedPrompt:
      "Luna mágica con cerezos sakura, estrellas brillantes y lazo de seda",
  },
  {
    id: "madre-corona",
    name: "Corona Floral · Mamá",
    description: "Escudo delicado con rosas y dorado para regalos inolvidables",
    palette: ["#0B254E", "#D61977", "#FDE68A"],
    suggestedPrompt:
      "La mejor mamá del mundo edición especial con flores y amor infinito",
  },
  {
    id: "momazo-cafe",
    name: "Momazo Chic & Café",
    description: "Sello retro vibrante de humor girly para mugs y camisetas",
    palette: ["#0B254E", "#E00A76", "#FEF08A"],
    suggestedPrompt:
      "Primero mi café helado y luego resolvemos la vida en Bogotá",
  },
  {
    id: "fe-botanica",
    name: "Fe Botánica Dorada",
    description: "Cruz de línea fina con ramas de olivo y acento champagne",
    palette: ["#0B254E", "#D4A259", "#FDF2F7"],
    suggestedPrompt:
      "Gracia sobre gracia con rama de olivo dorada y luz suave",
  },
  {
    id: "sakura-jdm",
    name: "Sakura Street Aesthetic",
    description: "Póster motor rosa sakura con estética revista japonesa",
    palette: ["#0B254E", "#09A6E6", "#F9A8D4"],
    suggestedPrompt:
      "Noches de sakura en Tokio estilo póster estético rosa y cian",
  },
];

const BLOCKED_COPYRIGHT_TERMS = [
  "disney",
  "nike swoosh",
  "adidas logo",
  "louis vuitton",
  "gucci logo",
  "chanel logo",
  "coca-cola logo",
  "barbie official logo",
];

export function evaluatePromptModeration(prompt: string): {
  allowed: boolean;
  reason?: string;
} {
  const normalized = prompt.trim().toLowerCase();
  if (normalized.length < 4) {
    return {
      allowed: false,
      reason:
        "Cuéntanos tu idea con al menos 4 caracteres para crear el diseño.",
    };
  }
  const hit = BLOCKED_COPYRIGHT_TERMS.find((term) => normalized.includes(term));
  if (hit) {
    return {
      allowed: false,
      reason: `Política de marcas: evita solicitar logotipos registrados exactos ("${hit}"). Describe un concepto estético original.`,
    };
  }
  return { allowed: true };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function splitHeadline(prompt: string): [string, string] {
  const clean = prompt
    .replace(/[^\p{L}\p{N}\s·\-!¡¿?&]/gu, "")
    .trim()
    .toUpperCase();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= 2) {
    return [words.join(" ") || "GARMINO STUDIO", "EDICIÓN ESPECIAL"];
  }
  const mid = Math.min(3, Math.ceil(words.length / 2));
  return [
    words.slice(0, mid).join(" ").slice(0, 24),
    words.slice(mid, mid + 4).join(" ").slice(0, 28),
  ];
}

/**
 * Generates a high-resolution 1200x1200 print-ready feminine aesthetic SVG Data URL
 * tailored to the user's prompt & chosen Garmino style preset.
 */
export function buildProceduralStudioArtSvg(
  prompt: string,
  style: AiStylePreset
): {
  dataUrl: string;
  headline: string;
  subline: string;
  naturalWidth: number;
  naturalHeight: number;
} {
  const preset =
    AI_STYLE_PRESETS.find((p) => p.id === style) ?? AI_STYLE_PRESETS[0];
  const [primary, accent, highlight] = preset.palette;
  const [line1, line2] = splitHeadline(prompt);
  const safe1 = escapeXml(line1);
  const safe2 = escapeXml(line2);
  const safeBadge = escapeXml(preset.name.toUpperCase());

  let centerMotif = "";

  if (style === "floral-acuarela" || style === "madre-corona") {
    centerMotif = `
      <circle cx="600" cy="435" r="245" fill="${highlight}" opacity="0.88" />
      <circle cx="600" cy="435" r="220" fill="none" stroke="${accent}" stroke-width="5" stroke-dasharray="14 10" />
      <ellipse cx="525" cy="430" rx="88" ry="56" transform="rotate(-24 525 430)" fill="${accent}" opacity="0.32" />
      <ellipse cx="675" cy="430" rx="88" ry="56" transform="rotate(24 675 430)" fill="${accent}" opacity="0.32" />
      <circle cx="600" cy="435" r="82" fill="${accent}" opacity="0.88" />
      <circle cx="600" cy="435" r="46" fill="none" stroke="#FFFFFF" stroke-width="4" />
      <circle cx="600" cy="435" r="14" fill="#F9C018" />
      <path d="M380 285 Q388 315 418 323 Q388 331 380 361 Q372 331 342 323 Q372 315 380 285 Z" fill="#F9C018" />
      <path d="M825 295 Q831 318 855 325 Q831 332 825 355 Q819 332 795 325 Q819 318 825 295 Z" fill="#F9C018" />
    `;
  } else if (style === "coquette-anime") {
    centerMotif = `
      <rect x="220" y="160" width="760" height="520" rx="44" fill="${highlight}" stroke="${primary}" stroke-width="6" />
      <path d="M645 245 A170 170 0 1 0 645 565 A132 132 0 1 1 645 245 Z" fill="#F9C018" stroke="${primary}" stroke-width="5" />
      <g transform="translate(600 560)">
        <path d="M0 0 C-88 -58, -130 16, -48 34 L-84 86 L-40 72 L-10 26 Z" fill="${accent}" stroke="${primary}" stroke-width="4" />
        <path d="M0 0 C88 -58, 130 16, 48 34 L84 86 L40 72 L10 26 Z" fill="${accent}" stroke="${primary}" stroke-width="4" />
        <circle cx="0" cy="8" r="18" fill="${primary}" />
      </g>
      <text x="930" y="240" text-anchor="end" font-family="sans-serif" font-weight="800" font-size="34" fill="${primary}">桜 · 夢</text>
    `;
  } else if (style === "fe-botanica") {
    centerMotif = `
      <circle cx="600" cy="435" r="230" fill="${highlight}" />
      <line x1="600" y1="195" x2="600" y2="665" stroke="${accent}" stroke-width="22" stroke-linecap="round" />
      <line x1="455" y1="365" x2="745" y2="365" stroke="${accent}" stroke-width="22" stroke-linecap="round" />
      <path d="M485 570 C535 485, 665 425, 715 310" fill="none" stroke="${primary}" stroke-width="5" stroke-linecap="round" />
      <circle cx="600" cy="365" r="20" fill="#FFFFFF" stroke="${accent}" stroke-width="5" />
    `;
  } else if (style === "sakura-jdm") {
    centerMotif = `
      <rect x="190" y="175" width="820" height="500" rx="30" fill="${primary}" />
      <line x1="230" y1="265" x2="970" y2="265" stroke="${highlight}" stroke-width="5" />
      <circle cx="600" cy="460" r="145" fill="${highlight}" opacity="0.9" />
      <path d="M310 555 Q480 415 660 440 T900 520 L880 578 L320 578 Z" fill="${accent}" />
      <text x="240" y="236" font-family="monospace" font-weight="700" font-size="30" fill="#FFFFFF">SAKURA SPEC // 300 DPI</text>
      <text x="955" y="236" text-anchor="end" font-family="sans-serif" font-weight="800" font-size="30" fill="${highlight}">桜 JDM</text>
    `;
  } else {
    centerMotif = `
      <circle cx="600" cy="435" r="245" fill="${highlight}" stroke="${primary}" stroke-width="8" />
      <circle cx="600" cy="435" r="218" fill="none" stroke="${accent}" stroke-width="5" stroke-dasharray="16 10" />
      <path d="M600 325 C555 268, 455 305, 495 385 C530 455, 600 515, 600 515 C600 515, 670 455, 705 385 C745 305, 645 268, 600 325 Z" fill="${accent}" stroke="${primary}" stroke-width="6" />
      <path d="M350 305 Q358 335 388 343 Q358 351 350 381 Q342 351 312 343 Q342 335 350 305 Z" fill="#F9C018" />
      <path d="M850 315 Q858 345 888 353 Q858 361 850 391 Q842 361 812 353 Q842 345 850 315 Z" fill="#09A6E6" />
    `;
  }

  const headlineSize = Math.max(
    28,
    Math.min(48, Math.floor(820 / Math.max(10, line1.length * 0.68)))
  );
  const sublineSize = Math.max(
    24,
    Math.min(36, Math.floor(840 / Math.max(12, line2.length * 0.62)))
  );

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
    <rect width="1200" height="1200" fill="#FFFFFF" />
    <rect x="44" y="44" width="1112" height="1112" rx="44" fill="none" stroke="${accent}" stroke-width="5" opacity="0.24" />
    ${centerMotif}
    <rect x="115" y="756" width="970" height="108" rx="54" fill="${primary}" />
    <text x="600" y="826" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="${headlineSize}" fill="#FFFFFF" letter-spacing="3">${safe1}</text>
    <text x="600" y="942" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="${sublineSize}" fill="${accent}" letter-spacing="3">${safe2}</text>
    <line x1="280" y1="986" x2="920" y2="986" stroke="${accent}" stroke-width="4" stroke-linecap="round" opacity="0.55" />
    <text x="600" y="1052" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="24" fill="${primary}" opacity="0.7" letter-spacing="5">${safeBadge} · GARMINO AI STUDIO</text>
  </svg>`;

  const base64 =
    typeof Buffer !== "undefined"
      ? Buffer.from(svg, "utf-8").toString("base64")
      : btoa(unescape(encodeURIComponent(svg)));

  return {
    dataUrl: `data:image/svg+xml;base64,${base64}`,
    headline: line1,
    subline: line2,
    naturalWidth: 1200,
    naturalHeight: 1200,
  };
}
