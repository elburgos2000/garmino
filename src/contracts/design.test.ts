import { describe, expect, it } from "vitest";
import {
  calculateEffectiveDpi,
  calculatePrepressDimensionsPx,
  calculateVolumeUnitPrice,
  DesignJsonV1Schema,
} from "@/contracts/design";
import { getBlankById, getEffectivePrintSpec } from "@/data/catalog";

describe("Garmino Prepress & Design Contract v1", () => {
  it("calculates exact 300 DPI pixel dimensions with bleed for Mug 11 oz", () => {
    const mug = getBlankById("sku-mug-blush");
    const dims = calculatePrepressDimensionsPx(mug.printSpec);
    // (200 + 6) mm / 25.4 * 300 = 2433 px; (95 + 6) mm / 25.4 * 300 = 1193 px
    expect(dims.widthPx).toBe(2433);
    expect(dims.heightPx).toBe(1193);
    expect(dims.safeMarginPx).toBe(177);
  });

  it("adjusts print area dynamically between Infantil 8 and XL tee sizes", () => {
    const tee = getBlankById("sku-tee-boutique");
    const kidSpec = getEffectivePrintSpec(tee, "8-KID");
    const xlSpec = getEffectivePrintSpec(tee, "XL");
    expect(kidSpec.widthMm).toBeLessThan(xlSpec.widthMm);
    expect(kidSpec.heightMm).toBe(250);
    expect(xlSpec.heightMm).toBe(395);
  });

  it("scales print spec properly between Standard and Large Tote Bags", () => {
    const tote = getBlankById("sku-totebag-lienzo");
    const std = getEffectivePrintSpec(tote, "ESTANDAR");
    const large = getEffectivePrintSpec(tote, "GRANDE");
    expect(std.widthMm).toBe(250);
    expect(large.widthMm).toBe(280);
  });

  it("flags low-resolution uploads as riesgo_pixelado and crisp art as optimo", () => {
    const lowRes = calculateEffectiveDpi({
      naturalWidthPx: 450,
      naturalHeightPx: 450,
      printWidthMm: 280,
      printHeightMm: 360,
      layerScale: 1,
    });
    expect(lowRes.status).toBe("riesgo_pixelado");

    const highRes = calculateEffectiveDpi({
      naturalWidthPx: 2400,
      naturalHeightPx: 2400,
      printWidthMm: 200,
      printHeightMm: 95,
      layerScale: 0.9,
    });
    expect(highRes.status).toBe("optimo");
  });

  it("applies automatic B2B & event volume tiers", () => {
    expect(calculateVolumeUnitPrice(50000, 1).discountPct).toBe(0);
    expect(calculateVolumeUnitPrice(50000, 6).discountPct).toBe(10);
    expect(calculateVolumeUnitPrice(50000, 12).discountPct).toBe(18);
    expect(calculateVolumeUnitPrice(50000, 40).discountPct).toBe(28);
    expect(calculateVolumeUnitPrice(50000, 40).unitPriceCop).toBe(36000);
  });

  it("validates a complete Garmino design_json v1 payload via Zod", () => {
    const payload = DesignJsonV1Schema.parse({
      version: "1.0",
      designId: "dsn-garmino-totebag-01",
      templateId: "tpl-florece-ritmo",
      skuId: "sku-totebag-lienzo",
      colorId: "crudo-natural",
      sizeCode: "ESTANDAR",
      printSpec: {
        widthMm: 250,
        heightMm: 260,
        bleedMm: 4,
        safeMarginMm: 10,
        targetDpi: 300,
      },
      layers: [
        {
          id: "img-1",
          type: "image",
          name: "Peonía Floral",
          src: "/samples/art-floral-botanico.svg",
          naturalWidth: 1200,
          naturalHeight: 1200,
          x: 50,
          y: 46,
          scale: 0.92,
          rotation: 0,
          opacity: 0.96,
          blendMode: "multiply",
          visible: true,
        },
        {
          id: "txt-1",
          type: "text",
          name: "Frase",
          text: "FLORECE A TU RITMO",
          fontFamily: "editorial",
          fontSize: 18,
          fontWeight: "700",
          color: "#0B254E",
          strokeWidth: 0,
          curveAmount: 10,
          letterSpacing: 1.5,
          uppercase: true,
          x: 50,
          y: 86,
          scale: 1,
          rotation: 0,
          opacity: 1,
          visible: true,
        },
      ],
      aiMeta: null,
      updatedAt: new Date().toISOString(),
    });

    expect(payload.layers).toHaveLength(2);
    expect(payload.version).toBe("1.0");
  });
});
