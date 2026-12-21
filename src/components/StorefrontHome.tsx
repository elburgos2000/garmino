"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Eye,
  Heart,
  Layers,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wand2,
} from "lucide-react";
import {
  BLANK_PRODUCTS,
  DESIGN_CATEGORIES,
  DESIGN_TEMPLATES,
  GARMINO_BRAND,
  type BlankProduct,
  type CategorySlug,
} from "@/data/catalog";
import { formatCop, VOLUME_TIERS } from "@/contracts/design";
import { SizeGuideModal } from "@/components/SizeGuideModal";

export function StorefrontHome() {
  // Interactive Hero state (defaults to Blush Pink Tee + Peony Botanical Art)
  const [heroBlankId, setHeroBlankId] = useState<string>("sku-tee-boutique");
  const [heroTemplateId, setHeroTemplateId] =
    useState<string>("tpl-florece-ritmo");
  const [heroColorIdx, setHeroColorIdx] = useState<number>(0);

  // Catalog filter state
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">(
    "all"
  );

  // Size guide modal state
  const [sizeModalProduct, setSizeModalProduct] = useState<BlankProduct | null>(
    null
  );

  const heroBlank = useMemo(
    () => BLANK_PRODUCTS.find((p) => p.id === heroBlankId) ?? BLANK_PRODUCTS[0],
    [heroBlankId]
  );

  const heroColor = heroBlank.colors[heroColorIdx] ?? heroBlank.colors[0];

  const heroTemplate = useMemo(
    () =>
      DESIGN_TEMPLATES.find((t) => t.id === heroTemplateId) ??
      DESIGN_TEMPLATES[0],
    [heroTemplateId]
  );

  const filteredTemplates = useMemo(() => {
    if (activeCategory === "all") return DESIGN_TEMPLATES;
    return DESIGN_TEMPLATES.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const handleHeroBlankChange = (id: string) => {
    setHeroBlankId(id);
    setHeroColorIdx(0);
  };

  return (
    <div className="flex flex-col">
      {/* EDITORIAL FEMININE HERO */}
      <section className="atelier-hero-bg relative overflow-hidden border-b border-[#EFE4EA]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-200/90 bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#0B254E] shadow-xs">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#D61977]" />
                <span className="h-2 w-2 rounded-full bg-[#09A6E6]" />
                <span className="h-2 w-2 rounded-full bg-[#F9C018]" />
              </span>
              Atelier 2D-First · Preprensa 300 DPI · Colombia
            </div>

            <h1 className="mt-5 font-editorial text-5xl font-bold leading-[1.03] tracking-tight text-[#0B254E] sm:text-6xl lg:text-[62px]">
              Estampados y detalles{" "}
              <span className="italic text-[#D61977]">con tu esencia.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C4C5B] sm:text-lg">
              Diseña desde tu celular o PC sobre{" "}
              <strong className="text-[#0B254E]">
                camisetas estéticas, tote bags de lienzo, busos hoodie cozy,
                mugs asa rosa, termos 20 oz y gorras
              </strong>
              . Explora colecciones de{" "}
              <span className="font-semibold text-[#0B254E]">
                Floral &amp; Botánico, Self-Love, Mamá, Anime Coquette, Café y
                Fe
              </span>{" "}
              o crea un diseño único con nuestra IA.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/estudio?blank=${heroBlank.id}&template=${heroTemplate.id}&color=${heroColor.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D61977] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-500/25 transition hover:bg-[#0B254E]"
              >
                <Sparkles className="h-4 w-4 text-[#F9C018]" />
                Abrir Estudio 2D + IA
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#plantillas"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DEC9D6] bg-white px-7 py-3.5 text-sm font-bold text-[#0B254E] transition hover:border-[#D61977] hover:text-[#D61977]"
              >
                Ver Colecciones
              </a>
            </div>

            {/* Atelier Trust Stats */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#EFE4EA] pt-6">
              <div>
                <p className="font-editorial text-2xl font-bold text-[#0B254E]">
                  300 DPI
                </p>
                <p className="text-xs text-[#6E5C6B]">
                  Colores vivos y preprensa limpia de taller
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-bold text-[#0B254E]">
                  6+ Blanks
                </p>
                <p className="text-xs text-[#6E5C6B]">
                  Tallas reales XS–XXL, Infantil y Tote Bags
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-bold text-[#D61977]">
                  24–48 h
                </p>
                <p className="text-xs text-[#6E5C6B]">
                  Atención directa por WhatsApp {GARMINO_BRAND.phoneDisplay}
                </p>
              </div>
            </div>
          </div>

          {/* Right Live Interactive 2D Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-[#EFE4EA] bg-white p-4 shadow-xl shadow-pink-950/5 sm:p-5">
              {/* Blank Switcher Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-3">
                {BLANK_PRODUCTS.map((blank) => (
                  <button
                    key={blank.id}
                    type="button"
                    onClick={() => handleHeroBlankChange(blank.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      heroBlank.id === blank.id
                        ? "bg-[#0B254E] text-white shadow-xs"
                        : "bg-[#FDF2F7] text-[#5C4C5B] hover:bg-pink-100 hover:text-[#D61977]"
                    }`}
                  >
                    {blank.shortName}
                  </button>
                ))}
              </div>

              {/* Realistic 2D Composite Stage */}
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-[#F4EFEC]">
                <img
                  src={heroColor.blankImage}
                  alt={`${heroBlank.name} color ${heroColor.name}`}
                  className="h-full w-full object-cover select-none"
                />

                {/* Printable zone live preview */}
                <div
                  className="pointer-events-none absolute overflow-hidden"
                  style={{
                    left: `${heroBlank.mockupPrintBox.leftPct}%`,
                    top: `${heroBlank.mockupPrintBox.topPct}%`,
                    width: `${heroBlank.mockupPrintBox.widthPct}%`,
                    height: `${heroBlank.mockupPrintBox.heightPct}%`,
                    borderRadius: heroBlank.mockupPrintBox.borderRadiusPct
                      ? `${heroBlank.mockupPrintBox.borderRadiusPct}%`
                      : undefined,
                  }}
                >
                  <img
                    src={heroTemplate.artworkSrc}
                    alt={heroTemplate.title}
                    className="h-full w-full object-contain transition-all duration-300"
                    style={{
                      mixBlendMode: heroColor.isDarkBlank
                        ? "normal"
                        : "multiply",
                      opacity: heroColor.isDarkBlank ? 0.94 : 0.92,
                    }}
                  />
                  {heroBlank.mockupPrintBox.cylindricalCurve && (
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(0,0,0,0.12) 0%, rgba(255,255,255,0.22) 20%, rgba(255,255,255,0.02) 52%, rgba(0,0,0,0.16) 100%)",
                      }}
                    />
                  )}
                </div>

                {/* Top technical badge */}
                <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 font-mono text-[10px] font-semibold text-[#0B254E] shadow-xs backdrop-blur">
                  <Eye className="h-3 w-3 text-[#D61977]" />
                  VISTA CLIENTE 2D · {heroColor.recommendedTechnique}
                </div>

                {/* Color swatches overlay if multiple */}
                {heroBlank.colors.length > 1 && (
                  <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/92 p-1.5 shadow-xs backdrop-blur">
                    {heroBlank.colors.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setHeroColorIdx(idx)}
                        title={c.name}
                        aria-label={`Color ${c.name}`}
                        className={`h-5 w-5 rounded-full border transition ${
                          heroColorIdx === idx
                            ? "scale-110 border-[#D61977] ring-2 ring-[#D61977]/30"
                            : "border-zinc-300"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Sample Switcher */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  {DESIGN_TEMPLATES.slice(0, 6).map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setHeroTemplateId(tpl.id)}
                      title={tpl.title}
                      className={`h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition ${
                        heroTemplate.id === tpl.id
                          ? "border-[#D61977] ring-2 ring-[#D61977]/20"
                          : "border-[#EFE4EA] opacity-80 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={tpl.artworkSrc}
                        alt={tpl.title}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                <Link
                  href={`/estudio?blank=${heroBlank.id}&template=${heroTemplate.id}&color=${heroColor.id}`}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0B254E] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#D61977]"
                >
                  Editar sobre {heroBlank.shortName}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS & SIZING MATRIX SECTION */}
      <section
        id="productos"
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D61977]">
              Catálogo Boutique &amp; Tallas Reales
            </p>
            <h2 className="mt-1 font-editorial text-4xl font-bold tracking-tight text-[#0B254E]">
              Prendas, tote bags, mugs y accesorios hechos para durar
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6E5C6B]">
              Cada producto tiene medidas reales en centímetros y colores
              seleccionados. Al cambiar tu talla, el Estudio 2D recalibra
              automáticamente la proporción del estampado.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {VOLUME_TIERS.slice(1).map((tier) => (
              <span
                key={tier.label}
                className="rounded-full border border-pink-200/80 bg-[#FDF2F7] px-3 py-1 font-mono text-[11px] font-semibold text-[#0B254E]"
              >
                {tier.label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLANK_PRODUCTS.map((product) => {
            const primaryColor = product.colors[0];
            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#EFE4EA] bg-white transition hover:border-[#D61977]/60 hover:shadow-xl hover:shadow-pink-950/5"
              >
                <div className="relative aspect-square overflow-hidden bg-[#F4EFEC]">
                  <img
                    src={primaryColor.blankImage}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-bold text-[#0B254E] shadow-xs">
                    {primaryColor.recommendedTechnique}
                  </div>
                  <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#0B254E]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-white">
                    <Star className="h-3 w-3 fill-[#F9C018] text-[#F9C018]" />
                    {product.rating.toFixed(1)} ({product.reviewCount})
                  </div>

                  {/* Color swatches preview strip */}
                  {product.colors.length > 1 && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-1 shadow-xs">
                      {product.colors.map((c) => (
                        <span
                          key={c.id}
                          title={c.name}
                          className="h-3.5 w-3.5 rounded-full border border-zinc-300"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                      <span className="ml-0.5 text-[10px] font-semibold text-[#6E5C6B]">
                        {product.colors.length} tonos
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-editorial text-2xl font-bold leading-snug text-[#0B254E]">
                    {product.name}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#6E5C6B]">
                    {product.description}
                  </p>

                  {/* Fit & Print Area */}
                  <div className="mt-4 space-y-2 rounded-2xl bg-[#FCF7FA] p-3.5 text-[11px]">
                    <div className="flex items-center justify-between text-[#6E5C6B]">
                      <span className="font-medium">Calce / Formato</span>
                      <span className="font-semibold text-[#0B254E]">
                        {product.fitSummary.split("·")[0].trim()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#6E5C6B]">
                      <span className="font-medium">Área imprimible base</span>
                      <span className="font-mono font-semibold text-emerald-700">
                        {product.printSpec.widthMm} ×{" "}
                        {product.printSpec.heightMm} mm
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#6E5C6B]">
                      <span className="font-medium">Tallas disponibles</span>
                      <span className="font-mono text-[#0B254E]">
                        {product.sizes
                          .map((s) => s.code.replace("-KID", ""))
                          .join(" · ")}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[11px] text-[#6E5C6B]">
                          Desde
                        </span>
                        <p className="font-mono text-xl font-bold text-[#0B254E]">
                          {formatCop(product.basePriceCop)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSizeModalProduct(product)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#EFE4EA] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B254E] transition hover:border-[#D61977] hover:text-[#D61977]"
                      >
                        <Ruler className="h-3.5 w-3.5 text-[#D61977]" />
                        Tallas y medidas
                      </button>
                    </div>

                    <Link
                      href={`/estudio?blank=${product.id}`}
                      className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0B254E] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#D61977]"
                    >
                      Personalizar en Estudio 2D
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CLASSIFIED TEMPLATES GALLERY */}
      <section
        id="plantillas"
        className="border-y border-[#EFE4EA] bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#D61977]">
                Colecciones Editables + Estudio IA
              </p>
              <h2 className="mt-1 font-editorial text-4xl font-bold tracking-tight text-[#0B254E]">
                Elige tu estilo favorito y dale tu toque personal
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#6E5C6B]">
                Cada diseño es 100% editable: cambia el nombre o frase, cúrvalo
                para mugs o gorras, pruébalo en rosa, marfil o tote bag, o
                imagina un diseño nuevo con inteligencia artificial.
              </p>
            </div>
            <Link
              href="/estudio?tab=ia"
              className="inline-flex items-center gap-2 self-start rounded-full border border-pink-200 bg-[#FDF2F7] px-5 py-2.5 text-xs font-bold text-[#D61977] transition hover:bg-[#D61977] hover:text-white md:self-auto"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Crear estilo propio con IA
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                activeCategory === "all"
                  ? "bg-[#D61977] text-white shadow-xs"
                  : "border border-[#EFE4EA] bg-[#FCF9FA] text-[#5C4C5B] hover:border-[#D61977]/50"
              }`}
            >
              Todas ({DESIGN_TEMPLATES.length})
            </button>
            {DESIGN_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeCategory === cat.slug
                    ? "bg-[#D61977] text-white shadow-xs"
                    : "border border-[#EFE4EA] bg-[#FCF9FA] text-[#5C4C5B] hover:border-[#D61977]/50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Template Cards */}
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredTemplates.map((tpl) => {
              const cat = DESIGN_CATEGORIES.find(
                (c) => c.slug === tpl.category
              );
              const defaultBlankId =
                tpl.recommendedBlankIds[0] ?? "sku-tee-boutique";
              return (
                <article
                  key={tpl.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#EFE4EA] bg-[#FCF9FA] transition hover:border-[#D61977] hover:shadow-lg hover:shadow-pink-950/5"
                >
                  <div className="relative aspect-square overflow-hidden bg-white p-2">
                    <img
                      src={tpl.artworkSrc}
                      alt={tpl.title}
                      className="h-full w-full rounded-2xl object-contain transition duration-500 group-hover:scale-105"
                    />
                    {cat && (
                      <span
                        className={`absolute left-3 top-3 rounded-full border bg-white/92 px-2.5 py-0.5 text-[10px] font-bold backdrop-blur-md ${cat.badgeColor}`}
                      >
                        {cat.shortName}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-editorial text-xl font-bold leading-snug text-[#0B254E]">
                      {tpl.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {tpl.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#FDF2F7] px-2 py-0.5 font-mono text-[10px] text-[#8E486B]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 text-[11px] font-semibold text-[#6E5C6B]">
                      Probar sobre:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {tpl.recommendedBlankIds.map((bId) => {
                        const b = BLANK_PRODUCTS.find((p) => p.id === bId);
                        if (!b) return null;
                        return (
                          <Link
                            key={b.id}
                            href={`/estudio?blank=${b.id}&template=${tpl.id}`}
                            className="rounded-full border border-[#E5D5DF] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B254E] transition hover:border-[#D61977] hover:bg-[#D61977] hover:text-white"
                          >
                            {b.shortName}
                          </Link>
                        );
                      })}
                    </div>

                    <Link
                      href={`/estudio?blank=${defaultBlankId}&template=${tpl.id}`}
                      className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#0B254E] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#D61977]"
                    >
                      Editar esta plantilla
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}

            {/* Custom / AI Starter Card */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#0B254E] bg-gradient-to-br from-[#0B254E] via-[#132E5C] to-[#2C1B47] p-6 text-white shadow-lg">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D61977] text-white shadow-md shadow-pink-500/30">
                  <Wand2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-editorial text-2xl font-bold leading-snug">
                  ¿Imaginas un diseño 100% tuyo?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  Sube tu foto o logo, o describe tu idea en el{" "}
                  <strong className="text-[#F9A8D4]">Estudio IA Garmino</strong>{" "}
                  (Floral, Self-Love, Mamá, Anime Coquette, Fe) y ajústalo capa
                  por capa con texto curvo.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-200">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#F9C018]" />
                    Semáforo inteligente de nitidez DPI
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#09A6E6]" />
                    Vista Cliente + Vista Plantilla 300 DPI
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#F472B6]" />
                    Confirmación directa al {GARMINO_BRAND.phoneDisplay}
                  </li>
                </ul>
              </div>
              <Link
                href="/estudio?tab=ia"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D61977] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#E11D74]"
              >
                <Sparkles className="h-4 w-4 text-[#F9C018]" />
                Crear con Estudio IA
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* GARMINO ATELIER & PREPRESS GUARANTEE */}
      <section
        id="preprensa"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0B254E] p-8 text-white sm:p-12">
          {/* Subtle decorative CMYK aura */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D61977]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#09A6E6]/15 blur-3xl" />

          <div className="relative max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#F9A8D4]">
              Calidad de Atelier · Estándar GARMINO
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-bold tracking-tight">
              Cuidamos cada color y cada detalle antes de estampar
            </h2>
          </div>

          <div className="relative mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
              <Layers className="h-6 w-6 text-[#F472B6]" />
              <h3 className="mt-4 font-editorial text-2xl font-bold">
                Vista Cliente ≠ Preprensa
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Guardamos por separado tu contrato{" "}
                <code className="font-mono text-[#F9A8D4]">design_json</code>,
                el mockup realista y el archivo limpio a 300 DPI con sangrado.
                Nunca estampamos capturas con sombras de fondo.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
              <ShieldCheck className="h-6 w-6 text-[#09A6E6]" />
              <h3 className="mt-4 font-editorial text-2xl font-bold">
                Semáforo DPI &amp; Tallas Reales
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Calculamos la nitidez efectiva según la talla de tu prenda o
                tote bag y te avisamos antes de producir si una foto saldría
                borrosa. Cero sorpresas y acabados suaves al tacto.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
              <Truck className="h-6 w-6 text-[#F9C018]" />
              <h3 className="mt-4 font-editorial text-2xl font-bold">
                Regalos, Eventos &amp; Empresas
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Desde 1 detalle especial para mamá o amigas hasta kits de
                despedidas, baby showers o dotaciones con descuentos automáticos
                (-10%, -18% y -28%).
              </p>
            </div>
          </div>

          {/* Direct WhatsApp Banner */}
          <div className="relative mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/8 px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D61977]/25 text-[#F9A8D4]">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <p className="font-editorial text-xl font-bold text-white">
                  ¿Necesitas asesoría personalizada para tu evento o regalo?
                </p>
                <p className="text-xs text-slate-300">
                  Escríbenos directo al WhatsApp oficial de Garmino y te
                  ayudamos con tu diseño.
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/${GARMINO_BRAND.whatsappNumber}?text=${encodeURIComponent(
                "Hola GARMINO ✨ Necesito asesoría para personalizar un pedido."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {GARMINO_BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Size Guide Modal */}
      {sizeModalProduct && (
        <SizeGuideModal
          product={sizeModalProduct}
          open={Boolean(sizeModalProduct)}
          onClose={() => setSizeModalProduct(null)}
        />
      )}
    </div>
  );
}
