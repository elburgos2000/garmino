import type { PrintSpec } from "@/contracts/design";

export const GARMINO_BRAND = {
  name: "GARMINO",
  subtitle: "Sublimación & Estampados",
  whatsappNumber: "573208545981",
  phoneDisplay: "320 854 5981",
  city: "Bogotá, Colombia",
} as const;

export type CategorySlug =
  | "floral"
  | "self-love"
  | "dia-madre"
  | "anime"
  | "momazos"
  | "familia"
  | "religioso"
  | "motos-carros";

export interface DesignCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  badgeColor: string;
}

export interface ProductColorVariant {
  id: string;
  name: string;
  hex: string;
  blankImage: string;
  isDarkBlank: boolean;
  recommendedTechnique: "Sublimación HD" | "DTF Premium";
}

export interface ProductSizeOption {
  code: string;
  label: string;
  segment: "Dama / Unisex" | "Infantil" | "Única";
  fitNote: string;
  measurementsCm: {
    chest?: number;
    length?: number;
    shoulder?: number;
    diameter?: number;
    height?: number;
    width?: number;
    circumference?: string;
  };
  priceDeltaCop: number;
  stockAvailable: number;
  printSpecOverride?: Partial<PrintSpec>;
}

export interface BlankProduct {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  productType: "camiseta" | "totebag" | "buso" | "mug" | "termo" | "gorra";
  description: string;
  material: string;
  fitSummary: string;
  productionDays: string;
  basePriceCop: number;
  rating: number;
  reviewCount: number;
  colors: ProductColorVariant[];
  sizes: ProductSizeOption[];
  printSpec: PrintSpec;
  /** Normalized bounding box (%) over the 1:1 studio blank photo */
  mockupPrintBox: {
    leftPct: number;
    topPct: number;
    widthPct: number;
    heightPct: number;
    borderRadiusPct?: number;
    cylindricalCurve?: boolean;
    handleWarningSide?: "right" | "left";
  };
  supportsCurvedText: boolean;
  defaultCurveAmount: number;
}

export interface DesignTemplate {
  id: string;
  title: string;
  category: CategorySlug;
  tags: string[];
  artworkSrc: string;
  naturalWidth: number;
  naturalHeight: number;
  recommendedBlankIds: string[];
  preferredColorId: string;
  defaultText: string;
  defaultTextColor: string;
  defaultFontFamily: "editorial" | "display" | "sans" | "serif" | "mono";
  defaultCurveAmount: number;
  aiPromptSeed: string;
  popularity: number;
}

export const DESIGN_CATEGORIES: DesignCategory[] = [
  {
    slug: "floral",
    name: "Floral & Botánico",
    shortName: "Floral",
    tagline: "Peonías en acuarela, trazos finos en oro y estética delicada",
    badgeColor: "bg-pink-500/10 text-[#C4176D] border-pink-300/60",
  },
  {
    slug: "self-love",
    name: "Frases & Self-Love",
    shortName: "Self-Love",
    tagline: "Café helado, empoderamiento, calma y tipografía editorial",
    badgeColor: "bg-rose-500/10 text-rose-800 border-rose-300/60",
  },
  {
    slug: "dia-madre",
    name: "Mamá & Fechas",
    shortName: "Mamá / Regalos",
    tagline: "Detalles personalizados para Mamá, cumpleaños y aniversarios",
    badgeColor: "bg-fuchsia-500/10 text-fuchsia-800 border-fuchsia-300/60",
  },
  {
    slug: "anime",
    name: "Anime & Coquette",
    shortName: "Anime",
    tagline: "Sakura pastel, lunas crecientes, lazos silk y manga aesthetic",
    badgeColor: "bg-sky-500/10 text-sky-800 border-sky-300/60",
  },
  {
    slug: "momazos",
    name: "Momazos & Café",
    shortName: "Momazos",
    tagline: "Humor viral con estilo chic, frases icónicas y café helado",
    badgeColor: "bg-amber-500/10 text-amber-800 border-amber-300/60",
  },
  {
    slug: "familia",
    name: "Familia & Parejas",
    shortName: "Familia",
    tagline: "Sets coordinados, line-art cálido y regalos con nombres",
    badgeColor: "bg-orange-500/10 text-orange-800 border-orange-300/60",
  },
  {
    slug: "religioso",
    name: "Religioso & Fe",
    shortName: "Fe",
    tagline: "Cruces botánicas doradas, versículos y diseño delicado",
    badgeColor: "bg-yellow-500/10 text-yellow-800 border-yellow-300/60",
  },
  {
    slug: "motos-carros",
    name: "Sakura JDM & Motor",
    shortName: "Sakura / Motor",
    tagline: "Pósters JDM con cerezos sakura y personalización de clubes",
    badgeColor: "bg-indigo-500/10 text-indigo-800 border-indigo-300/60",
  },
];

