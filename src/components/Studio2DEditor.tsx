"use client";

import React, { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Download,
  Eye,
  Grid,
  ImagePlus,
  Layers,
  Move,
  RotateCcw,
  Ruler,
  ShoppingBag,
  Sparkles,
  Type,
  Wand2,
} from "lucide-react";
import {
  BLANK_PRODUCTS,
  DESIGN_CATEGORIES,
  DESIGN_TEMPLATES,
  getBlankById,
  getEffectivePrintSpec,
  getTemplateById,
  type CategorySlug,
} from "@/data/catalog";
import {
  calculateEffectiveDpi,
  calculatePrepressDimensionsPx,
  calculateVolumeUnitPrice,
  DesignJsonV1Schema,
  formatCop,
  type BlendMode,
  type DesignJsonV1,
  type ImageLayer,
  type TextLayer,
} from "@/contracts/design";
import { AI_STYLE_PRESETS, type AiStylePreset } from "@/lib/ai-studio";
import {
  renderMockupPreviewDataUrl,
  renderPrepressAssetDataUrl,
} from "@/lib/prepress-renderer";
import { useCart } from "@/context/CartContext";
import { SizeGuideModal } from "@/components/SizeGuideModal";

type ViewMode = "cliente" | "plantilla";
type EditorTab = "plantillas" | "capas" | "ia" | "pedido";

const TEXT_COLORS = [
  "#0B254E",
  "#D61977",
  "#F472B6",
  "#FFFFFF",
  "#C89B54",
  "#09A6E6",
  "#581C47",
  "#9A3412",
  "#1E5644",
];

