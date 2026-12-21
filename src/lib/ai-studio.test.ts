import { describe, expect, it } from "vitest";
import {
  buildProceduralStudioArtSvg,
  evaluatePromptModeration,
} from "@/lib/ai-studio";

describe("Garmino AI Studio Engine & Moderation", () => {
  it("blocks registered trademark requests and very short prompts", () => {
    expect(evaluatePromptModeration("abc").allowed).toBe(false);
    expect(
      evaluatePromptModeration("Quiero el chanel logo en rosado").allowed
    ).toBe(false);
    expect(
      evaluatePromptModeration("Peonías en acuarela con frase de amor propio")
        .allowed
    ).toBe(true);
  });

  it("generates a crisp 1200x1200 Garmino SVG data URL", () => {
    const art = buildProceduralStudioArtSvg(
      "Peonías doradas para el día de la madre",
      "floral-acuarela"
    );
    expect(art.naturalWidth).toBe(1200);
    expect(art.naturalHeight).toBe(1200);
    expect(art.dataUrl.startsWith("data:image/svg+xml;base64,")).toBe(true);
    const decoded = Buffer.from(
      art.dataUrl.replace("data:image/svg+xml;base64,", ""),
      "base64"
    ).toString("utf-8");
    expect(decoded).toContain("GARMINO AI STUDIO");
  });
});