export const BLANK_PRODUCTS: BlankProduct[] = [
  {
    id: "sku-tee-boutique",
    slug: "camiseta-estetica-algodon-240g",
    name: "Camiseta Estética Algodón 240g",
    shortName: "Camiseta",
    productType: "camiseta",
    description:
      "Algodón peinado ultrasuave de caída impecable en tonos Rosa Empolvado, Blanco Marfil y Negro Carbón. Estampado DTF elástico o sublimación HD que no se cuartea.",
    material: "100% Algodón Peinado 240 g/m² · Cuello rib suave",
    fitSummary: "Relaxed / Oversize Femenino · XS hasta XXL + Infantil",
    productionDays: "24–48 h en Bogotá",
    basePriceCop: 56000,
    rating: 5.0,
    reviewCount: 218,
    colors: [
      {
        id: "rosa-empolvado",
        name: "Rosa Empolvado",
        hex: "#D9A7A7",
        blankImage: "/blanks/tee-blush.jpg",
        isDarkBlank: false,
        recommendedTechnique: "DTF Premium",
      },
      {
        id: "blanco-marfil",
        name: "Blanco Marfil",
        hex: "#FAF8F6",
        blankImage: "/blanks/tee-ivory.jpg",
        isDarkBlank: false,
        recommendedTechnique: "Sublimación HD",
      },
      {
        id: "negro-carbon",
        name: "Negro Carbón",
        hex: "#18181B",
        blankImage: "/blanks/tee-noir.jpg",
        isDarkBlank: true,
        recommendedTechnique: "DTF Premium",
      },
    ],
    sizes: [
      {
        code: "8-KID",
        label: "Infantil 8",
        segment: "Infantil",
        fitNote: "Corte regular infantil (6–8 años)",
        measurementsCm: { chest: 38, length: 52, shoulder: 34 },
        priceDeltaCop: -10000,
        stockAvailable: 18,
        printSpecOverride: { widthMm: 200, heightMm: 250 },
      },
      {
        code: "XS",
        label: "XS",
        segment: "Dama / Unisex",
        fitNote: "Calce estilizado femenino · Hombro suave",
        measurementsCm: { chest: 48, length: 64, shoulder: 43 },
        priceDeltaCop: 0,
        stockAvailable: 24,
        printSpecOverride: { widthMm: 250, heightMm: 310 },
      },
      {
        code: "S",
        label: "S",
        segment: "Dama / Unisex",
        fitNote: "Relaxed chic · Ideal para fajada o suelta",
        measurementsCm: { chest: 51, length: 67, shoulder: 46 },
        priceDeltaCop: 0,
        stockAvailable: 34,
        printSpecOverride: { widthMm: 265, heightMm: 335 },
      },
      {
        code: "M",
        label: "M",
        segment: "Dama / Unisex",
        fitNote: "Oversize equilibrado · Favorita del estudio",
        measurementsCm: { chest: 55, length: 71, shoulder: 49 },
        priceDeltaCop: 0,
        stockAvailable: 46,
        printSpecOverride: { widthMm: 280, heightMm: 360 },
      },
      {
        code: "L",
        label: "L",
        segment: "Dama / Unisex",
        fitNote: "Oversize holgado comfy",
        measurementsCm: { chest: 59, length: 74, shoulder: 53 },
        priceDeltaCop: 0,
        stockAvailable: 29,
        printSpecOverride: { widthMm: 295, heightMm: 375 },
      },
      {
        code: "XL",
        label: "XL",
        segment: "Dama / Unisex",
        fitNote: "Extra amplio & cómodo",
        measurementsCm: { chest: 63, length: 77, shoulder: 56 },
        priceDeltaCop: 4000,
        stockAvailable: 17,
        printSpecOverride: { widthMm: 310, heightMm: 395 },
      },
      {
        code: "XXL",
        label: "XXL",
        segment: "Dama / Unisex",
        fitNote: "Corte amplio especial",
        measurementsCm: { chest: 67, length: 80, shoulder: 59 },
        priceDeltaCop: 7000,
        stockAvailable: 10,
        printSpecOverride: { widthMm: 320, heightMm: 410 },
      },
    ],
    printSpec: {
      widthMm: 280,
      heightMm: 360,
      bleedMm: 5,
      safeMarginMm: 10,
      targetDpi: 300,
    },
    mockupPrintBox: {
      leftPct: 31,
      topPct: 26,
      widthPct: 38,
      heightPct: 47,
    },
    supportsCurvedText: true,
    defaultCurveAmount: 0,
  },
  {
    id: "sku-totebag-lienzo",
    slug: "tote-bag-lienzo-algodon-personalizada",
    name: "Tote Bag Lienzo Premium 100% Algodón",
    shortName: "Tote Bag",
    productType: "totebag",
    description:
      "Bolso ecológico en lienzo crudo grueso de 310g con costuras reforzadas y asas largas al hombro. Perfecto para universidad, oficina, regalos o eventos corporativos.",
    material: "Lienzo Crudo 310 g/m² · Costura en X en asas",
    fitSummary: "2 tamaños reales · Soporta portátil 15″ y cuadernos",
    productionDays: "24 h en Bogotá",
    basePriceCop: 34000,
    rating: 5.0,
    reviewCount: 164,
    colors: [
      {
        id: "crudo-natural",
        name: "Crudo Natural",
        hex: "#EFE7DC",
        blankImage: "/blanks/totebag-canvas.jpg",
        isDarkBlank: false,
        recommendedTechnique: "DTF Premium",
      },
    ],
    sizes: [
      {
        code: "ESTANDAR",
        label: "Estándar (38×42 cm)",
        segment: "Única",
        fitNote: "Ideal uso diario, libros y compras chic",
        measurementsCm: { width: 38, height: 42 },
        priceDeltaCop: 0,
        stockAvailable: 85,
        printSpecOverride: { widthMm: 250, heightMm: 260 },
      },
      {
        code: "GRANDE",
        label: "Grande (42×46 cm)",
        segment: "Única",
        fitNote: "Formato amplio con mayor área estampable",
        measurementsCm: { width: 42, height: 46 },
        priceDeltaCop: 6000,
        stockAvailable: 44,
        printSpecOverride: { widthMm: 280, heightMm: 290 },
      },
    ],
    printSpec: {
      widthMm: 250,
      heightMm: 260,
      bleedMm: 4,
      safeMarginMm: 10,
      targetDpi: 300,
    },
    mockupPrintBox: {
      leftPct: 32,
      topPct: 47,
      widthPct: 36,
      heightPct: 36,
    },
    supportsCurvedText: true,
    defaultCurveAmount: 0,
  },
  {
    id: "sku-hoodie-cozy",
    slug: "buso-hoodie-cozy-oversize-340g",
    name: "Buso Hoodie Cozy Oversize 340g",
    shortName: "Buso Hoodie",
    productType: "buso",
    description:
      "Algodón perchado abrazador de 340g ideal para el clima de Bogotá. Capota forrada, tacto aterciopelado y paleta Malva Lavanda, Crema Hueso y Negro Mate.",
    material: "Algodón Perchado Suave 340 g/m² · Costura doble",
    fitSummary: "Cozy Oversize · XS hasta XXL",
    productionDays: "48 h en Bogotá",
    basePriceCop: 116000,
    rating: 4.9,
    reviewCount: 147,
    colors: [
      {
        id: "malva-lavanda",
        name: "Malva Lavanda",
        hex: "#A9909B",
        blankImage: "/blanks/hoodie-mauve.jpg",
        isDarkBlank: false,
        recommendedTechnique: "DTF Premium",
      },
      {
        id: "crema-hueso",
        name: "Crema Hueso",
        hex: "#F1ECE6",
        blankImage: "/blanks/hoodie-cream.jpg",
        isDarkBlank: false,
        recommendedTechnique: "DTF Premium",
      },
      {
        id: "negro-mate",
        name: "Negro Mate",
        hex: "#16161A",
        blankImage: "/blanks/hoodie-noir.jpg",
        isDarkBlank: true,
        recommendedTechnique: "DTF Premium",
      },
    ],
    sizes: [
      {
        code: "XS",
        label: "XS",
        segment: "Dama / Unisex",
        fitNote: "Cozy ajustado a la cadera",
        measurementsCm: { chest: 54, length: 65, shoulder: 52 },
        priceDeltaCop: 0,
        stockAvailable: 12,
        printSpecOverride: { widthMm: 245, heightMm: 220 },
      },
      {
        code: "S",
        label: "S",
        segment: "Dama / Unisex",
        fitNote: "Caída cozy relajada",
        measurementsCm: { chest: 57, length: 68, shoulder: 54 },
        priceDeltaCop: 0,
        stockAvailable: 21,
        printSpecOverride: { widthMm: 260, heightMm: 230 },
      },
      {
        code: "M",
        label: "M",
        segment: "Dama / Unisex",
        fitNote: "Oversize ideal para Bogotá",
        measurementsCm: { chest: 61, length: 71, shoulder: 57 },
        priceDeltaCop: 0,
        stockAvailable: 30,
        printSpecOverride: { widthMm: 280, heightMm: 245 },
      },
      {
        code: "L",
        label: "L",
        segment: "Dama / Unisex",
        fitNote: "Oversize envolvente",
        measurementsCm: { chest: 64, length: 74, shoulder: 60 },
        priceDeltaCop: 0,
        stockAvailable: 20,
        printSpecOverride: { widthMm: 290, heightMm: 255 },
      },
      {
        code: "XL",
        label: "XL",
        segment: "Dama / Unisex",
        fitNote: "Extra oversize",
        measurementsCm: { chest: 68, length: 77, shoulder: 63 },
        priceDeltaCop: 8000,
        stockAvailable: 12,
        printSpecOverride: { widthMm: 300, heightMm: 265 },
      },
    ],
    printSpec: {
      widthMm: 280,
      heightMm: 245,
      bleedMm: 5,
      safeMarginMm: 10,
      targetDpi: 300,
    },
    mockupPrintBox: {
      leftPct: 33,
      topPct: 34,
      widthPct: 34,
      heightPct: 26,
    },
    supportsCurvedText: true,
    defaultCurveAmount: 0,
  },
  {
    id: "sku-mug-blush",
    slug: "mug-ceramica-11oz-asa-rosa-sublimacion",
    name: "Mug Cerámica AAA 11 oz · Edición Asa Rosa",
    shortName: "Mug 11 oz",
    productType: "mug",
    description:
      "Pocillo calidad AAA con interior y asa en rosa pastel (o blanco clásico) y cuerpo blanco brillante sublimable a 300 DPI. Apto para microondas y regalos.",
    material: "Cerámica Orca AAA · Recubrimiento sublimable brillante",
    fitSummary: "325 ml (11 oz) · Zona segura a 15 mm del asa",
    productionDays: "Mismo día / 24 h",
    basePriceCop: 26000,
    rating: 5.0,
    reviewCount: 342,
    colors: [
      {
        id: "asa-rosa",
        name: "Asa & Borde Rosa",
        hex: "#E9A8B8",
        blankImage: "/blanks/mug-blush.jpg",
        isDarkBlank: false,
        recommendedTechnique: "Sublimación HD",
      },
      {
        id: "blanco-gloss",
        name: "Blanco Clásico",
        hex: "#FFFFFF",
        blankImage: "/blanks/mug-white.jpg",
        isDarkBlank: false,
        recommendedTechnique: "Sublimación HD",
      },
    ],
    sizes: [
      {
        code: "11OZ",
        label: "11 oz (Estándar)",
        segment: "Única",
        fitNote: "Área panorámica 200 × 95 mm con margen seguro al asa",
        measurementsCm: { diameter: 8.2, height: 9.5 },
        priceDeltaCop: 0,
        stockAvailable: 165,
      },
    ],
    printSpec: {
      widthMm: 200,
      heightMm: 95,
      bleedMm: 3,
      safeMarginMm: 15,
      targetDpi: 300,
    },
    mockupPrintBox: {
      leftPct: 31,
      topPct: 31,
      widthPct: 36,
      heightPct: 45,
      cylindricalCurve: true,
      handleWarningSide: "right",
    },
    supportsCurvedText: true,
    defaultCurveAmount: 16,
  },
  {
    id: "sku-tumbler-20oz",
    slug: "termo-skinny-20oz-perlado",
    name: "Termo Skinny 20 oz Acero Inoxidable",
    shortName: "Termo 20 oz",
    productType: "termo",
    description:
      "Doble pared térmica que conserva tu café helado frío hasta 12 h o infusiones calientes 6 h. Cuerpo cilíndrico recto para sublimación de borde a borde.",
    material: "Acero Inoxidable 304 · Tapa hermética libre de BPA",
    fitSummary: "590 ml (20 oz) · Sublimación envolvente",
    productionDays: "24–48 h en Bogotá",
    basePriceCop: 54000,
    rating: 4.9,
    reviewCount: 98,
    colors: [
      {
        id: "blanco-perlado",
        name: "Blanco Mate",
        hex: "#F6F4F3",
        blankImage: "/blanks/tumbler-pearl.jpg",
        isDarkBlank: false,
        recommendedTechnique: "Sublimación HD",
      },
    ],
    sizes: [
      {
        code: "20OZ",
        label: "20 oz (590 ml)",
        segment: "Única",
        fitNote: "Cilindro recto 235 × 205 mm",
        measurementsCm: { diameter: 7.3, height: 21 },
        priceDeltaCop: 0,
        stockAvailable: 42,
      },
    ],
    printSpec: {
      widthMm: 235,
      heightMm: 205,
      bleedMm: 4,
      safeMarginMm: 8,
      targetDpi: 300,
    },
    mockupPrintBox: {
      leftPct: 38,
      topPct: 21,
      widthPct: 24,
      heightPct: 63,
      cylindricalCurve: true,
    },
    supportsCurvedText: true,
    defaultCurveAmount: 0,
  },
  {
    id: "sku-cap-trucker",
    slug: "gorra-trucker-sublimable",
    name: "Gorra Trucker Frente Sublimable",
    shortName: "Gorra",
    productType: "gorra",
    description:
      "Frente acolchado de alta definición para colores vivos, malla trasera ligera y broche regulable. Ideal para viajes, grupos de amigas y emprendimientos.",
    material: "Frente poliéster HD + Malla transpirable",
    fitSummary: "Talla única ajustable (54–61 cm)",
    productionDays: "24 h en Bogotá",
    basePriceCop: 32000,
    rating: 4.8,
    reviewCount: 81,
    colors: [
      {
        id: "blanco-negro",
        name: "Blanco / Negro",
        hex: "#1F2937",
        blankImage: "/blanks/cap-classic.jpg",
        isDarkBlank: false,
        recommendedTechnique: "Sublimación HD",
      },
    ],
    sizes: [
      {
        code: "AJUSTABLE",
        label: "Ajustable",
        segment: "Única",
        fitNote: "Circunferencia 54 a 61 cm · Visera curva",
        measurementsCm: { circumference: "54–61 cm", height: 11.5 },
        priceDeltaCop: 0,
        stockAvailable: 64,
      },
    ],
    printSpec: {
      widthMm: 120,
      heightMm: 65,
      bleedMm: 3,
      safeMarginMm: 6,
      targetDpi: 300,
    },
    mockupPrintBox: {
      leftPct: 29,
      topPct: 27,
      widthPct: 42,
      heightPct: 29,
      borderRadiusPct: 14,
    },
    supportsCurvedText: true,
    defaultCurveAmount: 22,
  },
];