const FONT_CLASS_MAP: Record<TextLayer["fontFamily"], string> = {
  editorial: "font-editorial font-bold",
  display: "font-display font-bold",
  sans: "font-sans font-bold",
  serif: "font-serif font-bold",
  mono: "font-mono font-bold",
};

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function Studio2DEditor() {
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const initialBlank = getBlankById(
    searchParams.get("blank") ?? "sku-tee-boutique"
  );
  const initialTemplate =
    getTemplateById(searchParams.get("template") ?? "") ?? DESIGN_TEMPLATES[0];
  const initialTabParam = searchParams.get("tab");
  const initialColorParam = searchParams.get("color");

  // Product & variant state
  const [blankId, setBlankId] = useState<string>(initialBlank.id);
  const [colorId, setColorId] = useState<string>(
    initialBlank.colors.find((c) => c.id === initialColorParam)?.id ??
      initialBlank.colors[0].id
  );
  const [sizeCode, setSizeCode] = useState<string>(
    initialBlank.sizes.find((s) => s.code === "M")?.code ??
      initialBlank.sizes[0].code
  );
  const [quantity, setQuantity] = useState<number>(1);

  // Studio UI state
  const [viewMode, setViewMode] = useState<ViewMode>("cliente");
  const [activeTab, setActiveTab] = useState<EditorTab>(
    initialTabParam === "ia" ? "ia" : "capas"
  );
  const [templateFilter, setTemplateFilter] = useState<CategorySlug | "all">(
    "all"
  );
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [showJsonInspector, setShowJsonInspector] = useState(false);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(
    initialTemplate.id
  );

  // Layers state
  const [imageLayer, setImageLayer] = useState<ImageLayer>({
    id: "layer-art-1",
    type: "image",
    name: initialTemplate.title,
    src: initialTemplate.artworkSrc,
    naturalWidth: initialTemplate.naturalWidth,
    naturalHeight: initialTemplate.naturalHeight,
    x: 50,
    y: 45,
    scale: 0.9,
    rotation: 0,
    opacity: 0.96,
    blendMode: "multiply",
    visible: true,
  });

  const [textLayer, setTextLayer] = useState<TextLayer>({
    id: "layer-text-1",
    type: "text",
    name: "Texto personalizable",
    text: initialTemplate.defaultText,
    fontFamily: initialTemplate.defaultFontFamily,
    fontSize: 16,
    fontWeight: "700",
    color: initialTemplate.defaultTextColor,
    strokeColor: "#FFFFFF",
    strokeWidth: 0,
    curveAmount:
      initialBlank.productType === "mug" || initialBlank.productType === "gorra"
        ? initialBlank.defaultCurveAmount
        : initialTemplate.defaultCurveAmount,
    letterSpacing: 1.5,
    uppercase: true,
    x: 50,
    y: 86,
    scale: 1,
    rotation: 0,
    opacity: 1,
    visible: true,
  });

  const [selectedLayer, setSelectedLayer] = useState<"image" | "text">("image");

  // AI Studio state
  const [aiStyle, setAiStyle] = useState<AiStylePreset>("floral-acuarela");
  const [aiPrompt, setAiPrompt] = useState<string>(
    AI_STYLE_PRESETS[0].suggestedPrompt
  );
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiQuotaLeft, setAiQuotaLeft] = useState(5);
  const [aiMeta, setAiMeta] = useState<DesignJsonV1["aiMeta"]>(null);

  // Export & Cart feedback
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Dragging state
  const printBoxRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    target: "image" | "text";
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  // Derived active blank, color, size, and print spec
  const product = useMemo(() => getBlankById(blankId), [blankId]);
  const colorVariant = useMemo(
    () => product.colors.find((c) => c.id === colorId) ?? product.colors[0],
    [product, colorId]
  );
  const sizeOption = useMemo(
    () => product.sizes.find((s) => s.code === sizeCode) ?? product.sizes[0],
    [product, sizeCode]
  );
  const printSpec = useMemo(
    () => getEffectivePrintSpec(product, sizeOption.code),
    [product, sizeOption.code]
  );
  const prepressDims = useMemo(
    () => calculatePrepressDimensionsPx(printSpec),
    [printSpec]
  );

  // Live DPI Semaphore (SVGs and AI vectors are resolution-independent 300+ DPI)
  const dpiReport = useMemo(() => {
    if (!imageLayer.visible) {
      return {
        effectiveDpi: 300,
        status: "optimo" as const,
        label: "Vector / Texto (300+ DPI)",
        recommendation: "Texto vectorial escalable sin pérdida de nitidez.",
      };
    }
    const isVectorArt =
      imageLayer.src.endsWith(".svg") ||
      imageLayer.src.startsWith("data:image/svg+xml");
    if (isVectorArt) {
      return {
        effectiveDpi: 300,
        status: "optimo" as const,
        label: "Óptimo (300+ DPI Vector)",
        recommendation:
          "Arte vectorial de alta precisión: escala sin pixelarse en cualquier talla.",
      };
    }
    return calculateEffectiveDpi({
      naturalWidthPx: imageLayer.naturalWidth,
      naturalHeightPx: imageLayer.naturalHeight,
      printWidthMm: printSpec.widthMm,
      printHeightMm: printSpec.heightMm,
      layerScale: imageLayer.scale,
    });
  }, [imageLayer, printSpec]);

  // Live pricing with size delta + volume tiers
  const unitBaseWithSize = product.basePriceCop + sizeOption.priceDeltaCop;
  const pricing = useMemo(
    () => calculateVolumeUnitPrice(unitBaseWithSize, quantity),
    [unitBaseWithSize, quantity]
  );

  // Validated design_json v1 contract
  const designJson: DesignJsonV1 = useMemo(() => {
    const draft: DesignJsonV1 = {
      version: "1.0",
      designId: `grm-${product.productType}-${activeTemplateId ?? "custom"}`,
      templateId: activeTemplateId,
      skuId: product.id,
      colorId: colorVariant.id,
      sizeCode: sizeOption.code,
      printSpec,
      layers: [imageLayer, textLayer],
      aiMeta,
      updatedAt: new Date().toISOString(),
    };
    return DesignJsonV1Schema.parse(draft);
  }, [
    product.id,
    product.productType,
    activeTemplateId,
    colorVariant.id,
    sizeOption.code,
    printSpec,
    imageLayer,
    textLayer,
    aiMeta,
  ]);

  // Handlers
  const handleSelectBlank = (nextBlankId: string) => {
    const next = getBlankById(nextBlankId);
    setBlankId(next.id);
    setColorId(next.colors[0].id);
    setSizeCode(
      next.sizes.find((s) => s.code === "M")?.code ?? next.sizes[0].code
    );
    setTextLayer((prev) => ({
      ...prev,
      curveAmount:
        next.productType === "mug" || next.productType === "gorra"
          ? next.defaultCurveAmount
          : prev.curveAmount,
    }));
  };

  const handleApplyTemplate = (tplId: string) => {
    const tpl = getTemplateById(tplId);
    if (!tpl) return;
    setActiveTemplateId(tpl.id);
    setAiMeta(null);
    setImageLayer((prev) => ({
      ...prev,
      name: tpl.title,
      src: tpl.artworkSrc,
      naturalWidth: tpl.naturalWidth,
      naturalHeight: tpl.naturalHeight,
      x: 50,
      y: 45,
      scale: 0.9,
      rotation: 0,
      visible: true,
    }));
    setTextLayer((prev) => ({
      ...prev,
      text: tpl.defaultText,
      color: colorVariant.isDarkBlank ? "#FFFFFF" : tpl.defaultTextColor,
      fontFamily: tpl.defaultFontFamily,
      curveAmount:
        product.productType === "mug" || product.productType === "gorra"
          ? Math.max(12, tpl.defaultCurveAmount)
          : tpl.defaultCurveAmount,
      x: 50,
      y: 86,
      visible: true,
    }));
    setStatusMessage(`Colección "${tpl.title}" aplicada y lista para editar.`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const probe = new Image();
      probe.onload = () => {
        setActiveTemplateId(null);
        setImageLayer((prev) => ({
          ...prev,
          name: file.name,
          src: dataUrl,
          naturalWidth: probe.naturalWidth,
          naturalHeight: probe.naturalHeight,
          x: 50,
          y: 47,
          scale: 0.9,
          rotation: 0,
          visible: true,
        }));
        setStatusMessage(
          `Imagen "${file.name}" (${probe.naturalWidth}×${probe.naturalHeight} px) cargada.`
        );
      };
      probe.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateAi = async () => {
    if (aiQuotaLeft <= 0) {
      setAiError("Alcanzaste la cuota de prueba de esta sesión (5/5).");
      return;
    }
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch("/api/ai-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: aiPrompt,
          stylePreset: aiStyle,
          blankName: product.name,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error ?? "No se pudo generar el diseño.");
        return;
      }

      setActiveTemplateId(null);
      setImageLayer((prev) => ({
        ...prev,
        name: `IA · ${aiStyle}`,
        src: data.artworkSrc,
        naturalWidth: data.naturalWidth,
        naturalHeight: data.naturalHeight,
        x: 50,
        y: 47,
        scale: 0.94,
        rotation: 0,
        visible: true,
      }));
      setTextLayer((prev) => ({
        ...prev,
        text: data.suggestedText ?? prev.text,
        visible: false,
      }));
      setAiMeta({
        prompt: aiPrompt,
        stylePreset: aiStyle,
        generatedAt: data.generatedAt,
        moderationPassed: true,
      });
      setAiQuotaLeft((q) => Math.max(0, q - 1));
      setStatusMessage(
        "Arte IA Garmino creado a 1200×1200 px. Puedes moverlo, escalarlo o añadir texto extra."
      );
    } catch {
      setAiError("Error de conexión con el Estudio IA.");
    } finally {
      setAiLoading(false);
    }
  };

  // Pointer dragging inside print zone
  const handlePointerDown = (
    e: React.PointerEvent,
    target: "image" | "text"
  ) => {
    e.stopPropagation();
    setSelectedLayer(target);
    const current = target === "image" ? imageLayer : textLayer;
    dragRef.current = {
      target,
      startX: e.clientX,
      startY: e.clientY,
      origX: current.x,
      origY: current.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current || !printBoxRef.current) return;
    const rect = printBoxRef.current.getBoundingClientRect();
    const dxPct = ((e.clientX - dragRef.current.startX) / rect.width) * 100;
    const dyPct = ((e.clientY - dragRef.current.startY) / rect.height) * 100;
    const nextX = Math.max(
      5,
      Math.min(95, Math.round(dragRef.current.origX + dxPct))
    );
    const nextY = Math.max(
      5,
      Math.min(95, Math.round(dragRef.current.origY + dyPct))
    );

    if (dragRef.current.target === "image") {
      setImageLayer((prev) => ({ ...prev, x: nextX, y: nextY }));
    } else {
      setTextLayer((prev) => ({ ...prev, x: nextX, y: nextY }));
    }
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  // Export & Cart actions
  const handleDownloadMockup = async () => {
    setBusyAction("mockup");
    try {
      const previewUrl = await renderMockupPreviewDataUrl(
        designJson,
        product,
        colorVariant
      );
      downloadDataUrl(
        previewUrl,
        `garmino-mockup-${product.slug}-${sizeOption.code.toLowerCase()}.jpg`
      );
      setStatusMessage("Mockup de vista cliente descargado (preview_url).");
    } finally {
      setBusyAction(null);
    }
  };

  const handleDownloadPrepress = async () => {
    setBusyAction("prepress");
    try {
      const res = await renderPrepressAssetDataUrl(designJson, {
        includeCropMarks: true,
      });
      downloadDataUrl(
        res.dataUrl,
        `garmino-preprensa-300dpi-${product.slug}-${sizeOption.code.toLowerCase()}.png`
      );
      setStatusMessage(
        `Preprensa limpia exportada (${res.targetWidthPx}×${res.targetHeightPx} px @ 300 DPI — sin sombras).`
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleAddToCart = async () => {
    setBusyAction("cart");
    try {
      const previewDataUrl = await renderMockupPreviewDataUrl(
        designJson,
        product,
        colorVariant,
        512
      );
      addItem({
        skuId: product.id,
        productName: product.name,
        colorId: colorVariant.id,
        colorName: colorVariant.name,
        sizeCode: sizeOption.code,
        sizeLabel: sizeOption.label,
        fitNote: sizeOption.fitNote,
        technique: colorVariant.recommendedTechnique,
        baseUnitPriceCop: unitBaseWithSize,
        quantity,
        previewDataUrl,
        designJson,
        dpiLabel: dpiReport.label,
      });
      setStatusMessage("Diseño agregado a tu bolsa Garmino ✨");
    } finally {
      setBusyAction(null);
    }
  };

  const filteredTemplates = useMemo(() => {
    if (templateFilter === "all") return DESIGN_TEMPLATES;
    return DESIGN_TEMPLATES.filter((t) => t.category === templateFilter);
  }, [templateFilter]);

  // Proportional SVG preview for both straight and curved text — prevents edge clipping on mobile & desktop
  const renderLiveTextElement = () => {
    if (!textLayer.visible || !textLayer.text.trim()) return null;
    const displayContent = textLayer.uppercase
      ? textLayer.text.toUpperCase()
      : textLayer.text;

    const computedSize = Math.max(
      10,
      Math.min(
        textLayer.fontSize * textLayer.scale,
        Math.floor(230 / Math.max(8, displayContent.length * 0.66))
      )
    );

    if (Math.abs(textLayer.curveAmount) < 3) {
      return (
        <svg
          viewBox="0 0 320 60"
          className="pointer-events-none w-full select-none overflow-visible"
          style={{ opacity: textLayer.opacity }}
        >
          <text
            x="160"
            y="36"
            textAnchor="middle"
            fill={textLayer.color}
            fontSize={computedSize}
            fontWeight={textLayer.fontWeight}
            letterSpacing={textLayer.letterSpacing}
            stroke={textLayer.strokeWidth > 0 ? textLayer.strokeColor : "none"}
            strokeWidth={textLayer.strokeWidth * 0.4}
            className={FONT_CLASS_MAP[textLayer.fontFamily]}
          >
            {displayContent}
          </text>
        </svg>
      );
    }

    const sagitta = (textLayer.curveAmount / 100) * 58;
    const pathD = `M 16,78 Q 160,${78 - sagitta} 304,78`;

    return (
      <svg
        viewBox="0 0 320 140"
        className="pointer-events-none w-full select-none overflow-visible"
        style={{ opacity: textLayer.opacity }}
      >
        <defs>
          <path id="liveCurvePath" d={pathD} fill="none" />
        </defs>
        <text
          fill={textLayer.color}
          fontSize={computedSize}
          fontWeight={textLayer.fontWeight}
          letterSpacing={textLayer.letterSpacing}
          stroke={textLayer.strokeWidth > 0 ? textLayer.strokeColor : "none"}
          strokeWidth={textLayer.strokeWidth * 0.4}
          className={FONT_CLASS_MAP[textLayer.fontFamily]}
        >
          <textPath
            href="#liveCurvePath"
            startOffset="50%"
            textAnchor="middle"
          >
            {displayContent}
          </textPath>
        </text>
      </svg>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-3 py-5 sm:px-6 lg:px-8">
      {/* Top Studio Bar: Blank Switcher + View Mode Toggle */}
      <div className="mb-5 flex flex-col gap-3 rounded-3xl border border-[#EFE4EA] bg-white p-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        {/* Blank Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {BLANK_PRODUCTS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleSelectBlank(b.id)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                product.id === b.id
                  ? "bg-[#0B254E] text-white shadow-xs"
                  : "bg-[#FDF2F7] text-[#5C4C5B] hover:bg-pink-100 hover:text-[#D61977]"
              }`}
            >
              {b.shortName}
            </button>
          ))}
        </div>

        {/* Vista Cliente vs Vista Plantilla Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-full border border-[#EFE4EA] bg-[#FAF5F8] p-1">
            <button
              type="button"
              onClick={() => setViewMode("cliente")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                viewMode === "cliente"
                  ? "bg-white text-[#0B254E] shadow-xs"
                  : "text-[#6E5C6B] hover:text-[#0B254E]"
              }`}
            >
              <Eye className="h-3.5 w-3.5 text-[#D61977]" />
              Vista Cliente
            </button>
            <button
              type="button"
              onClick={() => setViewMode("plantilla")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                viewMode === "plantilla"
                  ? "bg-[#0B254E] text-white shadow-xs"
                  : "text-[#6E5C6B] hover:text-[#0B254E]"
              }`}
            >
              <Grid className="h-3.5 w-3.5 text-[#09A6E6]" />
              Vista Plantilla (Preprensa)
            </button>
          </div>

          {/* DPI Live Pill */}
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold ${
              dpiReport.status === "optimo"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : dpiReport.status === "aceptable"
                  ? "border-amber-200 bg-amber-50 text-amber-800"
                  : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {dpiReport.status === "riesgo_pixelado" ? (
              <AlertTriangle className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            {dpiReport.label}
          </div>
        </div>
      </div>

      {/* Main Split Workbench */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT: Interactive 2D Stage */}
        <div className="lg:col-span-7">
          <div className="rounded-[2rem] border border-[#EFE4EA] bg-white p-3.5 shadow-sm sm:p-5">
            {/* Stage Info Bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-editorial text-lg font-bold text-[#0B254E]">
                  {product.name}
                </span>
                <span className="rounded-full bg-[#FDF2F7] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#D61977]">
                  Talla {sizeOption.label}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6E5C6B]">
                <Move className="h-3 w-3 text-[#D61977]" />
                Arrastra tu arte o frase dentro del área
              </span>
            </div>

            {/* Canvas Stage */}
            <div
              className={`relative aspect-square w-full overflow-hidden rounded-3xl border ${
                viewMode === "plantilla"
                  ? "border-[#09A6E6]/60 bg-[#0B254E]"
                  : "border-[#EFE4EA] bg-[#F4EFEC]"
              }`}
            >
              {viewMode === "cliente" ? (
                <img
                  src={colorVariant.blankImage}
                  alt={product.name}
                  className="pointer-events-none h-full w-full object-cover select-none"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(244,114,182,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,114,182,0.14) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                >
                  <div className="absolute left-3 top-3 rounded-full bg-[#D61977]/25 px-3 py-1 font-mono text-[10px] font-bold text-pink-100">
                    PREPRENSA LIMPIA · {prepressDims.widthPx} ×{" "}
                    {prepressDims.heightPx} PX @ 300 DPI
                  </div>
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 font-mono text-[10px]">
                    <span className="rounded-full bg-[#D61977]/30 px-2.5 py-0.5 text-pink-100">
                      — Sangrado {printSpec.bleedMm} mm
                    </span>
                    <span className="rounded-full bg-[#09A6E6]/25 px-2.5 py-0.5 text-sky-200">
                      --- Zona segura {printSpec.safeMarginMm} mm
                    </span>
                  </div>
                </div>
              )}

              {/* Interactive Printable Box */}
              <div
                ref={printBoxRef}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                className={`absolute overflow-hidden transition-all ${
                  viewMode === "plantilla"
                    ? "inset-[12%] border-2 border-[#D61977] bg-white/95 shadow-2xl"
                    : "border border-dashed border-[#D61977]/60 hover:border-[#D61977]"
                }`}
                style={
                  viewMode === "cliente"
                    ? {
                        left: `${product.mockupPrintBox.leftPct}%`,
                        top: `${product.mockupPrintBox.topPct}%`,
                        width: `${product.mockupPrintBox.widthPct}%`,
                        height: `${product.mockupPrintBox.heightPct}%`,
                        borderRadius: product.mockupPrintBox.borderRadiusPct
                          ? `${product.mockupPrintBox.borderRadiusPct}%`
                          : undefined,
                      }
                    : undefined
                }
              >
                {viewMode === "plantilla" && (
                  <div className="pointer-events-none absolute inset-4 border border-dashed border-[#09A6E6]">
                    <span className="absolute -top-4 left-1 font-mono text-[9px] font-bold text-[#0B254E]">
                      ÁREA SEGURA ({printSpec.widthMm} × {printSpec.heightMm}{" "}
                      mm)
                    </span>
                  </div>
                )}

                {product.mockupPrintBox.handleWarningSide === "right" &&
                  viewMode === "plantilla" && (
                    <div className="pointer-events-none absolute bottom-0 right-0 top-0 flex w-7 items-center justify-center border-l border-[#D61977] bg-pink-200/45">
                      <span className="-rotate-90 whitespace-nowrap font-mono text-[9px] font-bold text-[#0B254E]">
                        ZONA ASA · 15 MM
                      </span>
                    </div>
                  )}

                {/* Image Layer */}
                {imageLayer.visible && (
                  <div
                    onPointerDown={(e) => handlePointerDown(e, "image")}
                    className={`absolute cursor-grab touch-none active:cursor-grabbing ${
                      selectedLayer === "image"
                        ? "ring-1 ring-[#D61977]/70"
                        : ""
                    }`}
                    style={{
                      left: `${imageLayer.x}%`,
                      top: `${imageLayer.y}%`,
                      width: `${86 * imageLayer.scale}%`,
                      height: `${86 * imageLayer.scale}%`,
                      transform: `translate(-50%, -50%) rotate(${imageLayer.rotation}deg)`,
                      opacity: imageLayer.opacity,
                      mixBlendMode:
                        viewMode === "plantilla"
                          ? "normal"
                          : colorVariant.isDarkBlank
                            ? "normal"
                            : imageLayer.blendMode,
                    }}
                  >
                    <img
                      src={imageLayer.src}
                      alt={imageLayer.name}
                      draggable={false}
                      className="h-full w-full object-contain select-none"
                    />
                  </div>
                )}

                {/* Text Layer */}
                {textLayer.visible && textLayer.text.trim() && (
                  <div
                    onPointerDown={(e) => handlePointerDown(e, "text")}
                    className={`absolute w-[92%] cursor-grab touch-none active:cursor-grabbing ${
                      selectedLayer === "text"
                        ? "rounded px-1 ring-1 ring-[#09A6E6]"
                        : ""
                    }`}
                    style={{
                      left: `${textLayer.x}%`,
                      top: `${textLayer.y}%`,
                      transform: `translate(-50%, -50%) rotate(${textLayer.rotation}deg)`,
                    }}
                  >
                    {renderLiveTextElement()}
                  </div>
                )}

                {viewMode === "cliente" &&
                  product.mockupPrintBox.cylindricalCurve && (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(0,0,0,0.12) 0%, rgba(255,255,255,0.22) 18%, rgba(255,255,255,0.02) 52%, rgba(0,0,0,0.16) 100%)",
                      }}
                    />
                  )}
              </div>
            </div>

            {/* Bottom Stage Swatches & Size Guide */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#6E5C6B]">
                  Tono base:
                </span>
                {product.colors.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setColorId(c.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      colorVariant.id === c.id
                        ? "border-[#0B254E] bg-[#0B254E] text-white"
                        : "border-[#EFE4EA] bg-white text-[#0B254E] hover:border-[#D61977]"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-zinc-400/50"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE4EA] bg-[#FDF2F7] px-3.5 py-1 text-xs font-semibold text-[#0B254E] hover:border-[#D61977]"
              >
                <Ruler className="h-3.5 w-3.5 text-[#D61977]" />
                Guía de Tallas ({printSpec.widthMm / 10}×
                {printSpec.heightMm / 10} cm)
              </button>
            </div>

            {statusMessage && (
              <div className="mt-3 rounded-2xl border border-pink-200/80 bg-[#FDF2F7] px-3.5 py-2 text-xs font-medium text-[#0B254E]">
                {statusMessage}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: 4-Tab Tool Workbench */}
        <div className="lg:col-span-5">
          <div className="flex flex-col overflow-hidden rounded-[2rem] border border-[#EFE4EA] bg-white shadow-sm">
            {/* Tabs Header */}
            <div className="grid grid-cols-4 border-b border-[#EFE4EA] bg-[#FAF5F8] p-1.5">
              {[
                { id: "capas" as const, label: "Editar", icon: Layers },
                {
                  id: "plantillas" as const,
                  label: "Colecciones",
                  icon: ImagePlus,
                },
                { id: "ia" as const, label: "Estudio IA", icon: Sparkles },
                {
                  id: "pedido" as const,
                  label: "Talla & Fin",
                  icon: ShoppingBag,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center justify-center gap-1 rounded-2xl py-2.5 text-[11px] font-bold transition ${
                      active
                        ? "bg-white text-[#0B254E] shadow-xs"
                        : "text-[#6E5C6B] hover:text-[#0B254E]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        active ? "text-[#D61977]" : "text-[#9E8A9B]"
                      }`}
                    />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Panels */}
            <div className="max-h-[680px] overflow-y-auto p-5">
              {/* TAB 1: EDITAR CAPAS */}
              {activeTab === "capas" && (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-[#EFE4EA] bg-[#FCF9FA] p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B254E]">
                        1. Arte / Imagen Principal
                      </h3>
                      <label className="flex items-center gap-1.5 text-xs font-medium text-[#6E5C6B]">
                        <input
                          type="checkbox"
                          checked={imageLayer.visible}
                          onChange={(e) =>
                            setImageLayer((p) => ({
                              ...p,
                              visible: e.target.checked,
                            }))
                          }
                          className="accent-[#D61977]"
                        />
                        Visible
                      </label>
                    </div>

                    <div className="mt-3 flex gap-2">
                      <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#D61977]/60 bg-white px-3 py-2.5 text-xs font-bold text-[#0B254E] transition hover:border-[#D61977] hover:bg-[#FDF2F7]">
                        <ImagePlus className="h-4 w-4 text-[#D61977]" />
                        Subir tu PNG / JPG / SVG
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/svg+xml"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setImageLayer((p) => ({
                            ...p,
                            x: 50,
                            y: 45,
                            scale: 0.9,
                            rotation: 0,
                          }))
                        }
                        title="Centrar imagen"
                        className="rounded-xl border border-[#EFE4EA] bg-white px-3 py-2 text-[#6E5C6B] hover:text-[#D61977]"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div>
                        <div className="flex justify-between text-[11px] font-semibold text-[#6E5C6B]">
                          <span>Escala del arte</span>
                          <span className="font-mono text-[#0B254E]">
                            {Math.round(imageLayer.scale * 100)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0.35}
                          max={1.6}
                          step={0.02}
                          value={imageLayer.scale}
                          onChange={(e) =>
                            setImageLayer((p) => ({
                              ...p,
                              scale: Number(e.target.value),
                            }))
                          }
                          className="mt-1 w-full accent-[#D61977]"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] font-semibold text-[#6E5C6B]">
                          <span>Rotación</span>
                          <span className="font-mono text-[#0B254E]">
                            {imageLayer.rotation}°
                          </span>
                        </div>
                        <input
                          type="range"
                          min={-45}
                          max={45}
                          step={1}
                          value={imageLayer.rotation}
                          onChange={(e) =>
                            setImageLayer((p) => ({
                              ...p,
                              rotation: Number(e.target.value),
                            }))
                          }
                          className="mt-1 w-full accent-[#D61977]"
                        />
                      </div>

                      {!colorVariant.isDarkBlank && (
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] font-semibold text-[#6E5C6B]">
                            Fusión sobre tela/cerámica
                          </span>
                          <select
                            value={imageLayer.blendMode}
                            onChange={(e) =>
                              setImageLayer((p) => ({
                                ...p,
                                blendMode: e.target.value as BlendMode,
                              }))
                            }
                            className="rounded-lg border border-[#EFE4EA] bg-white px-2.5 py-1 text-xs font-semibold text-[#0B254E]"
                          >
                            <option value="multiply">
                              Multiply (Realista)
                            </option>
                            <option value="darken">Darken</option>
                            <option value="normal">Normal (DTF sólido)</option>
                          </select>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Editable Text + Curved Text */}
                  <div className="rounded-2xl border border-[#EFE4EA] bg-[#FCF9FA] p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B254E]">
                        <Type className="h-3.5 w-3.5 text-[#D61977]" />
                        2. Frase, Nombre &amp; Curvatura
                      </h3>
                      <label className="flex items-center gap-1.5 text-xs font-medium text-[#6E5C6B]">
                        <input
                          type="checkbox"
                          checked={textLayer.visible}
                          onChange={(e) =>
                            setTextLayer((p) => ({
                              ...p,
                              visible: e.target.checked,
                            }))
                          }
                          className="accent-[#D61977]"
                        />
                        Activo
                      </label>
                    </div>

                    <input
                      type="text"
                      value={textLayer.text}
                      maxLength={80}
                      onChange={(e) =>
                        setTextLayer((p) => ({
                          ...p,
                          text: e.target.value,
                          visible: true,
                        }))
                      }
                      placeholder="Ej: VALENTINA · PARA MAMÁ · DESDE 1995"
                      className="mt-3 w-full rounded-xl border border-[#E5D5DF] bg-white px-3 py-2.5 text-xs font-semibold text-[#0B254E] focus:border-[#D61977] focus:outline-none"
                    />

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-semibold text-[#6E5C6B]">
                          Tipografía
                        </label>
                        <select
                          value={textLayer.fontFamily}
                          onChange={(e) =>
                            setTextLayer((p) => ({
                              ...p,
                              fontFamily: e.target
                                .value as TextLayer["fontFamily"],
                            }))
                          }
                          className="mt-1 w-full rounded-lg border border-[#EFE4EA] bg-white px-2.5 py-2 text-xs font-semibold text-[#0B254E]"
                        >
                          <option value="editorial">Editorial Couture</option>
                          <option value="display">Playfair Elegante</option>
                          <option value="serif">Clásica Serif</option>
                          <option value="sans">Moderna Sans</option>
                          <option value="mono">Minimal Mono</option>
                        </select>
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] font-semibold text-[#6E5C6B]">
                          <span>Tamaño</span>
                          <span className="font-mono text-[#0B254E]">
                            {textLayer.fontSize}px
                          </span>
                        </div>
                        <input
                          type="range"
                          min={12}
                          max={40}
                          value={textLayer.fontSize}
                          onChange={(e) =>
                            setTextLayer((p) => ({
                              ...p,
                              fontSize: Number(e.target.value),
                            }))
                          }
                          className="mt-3 w-full accent-[#D61977]"
                        />
                      </div>
                    </div>

                    {/* Curve Slider */}
                    <div className="mt-3">
                      <div className="flex justify-between text-[11px] font-semibold text-[#6E5C6B]">
                        <span>Curvatura de arco (Mugs / Gorras / Escudos)</span>
                        <span className="font-mono text-[#0B254E]">
                          {textLayer.curveAmount}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={-80}
                        max={80}
                        step={2}
                        value={textLayer.curveAmount}
                        onChange={(e) =>
                          setTextLayer((p) => ({
                            ...p,
                            curveAmount: Number(e.target.value),
                          }))
                        }
                        className="mt-1 w-full accent-[#D61977]"
                      />
                    </div>

                    {/* Text Color Swatches */}
                    <div className="mt-3">
                      <span className="text-[11px] font-semibold text-[#6E5C6B]">
                        Color de tinta
                      </span>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        {TEXT_COLORS.map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            onClick={() =>
                              setTextLayer((p) => ({ ...p, color: hex }))
                            }
                            aria-label={`Color texto ${hex}`}
                            className={`h-6 w-6 rounded-full border transition ${
                              textLayer.color.toLowerCase() ===
                              hex.toLowerCase()
                                ? "scale-110 border-[#D61977] ring-2 ring-[#D61977]/30"
                                : "border-zinc-300"
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                        <input
                          type="color"
                          value={textLayer.color}
                          onChange={(e) =>
                            setTextLayer((p) => ({
                              ...p,
                              color: e.target.value,
                            }))
                          }
                          aria-label="Selector de color personalizado"
                          className="h-6 w-8 cursor-pointer rounded border border-[#EFE4EA]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: COLECCIONES */}
              {activeTab === "plantillas" && (
                <div>
                  <p className="text-xs text-[#6E5C6B]">
                    Prueba cualquier colección sobre tu{" "}
                    <strong className="text-[#0B254E]">
                      {product.shortName}
                    </strong>{" "}
                    y personaliza el texto o tamaño.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTemplateFilter("all")}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        templateFilter === "all"
                          ? "bg-[#D61977] text-white"
                          : "bg-[#FDF2F7] text-[#5C4C5B]"
                      }`}
                    >
                      Todas
                    </button>
                    {DESIGN_CATEGORIES.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => setTemplateFilter(c.slug)}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          templateFilter === c.slug
                            ? "bg-[#D61977] text-white"
                            : "bg-[#FDF2F7] text-[#5C4C5B]"
                        }`}
                      >
                        {c.shortName}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {filteredTemplates.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => handleApplyTemplate(tpl.id)}
                        className={`group overflow-hidden rounded-2xl border bg-white text-left transition ${
                          activeTemplateId === tpl.id
                            ? "border-[#D61977] ring-2 ring-[#D61977]/20"
                            : "border-[#EFE4EA] hover:border-[#0B254E]"
                        }`}
                      >
                        <div className="aspect-square overflow-hidden bg-white p-1.5">
                          <img
                            src={tpl.artworkSrc}
                            alt={tpl.title}
                            className="h-full w-full rounded-xl object-contain transition group-hover:scale-105"
                          />
                        </div>
                        <div className="border-t border-[#FAF2F6] p-2.5">
                          <p className="truncate text-xs font-bold text-[#0B254E]">
                            {tpl.title}
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#D61977]">
                            Click para aplicar
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: ESTUDIO IA */}
              {activeTab === "ia" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-2xl border border-pink-200 bg-[#FDF2F7] px-4 py-2.5 text-xs">
                    <span className="font-bold text-[#0B254E]">
                      Estudio IA · Estilos Garmino
                    </span>
                    <span className="font-mono font-bold text-[#D61977]">
                      Cuota: {aiQuotaLeft}/5
                    </span>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#0B254E]">
                      1. Elige la estética visual
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {AI_STYLE_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setAiStyle(preset.id);
                            setAiPrompt(preset.suggestedPrompt);
                          }}
                          className={`rounded-2xl border p-3 text-left transition ${
                            aiStyle === preset.id
                              ? "border-[#0B254E] bg-[#0B254E] text-white"
                              : "border-[#EFE4EA] bg-white text-[#0B254E] hover:border-[#D61977]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold">
                              {preset.name}
                            </span>
                            <div className="flex gap-1">
                              {preset.palette.map((c) => (
                                <span
                                  key={c}
                                  className="h-2.5 w-2.5 rounded-full border border-white/50"
                                  style={{ backgroundColor: c }}
                                />
                              ))}
                            </div>
                          </div>
                          <p
                            className={`mt-1 text-[10px] ${
                              aiStyle === preset.id
                                ? "text-slate-300"
                                : "text-[#6E5C6B]"
                            }`}
                          >
                            {preset.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#0B254E]">
                      2. Describe tu idea (frase, flores, regalo o estilo)
                    </label>
                    <textarea
                      rows={3}
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      placeholder="Ej: Peonías en acuarela con frase Florece sin prisa..."
                      className="mt-1.5 w-full rounded-2xl border border-[#E5D5DF] bg-white p-3 text-xs text-[#0B254E] focus:border-[#D61977] focus:outline-none"
                    />
                    <p className="mt-1 text-[10px] text-[#6E5C6B]">
                      Incluye filtro automático de marcas registradas. El diseño
                      se aplica directo como capa editable sobre tu{" "}
                      {product.shortName}.
                    </p>
                  </div>

                  {aiError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                      {aiError}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={aiLoading}
                    onClick={handleGenerateAi}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D61977] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#0B254E] disabled:opacity-50"
                  >
                    <Wand2 className="h-4 w-4 text-[#F9C018]" />
                    {aiLoading
                      ? "Creando arte HD..."
                      : "Generar y aplicar al lienzo"}
                  </button>
                </div>
              )}

              {/* TAB 4: TALLA, PREPRENSA & BOLSA */}
              {activeTab === "pedido" && (
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#0B254E]">
                        Talla / Presentación
                      </label>
                      <button
                        type="button"
                        onClick={() => setSizeGuideOpen(true)}
                        className="text-xs font-semibold text-[#D61977] underline"
                      >
                        Ver tabla en cm
                      </button>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.sizes.map((s) => (
                        <button
                          key={s.code}
                          type="button"
                          onClick={() => setSizeCode(s.code)}
                          className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                            sizeOption.code === s.code
                              ? "border-[#0B254E] bg-[#0B254E] text-white"
                              : "border-[#EFE4EA] bg-white text-[#0B254E] hover:border-[#D61977]"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-[#6E5C6B]">
                      {sizeOption.fitNote} · Stock disponible:{" "}
                      <strong className="text-emerald-700">
                        {sizeOption.stockAvailable} uds
                      </strong>
                    </p>
                  </div>

                  {/* Quantity & Volume Tier */}
                  <div className="rounded-2xl border border-[#EFE4EA] bg-[#FCF9FA] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0B254E]">
                        Cantidad (descuento automático)
                      </span>
                      <span className="rounded-full bg-[#FDF2F7] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#D61977]">
                        {pricing.tierLabel}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      {[1, 6, 12, 36].map((presetQty) => (
                        <button
                          key={presetQty}
                          type="button"
                          onClick={() => setQuantity(presetQty)}
                          className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-bold ${
                            quantity === presetQty
                              ? "border-[#0B254E] bg-[#0B254E] text-white"
                              : "border-[#EFE4EA] bg-white text-[#6E5C6B]"
                          }`}
                        >
                          {presetQty} u
                        </button>
                      ))}
                      <input
                        type="number"
                        min={1}
                        max={500}
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(Math.max(1, Number(e.target.value) || 1))
                        }
                        aria-label="Cantidad exacta"
                        className="w-20 rounded-xl border border-[#E5D5DF] bg-white px-2.5 py-1.5 text-center font-mono text-xs font-bold text-[#0B254E]"
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between border-t border-[#EFE4EA] pt-3">
                      <span className="text-xs text-[#6E5C6B]">
                        Unitario: {formatCop(pricing.unitPriceCop)}
                      </span>
                      <span className="font-mono text-lg font-bold text-[#0B254E]">
                        {formatCop(pricing.subtotalCop)}
                      </span>
                    </div>
                  </div>

                  {/* Separated Prepress Export */}
                  <div className="rounded-2xl border border-[#EFE4EA] p-4">
                    <p className="text-xs font-bold text-[#0B254E]">
                      Salidas Separadas (Vista Cliente vs. Preprensa)
                    </p>
                    <p className="mt-1 text-[11px] text-[#6E5C6B]">
                      {dpiReport.recommendation}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        disabled={busyAction !== null}
                        onClick={handleDownloadMockup}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5D5DF] bg-white px-3 py-2 text-[11px] font-bold text-[#0B254E] hover:border-[#D61977]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Mockup (preview_url)
                      </button>
                      <button
                        type="button"
                        disabled={busyAction !== null}
                        onClick={handleDownloadPrepress}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-pink-200 bg-[#FDF2F7] px-3 py-2 text-[11px] font-bold text-[#D61977] hover:bg-pink-100"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Preprensa 300 DPI
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowJsonInspector((v) => !v)}
                      className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#6E5C6B] hover:text-[#0B254E]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      {showJsonInspector ? "Ocultar" : "Inspeccionar"} contrato
                      design_json v1
                    </button>

                    {showJsonInspector && (
                      <pre className="mt-2 max-h-44 overflow-auto rounded-xl bg-[#0B254E] p-3 font-mono text-[10px] text-pink-200">
                        {JSON.stringify(designJson, null, 2)}
                      </pre>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Persistent Bottom Action Bar */}
            <div className="border-t border-[#EFE4EA] bg-[#FCF9FA] p-4">
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#6E5C6B]">
                  {product.shortName} · Talla {sizeOption.label} ({quantity} u)
                </span>
                <span className="font-mono text-base font-bold text-[#0B254E]">
                  {formatCop(pricing.subtotalCop)}
                </span>
              </div>
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={handleAddToCart}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D61977] px-4 py-3.5 text-xs font-bold text-white shadow-md shadow-pink-500/20 transition hover:bg-[#0B254E] disabled:opacity-60"
              >
                <ShoppingBag className="h-4 w-4 text-[#F9C018]" />
                {busyAction === "cart"
                  ? "Renderizando vista previa..."
                  : "Agregar diseño a mi bolsa"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        product={product}
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        selectedSizeCode={sizeOption.code}
        onSelectSize={(code) => setSizeCode(code)}
      />
    </div>
  );
}