export const DESIGN_TEMPLATES: DesignTemplate[] = [
  {
    id: "tpl-florece-ritmo",
    title: "Florece a Tu Ritmo · Peonía",
    category: "floral",
    tags: ["Floral", "Acuarela", "Botánico", "Aesthetic", "Peonía"],
    artworkSrc: "/samples/art-floral-botanico.svg",
    naturalWidth: 1200,
    naturalHeight: 1200,
    recommendedBlankIds: [
      "sku-tee-boutique",
      "sku-totebag-lienzo",
      "sku-mug-blush",
    ],
    preferredColorId: "rosa-empolvado",
    defaultText: "EDICIÓN BOTÁNICA · GARMINO",
    defaultTextColor: "#0B254E",
    defaultFontFamily: "editorial",
    defaultCurveAmount: 0,
    aiPromptSeed:
      "Peonías en acuarela rosa pastel con líneas finas doradas y frase Florece a tu ritmo",
    popularity: 100,
  },
  {
    id: "tpl-cafe-calma",
    title: "Café, Calma & Mucha Magia",
    category: "self-love",
    tags: ["Self-Love", "Iced Coffee", "Coquette", "Tote Bag", "Chic"],
    artworkSrc: "/samples/art-selflove-cafe.svg",
    naturalWidth: 1200,
    naturalHeight: 1200,
    recommendedBlankIds: [
      "sku-totebag-lienzo",
      "sku-mug-blush",
      "sku-tumbler-20oz",
    ],
    preferredColorId: "crudo-natural",
    defaultText: "VALENTINA · COFFEE CLUB",
    defaultTextColor: "#D61977",
    defaultFontFamily: "editorial",
    defaultCurveAmount: 0,
    aiPromptSeed:
      "Ilustración minimalista parisina de café helado con lazo rosa coquette y destellos dorados",
    popularity: 99,
  },
  {
    id: "tpl-momazo-cafe",
    title: "Sobreviviendo a Café Helado y Fe",
    category: "momazos",
    tags: ["Momazos", "Café Helado", "Humor Chic", "Viral", "Oficina"],
    artworkSrc: "/samples/art-momazo-cafe.jpg",
    naturalWidth: 1024,
    naturalHeight: 1024,
    recommendedBlankIds: [
      "sku-mug-blush",
      "sku-tee-boutique",
      "sku-totebag-lienzo",
    ],
    preferredColorId: "asa-rosa",
    defaultText: "MODO LUNES · BOGOTÁ",
    defaultTextColor: "#0B254E",
    defaultFontFamily: "display",
    defaultCurveAmount: 14,
    aiPromptSeed:
      "Insignia retro chic en magenta, crema y azul marino sobre sobrevivir con café helado y fe",
    popularity: 98,
  },
  {
    id: "tpl-mama-favorito",
    title: "Mamá · Mi Lugar Favorito",
    category: "dia-madre",
    tags: ["Día de la Madre", "Regalo", "Corona", "Flores", "Personalizable"],
    artworkSrc: "/samples/art-dia-madre.svg",
    naturalWidth: 1200,
    naturalHeight: 1200,
    recommendedBlankIds: [
      "sku-mug-blush",
      "sku-hoodie-cozy",
      "sku-totebag-lienzo",
    ],
    preferredColorId: "asa-rosa",
    defaultText: "PARA LA MEJOR MAMÁ · 2026",
    defaultTextColor: "#D61977",
    defaultFontFamily: "editorial",
    defaultCurveAmount: 18,
    aiPromptSeed:
      "Corona floral delicada en rosa y oro para Día de la Madre con nombre personalizable",
    popularity: 97,
  },
  {
    id: "tpl-sakura-moon",
    title: "Sakura Moon · Coquette Anime",
    category: "anime",
    tags: ["Anime", "Coquette", "Sakura", "Pastel", "Kawaii"],
    artworkSrc: "/samples/art-coquette-anime.svg",
    naturalWidth: 1200,
    naturalHeight: 1200,
    recommendedBlankIds: [
      "sku-hoodie-cozy",
      "sku-tee-boutique",
      "sku-tumbler-20oz",
    ],
    preferredColorId: "malva-lavanda",
    defaultText: "DREAMY TOKYO · SAKURA",
    defaultTextColor: "#0B254E",
    defaultFontFamily: "display",
    defaultCurveAmount: 0,
    aiPromptSeed:
      "Luna creciente dorada con flores de cerezo sakura, lazo rosa seda y destellos anime pastel",
    popularity: 96,
  },
  {
    id: "tpl-gracia-fe",
    title: "Gracia Sobre Gracia · Botánica",
    category: "religioso",
    tags: ["Religioso", "Fe", "Dorado", "Minimalista", "Versículo"],
    artworkSrc: "/samples/art-fe-delicada.svg",
    naturalWidth: 1200,
    naturalHeight: 1200,
    recommendedBlankIds: [
      "sku-hoodie-cozy",
      "sku-mug-blush",
      "sku-tee-boutique",
    ],
    preferredColorId: "crema-hueso",
    defaultText: "CON FE TODO FLORECE",
    defaultTextColor: "#0B254E",
    defaultFontFamily: "editorial",
    defaultCurveAmount: 0,
    aiPromptSeed:
      "Cruz minimalista en trazo dorado fino entrelazada con rama floral rosa pastel y tipografía serif",
    popularity: 95,
  },
  {
    id: "tpl-familia-lazos",
    title: "Familia · Siempre Juntos",
    category: "familia",
    tags: ["Familia", "Line-Art", "Parejas", "Regalo", "Sets"],
    artworkSrc: "/samples/art-familia-lazos.jpg",
    naturalWidth: 1024,
    naturalHeight: 1024,
    recommendedBlankIds: [
      "sku-tee-boutique",
      "sku-mug-blush",
      "sku-totebag-lienzo",
    ],
    preferredColorId: "blanco-marfil",
    defaultText: "FAMILIA GARMINO",
    defaultTextColor: "#9A3412",
    defaultFontFamily: "editorial",
    defaultCurveAmount: 0,
    aiPromptSeed:
      "Ilustración line-art cálida de familia unida con hojas botánicas y sol terracota",
    popularity: 94,
  },
  {
    id: "tpl-sakura-jdm",
    title: "Sakura Street · JDM Aesthetic",
    category: "motos-carros",
    tags: ["Sakura", "JDM", "Carros", "Póster", "Rosa"],
    artworkSrc: "/samples/art-sakura-jdm.jpg",
    naturalWidth: 1080,
    naturalHeight: 1920,
    recommendedBlankIds: [
      "sku-tee-boutique",
      "sku-hoodie-cozy",
      "sku-tumbler-20oz",
    ],
    preferredColorId: "blanco-marfil",
    defaultText: "SAKURA DRIVE · BOGOTÁ",
    defaultTextColor: "#D61977",
    defaultFontFamily: "display",
    defaultCurveAmount: 0,
    aiPromptSeed:
      "Póster JDM estético en tonos rosa sakura y azul profundo con estilo revista japonesa",
    popularity: 93,
  },
];

export function getBlankById(id: string): BlankProduct {
  return BLANK_PRODUCTS.find((p) => p.id === id) ?? BLANK_PRODUCTS[0];
}

export function getTemplateById(id: string): DesignTemplate | undefined {
  return DESIGN_TEMPLATES.find((t) => t.id === id);
}

export function getEffectivePrintSpec(
  product: BlankProduct,
  sizeCode: string
): PrintSpec {
  const size = product.sizes.find((s) => s.code === sizeCode);
  return {
    ...product.printSpec,
    ...(size?.printSpecOverride ?? {}),
  };
}
